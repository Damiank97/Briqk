(() => {
  const form = document.querySelector('form[data-offer="quickscan"]');
  if (!form || typeof fetch !== 'function') return;
  const status = document.getElementById('scan-status');
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Je aanvraag wordt verstuurd…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Aanvraag niet verstuurd');
      window.location.assign('/bedankt?offer=quickscan&form_location=%2Fgratis-quickscan');
    } catch {
      status.textContent = 'Versturen lukt nu niet. Probeer het opnieuw of mail info@briqk.nl.';
      submit.disabled = false;
    }
  });
})();
