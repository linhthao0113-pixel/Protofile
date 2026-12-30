const items = document.querySelectorAll('[data-vi]');
items.forEach(e => e.dataset.en = e.textContent);
const buttons = document.querySelectorAll('[data-lang]');
buttons.forEach(b => b.onclick = () => {
  const lang = b.dataset.lang;
  items.forEach(e => e.textContent = e.dataset[lang]);
  buttons.forEach(x => x.classList.toggle('on', x === b));
  document.documentElement.lang = lang;
  document.getElementById('cvbtn').href = 'cv-' + lang + '.pdf';
});

const info = {
  email: 'phamlethaolinh23@gmail.com',
  phone: '0981696206',
  github: 'https://github.com/linhthao0113-pixel',
  neustore: '',
  portfolio: ''
};
document.querySelectorAll('.link').forEach(e => {
  const k = e.dataset.key, v = info[k];
  if (!v) { e.parentElement.hidden = true; return; }
  const a = document.createElement('a');
  a.href = k === 'email' ? 'mailto:' + v : k === 'phone' ? 'tel:' + v : v;
  a.textContent = v;
  e.replaceChildren(a);
});

function route() {
  const id = location.hash.slice(1);
  const page = document.querySelector('.page[id="' + id + '"]');
  document.querySelectorAll('header, main > section').forEach(e => {
    e.hidden = page ? e !== page : e.classList.contains('page');
  });
  if (page) scrollTo(0, 0);
  else if (id) document.getElementById(id)?.scrollIntoView();
}
addEventListener('hashchange', route);
route();
