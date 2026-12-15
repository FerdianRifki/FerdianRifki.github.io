// Keep the hull, its reflection, and the surface in the same coordinate system.
(()=>{
  const board=document.querySelector('.board');
  const surface=board.querySelector('.surface');
  const ripples=board.querySelector('.ripple');
  const toggle=document.querySelector('#motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const controls=[
    {el:board.querySelector('#usv'),position:.22,direction:1,speed:1},
    {el:board.querySelector('#rov'),position:.76,direction:-1,speed:.64}
  ];
  let width,height,water,frequency,time=0,frame=0,last=0;
  let visible=false,paused=reduced.matches;
  const clamp=(v,low,high)=>Math.max(low,Math.min(v,high));
  const wave=x=>water+Math.sin(x*frequency-time*.91)*4.7+
                    Math.sin(x*frequency*2-time*1.21+1.1)*1.9;

  function paintWater(){
    let path='',traces='';
    // A few points per crest are enough for the shallow, low-amplitude swell.
    for(let x=0;x<width+8;x+=8)path+=(x?'L':'M')+x+' '+wave(x).toFixed(2);
    for(let n=0;n<6;n++){
      const x=((n+.32+Math.sin(time*.43+n)*.15)/6)*width;
      const w=width*(n%2?.087:.055);
      const y=wave(x)+13+n%3*3;
      traces+='M'+x+' '+y+'q'+(w/2)+' '+(3*Math.sin(n+time*.6))+' '+w+' '+(wave(x+w)-wave(x))*.53;
    }
    surface.setAttribute('d',path);
    ripples.setAttribute('d',traces);
  }

  function resize(){
    if(!board.clientWidth)return;
    width=board.clientWidth;
    height=board.clientHeight;
    frequency=2*Math.PI/clamp(width*.36,248,455);
    water=height*.47;
    for(const c of controls){
      c.w=c.el.offsetWidth;
      c.h=c.el.offsetHeight;
      c.range=width+c.w+36;
      if(c.depth)c.depth=limitDepth(c,c.depth);
      c.x=clamp((c.position??.5)*width,c.w/2,width-c.w/2);
    }
    draw(0);
  }

  function draw(dt){
    time+=dt;
    paintWater();
    for(const c of controls){
      if(!c.drag&&!c.focus){
        c.x+=dt*c.direction*c.speed*clamp(width/24,19,56);
        if(c.x>width+c.w/2+18)c.x-=c.range;
        if(c.x<-c.w/2-18)c.x+=c.range;
      }
      c.position=c.x/width;
      const boat=c===controls[0];
      const pitch=boat?Math.atan2(wave(c.x+c.w*.45)-wave(c.x-c.w*.45),c.w*.9):Math.sin(time*.83)*.026;
      const y=boat?wave(c.x)-c.h*.87:height*.79-c.h*.5+Math.sin(time*1.1)*3+(c.depth||0);
      c.el.style.transform='translate3d('+(c.x-c.w/2)+'px,'+y+'px,0) rotate('+pitch+'rad)';
    }
  }

  function tick(now){
    frame=0;
    const dt=last?Math.min(.06,(now-last)/1000):0;
    last=now;
    draw(dt);
    frame=requestAnimationFrame(tick);
  }
  function play(){
    const running=visible&&!paused&&!document.hidden&&!document.querySelector('dialog').open;
    if(!running){
      cancelAnimationFrame(frame);
      frame=last=0;
    }else if(!frame)frame=requestAnimationFrame(tick);
    const en=document.documentElement.lang==='en';
    toggle.title=paused?(en?'Play animation':'Putar animasi'):(en?'Pause animation':'Jeda animasi');
    toggle.setAttribute('aria-label',toggle.title);
    toggle.classList.toggle('play',paused);
  }
  function limitDepth(c,depth){
    return clamp(depth,c.h/2-height*.32+12,height*.21-c.h/2-5);
  }
  function move(c,x,depth){
    c.x=clamp(x,c.w/2+3,width-c.w/2-3);
    if(c===controls[1])c.depth=limitDepth(c,depth);
    draw(0);
  }

  controls.forEach((c,i)=>{
    const el=c.el;
    el.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      c.moved=false;
      c.drag={x:e.clientX,y:e.clientY,left:c.x,depth:c.depth||0};
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove',e=>{
      if(!c.drag||!el.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-c.drag.x,dy=e.clientY-c.drag.y;
      if(Math.hypot(dx,dy)>5)c.moved=true;
      if(c.moved)move(c,c.drag.left+dx,c.drag.depth+dy);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      el.addEventListener(event,()=>c.drag=null);
    }
    el.addEventListener('click',e=>{if(!e.detail||!c.moved)openProject(i)});
    el.addEventListener('focus',()=>{
      c.focus=el.matches(':focus-visible');
      if(c.focus)move(c,c.x,c.depth||0);
    });
    el.addEventListener('blur',()=>c.focus=false);
    el.addEventListener('keydown',e=>{
      const delta={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-9],ArrowDown:[0,9]}[e.key];
      if(!delta)return;
      e.preventDefault();
      c.focus=true;
      move(c,c.x+delta[0],(c.depth||0)+delta[1]);
    });
  });
  toggle.onclick=()=>{
    paused=!paused;
    if(paused)for(const c of controls)move(c,c.x,c.depth||0);
    play();
  };
  reduced.addEventListener('change',()=>{paused=reduced.matches;play()});
  document.addEventListener('visibilitychange',play);
  document.addEventListener('languagechange',play);
  new MutationObserver(play).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  new ResizeObserver(resize).observe(board);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(board);
  resize();
  play();
})();
