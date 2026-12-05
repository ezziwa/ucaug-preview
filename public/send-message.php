<?php
// Receives the contact form on ucaug.org and emails it to UCA.
// Requires PHP mail() to work on the server (it normally does on CWP/Postfix).
const TO = 'counsellingassn@gmail.com';
const FROM = 'noreply@ucaug.org';   // must be an address on your own domain

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact/'); exit; }

// Honeypot: bots fill this hidden field
if (!empty($_POST['website'])) { header('Location: /contact/?sent=1'); exit; }

function clean(string $v, int $max): string {
    $v = trim(str_replace(["\r", "\n"], ' ', $v));
    return mb_substr($v, 0, $max);
}
$name    = clean($_POST['name'] ?? '', 100);
$email   = clean($_POST['email'] ?? '', 150);
$phone   = clean($_POST['phone'] ?? '', 30);
$subject = clean($_POST['subject'] ?? 'Website enquiry', 80);
$message = trim(mb_substr($_POST['message'] ?? '', 0, 3000));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: /contact/?error=1'); exit;
}

$body = "Name: $name\nEmail: $email\nPhone: $phone\nTopic: $subject\n\n$message\n";
$headers = [
    'From' => 'UCA website <' . FROM . '>',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
];
$ok = mail(TO, '=?UTF-8?B?' . base64_encode("UCA website: $subject") . '?=', $body, $headers);

header('Location: /contact/?' . ($ok ? 'sent=1' : 'error=2'));
exit;
