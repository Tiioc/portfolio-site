/* Starfield with shooting stars, same as tedock.netlify.app */
(function(){
var c=document.getElementById('sky');if(!c){c=document.createElement('canvas');c.id='sky';c.setAttribute('aria-hidden','true');document.body.insertBefore(c,document.body.firstChild);}var x=c.getContext('2d');
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var W,H,dpr,stars=[],shoots=[],last=0,nextShoot=0;
function size(){
  dpr=Math.min(window.devicePixelRatio||1,2);
  W=window.innerWidth;H=window.innerHeight;
  c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  var n=Math.round(Math.min(220,W*H/6500));
  stars=[];
  for(var i=0;i<n;i++){
    var cy=Math.random()<.18;
    stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,
      p:Math.random()*6.28,s:Math.random()*1.5+.4,cy:cy});
  }
  if(reduce)draw(0);
}
function draw(t){
  x.clearRect(0,0,W,H);
  for(var i=0;i<stars.length;i++){
    var s=stars[i];
    var a=reduce?.7:.35+.65*(0.5+0.5*Math.sin(t/1000*s.s+s.p));
    x.globalAlpha=a;
    x.fillStyle=s.cy?'#22D3EE':'#E2ECFF';
    x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill();
  }
  x.globalAlpha=1;
  for(var j=shoots.length-1;j>=0;j--){
    var m=shoots[j];
    m.l+=m.v;m.x+=m.dx*m.v;m.y+=m.dy*m.v;m.life-=1;
    var tx=m.x-m.dx*m.len,ty=m.y-m.dy*m.len;
    var g=x.createLinearGradient(m.x,m.y,tx,ty);
    var f=Math.max(0,Math.min(1,m.life/m.max));
    g.addColorStop(0,'rgba(255,255,255,'+f+')');
    g.addColorStop(.3,'rgba(34,211,238,'+(f*.6)+')');
    g.addColorStop(1,'rgba(34,211,238,0)');
    x.strokeStyle=g;x.lineWidth=1.8;x.lineCap='round';
    x.beginPath();x.moveTo(m.x,m.y);x.lineTo(tx,ty);x.stroke();
    if(m.life<=0||m.x<-200||m.y>H+200)shoots.splice(j,1);
  }
}
function spawn(){
  var ang=(25+Math.random()*20)*Math.PI/180;
  shoots.push({x:Math.random()*W*.9+W*.1,y:-20+Math.random()*H*.3,
    dx:-Math.cos(ang),dy:Math.sin(ang),v:9+Math.random()*5,len:90+Math.random()*80,life:70,max:70,l:0});
}
function loop(t){
  if(document.hidden){requestAnimationFrame(loop);return;}
  if(t>nextShoot){spawn();nextShoot=t+2500+Math.random()*4500;}
  draw(t);requestAnimationFrame(loop);
}
window.addEventListener('resize',size);
size();
if(!reduce){nextShoot=1200;requestAnimationFrame(loop);}
})();
