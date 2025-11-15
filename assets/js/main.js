// Main JS: dark/light toggle, comic reader navigation, keyboard controls, small animations
(function(){
  // Dark/light toggle
  const body = document.body;
  function setMode(mode){
    if(mode === 'light') body.classList.add('light');
    else body.classList.remove('light');
    localStorage.setItem('site-mode', mode);
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    const saved = localStorage.getItem('site-mode') || 'dark';
    setMode(saved);
    // toggle button
    const tgl = document.getElementById('mode-toggle');
    if(tgl) tgl.addEventListener('click', ()=>{
      const next = body.classList.contains('light') ? 'dark' : 'light';
      setMode(next);
    });
    // comic reader behaviour
    const nextBtn = document.getElementById('comic-next');
    const prevBtn = document.getElementById('comic-prev');
    const images = document.querySelectorAll('.comic-page');
    let current = 0;
    function show(idx){
      images.forEach((img,i)=> img.style.display = (i===idx)?'block':'none');
      if(prevBtn) prevBtn.disabled = idx===0;
      if(nextBtn) nextBtn.disabled = idx===images.length-1;
      // update URL hash
      history.replaceState(null,null,'#page-'+(idx+1));
    }
    if(images.length){
      // init current from hash
      const hash = location.hash.match(/#page-(\d+)/);
      if(hash) current = Math.max(0, Math.min(images.length-1, parseInt(hash[1],10)-1));
      show(current);
    }
    if(nextBtn){
      nextBtn.addEventListener('click', ()=>{ if(current < images.length-1){ current++; show(current); } });
    }
    if(prevBtn){
      prevBtn.addEventListener('click', ()=>{ if(current > 0){ current--; show(current); } });
    }
    // keyboard controls
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowRight') { if(current < images.length-1){ current++; show(current); } }
      if(e.key === 'ArrowLeft')  { if(current > 0){ current--; show(current); } }
    });
    // click on image to advance
    images.forEach((img)=> img.addEventListener('click', ()=>{
      if(current < images.length-1){ current++; show(current); }
    }));
  });
})();
