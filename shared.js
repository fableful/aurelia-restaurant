/* ============================================
   AURELIA — Master Script v3 MAX
   Lenis smooth scroll + GSAP orchestration
   ============================================ */

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============ LENIS SMOOTH SCROLL ============ */
let lenis = null;
if (typeof Lenis !== 'undefined' && !reduce) {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
}

/* ============ CUSTOM CURSOR ============ */
if(window.matchMedia('(min-width: 901px)').matches){
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if(dot && ring){
    let mx=0, my=0, rx=0, ry=0;
    window.addEventListener('mousemove', (e)=>{
      mx=e.clientX; my=e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    });
    function anim(){
      rx += (mx-rx)*0.18;
      ry += (my-ry)*0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(anim);
    }
    anim();
    const targets = 'a, button, input, textarea, .dish-card, .article, .cal-day, .time-slot, .party-btn, .gallery-item, [data-cursor-hover]';
    document.addEventListener('mouseover', (e)=>{
      if(e.target.closest(targets)) ring.classList.add('hovered');
    });
    document.addEventListener('mouseout', (e)=>{
      if(e.target.closest(targets)) ring.classList.remove('hovered');
    });
  }
}

/* ============ LOADER ============ */
const loader = document.getElementById('loader');
function hideLoader(){
  if(!loader) return;
  gsap.to(loader, {
    opacity:0, duration:0.8, delay:0.3,
    onComplete:()=>{
      loader.classList.add('hidden');
      runHeroAnim();
    }
  });
}
if(loader){
  const letters = loader.querySelectorAll('.letter');
  const bar = document.getElementById('loader-bar');
  const count = document.getElementById('loader-count');
  const internal = document.body.dataset.page === 'internal';
  const barDur = internal ? 1.2 : 2.2;
  const tl = gsap.timeline({ onComplete:hideLoader });
  tl.to(letters, { opacity:1, y:0, duration:0.55, ease:'power3.out', stagger:0.06 });
  tl.to(bar, { width:'100%', duration:barDur, ease:'power2.inOut' }, 0.3);
  if(count){
    tl.to({ v: 0 }, {
      v: 100,
      duration: barDur,
      ease: 'power2.inOut',
      onUpdate: function(){ count.textContent = Math.round(this.targets()[0].v); }
    }, 0.3);
  }
} else {
  runHeroAnim();
}

setTimeout(()=>{
  const l = document.getElementById('loader');
  if(l && !l.classList.contains('hidden')){
    l.classList.add('hidden');
    runHeroAnim();
  }
}, 8000);

/* ============ NAV ============ */
const nav = document.getElementById('nav');
if(nav){
  ScrollTrigger.create({
    start: 80,
    onEnter: ()=> nav.classList.add('scrolled'),
    onLeaveBack: ()=> nav.classList.remove('scrolled')
  });
}

/* ============ HERO ANIM ============ */
function runHeroAnim(){
  document.querySelectorAll('.reveal-word').forEach((el, i)=>{
    setTimeout(()=> el.classList.add('in'), i * 120);
  });
  gsap.fromTo('.hero-fade',
    { opacity:0, y:24 },
    { opacity:1, y:0, duration:1.1, delay:0.7, stagger:0.15, ease:'power3.out' }
  );
}
gsap.set('.hero-fade', { opacity:0, y:24 });

/* ============ SCROLL REVEAL ============ */
document.querySelectorAll('.reveal').forEach(el=>{
  ScrollTrigger.create({
    trigger:el, start:'top 88%',
    onEnter:()=> el.classList.add('in')
  });
});
document.querySelectorAll('.clip-reveal').forEach(el=>{
  ScrollTrigger.create({
    trigger:el, start:'top 88%',
    onEnter:()=> el.classList.add('in')
  });
});
document.querySelectorAll('.divider').forEach(el=>{
  ScrollTrigger.create({
    trigger:el, start:'top 92%',
    onEnter:()=> el.classList.add('in')
  });
});

/* ============ PARALLAX IMAGES ============ */
if(!reduce){
  document.querySelectorAll('[data-parallax]').forEach(el=>{
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    gsap.to(el, {
      yPercent: -speed * 50,
      ease:'none',
      scrollTrigger:{
        trigger: el.parentElement,
        start:'top bottom',
        end:'bottom top',
        scrub: true
      }
    });
  });
}

/* ============ MAGNETIC BUTTONS ============ */
if(window.matchMedia('(min-width: 901px)').matches && !reduce){
  document.querySelectorAll('[data-magnetic]').forEach(el=>{
    const strength = parseFloat(el.dataset.magnetic) || 0.3;
    el.addEventListener('mousemove', (e)=>{
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      gsap.to(el, { x: x*strength, y: y*strength, duration:0.4, ease:'power2.out' });
    });
    el.addEventListener('mouseleave', ()=>{
      gsap.to(el, { x:0, y:0, duration:0.5, ease:'elastic.out(1, 0.5)' });
    });
  });
}

/* ============ MOBILE DRAWER ============ */
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('mobile-drawer');
const drawerClose = document.getElementById('drawer-close');
if(hamburger && drawer){
  hamburger.addEventListener('click', ()=> {
    drawer.classList.add('open');
    if(lenis) lenis.stop();
  });
  const closeDrawer = ()=>{
    drawer.classList.remove('open');
    if(lenis) lenis.start();
  };
  if(drawerClose) drawerClose.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', closeDrawer);
  });
}

/* ============ ACCORDION ============ */
document.querySelectorAll('.accordion-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    btn.closest('.accordion-item').classList.toggle('open');
  });
});

/* ============ RESERVATION ============ */
document.querySelectorAll('[data-time]').forEach(el=>{
  el.addEventListener('click', ()=>{
    el.parentElement.querySelectorAll('[data-time]').forEach(x=>x.classList.remove('selected'));
    el.classList.add('selected');
    const t = el.dataset.time;
    const s = document.getElementById('sum-time'); if(s) s.textContent = t;
  });
});
document.querySelectorAll('[data-party]').forEach(el=>{
  el.addEventListener('click', ()=>{
    el.parentElement.querySelectorAll('[data-party]').forEach(x=>x.classList.remove('selected'));
    el.classList.add('selected');
    const p = parseInt(el.dataset.party);
    const s = document.getElementById('sum-party'); if(s) s.textContent = p === 1 ? '1 guest' : p+' guests';
    const sub = document.getElementById('sum-subtotal'); if(sub) sub.textContent = '€'+(285*p);
    const dep = document.getElementById('sum-deposit'); if(dep) dep.textContent = '€'+(100*p);
  });
});
document.querySelectorAll('[data-dietary]').forEach(el=>{
  el.addEventListener('click', ()=> el.classList.toggle('selected'));
});
document.querySelectorAll('[data-pay]').forEach(el=>{
  el.addEventListener('click', ()=>{
    el.parentElement.querySelectorAll('[data-pay]').forEach(x=>x.classList.remove('selected'));
    el.classList.add('selected');
  });
});

/* Build calendar */
(function(){
  const grid = document.getElementById('cal-grid');
  if(!grid) return;
  const monthStart = 2;
  const days = 31;
  const today = 10;
  const unavail = [1,2,3,4,5,6,7,8,9, 12,13, 19,20, 26,27];
  for(let i=0;i<monthStart;i++){
    const c = document.createElement('div'); c.className='cal-day disabled'; grid.appendChild(c);
  }
  for(let d=1;d<=days;d++){
    const c = document.createElement('div'); c.className='cal-day';
    if(unavail.includes(d) || d<today) c.classList.add('disabled');
    if(d===18) c.classList.add('selected');
    const seats = !c.classList.contains('disabled') ? Math.floor(Math.random()*8)+1+' SEATS' : '';
    c.innerHTML = `${d}<span class="seat-mini">${seats}</span>`;
    if(!c.classList.contains('disabled')){
      c.addEventListener('click', ()=>{
        grid.querySelectorAll('.cal-day.selected').forEach(x=>x.classList.remove('selected'));
        c.classList.add('selected');
        const dateStr = new Date(2026, 6, d).toLocaleDateString('en-US',{weekday:'long', month:'long', day:'numeric'});
        const s = document.getElementById('sum-date'); if(s) s.textContent = dateStr;
      });
    }
    grid.appendChild(c);
  }
})();

/* ============ JOURNAL FILTER ============ */
document.querySelectorAll('.cat-pill').forEach(pill=>{
  pill.addEventListener('click', ()=>{
    document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active'));
    pill.classList.add('active');
    const cat = pill.dataset.cat;
    document.querySelectorAll('.article').forEach(card=>{
      if(cat==='all' || card.dataset.cat===cat){
        card.style.display='';
        gsap.fromTo(card, {opacity:0, y:20}, {opacity:1, y:0, duration:0.5});
      } else card.style.display='none';
    });
  });
});

/* ============ FORMS ============ */
document.querySelectorAll('form').forEach(f=>{
  f.addEventListener('submit', (e)=>{
    e.preventDefault();
    const b = f.querySelector('button[type="submit"]');
    if(b){
      const o = b.textContent;
      b.textContent = '✓ Received — Thank You';
      b.disabled = true;
      setTimeout(()=>{ b.textContent = o; b.disabled = false; f.reset(); }, 3500);
    }
  });
});

/* ============ PAGE TRANSITIONS ============ */
document.querySelectorAll('a[href$=".html"]').forEach(link=>{
  link.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href && !href.startsWith('http') && this.target !== '_blank'){
      e.preventDefault();
      document.body.style.transition = 'opacity .4s ease';
      document.body.style.opacity = '0';
      setTimeout(()=>{ window.location.href = href; }, 400);
    }
  });
});
