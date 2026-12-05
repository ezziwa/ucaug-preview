<?php
/**
 * Receives the Astro site's forms and emails them to UCA.
 *
 * Spam protection (no third-party keys required):
 *  1. Honeypot field ("website") that people never see.
 *  2. A JavaScript timestamp: submissions faster than 2 seconds are rejected.
 *  3. A simple per-IP rate limit (5 submissions per hour).
 *  4. Link-count limit and server-side field validation.
 *
 * Requires PHP mail() to work on the host (CWP/Postfix normally does).
 */

const TO = 'counsellingassn@gmail.com';
const FROM = 'noreply@ucaug.org'; // must be an address on your own domain
const RATE_LIMIT = 5;             // submissions per IP per hour
const RATE_WINDOW = 3600;         // seconds
const MIN_FILL_SECONDS = 2;
const MAX_LINKS = 3;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /contact/');
    exit;
}

/* ---------- Helpers ---------- */

function clean(string $value, int $max): string
{
    $value = trim(str_replace(["\r", "\n", "\0"], ' ', $value));
    return mb_substr($value, 0, $max);
}

function back(string $base, array $params = [], string $anchor = ''): void
{
    $separator = strpos($base, '?') !== false ? '&' : '?';
    $query = $params ? $separator . http_build_query($params) : '';
    header('Location: ' . $base . $query . $anchor, true, 303);
    exit;
}

function too_many_links(string $text): bool
{
    return preg_match_all('~https?://~i', $text) > MAX_LINKS;
}

function rate_limited(string $ip): bool
{
    $dir = sys_get_temp_dir() . '/uca-form-rate';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        return false; // fail open: never block a real enquiry because temp storage is unavailable
    }

    $file = $dir . '/' . hash('sha256', $ip) . '.txt';
    $now = time();
    $stamps = [];

    if (is_file($file)) {
        $raw = @file_get_contents($file);
        if ($raw !== false) {
            foreach (preg_split('/\s+/', trim($raw)) as $stamp) {
                if ($stamp !== '' && ctype_digit($stamp) && (int) $stamp > $now - RATE_WINDOW) {
                    $stamps[] = (int) $stamp;
                }
            }
        }
    }

    if (count($stamps) >= RATE_LIMIT) {
        return true;
    }

    $stamps[] = $now;
    @file_put_contents($file, implode(' ', $stamps), LOCK_EX);
    return false;
}

/* ---------- Read and validate the request ---------- */

$form = $_POST['form'] ?? 'contact';
if (!in_array($form, ['contact', 'find', 'verify'], true)) {
    $form = 'contact';
}

$return = $_POST['return'] ?? '/contact/';
if (!in_array($return, ['/contact/', '/find-a-counsellor/'], true)) {
    $return = '/contact/';
}

$anchor = '';
if ($form === 'find') {
    $return = '/find-a-counsellor/';
    $anchor = '#find';
} elseif ($form === 'verify') {
    $return = '/find-a-counsellor/';
    $anchor = '#verify';
}

// Honeypot: silently accept so bots do not learn anything.
if (!empty($_POST['website'])) {
    back($return, ['sent' => '1'], $anchor);
}

// Time trap: only enforced when JavaScript supplied a timestamp.
$timestamp = $_POST['_ts'] ?? '';
if ($timestamp !== '' && is_numeric($timestamp)) {
    $elapsed = (microtime(true) * 1000) - (float) $timestamp;
    if ($elapsed < MIN_FILL_SECONDS * 1000 || $elapsed > 6 * 3600 * 1000) {
        back($return, ['error' => '4'], $anchor);
    }
}

$name = clean($_POST['name'] ?? '', 100);
$email = clean($_POST['email'] ?? '', 150);
$phone = clean($_POST['phone'] ?? '', 30);
$message = trim(mb_substr($_POST['message'] ?? '', 0, 3000));
$consent = $_POST['consent'] ?? '';

$location = clean($_POST['location'] ?? '', 80);
$lookingFor = clean($_POST['looking_for'] ?? '', 80);
$language = clean($_POST['language'] ?? '', 60);
$counsellor = clean($_POST['counsellor'] ?? '', 120);
$membershipNumber = clean($_POST['membership_number'] ?? '', 40);
$organisation = clean($_POST['organisation'] ?? '', 120);

$topics = [
    'Membership',
    'Training and events',
    'Accreditation or licensure',
    'Finding or verifying a counsellor',
    'Partnership',
    'Something else',
];
$topic = clean($_POST['subject'] ?? 'Website enquiry', 80);
if (!in_array($topic, $topics, true)) {
    $topic = 'Website enquiry';
}

// Form-specific requirements.
$valid = $name !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) && $consent === 'yes';

if ($form === 'contact') {
    $valid = $valid && $message !== '';
} elseif ($form === 'find') {
    $valid = $valid && $location !== '' && $lookingFor !== '';
} elseif ($form === 'verify') {
    $valid = $valid && $counsellor !== '';
}

if (!$valid) {
    back($return, ['error' => '1'], $anchor);
}

if (too_many_links($message)) {
    back($return, ['error' => '5'], $anchor);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (rate_limited($ip)) {
    back($return, ['error' => '3'], $anchor);
}

/* ---------- Compose the email ---------- */

if ($form === 'find') {
    $subjectLine = 'Find a counsellor request';
} elseif ($form === 'verify') {
    $subjectLine = 'Counsellor verification request';
} else {
    $subjectLine = 'Website enquiry: ' . $topic;
}

$fields = [
    'Form' => ucfirst($form),
    'Name' => $name,
    'Email' => $email,
    'Phone' => $phone,
    'Topic' => $topic,
    'Location' => $location,
    'Looking for' => $lookingFor,
    'Preferred language' => $language,
    'Counsellor' => $counsellor,
    'UCA membership number' => $membershipNumber,
    'Organisation' => $organisation,
    'Message' => $message,
    'Consent' => $consent === 'yes' ? 'Yes' : 'No',
    'IP' => $ip,
];

$body = '';
foreach ($fields as $label => $value) {
    if ($value !== '') {
        $body .= $label . ': ' . $value . "\n";
    }
}
$body .= "\nSent from ucaug.org on " . date('c') . "\n";

$headers = [
    'From' => 'UCA website <' . FROM . '>',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
    'MIME-Version' => '1.0',
    'X-Mailer' => 'UCA website',
];

$ok = @mail(
    TO,
    '=?UTF-8?B?' . base64_encode('UCA website: ' . $subjectLine) . '?=',
    $body,
    $headers
);

if (!$ok) {
    error_log('UCA website form: mail() failed for ' . $form . ' from ' . $ip);
}

$result = $ok ? ['sent' => '1'] : ['error' => '2'];
back($return, $result, $anchor);
