
document.addEventListener('DOMContentLoaded', ()=>{
  const b = document.querySelector('.hamburger');
  const m = document.querySelector('.mobile-nav');
  if(b && m){ b.addEventListener('click', ()=> m.classList.toggle('open')); }

  // Soft anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href');
      if(id.length>1){
        const el = document.querySelector(id);
        if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
      }
    })
  });
});
