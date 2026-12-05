const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Add a timestamp so the server can reject submissions that arrive impossibly fast.
document.querySelectorAll<HTMLFormElement>('form[data-protected]').forEach((form) => {
  const timestamp = form.querySelector<HTMLInputElement>('input[name="_ts"]');
  if (timestamp) timestamp.value = String(Date.now());

  form.addEventListener('submit', () => {
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!button || button.dataset.submitting === 'true') return;
    button.dataset.submitting = 'true';
    button.disabled = true;
    button.innerHTML = 'Sending…';
  });
});

// Show the result of a PHP redirect without needing a templating layer.
const status = document.querySelector<HTMLElement>('[data-form-status]');

if (status) {
  const params = new URLSearchParams(window.location.search);
  const kind = params.get('sent') === '1' ? 'ok' : params.get('error') ? 'error' : null;
  const code = params.get('error') ?? '';

  const errorMessages: Record<string, string> = {
    '1': 'Please complete the required fields and try again.',
    '2': 'Your message could not be sent. Please try again, or email us directly.',
    '3': 'Too many messages have been sent from this connection. Please try again later, or email us directly.',
    '4': 'That form took too long to send. Please refresh the page and try again.',
    '5': 'Your message looks like it contains too many links. Please shorten it and try again.',
  };

  if (kind) {
    status.hidden = false;
    status.className =
      kind === 'ok'
        ? 'form-status form-status--ok'
        : 'form-status form-status--error';
    status.textContent =
      kind === 'ok'
        ? status.dataset.success || 'Thank you. Your message has been sent.'
        : errorMessages[code] ||
          status.dataset.error ||
          'Your message could not be sent. Please try again, or email us directly.';

    if (!prefersReducedMotion) {
      status.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

export {};
