// Candle flame painted on a canvas every frame: height, tilt and brightness change independently,
// and the letters next to it are lit by the flame. Used on the About page only.
export function startFire(stage){
  const cv=stage.querySelector('canvas.fire'); if(!cv) return;
  const ctx=cv.getContext('2d'), letters=[...stage.querySelectorAll('.cl')];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,em=1,dpr=1,t0=null,restart=false,visible=true,raf=0;
  const size=()=>{const r=cv.getBoundingClientRect(); dpr=Math.min(window.devicePixelRatio||1,2); W=r.width; H=r.height; em=W/2.4||1; cv.width=Math.max(1,Math.round(W*dpr)); cv.height=Math.max(1,Math.round(H*dpr));};
  const S=(t,a,b,c)=>(Math.sin(t*a)+.5*Math.sin(t*b+1.3)+.25*Math.sin(t*c+.7))/1.75;
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const shape=(w,h,tipX,midX,baseY)=>{ctx.beginPath();ctx.moveTo(0,baseY);ctx.bezierCurveTo(-w*1.25,baseY,-w*1.1+midX,-h*.45,tipX,-h);ctx.bezierCurveTo(w*1.1+midX,-h*.45,w*1.25,baseY,0,baseY);ctx.closePath();};
  const LIT=[0,.34,.16,.07,.03];
  function frame(now){
    const t=now/1000; if(restart){t0=t;restart=false}
    const since=t0===null?99:t-t0;
    const g=ease((since-.5)/.7), over=1+.25*Math.sin(Math.min(1,Math.max(0,(since-.5)/.9))*Math.PI);
    const ph=(t%5.7)/5.7, draft=ph<.12?Math.sin(ph/.12*Math.PI):0;
    const a=S(t,2.3,5.9,13.1), b=S(t+7,1.7,4.3,9.7), c=S(t+3,6.1,14.3,23.9);
    const Hf=.56*em;
    const h=Hf*(1+.07*a+.03*c-.14*draft)*g*over, w=Hf*.23*(1-.06*a+.05*draft)*(.45+.55*g);
    const tipX=Hf*(.10*b+.05*c+.22*draft*Math.sin(t*9)), midX=tipX*.3;
    const f=(.92+.06*a+.04*c-.12*draft)*g;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H); ctx.translate(W/2,1.5*em);
    if(g>.01){
      ctx.globalCompositeOperation='lighter';
      let gr=ctx.createRadialGradient(midX,-h*.5,0,midX,-h*.5,1.1*em);
      gr.addColorStop(0,`rgba(255,160,60,${.34*f})`); gr.addColorStop(.35,`rgba(255,130,40,${.12*f})`); gr.addColorStop(1,'rgba(255,120,30,0)');
      ctx.fillStyle=gr; ctx.fillRect(-W/2,-1.5*em,W,H);
      gr=ctx.createLinearGradient(0,0,0,-h);
      gr.addColorStop(0,'rgba(70,120,255,.55)'); gr.addColorStop(.12,'rgba(255,110,20,.45)'); gr.addColorStop(.4,'rgba(255,160,40,.9)'); gr.addColorStop(.75,'rgba(255,200,100,.9)'); gr.addColorStop(1,'rgba(255,190,90,.1)');
      ctx.shadowColor='rgba(255,140,40,.9)'; ctx.shadowBlur=.14*Hf*dpr; ctx.fillStyle=gr; shape(w,h,tipX,midX,.02*Hf); ctx.fill();
      ctx.shadowColor='rgba(255,220,150,.9)'; ctx.shadowBlur=.08*Hf*dpr;
      gr=ctx.createLinearGradient(0,0,0,-h*.84);
      gr.addColorStop(0,'rgba(255,230,160,0)'); gr.addColorStop(.3,'rgba(255,238,185,.85)'); gr.addColorStop(.75,'rgba(255,250,228,1)'); gr.addColorStop(1,'rgba(255,255,255,.25)');
      ctx.fillStyle=gr; ctx.save(); ctx.translate(0,-h*.06); shape(w*.6,h*.84,tipX*.85,midX*.8,0); ctx.fill(); ctx.restore();
      ctx.shadowBlur=0; ctx.shadowColor='transparent';
      ctx.globalCompositeOperation='source-over';
      gr=ctx.createLinearGradient(0,0,0,-h*.4);
      gr.addColorStop(0,'rgba(40,40,90,.55)'); gr.addColorStop(.6,'rgba(90,50,30,.35)'); gr.addColorStop(1,'rgba(120,70,30,0)');
      ctx.fillStyle=gr; shape(w*.36,h*.4,tipX*.2,0,0); ctx.fill();
      ctx.globalCompositeOperation='lighter';
      gr=ctx.createRadialGradient(0,-h*.02,0,0,-h*.02,w*1.5);
      gr.addColorStop(0,'rgba(80,140,255,.7)'); gr.addColorStop(1,'rgba(60,110,255,0)');
      ctx.save(); shape(w,h,tipX,midX,.02*Hf); ctx.clip(); ctx.fillStyle=gr; ctx.fillRect(-w*2,-h*.25,w*4,h*.3); ctx.restore();
      ctx.globalCompositeOperation='source-over';
    }
    ctx.strokeStyle='#5a4a40'; ctx.lineWidth=Math.max(1,.022*em); ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(0,.07*em); ctx.quadraticCurveTo(.012*em,0,.006*em,-.05*em); ctx.stroke();
    if(g>.01){ctx.fillStyle=`rgba(255,150,60,${(.9*f).toFixed(3)})`; ctx.beginPath(); ctx.arc(.006*em,-.05*em,.014*em,0,7); ctx.fill();}
    letters.forEach(el=>{
      const d=+el.dataset.d, k=LIT[d]*f, lit=t0===null?1:ease((since-1-d*.14)/.9);
      const mix=(x,y)=>Math.round(x+(y-x)*k);
      el.style.color=`rgb(${mix(238,255)},${mix(240,190)},${mix(243,110)})`;
      el.style.opacity=(.2+.8*lit).toFixed(3);
    });
  }
  const loop=now=>{if(!cv.isConnected){raf=0;return;} frame(now); raf=(visible&&!still)?requestAnimationFrame(loop):0;};
  size(); frame(performance.now());
  if('ResizeObserver' in window) new ResizeObserver(()=>{size(); if(!raf) frame(performance.now());}).observe(cv);
  stage.addEventListener('logo-play',()=>{ if(!still) restart=true; });
  if(!still && 'IntersectionObserver' in window){
    new IntersectionObserver(es=>{visible=es[0].isIntersecting; if(visible&&!raf) raf=requestAnimationFrame(loop);}).observe(stage);
  }
}
