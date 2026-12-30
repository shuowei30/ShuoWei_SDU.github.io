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
