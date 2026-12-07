(function(){
 const KEY='claude-study-reading-theme';
 let chosen='light';
 try {const v=localStorage.getItem(KEY);if(v==='light'||v==='dark')chosen=v}catch{}
 document.documentElement.dataset.theme=chosen;
 function mount(){
   const row=document.createElement('div');row.className='theme-control';row.setAttribute('role','group');row.setAttribute('aria-label','Tema de lectura');
   const caption=document.createElement('span');caption.className='muted';caption.textContent='Lectura';row.append(caption);
   for(const [theme,label] of [['light','Claro · papel'],['dark','Oscuro · noche']]){
     const b=document.createElement('button');b.type='button';b.dataset.readingTheme=theme;b.textContent=label;row.append(b);
     b.addEventListener('click',()=>{chosen=theme;document.documentElement.dataset.theme=theme;try{localStorage.setItem(KEY,theme)}catch{}sync()});
   }
   function sync(){row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.readingTheme===chosen)))}
   document.querySelector('header').prepend(row);sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
