
(async function(){
 const url=window.SUPABASE_URL, key=window.SUPABASE_ANON_KEY;
 if(!url||!key||url.includes('YOUR_')||!window.supabase)return;
 try{
  const client=window.supabase.createClient(url,key);
  const {data,error}=await client.from('portfolio_content').select('content').eq('id',1).maybeSingle();
  if(error||!data?.content)return; const c=data.content;
  const set=(selector,value)=>{if(value!==undefined&&value!==null){const el=document.querySelector(selector);if(el)el.textContent=value;}};
  set('.hero-kicker',c.heroKicker); set('.hero-copy h1',c.heroTitle); set('.hero-desc',c.heroDescription);
  set('#about .section-head h2',c.aboutTitle);
  if(c.email){const a=document.querySelector('#contact a[href^="mailto:"]');if(a){a.href='mailto:'+c.email;a.lastChild.textContent=' '+c.email;}}
  if(c.phone){const a=document.querySelector('#contact a[href^="tel:"]');if(a){a.href='tel:'+c.phone.replace(/[^+0-9]/g,'');a.lastChild.textContent=' '+c.phone;}}
  if(Array.isArray(c.projects)&&c.projects.length){const grid=document.getElementById('projectGrid');if(grid){grid.innerHTML=c.projects.map((p,i)=>`<article class="project reveal visible" tabindex="0" role="button" data-managed-project="${i}"><div class="project-media"><img src="${esc(p.cover||'')}" alt="${esc(p.title||'Project')}" loading="lazy"><span class="project-featured">${p.featured?'Selected Work':'Project'}</span><span class="project-counter">${String(i+1).padStart(2,'0')} / ${String(c.projects.length).padStart(2,'0')}</span></div><div class="project-overlay"><div class="project-copy"><span class="project-category">${esc(p.category||'Design')}</span><h3>${esc(p.title||'Untitled')}</h3><p>${esc(p.description||'')}</p></div></div></article>`).join('');grid.querySelectorAll('[data-managed-project]').forEach(card=>{const p=c.projects[+card.dataset.managedProject];const open=()=>{const modal=document.getElementById('projectModal');if(!modal)return;document.getElementById('projectModalImage').src=p.cover||'';document.getElementById('projectModalTitle').textContent=p.title||'';document.getElementById('projectModalCategory').textContent=p.category||'';document.getElementById('projectModalDescription').textContent=p.description||'';document.getElementById('projectModalCount').textContent='Project '+( +card.dataset.managedProject+1);modal.classList.add('open');modal.setAttribute('aria-hidden','false');};card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});}}
  if(Array.isArray(c.services)&&c.services.length){const grid=document.querySelector('#services .service-grid');if(grid)grid.innerHTML=c.services.map(s=>`<div class="service reveal visible"><i class="${esc(s.icon||'fa-solid fa-star')}"></i><h3>${esc(s.title||'Service')}</h3><p>${esc(s.description||'')}</p></div>`).join('');}
  if(Array.isArray(c.skills)&&c.skills.length){const grid=document.querySelector('#skills .skill-grid');if(grid)grid.innerHTML=c.skills.map(s=>`<div class="skill reveal visible"><i class="${esc(s.icon||'fa-solid fa-pen-nib')}"></i><h3>${esc(s.title||s)}</h3></div>`).join('');}
  if(c.accentColor)document.documentElement.style.setProperty('--blue',c.accentColor);
 }catch(e){console.warn('Portfolio CMS: using built-in content.',e);}
 function esc(v){return String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
})();
