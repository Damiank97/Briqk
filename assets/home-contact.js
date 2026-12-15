(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const help = document.getElementById('formHulp');
  const planField = document.getElementById('formPakket');
  const planNote = document.getElementById('formPakketNotitie');
  const status = document.getElementById('contact-status');
  const submit = form.querySelector('button[type="submit"]');
  const params = new URLSearchParams(location.search);
  const plans = new Map([['basis', 'Basis'], ['zorg', 'Zorg'], ['groei', 'Groei']]);

  function applyPlan(slug) {
    const name = plans.get(slug);
    if (name) help.value = 'Beheerpakket';
    planField.value = name ? slug : '';
    planNote.textContent = name ? 'Gekozen pakket: ' + name + '. Dit is geen bestelling.' : '';
    planNote.hidden = !name;
  }

  applyPlan(params.get('pakket'));
  help.addEventListener('change', () => {
    if (help.value !== 'Beheerpakket') applyPlan('');
  });

  if (typeof fetch !== 'function' || !window.BriqkAnalytics?.prepareFormRedirect) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.hidden = false;
    status.textContent = 'Je aanvraag wordt verstuurd…';

    try {
      const completion = window.BriqkAnalytics.prepareFormRedirect(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Aanvraag niet verstuurd');
      location.assign(completion.pathname + completion.search);
    } catch {
      status.textContent = 'Versturen lukt nu niet. Probeer het opnieuw of mail info@briqk.nl.';
      submit.disabled = false;
    }
  });
})();
