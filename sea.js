// Animated side view. Positions are normalized so a resize preserves a manual drag.
(()=>{
  const board=document.querySelector('.board');
  const toggle=document.querySelector('#motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const surface=board.querySelector('.surface'), ocean=board.querySelector('.ocean');
  const swell=board.querySelector('.swell'), ripple=board.querySelector('.ripple');
  const craft=[
    {el:board.querySelector('#usv'),label:board.querySelector('.top'),anchor:.305,depth:0,phase:0},
    {el:board.querySelector('#rov'),label:board.querySelector('.bottom'),anchor:.69,depth:.717,phase:1.2}
  ];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
  let w,h,time=0,last=0,frame=0;
  let paused=reduced.matches,visible=false;
  const water=(x,delay=0)=>h*(.431+Math.sin(x/w*9.1-time*.78+delay)*.012+
    Math.sin(x/w*17.2-time*1.05+delay)*.004);
  function paintWater(){
    let path='',back='',streaks='';
    for(let i=0;i<=90;i++){
      const x=w*i/90;
      const point=(i?'L':'M')+x.toFixed(2)+' ';
      path+=point+water(x).toFixed(2);
      back+=point+(water(x,1.4)-h*.012).toFixed(2);
    }
    for(let i=0;i<5;i++){
      const x=w*(.03+.207*i+Math.sin(time*.52+i)*.018);
      const y=water(x)+h*(.035+i%2*.035);
      const length=w*(i%2 ? .106 : .067);
      streaks+='M'+x+' '+y+'q'+(length*.55)+' '+(Math.sin(i+time*.61)*2)+' '+length+' '+(water(x+length)-water(x))*.58;
    }
    surface.setAttribute('d',path);
    ocean.setAttribute('d',path+'V'+h+'H0Z');
    swell.setAttribute('d',back);
    ripple.setAttribute('d',streaks);
  }
  // Each vehicle stays in view. Dragging establishes a new resting position.
  function draw(){
    if(!w||!h)return;
    paintWater();
    for(const c of craft){
      const boat=c===craft[0];
      const drift=Math.sin(time*(boat ? .41 : .35)+c.phase)*.045;
      c.x=clamp(c.anchor+(c.drag||c.focus?0:drift-c.offset),c.width/2/w+.03,.97-c.width/2/w);
      const x=c.x*w;
      const y=boat?water(x)-c.height*.865:h*c.depth-c.height*.5+Math.sin(time*.94)*h*.012;
      const pitch=boat?Math.atan2(water(x+c.width*.44)-water(x-c.width*.44),c.width*.88):Math.sin(time*.71)*.025;
      c.el.style.transform='translate3d('+(x-c.width/2)+'px,'+y+'px,0) rotate('+pitch+'rad)';
      // Move the caption to the free side as the vehicle crosses the center.
      const right=c.x<.5;
      if(c.right!==right){
        c.right=right;
        c.label.classList.toggle('right',right);
      }
      const reach=(Math.abs(.5-c.x)+.16)*w-c.width*(boat ? .37 : .55);
      c.label.classList.toggle('crowded',reach<23);
      c.label.style.setProperty('--reach',Math.max(0,reach)+'px');
    }
  }
  function resize(){
    w=board.clientWidth;
    h=board.clientHeight;
    for(const c of craft){
      c.width=c.el.offsetWidth;
      c.height=c.el.offsetHeight;
      c.offset??=0;
    }
    draw();
  }
  function tick(now){
    const delta=last?Math.min(.07,(now-last)/1000):0;
    time+=delta;
    last=now;
    draw();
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
  function settle(c){
    c.anchor=c.x;
    c.offset=Math.sin(time*(c===craft[0] ? .41 : .35)+c.phase)*.045;
  }
  function move(c,x,depth){
    c.anchor=clamp(x,c.width/2/w+.03,.97-c.width/2/w);
    if(c===craft[1])c.depth=clamp(depth,.63,.82);
    draw();
  }
  craft.forEach((c,index)=>{
    const el=c.el;
    el.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      c.moved=false;
      settle(c);
      c.drag={x:e.clientX,y:e.clientY,left:c.x,depth:c.depth};
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove',e=>{
      if(!c.drag||!el.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-c.drag.x,dy=e.clientY-c.drag.y;
      if(Math.hypot(dx,dy)>5)c.moved=true;
      if(c.moved)move(c,c.drag.left+dx/w,c.drag.depth+dy/h);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      el.addEventListener(event,()=>{
        if(c.drag)settle(c);
        c.drag=null;
      });
    }
    el.addEventListener('click',e=>{if(!e.detail||!c.moved)openProject(index)});
    el.addEventListener('focus',()=>{
      if(el.matches(':focus-visible')){settle(c);c.focus=true}
    });
    el.addEventListener('blur',()=>{
      if(c.focus)settle(c);
      c.focus=false;
    });
    el.addEventListener('keydown',e=>{
      const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
      if(!delta)return;
      e.preventDefault();
      c.focus=true;
      move(c,c.x+delta[0]/w,c.depth+delta[1]/h);
    });
  });
  toggle.onclick=()=>{paused=!paused;play()};
  reduced.addEventListener('change',()=>{paused=reduced.matches;play()});
  document.addEventListener('visibilitychange',play);
  document.addEventListener('languagechange',play);
  new MutationObserver(play).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  new ResizeObserver(resize).observe(board);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(board);
  resize();
  play();
})();
