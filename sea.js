// The coastline is decorative. Both vehicles remain real buttons with keyboard
// access to their projects, independent of the animation and drag behavior.
(()=>{
  const scene=document.querySelector('.sea');
  const board=scene.querySelector('.board');
  const toggle=scene.querySelector('#motion');
  const replay=scene.querySelector('#replay');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const surface=board.querySelector('.surface'), ocean=board.querySelector('#depth-path');
  const swell=board.querySelector('.swell'), ripple=board.querySelector('.ripple');
  const vehicles=[
    {el:board.querySelector('#usv'),label:board.querySelector('.top'),start:-.87,direction:1,rate:.083},
    {el:board.querySelector('#rov'),label:board.querySelector('.bottom'),start:-.72,direction:-1,rate:.066}
  ];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
  let w,h,level,amplitude,frequency,time=0,frame=0,last=0;
  let paused=reduced.matches,visible=false,compact=false;

  // Two traveling waves set both the water boundary and the pitch of the USV.
  function wave(x,phase=0){
    return level+amplitude*(Math.sin(x*frequency-time*.84+phase)+
      .42*Math.sin(x*frequency*1.86-time*1.35+phase*1.28));
  }
  function drawWater(){
    let front='',back='',glints='';
    const steps=Math.max(38,Math.ceil(w/10));
    for(let i=0;i<=steps;i++){
      const x=w*i/steps;
      const prefix=(i?'L':'M')+x.toFixed(1)+' ';
      front+=prefix+wave(x).toFixed(2);
      back+=prefix+(wave(x,2.3)-3).toFixed(2);
    }
    const fillToBottom='V'+h+'H0Z';
    surface.setAttribute('d',front);
    ocean.setAttribute('d',front+fillToBottom);
    swell.setAttribute('d',back+fillToBottom);
    const count=Math.max(7,Math.round(w/66));
    for(let i=0;i<count;i++){
      const x=w*(i+.22*Math.sin(time*.43+i*4))/count;
      const y=wave(x)+10+(i*17)%33;
      const length=10+((i*31)%51)*Math.min(w/700,1);
      glints+='M'+x.toFixed(1)+' '+y.toFixed(1)+'q'+(length*.48).toFixed(1)+' '+
        (Math.sin(i+time*.75)*2).toFixed(1)+' '+length.toFixed(1)+' '+((wave(x+length)-wave(x))*.45).toFixed(1);
    }
    ripple.setAttribute('d',glints);
  }
  function positionLabel(c,y){
    const boat=c===vehicles[0];
    let xLabel,yLabel;
    if(compact){
      xLabel=clamp(c.x-c.lw/2,6,w-c.lw-6);
      yLabel=boat?y-c.lh-6:y+c.height+9;
    }else{
      // Place the callout ahead, then move it behind before it reaches an edge.
      const span=c.width*.5+(w>720&&!boat?95:60);
      if(c.side===undefined)c.side=c.direction;
      const previous=c.side;
      if(c.x+span+c.lw>w-20)c.side=-1;
      if(c.x-span-c.lw<20)c.side=1;
      if(previous!==c.side&&!reduced.matches){
        c.label.animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease-out'});
      }
      xLabel=c.side===1?c.x+span:c.x-span-c.lw;
      yLabel=boat?y+c.height*.38-c.lh*.62:y+c.height*.5-c.lh*.62;
      c.label.classList.toggle('left',c.side<0);
    }
    c.label.style.transform='translate3d('+xLabel+'px,'+yLabel+'px,0)';
  }
  // Look down the bow at the end of each pass. Both profiles are vector
  // drawings, so a turn needs neither a flat mirror jump nor a loading asset.
  function heading(c){
    const cosine=Math.cos(c.phase);
    const headOn=clamp((.096-Math.abs(cosine))/.071,0,1);
    const scale=(cosine<0?-1:1)*(1-headOn*.18);
    if(c.scale===scale)return;
    c.scale=scale;
    c.sideView.style.transform='scaleX('+scale+')';
    c.sideView.style.opacity=1-headOn;
    c.frontView.style.opacity=headOn;
  }
  function draw(dt){
    if(!w||!h)return;
    time+=dt;
    drawWater();
    for(const c of vehicles){
      const boat=c===vehicles[0];
      if(!c.drag&&!c.focus)c.phase+=dt*c.rate;
      heading(c);
      c.x=w*.5+c.range*Math.sin(c.phase)*c.direction;
      const y=boat?wave(c.x)-c.height*.86:h*c.depth-c.height*.5+Math.sin(time*.85)*h*.018;
      const pitch=boat?Math.atan2(wave(c.x+c.width*.47)-wave(c.x-c.width*.47),c.width*.94):Math.sin(time*.72)*.035;
      c.el.style.transform='translate3d('+(c.x-c.width/2)+'px,'+y+'px,0) rotate('+pitch+'rad)';
      positionLabel(c,y);
    }
  }
  function resize(){
    w=board.clientWidth;
    h=board.clientHeight;
    if(!w||!h)return;
    compact=matchMedia('(max-width:540px)').matches;
    level=h*parseFloat(getComputedStyle(scene).getPropertyValue('--horizon'))/100;
    amplitude=clamp(w*.004,3,6.8);
    frequency=2*Math.PI/clamp(w*.36,255,540);
    for(const c of vehicles){
      c.width=c.el.offsetWidth;
      c.height=c.el.offsetHeight;
      c.lw=c.label.offsetWidth;
      c.lh=c.label.offsetHeight;
      c.range=Math.max(1,w*.5-c.width*.5-clamp(w*.032,12,62));
    }
    draw(0);
  }
  function reset(){
    time=0;
    for(const c of vehicles){
      c.sideView=c.el.querySelector('.hull');
      c.frontView=c.el.querySelector('.bow');
      c.phase=c.start;
      c.side=c.direction;
      c.depth=.679;
    }
    resize();
  }
  function tick(now){
    const dt=last?Math.min(.07,(now-last)/1000):0;
    last=now;
    draw(dt);
    frame=requestAnimationFrame(tick);
  }
  function play(){
    const running=visible&&!paused&&!document.hidden&&!document.querySelector('dialog').open;
    scene.classList.toggle('still',!running);
    if(!running){
      cancelAnimationFrame(frame);
      frame=last=0;
    }else if(!frame)frame=requestAnimationFrame(tick);
    const en=document.documentElement.lang==='en';
    toggle.title=paused?(en?'Play animation':'Putar animasi'):(en?'Pause animation':'Jeda animasi');
    toggle.setAttribute('aria-label',toggle.title);
    toggle.classList.toggle('play',paused);
  }

  // Mapping the drag point back to the current leg of the path avoids a jump
  // on release, including when dragging in the opposite direction.
  function move(c,x,depth){
    const angle=Math.asin(clamp((x-w/2)*c.direction/c.range,-1,1));
    c.phase=Math.cos(c.phase)<0?Math.PI-angle:angle;
    if(c===vehicles[1])c.depth=clamp(depth,.60,compact ? .738 : .775);
    draw(0);
  }
  vehicles.forEach((c,index)=>{
    const el=c.el;
    el.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      c.moved=false;
      c.drag={x:e.clientX,y:e.clientY,left:c.x,depth:c.depth};
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove',e=>{
      if(!c.drag||!el.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-c.drag.x,dy=e.clientY-c.drag.y;
      if(Math.hypot(dx,dy)>5)c.moved=true;
      if(c.moved)move(c,c.drag.left+dx,c.drag.depth+dy/h);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      el.addEventListener(event,()=>c.drag=null);
    }
    el.addEventListener('click',e=>{if(!e.detail||!c.moved)openProject(index)});
    el.addEventListener('focus',()=>c.focus=el.matches(':focus-visible'));
    el.addEventListener('blur',()=>c.focus=false);
    el.addEventListener('keydown',e=>{
      const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
      if(!delta)return;
      e.preventDefault();
      c.focus=true;
      move(c,c.x+delta[0],c.depth+delta[1]/h);
    });
  });
  toggle.onclick=()=>{paused=!paused;play()};
  function finishIntro(){
    document.body.classList.remove('entering');
  }
  board.addEventListener('animationend',e=>{if(e.animationName==='unfold')finishIntro()});
  replay.onclick=()=>{
    window.scrollTo({top:0,behavior:'instant'});
    finishIntro();
    reset();
    paused=false;
    play();
    if(!reduced.matches)requestAnimationFrame(()=>document.body.classList.add('entering'));
  };
  reduced.addEventListener('change',()=>{finishIntro();paused=reduced.matches;play()});
  document.addEventListener('visibilitychange',play);
  document.addEventListener('languagechange',play);
  new MutationObserver(play).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  const sizeObserver=new ResizeObserver(resize);
  sizeObserver.observe(board);
  for(const c of vehicles)sizeObserver.observe(c.label);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(board);
  reset();
  play();
})();
