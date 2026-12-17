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
  const crest=board.querySelector('.crest'),spray=board.querySelector('.spray'),foam=board.querySelector('.foam');
  const splashes=[];
  const vehicles=[
    {el:board.querySelector('#usv'),label:board.querySelector('.top'),start:-.87,direction:1,rate:.083},
    {el:board.querySelector('#rov'),label:board.querySelector('.bottom'),start:-.72,direction:-1,rate:.066}
  ];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
  let w,h,level,amplitude,frequency,time=0,frame=0,last=0;
  let paused=reduced.matches,visible=false,compact=false;

  // Two traveling waves set both the water boundary and the pitch of the USV.
  function tide(x,phase=0){
    return level+amplitude*(Math.sin(x*frequency-time*.84+phase)+
      .42*Math.sin(x*frequency*1.86-time*1.35+phase*1.28));
  }
  // Two small wave fronts travel outward from the sides of the hull.
  function wave(x){
    let y=tide(x);
    for(const s of splashes){
      const t=time-s.start;
      const d=(Math.abs(x-s.x)-s.radius-t*175)/22;
      if(Math.abs(d)<4)y-=s.power*12*Math.cos(d*2)*Math.exp(-d*d*.46-t*2.7);
    }
    return y;
  }
  function splash(c){
    if(paused||reduced.matches)return;
    if(splashes.length===4)splashes.shift();
    splashes.push({x:c.x,start:time,radius:c.width*.39,power:clamp(c.vy/(h*2),.3,1.2)});
  }
  function drawSplash(){
    let edge='',drops='',fizz='';
    for(const c of vehicles){
      if(!c.free||c.y>wave(c.x)+14||c.y+c.height*1.2<wave(c.x)-12)continue;
      const left=c.x-c.width*.51;
      for(let i=0;i<=24;i++){
        const x=left+c.width*1.02*i/24;
        edge+=(i?'L':'M')+x.toFixed(1)+' '+wave(x).toFixed(1);
      }
    }
    for(const s of splashes){
      const t=time-s.start;
      for(const side of [-1,1]){
        // Droplets follow short ballistic arcs. Foam spreads along the moving surface.
        for(let i=0;i<8;i++){
          const v=(115+((i*47+side*19)%132))*s.power;
          const x=s.x+side*(s.radius*(.87+.04*i)+t*(48+i*18)*s.power);
          const y=tide(x)+t*(405*t-v);
          if(y<wave(x))drops+='M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(side*1.6)+' '+((810*t-v)*.021).toFixed(1);
        }
        if(t<.82){
          const x=s.x+side*(s.radius+175*t);
          const r=(1-t/.82)*s.power*26;
          fizz+='M'+(x-r)+' '+wave(x-r)+'Q'+x+' '+(wave(x)-r*.3)+' '+(x+r)+' '+wave(x+r);
        }
      }
    }
    crest.setAttribute('d',edge);
    spray.setAttribute('d',drops);
    foam.setAttribute('d',fizz);
  }
  function drawWater(){
    let front='',back='',glints='';
    const steps=Math.max(38,Math.ceil(w/10));
    for(let i=0;i<=steps;i++){
      const x=w*i/steps;
      const prefix=(i?'L':'M')+x.toFixed(1)+' ';
      front+=prefix+wave(x).toFixed(2);
      back+=prefix+(tide(x,2.3)-3).toFixed(2);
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
      if(previous!==c.side&&!reduced.matches&&!c.free){
        c.label.animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease-out'});
      }
      xLabel=c.side===1?c.x+span:c.x-span-c.lw;
      yLabel=boat?y+c.height*.38-c.lh*.62:y+c.height*.5-c.lh*.62;
      c.label.classList.toggle('left',c.side<0);
    }
    const other=vehicles[boat?1:0];
    const overlap=other.free&&Math.abs(other.x-xLabel-c.lw/2)<(c.lw+other.width)/2+12&&
      Math.abs(other.y+other.height/2-yLabel-c.lh/2)<(c.lh+other.height)/2+12;
    const hidden=c.held||Math.abs(y-c.home)>8||overlap;
    c.label.classList.toggle('hidden',hidden);
    if(hidden)return;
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
  // Coordinates refer to the top of each SVG. The normal waterline passes
  // through Navikara at 86% of its height. The ROV trims at its cruising depth.
  function settle(c,dt){
    const boat=c===vehicles[0],entry=tide(c.x)-c.height*.86;
    if(!c.held){
      // Short substeps keep a fast drop stable even at low refresh rates.
      const steps=Math.ceil(dt*120),step=dt/Math.max(steps,1);
      for(let i=0;i<steps;i++){
        const above=c.y<entry-3;
        const acceleration=above?h*5.8:
          (c.home-c.y)*(boat?40:15)-c.vy*(boat?4.4:6.1);
        c.vy=clamp(c.vy+acceleration*step,-h*2,h*2.8);
        c.y+=c.vy*step;
        if(c.y>c.floor){c.y=c.floor;c.vy=Math.min(0,c.vy)}
      }
      if(Math.abs(c.y-c.home)<.8&&Math.abs(c.vy)<9){
        c.free=false;
        c.y=c.home;
        c.vy=0;
      }
    }
    if(c.y<entry-14)c.armed=true;
    if(c.armed&&c.y>=entry){
      splash(c);
      c.armed=false;
    }
  }
  function render(c){
    const boat=c===vehicles[0],water=wave(c.x);
    const depth=c.y+c.height*.86-water;
    const slope=Math.atan2(wave(c.x+c.width*.47)-wave(c.x-c.width*.47),c.width*.94);
    const normal=boat?slope:Math.sin(time*.72)*.035;
    const motion=clamp(Math.abs(c.y-c.home)/24,0,1);
    const tilt=clamp(c.vy/h*.057,-.12,.12)*Math.sign(c.scale);
    const pitch=normal*(1-motion)+tilt*motion;
    c.el.style.transform='translate3d('+(c.x-c.width/2)+'px,'+c.y+'px,0) rotate('+pitch+'rad)';
    c.el.classList.toggle('free',c.free);
    c.el.classList.toggle('held',c.held);
    if(c.free){
      const trail=boat?1-Math.abs(depth)/10:(c.y-water)/32;
      c.el.style.setProperty('--trail',clamp(trail,0,1));
      if(boat)c.el.style.setProperty('--motors',clamp((Math.abs(depth)-3)/18,0,1));
      // Only the part below the moving surface takes on the water colour.
      const tint=(boat ? .46 : .25)*motion;
      const cut=water-c.y;
      // Avoid clipping the sonar and the reflection outside the SVG viewport.
      c.art.style.opacity=cut<-10?1-tint:1;
      c.art.style.maskImage=(cut<-10||depth<-c.height*.45||tint<.06)?'none':
        'linear-gradient('+(Math.PI+slope-pitch)+'rad,#000 '+(cut-2)+'px,rgba(0,0,0,'+(1-tint)+') '+(cut+2)+'px)';
    }else if(c.art.style.opacity){
      c.art.style.removeProperty('mask-image');
      c.art.style.removeProperty('opacity');
      c.el.style.removeProperty('--trail');
      c.el.style.removeProperty('--motors');
    }
    positionLabel(c,c.y);
  }
  function draw(dt){
    if(!w||!h)return;
    time+=dt;
    while(splashes.length&&time-splashes[0].start>1.45)splashes.shift();
    for(const c of vehicles){
      if(!c.drag&&!c.focus&&!c.held&&(!c.free||c.y>=0))c.phase+=dt*c.rate;
      heading(c);
      c.x=w*.5+c.range*Math.sin(c.phase)*c.direction;
      c.home=c===vehicles[0]?wave(c.x)-c.height*.86:h*c.depth-c.height*.5+Math.sin(time*.85)*h*.018;
      if(c.free)settle(c,dt);
      else c.y=c.home;
    }
    drawWater();
    for(const c of vehicles)render(c);
    drawSplash();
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
      c.floor=h-c.height*(c===vehicles[0]?1.19:1)-6;
      if(c.free)c.y=Math.min(c.y,c.floor);
    }
    draw(0);
  }
  function reset(){
    time=0;
    splashes.length=0;
    for(const c of vehicles){
      c.art=c.el.querySelector('svg');
      c.sideView=c.el.querySelector('.hull');
      c.frontView=c.el.querySelector('.bow');
      c.phase=c.start;
      c.side=c.direction;
      c.depth=.679;
      c.drag=null;
      c.held=c.free=c.armed=false;
      c.vy=0;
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
  function move(c,x,y,vy=0){
    const angle=Math.asin(clamp((x-w/2)*c.direction/c.range,-1,1));
    c.phase=Math.cos(c.phase)<0?Math.PI-angle:angle;
    c.free=c.held=true;
    c.y=clamp(y,c.ceiling,c.floor);
    c.vy=clamp(vy,-180,380);
    draw(0);
  }
  function ceiling(){
    if(paused)return 6;
    const header=document.querySelector('header').getBoundingClientRect();
    return Math.min(6,Math.max(0,header.bottom)+8-board.getBoundingClientRect().top);
  }
  function release(c){
    if(!c.held)return;
    c.held=false;
    // Preserve the chosen cruising depth after repositioning the ROV underwater.
    if(c===vehicles[1]&&c.y>level){
      c.depth=clamp((c.y+c.height*.5)/h,.6,compact ? .738 : .775);
    }
    c.vy=clamp(c.vy,0,380);
    draw(0);
  }
  vehicles.forEach((c,index)=>{
    const el=c.el;
    el.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||c.drag)return;
      finishIntro();
      c.ceiling=ceiling();
      c.moved=false;
      c.drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:c.x,top:c.y,last:e.timeStamp};
      el.setPointerCapture(e.pointerId);
    });
    function follow(e){
      const drag=c.drag;
      if(!drag||drag.id!==e.pointerId)return;
      if(drag.lastX===e.clientX&&drag.lastY===e.clientY)return;
      drag.lastX=e.clientX;
      drag.lastY=e.clientY;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>5)c.moved=true;
      if(!c.moved)return;
      const y=clamp(drag.top+dy,c.ceiling,c.floor);
      const speed=(y-c.y)*1000/Math.max(8,e.timeStamp-drag.last);
      move(c,drag.left+dx,y,speed);
      drag.last=e.timeStamp;
    }
    el.addEventListener('pointermove',follow);
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      el.addEventListener(event,e=>{
        if(c.drag?.id!==e.pointerId)return;
        if(event==='pointerup'){
          follow(e);
          if(e.timeStamp-c.drag.last>80)c.vy=0;
        }
        c.drag=null;
        release(c);
      });
    }
    el.addEventListener('click',e=>{if(!e.detail||!c.moved)openProject(index)});
    el.addEventListener('focus',()=>c.focus=el.matches(':focus-visible'));
    el.addEventListener('blur',()=>{c.focus=false;if(!c.drag)release(c)});
    el.addEventListener('keydown',e=>{
      const step=e.repeat?16:42;
      const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
      if(!delta||c.drag)return;
      e.preventDefault();
      c.focus=true;
      if(!c.held)c.ceiling=ceiling();
      move(c,c.x+delta[0],c.y+delta[1]);
    });
    el.addEventListener('keyup',e=>{
      if(!c.drag&&e.key.startsWith('Arrow'))release(c);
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
