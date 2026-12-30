// The photo caption opens above the image on wide screens and below it on phones.
const birthdays = document.querySelector('.birthday-log');
document.addEventListener('click', event => {
  if (birthdays?.open && !birthdays.contains(event.target)) birthdays.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && birthdays?.open) {
    birthdays.open = false;
    birthdays.querySelector('summary').focus();
  }
});

// Every paper and citation is available without JavaScript.
(() => {
  const list = document.querySelector('#publications');
  const input = list.querySelector('input');
  const status = list.querySelector('.results');
  const groups = Array.from(list.querySelectorAll('.paper-group'));
  const normalize = s => s.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o')
    .replace(/[’']/g, '').replace(/[–—-]/g, ' ');
  const papers = Array.from(list.querySelectorAll('li'), row => ({
    row, text: normalize(row.textContent)
  }));

  function filterPapers() {
    const terms = normalize(input.value.trim()).split(/\s+/);
    let count = 0;
    for (const {row, text} of papers) {
      row.hidden = !terms.every(term => text.includes(term));
      if (!row.hidden) count++;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('li:not([hidden])');
    }
    status.textContent = !input.value.trim() ? '' : count === 0
      ? 'No papers found. Try another title, author or arXiv number.'
      : count + (count === 1 ? ' paper found' : ' papers found');
  }

  input.parentElement.hidden = false;
  input.addEventListener('input', filterPapers);
  window.addEventListener('pageshow', filterPapers);

  if (!navigator.clipboard?.writeText) return;
  for (const button of list.querySelectorAll('.reference button')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const code = button.parentElement.querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        window.getSelection().selectAllChildren(code);
        button.textContent = 'Select & copy';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    });
  }
})();
