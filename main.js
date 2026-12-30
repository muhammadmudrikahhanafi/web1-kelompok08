document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.querySelector('#nama').value.trim();
      const notice = document.querySelector('#formNotice');
      notice.textContent = `Terima kasih, ${name}. Pesan kamu berhasil dicatat (simulasi).`;
      notice.hidden = false;
      form.reset();
    });
  }

  const year = document.querySelectorAll('[data-year]');
  year.forEach((element) => { element.textContent = new Date().getFullYear(); });

  const ruleButton = document.querySelector('#toggleRules');
  const rules = [...document.querySelectorAll('#aturan-tinggal details')];
  if (ruleButton && rules.length) {
    const syncButton = () => {
      const allOpen = rules.every((rule) => rule.open);
      ruleButton.textContent = allOpen ? 'Tutup semua aturan' : 'Buka semua aturan';
      ruleButton.setAttribute('aria-expanded', String(allOpen));
    };
    ruleButton.addEventListener('click', () => {
      const shouldOpen = !rules.every((rule) => rule.open);
      rules.forEach((rule) => { rule.open = shouldOpen; });
      syncButton();
    });
    rules.forEach((rule) => rule.addEventListener('toggle', syncButton));
    syncButton();
  }
});
