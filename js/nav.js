const btn = document.getElementById('btn-menu');
const nav = document.getElementById('main-nav');
if(btn && nav){
  btn.addEventListener('click', () => {
    const open = nav.hasAttribute('hidden');
    if(open){
      nav.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      nav.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}
