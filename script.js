(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const all = sel => document.querySelectorAll(sel);
  const config = window.AGOCUE || {};
  const icon = (id, css='') => '<svg class="'+css+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (config.supportEmail) all('[data-support]').forEach(a => {
    a.href = 'mailto:' + config.supportEmail;
    a.textContent = config.supportEmail;
  });
  if (/^https:\/\/apps\.apple\.com\/.*id\d+/.test(config.appStoreURL)) {
    $('.soon').innerHTML = icon('apple') + ' Available on the App Store';
    $('.availability').textContent = 'Available on the App Store';
    all('[data-store]').forEach(a => {
      a.href = config.appStoreURL;
      a.classList.add('live');
      a.innerHTML = a.classList.contains('get') ? 'Get AgoCue ' + icon('arrow','up') :
        icon('apple') + '<span><small>Download on the</small>App Store</span>';
    });
  }
  const nav = $('#nav'), toggle = $('#menu');
  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  toggle.onclick = () => menu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!toggle.contains(e.target)) menu(false); });
  document.addEventListener('focusin', e => { if (!e.target.closest('header')) menu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {menu(false); toggle.focus();}
  });

  // Example entries are kept only in the current page.
  const entries = [
    ['Water plants','10 days ago','plant'],
    ['Call Mom','3 days ago','call'],
    ['Change oil','4 months ago','car']
  ];
  const rows = $('#rows'), status = $('#status');
  const prompt = status.textContent;
  entries.forEach(([title,last,art]) => {
    const row = document.createElement('div');
    row.className='row';
    row.innerHTML = '<img loading="lazy" src="assets/art/'+art+'.webp" alt=""><div><strong>'+title+'</strong><small>'+last+'</small></div><button>Log</button>';
    const button = row.querySelector('button');
    function record(done) {
      button.textContent = done ? 'Undo' : 'Log';
      button.setAttribute('aria-label', button.textContent + ' ' + title);
      button.setAttribute('aria-pressed',String(done));
      row.querySelector('small').textContent = done ? 'Just now' : last;
    }
    button.onclick = () => {
      const done = button.getAttribute('aria-pressed') !== 'true';
      record(done);
      status.textContent = done ? 'Logged “'+title+'” just now.' : 'Undid “'+title+'”.';
    };
    record(false);
    rows.append(row);
  });
  $('#reset').onclick = () => {
    rows.querySelectorAll('[aria-pressed="true"]').forEach(button => button.click());
    status.textContent = prompt;
  };

  const names = {iphone:'iPhone', duo:'iPhone Duo', ipad:'iPad Pro', watch:'Apple Watch'};
  const screens = {
    iphone:['Now','Log activity','New tracker','Starter packs','Timeline','Insights','Privacy','Home Screen widgets','Quick access widgets','Smart Scan'],
    duo:['Live timers','Upcoming','Log activity','New tracker','Starter packs','Timeline','Insights','Privacy','Export options','Home Screen widgets'],
    ipad:['Now','Log activity','New tracker','Starter packs','Timeline','Insights','Settings','Home Screen widgets'],
    watch:['Active timers','Trackers','Laundry countdown','Smart Stack']
  };
  const shared = ['AgoCue','Quick log','Timeline','Home Screen','Starter packs','Custom trackers','Insights','Live timers'];
  const posters = {
    iphone:[...shared,'Widgets','Privacy','Smart Scan','Cover'],
    duo:[...shared,'Reminders','Privacy','Export','Cover'],
    ipad:[...shared,'Reminders','Privacy','History','Cover'],
    watch:['AgoCue','Trackers','Timers','Laundry','Smart Stack','Cover']
  };
  const gallery = $('#gallery'), collection = $('#collection'), back=$('#back'), forward=$('#forward');
  let device = 'iphone';
  function images(key,group) {
    const promo = group === 'poster';
    return (promo ? posters : screens)[key].map((title,i) => ({
      title, alt:names[key]+' · '+title,
      src:'assets/'+key+'/'+(promo?'poster-':'')+(i+1)+'.webp'
    }));
  }
  function controls() {
    back.disabled = gallery.scrollLeft <= 2;
    forward.disabled = gallery.scrollWidth - gallery.scrollLeft <= gallery.clientWidth + 2;
  }
  function page(direction) {
    const step = gallery.children[1].getBoundingClientRect().left - gallery.children[0].getBoundingClientRect().left;
    const count = Math.max(1,Math.floor((gallery.clientWidth+parseFloat(getComputedStyle(gallery).columnGap)+2)/step));
    gallery.scrollBy({left:step*direction*count,behavior:reduced.matches?'auto':'smooth'});
  }
  function render() {
    gallery.dataset.kind = device;
    gallery.style.setProperty('--ratio', {iphone:'942 / 2048',duo:'1398 / 2034',ipad:'3 / 4',watch:'416 / 496'}[device]);
    const set = images(device,collection.value);
    const items = set.map((item,i) => {
      const b = document.createElement('button');
      b.className='shot';
      b.innerHTML = '<img loading="lazy" alt="" src="'+item.src+'"><span>'+item.title+icon('arrow','up')+'</span>';
      b.setAttribute('aria-label','Enlarge '+item.alt);
      b.onclick = () => open(set,i);
      return b;
    });
    gallery.replaceChildren(...items);
    gallery.scrollLeft=0;
    requestAnimationFrame(controls);
  }
  all('[data-device]').forEach(button => button.onclick = () => {
    device=button.dataset.device;
    all('[data-device]').forEach(other => other.setAttribute('aria-pressed',String(other===button)));
    render();
  });
  collection.onchange = render;
  gallery.addEventListener('scroll',controls,{passive:true});
  window.addEventListener('resize',controls);
  back.onclick = () => page(-1);
  forward.onclick = () => page(1);
  render();

  const viewer=$('#viewer'), full=$('#full'), detail=$('.detail');
  let current=[], position=0, touch;
  function zoom(big) {
    detail.classList.toggle('big',big);
    $('#zoom').textContent=big?'Zoom out':'Zoom in';
    if (big) detail.scrollLeft=(detail.scrollWidth-detail.clientWidth)/2;
    else detail.scrollTo(0,0);
  }
  function show(n) {
    zoom(false);
    position=(n+current.length)%current.length;
    const image=current[position];
    full.src=image.src;
    full.alt=image.alt;
    $('#caption').textContent=image.alt+'  ('+(position+1)+'/'+current.length+')';
  }
  function open(set,index) {
    current=set;
    show(index);
    viewer.showModal();
  }
  all('[data-view]').forEach(button => button.onclick=()=>{
    const [key,n]=button.dataset.view.split(':');
    open(images(key,'app'),Number(n)-1);
  });
  $('#close').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer || e.target===detail) viewer.close();};
  $('#newer').onclick=()=>show(position+1);
  $('#older').onclick=()=>show(position-1);
  full.onclick=$('#zoom').onclick=()=>zoom(!detail.classList.contains('big'));
  viewer.onkeydown=e=>{
    if (e.key==='ArrowRight') show(position+1);
    if (e.key==='ArrowLeft') show(position-1);
  };
  detail.addEventListener('touchstart',e=>{
    touch=e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  detail.addEventListener('touchend',e=>{
    if(!touch || detail.classList.contains('big'))return;
    const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5)show(position+(dx<0?1:-1));
    touch=null;
  },{passive:true});
  function revealExport(){if(location.hash==='#export')$('#export').open=true;}
  window.addEventListener('hashchange',revealExport);
  $('a[href="#export"]').onclick=()=>$('#export').open=true;
  revealExport();
})();
