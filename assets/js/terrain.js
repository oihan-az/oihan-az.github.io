// Orthographic height field. Draw its triangles back to front, only on resize/theme changes.
(() => {
  const canvas = document.querySelector('#terrain'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin, cos, exp} = Math;
  function elevation(x,z) {
    const hill = (cx,cz,w,d) => exp(-(((x-cx)/w)**2+((z-cz)/d)**2));
    const ridge = 165*hill(640,0.36,134,.22)+98*hill(400,.53,132,.22)
      +118*hill(960,.5,180,.23)+82*hill(720,.94,240,.29)+46*hill(134,.8,170,.28);
    const u=x+z*48;
    const detail = sin(.032*u+sin(z*14))*9+cos(u*.067+z*18)*5
      +sin(u*.133+z*32)*2.5+cos(u*.255-z*55)*1.5;
    return ridge*(1+detail*.008)+detail*.54+13*sin(x*.016+z*9)+16*sin(x*.008-z*7);
  }
  function draw() {
    const light = document.documentElement.dataset.theme==='light';
    const w=canvas.clientWidth,h=canvas.clientHeight, ratio=Math.min(window.devicePixelRatio||1,2);
    canvas.width=w*ratio; canvas.height=h*ratio;
    ctx.setTransform(w*ratio/1000,0,0,h*ratio/330,0,0);
    ctx.fillStyle=light?'#297e7a38':'#70d6d32e';
    for(let i=0;i<1000;i+=22)for(let y=8;y<330;y+=22)ctx.fillRect(i,y,1.3,1.3);
    const row=j=>Array.from({length:132},(_,i)=>{
      const z=j/42, x=500+(i-66)*(9+4*z)+z*91+sin(i*12+j*4)*1.7;
      const e=elevation(x,z);
      return {x,y:153+z*202-e,e};
    });
    let prev=row(0);
    ctx.lineJoin='round';
    for(let j=1;j<=43;j++){
      const curr=row(j);
      for(let i=1;i<curr.length;i++){
        const a=prev[i-1],b=prev[i],c=curr[i],d=curr[i-1];
        const shade=Math.max(0,Math.min(1,.18+d.e/255+(d.e-c.e)*.025+(d.e-a.e)*.009));
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();
        ctx.fillStyle=light?`hsl(165 36% ${98-18*shade}%)`:`hsl(${195-30*shade} 53% ${6+10*shade}%)`;
        ctx.fill();
        ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);
        ctx.strokeStyle=light?`rgba(0,111,101,${.16+.63*shade})`:`rgba(${34+76*shade},${142+109*shade},${160+56*shade},${.16+.77*shade})`;
        ctx.lineWidth=.75;ctx.stroke();
        if((i*37+j*173)%43===0) {
          ctx.fillStyle=light?'#198976':'#a0ffed';
          ctx.beginPath();ctx.arc(a.x,a.y,1.45,0,Math.PI*2);ctx.fill();
        }
      }
      prev=curr;
    }
  }
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
