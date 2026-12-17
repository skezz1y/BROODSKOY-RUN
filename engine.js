"use strict";
async function makeScene(canvas){
 const g=canvas.getContext('2d',{alpha:false}),imgs={},PI=Math.PI,{sin,cos,min,max,abs,pow}=Math;
 await Promise.all(['spider','giant','stairs','base','rune','badge'].map(async name=>{
  const el=imgs[name]=new Image();el.src=asset(name+'.png');await el.decode();
 }));
 const lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W,H,M,D,forest,base,still,rand=731,clock=0,sceneT=0;
 const rnd=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296);
 function sheet(w,h,paint){
  const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);const q=c.getContext('2d');q.imageSmoothingQuality='high';paint(q);return c;
 }
 function grad(q,y1,y2,...list){
  const r=q.createLinearGradient(0,y1,0,y2);list.forEach((v,i)=>r.addColorStop(i/(list.length-1),v));return r
 }
 function glow(q,x,y,r,a,b='rgba(0,0,0,0)'){
  const c=q.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,a);c.addColorStop(1,b);q.fillStyle=c;q.fillRect(x-r,y-r,r*2,r*2)
 }
 function poly(q,c,...v){
  q.beginPath();q.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)q.lineTo(v[i],v[i+1]);q.closePath();q.fillStyle=c;q.fill()
 }
 function disk(q,c,x,y,r){
  q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,PI*2);q.fill()
 }
 function ellipse(q,c,x,y,rx,ry,angle=0){
  q.beginPath();q.ellipse(x,y,rx,ry,angle,0,PI*2);q.fillStyle=c;q.fill()
 }
 function streak(q,c,w,...pts){
  q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)q.lineTo(pts[i],pts[i+1]);q.stroke()
 }
 const orb=sheet(216,216,q=>{
  glow(q,108,108,108,'#fff167e6','#ffb81400');q.save();q.beginPath();q.arc(108,108,73,0,PI*2);q.clip();
  q.drawImage(imgs.rune,12,1,171,171,26,26,164,164);q.restore();
  q.strokeStyle='#ffdf699e';q.lineWidth=2;q.beginPath();q.arc(108,108,73,0,PI*2);q.stroke()
 });
 const rock=sheet(320,270,q=>{
  const p=(...a)=>poly(q,...a);
  ellipse(q,'#14231ace',157,227,144,31);
  p('#352c2c',19,204,82,163,238,167,301,205,296,235,241,253,66,253,19,232);
  p('#6c5e50',18,206,92,166,230,167,302,206,237,230,76,230);
  for(const [x,y,a,l] of [[75,197,-.32,.68],[236,200,.29,.8],[148,195,-.06,1]]){
   q.save();q.translate(x,y);q.rotate(a);q.scale(l,l);
   p('#301c29',-68,-15,-46,-121,5,-192,57,-113,61,-22,35,16,-39,16);
   p('#8e2436',-59,-17,-39,-117,4,-177,-7,-96,-19,7);
   p('#ff5734',4,-177,45,-109,-7,-96);
   p('#b42a2b',45,-109,53,-28,3,7,-7,-96);
   p('#561b29',-19,7,-7,-96,4,-13,36,-9,24,8);
   streak(q,'#ffb35b',5,-55,-49,-39,-117,4,-177,44,-108);
   streak(q,'#ff8350',3,-39,-115,-7,-96,-18,0);q.restore()
  }
  streak(q,'#ff6835',5,24,214,78,238,235,238,295,215)
 });
 const grit=sheet(384,90,q=>{
  q.drawImage(imgs.stairs,78,117,58,14,0,0,384,90);
  for(let i=0;i<3200;i++){
   q.fillStyle=rnd()>.45?'#3c321b32':'#fffad654';q.fillRect(384*rnd(),90*rnd(),rnd()*6,1+rnd()*2)
  }
 });
 const tuft=sheet(200,150,q=>{
  for(let j=0;j<68;j++){
   let x=32+rnd()*136,y=98+rnd()*42,a=(x-100)*.009+rnd()-.5,l=18+rnd()*70;
   let dx=sin(a)*l,dy=cos(a)*l;
   poly(q,['#183827','#487332','#68943c','#7d9d3e','#99b349'][j%5],x-4,y,x+dx*.38-5,y-dy*.54,x+dx,y-dy,x+dx*.38+3,y-dy*.5,x+4,y)
  }
  for(let i=0;i<7;i++){let x=rnd()*136+32,y=58+rnd()*57;disk(q,'#fff1c1',x,y,3);disk(q,'#ffb630',x,y,1.3)}
 });
 const pillar=sheet(230,420,q=>{
  q.shadowColor='#081f23';q.shadowBlur=15;
  q.drawImage(imgs.stairs,188,12,98,139,3,0,224,342);q.shadowBlur=0;
  q.globalCompositeOperation='destination-in';poly(q,'#fff',8,335,20,255,54,232,69,154,99,87,135,26,162,28,193,83,207,129,181,245,197,288,213,330);
  q.globalCompositeOperation='source-over';
  for(let j=0;j<3;j++){
   const x=34-j*10,y=275+30*j;poly(q,'#464237',x,y,190+j*10,y,194+j*10,y+32,x-5,y+32);poly(q,'#978662',x,y,x+22,y-13,179+j*10,y-13,190+j*10,y,182+j*10,y+6,x,y+6)
  }
  glow(q,123,136,68,'#77fbe57a','#4de9b100');streak(q,'#b7ffe1',6,120,176,98,137,123,91,146,137,120,176);disk(q,'#deffbb',122,135,6);
  q.drawImage(tuft,-13,302,157,117);q.drawImage(tuft,111,301,124,94);
 });
 function foliage(q,x,y,r,brightness){
  q.save();q.translate(x,y);q.scale(r,r);
  glow(q,0,.26,1.5,'#001d16e0','#03271900');
  for(let i=0;i<210;i++){
   let dx=rnd()*2-1,dy=rnd()*2-1;if(dx*dx+dy*dy>1)continue;
   let v=brightness*(1-.32*dy)*(.7+rnd()*.6);
   let tone='hsl('+(82+rnd()*52)+' 42% '+v+'%)';
   ellipse(q,tone,dx,dy,.055+rnd()*.18,.04+rnd()*.06,(dx-dy)*.8)
  }q.restore()
 }
 function location(){
  const X=min(2,1550/max(W,H));
  forest=sheet(W*X,H*X,q=>{
   q.scale(X,X);q.drawImage(imgs.stairs,0,0,W,H);
   q.fillStyle=grad(q,0,H,'#2d6c6f77','#5d833327','#20391566');q.fillRect(0,0,W,H);
   rand=1025;
   for(let sign of [-1,1]){
    for(let i=0;i<32;i++){
     let x=W/2+sign*(M*.8+rnd()*W*.55),y=rnd()*H;
     foliage(q,x,y,M*(.35+rnd()*.7),12+rnd()*21);
    }
    for(let j=0;j<5;j++){
     let x=W/2+sign*(M*(1.9+rnd()*.9)+rnd()*max(0,W*.5-2.8*M));
     let y=H*(.4+rnd()*.52);
     q.save();q.translate(x,y);q.scale(sign*M,M);
     poly(q,'#283125',-.8,.17,-.23,-.27,-.11,-1.34,-.53,-2.62,-.25,-2.55,.14,-1.55,.28,-1.69,.75,-3.1,1.08,-3.4,.51,-1.2,.43,-.23,.86,.19,.16,0);
     poly(q,'#3e452a',-.67,.09,-.21,-.3,-.08,-1.4,.03,-.89,-.06,-.16);q.restore();
     foliage(q,x,y-M*2,M*(.65+rnd()*.58),18+rnd()*12);foliage(q,x,y+M*.21,M*.73,23)
    }
    for(let j=0;j<34;j++){
     let x=W/2+sign*(M*(1.25+rnd()*1.1)+rnd()*max(0,W*.5-2.2*M)),y=H*(.09+.96*rnd());
     if(abs(x-W/2)<M*(.72+2.25*y/H))continue;
     q.drawImage(tuft,x-M*.33,y-M*.42,M*.68,M*.51)
    }
   }
   for(let j=0;j<8;j++){
    let x=W*(.06+rnd()*.7);poly(q,'#fff8a711',x,0,x+W*.045,0,x+W*.32,H,x+W*.2,H)
   }
   glow(q,W*.46,H*.12,H*.52,'#ffffb080','#ffd56200');
  });
  base=sheet(W*X,H*X,q=>{
   q.scale(X,X);
   // Extend the location to wide screens with a soft edge blend.
   const bw=min(W,H*1.54);
   q.drawImage(imgs.base,8,2,278,289,0,0,W,H);
   if(W>bw){
    q.save();q.filter='blur(19px)';q.drawImage(imgs.base,8,2,278,289,-50,-50,W+100,H+100);q.restore();
    const loc=sheet(bw*X,H*X,r=>{
     r.scale(X,X);r.drawImage(imgs.base,8,1,280,295,0,0,bw,H);
     r.globalCompositeOperation='destination-in';const edge=r.createLinearGradient(0,0,bw,0);
     edge.addColorStop(0,'transparent');edge.addColorStop(.14,'black');edge.addColorStop(.86,'black');edge.addColorStop(1,'transparent');
     r.fillStyle=edge;r.fillRect(0,0,bw,H)
    });q.drawImage(loc,(W-bw)/2,0,bw,H)
   }else q.drawImage(imgs.base,8,1,280,295,0,0,W,H);
   glow(q,W/2,H*.63,H*.49,'#97fffbb0','#51ffe000');
  })
 }
 // Character cutouts use separate articulated limb layers. Coordinates are in the original PNGs.
 function part(name,points){
  let pic=imgs[name],k=name==='spider'?.46:.54;
  return sheet(pic.width*k,pic.height*k,q=>{
   q.scale(k,k);poly(q,'transparent',...points);q.clip();q.drawImage(pic,0,0);
  })
 }
 const spiderBody=part('spider',[1004,0,1638,0,1599,449,1613,586,1655,705,1750,896,1745,1120,1036,1133,1063,885,1154,800,1159,647,1122,504]);
 const left=part('spider',[0,0,1132,0,1135,596,1164,812,1190,902,1091,1020,0,1100]);
 const right=part('spider',[1580,0,2880,0,2880,1440,1610,1440,1554,1013,1569,674,1596,541]);
 const armL=part('giant',[0,0,188,0,193,456,380,498,396,679,395,805,514,902,530,1215,464,1440,0,1440]);
 const armR=part('giant',[1440,300,1154,424,891,524,854,735,912,806,792,933,769,1216,846,1440,1440,1440]);
 const torso=part('giant',[168,0,1440,0,1440,410,1111,530,954,545,911,692,862,810,781,959,779,1210,834,1440,431,1440,517,1183,514,910,405,835,352,598,306,482,168,432]);
 function joint(pic,x,y,a,dx=0,dy=0){
  g.save();g.translate(x+dx,y+dy);g.rotate(a);g.drawImage(pic,-x,-y,pic.width,pic.height);g.restore()
 }
 function shade(x,y,r){
  g.save();g.translate(x,y);g.scale(1,.24);glow(g,0,0,r*.58,'#10100aed','#16160800');g.restore()
 }
 function spider(x,y,w,phase,dance,lean=0){
  const b=sin(phase),u=cos(phase),jump=dance?abs(b)*.088:abs(b)*.017;
  shade(x,y,w*(1-jump));g.save();g.translate(x,y-w*jump);
  g.rotate(lean*.24+(dance?.14*b:.023*u));g.scale(w/1212,w/1212);g.translate(-662,-535);
  if(dance){g.translate(0,-22);g.rotate(.024*sin(phase*2))}
  joint(left,516,386,(dance?.23:.063)*b,0,-13*u);
  joint(right,744,386,(dance?-.22:.064)*b,0,13*u);
  joint(spiderBody,635,370,dance?-.11*b:.02*b,0,7*u);
  g.restore()
 }
 function giant(x,y,h,phase){
  let u=sin(phase),v=cos(phase);shade(x,y,h*.93);g.save();g.translate(x,y-h*.026*abs(v));g.rotate(.052*u);
  g.scale(h/698,h/698);g.translate(-355,-750);
  joint(torso,368,361,-.028*u,0,5*v);
  joint(armL,195,346,-.11+.12*u,1,-17*u);
  joint(armR,499,357,.11+.12*u,-1,17*u);
  g.restore()
 }
 function rune(x,y,w,t){
  g.save();g.translate(x,y);g.rotate(.13*sin(t*3));glow(g,0,0,w*.71,'#ffe070a8','#ffb20700');g.drawImage(orb,-w/2,-w/2,w,w);
  for(let j=0;j<3;j++){let a=t*3+j*2*PI/3;disk(g,'#fff8a0',cos(a)*w*.36,sin(a)*w*.36,w*.028)}g.restore()
 }
 function project(z){return 1/(1-z*.128)}
 function steps(s,t,menu){
  const w=W/2,h=H*(menu?.65:.566),f=H*.045,unit=M*(menu?1.16:1),dist=s.distance;
  function lane(z){let p=project(z);return [f+(h-f)*p,unit*p]}
  const scroll=dist%.475,offset=Math.floor(dist/.475);
  for(let i=-64;i<12;i++){
   let z=i*.475-scroll,[y,m]=lane(z),[Y,k]=lane(z+.475);
   if(y>H+20)break;
   let edge=2.06, lip=Y-(Y-y)*.34,ratio=(lip-y)/(Y-y),r=m+(k-m)*ratio;
   rand=77033+(i+offset)*613;
   for(let sign of [-1,1]){
    poly(g,'#333b29',w+sign*m*2,y,w+sign*m*2.52,y,w+sign*k*2.52,Y+1,w+sign*k*2,Y+1);
   }
   const x0=w-m*edge,x1=w+m*edge;
   poly(g,'#343526',x0,y-1,x1,y-1,w+k*edge,Y+2,w-k*edge,Y+2);
   if(i<-18){poly(g,'#858267',x0,y,x1,y,w+k*edge,Y,w-k*edge,Y);streak(g,'#534e3a',.8,x0,y,x1,y);continue}
   let n=(i+offset)%2?4:5;
   let cut=-edge;
   for(let j=0;j<n;j++){
    let aa=cut,bb=cut=j===n-1?edge:-edge+4.12*(j+1)/n+(rnd()-.5)*.23;
    let a=w+m*aa,b=w+m*bb,c=w+r*bb,d=w+r*aa,e=w+k*aa,l=w+k*bb,p=min((Y-y)*.14,m*.045),warm=32+rnd()*18;
    let light=43+rnd()*23+sin((i+offset)*.73+j)*5;
    poly(g,'hsl('+warm+' 15% '+light+'%)',a+1,y,b-1,y,c-1,lip,d+1,lip);
    g.save();g.globalAlpha=.53;g.clip();g.drawImage(grit,min(a,d),y,max(c,b)-min(a,d),lip-y+.3);g.restore();
    poly(g,'hsl('+warm+' 14% '+light*.56+'%)',d+1,lip,c-1,lip,l-1,Y,e+1,Y);
    poly(g,'#fff4c791',d+1,lip-p*.8,c-1,lip-p,c-2,lip+p*.42,d+2,lip+p*.42);
    poly(g,'#2e2f1e65',a,y,b,y,b,y+p,a,y+p*1.4);
    if(rnd()<.42){
     let x=d+(c-d)*rnd();streak(g,'#42361472',max(.65,m*.01),x,lip,x+m*.046,lip-p*2,x+m*.02,lip-p*2.6,x+m*.08,y)
    }
    if(j==0||j==n-1)poly(g,'#45551f68',a,y,b,y,c,lip,d,lip);
   }
   for(let sign of [-1,1]){
    g.save();g.translate(w,0);g.scale(sign,1);
    let L=2.03,R=2.4+rnd()*.13,A=y-(Y-y)*.42,B=Y-(Y-y)*.51;
    poly(g,'#3e4432',m*L,A,m*R,A,k*R,Y,k*L,Y);
    poly(g,'#8e9271',m*L,A,m*R,A,k*R,B,k*L,B);
    poly(g,'#dcd69f',m*L,A,m*L+.027*m,A,k*L+.027*k,B,k*L,B);
    poly(g,'#585f3c',k*L,B,k*R,B,k*R,Y,k*L,Y);
    if(rnd()<.52)g.drawImage(tuft,2.13*m,A-m*.38,m*.76,m*.57);
    g.restore()
   }
  }
  
  for(let j=-4;j<=1;j++){
   const z=j*4.75-(dist+2.8)%4.75;const [y,m]=lane(z);
   for(const side of [-1,1]){
    const x=w+side*2.28*m;
    if(x<-m||x>W+m)continue;
    g.save();g.translate(x,y);g.scale(side,1);g.drawImage(pillar,-m*.53,-m*1.72,m*1.04,m*1.9);g.restore()
   }
  }
  glow(g,W*.5,H*.14,H*.21,'#c7df8aee','#c4e37500');
  return lane
 }
 function motes(t,victory){
  const count=victory?78:45;
  for(let i=0;i<count;i++){
   let p=(i*17.34%11)/11, y=H*(1-(p+t*(.029+.006*(i%4)))%1),x=W*((i*.618033+.1)%1)+18*sin(i+t*1.6);
   if(!victory&&abs(x-W*.5)<M*1.7&&y>H*.29)continue;
   let r=(1+.85*sin(3*t+i))*(.5+M*.005);
   if(victory){g.save();g.translate(x,y);g.rotate(i+t*2);g.fillStyle=['#ffd359','#fff7a2','#53fbea'][i%3];g.fillRect(-r,-2*r,r*1.6,r*3.4);g.restore()}
   else{glow(g,x,y,r*4,'#ffeb6b88','#f2dc3200');disk(g,'#fffdab',x,y,r)}
  }
 }
 function finalScene(s,t){
  let entry=s.mode==='entry',a=entry?s.entry:s.dance+1.55,b=(a-1.55)*PI/.4;
  g.drawImage(base,0,0,W,H);
  let y=H*.634,x=W*.5,w=min(H*.70,W*.82);
  if(!entry)x+=sin(b/2)*w*.09;
  g.fillStyle=grad(g,0,H,'#04182a88','#03243d21','#03101dba');g.fillRect(0,0,W,H);
  for(let j=0;j<3;j++){
   let u=(a*1.25+j/3)%1;
   g.strokeStyle='rgba(178,255,255,'+(.78*(1-u))+')';g.lineWidth=1+3*(1-u);g.beginPath();g.ellipse(x,y,w*.78*u,w*.21*u,0,0,PI*2);g.stroke()
  }
  glow(g,x,y-w*.15,w*.57,'#91eaffbb','#30d7ff00');
  if(entry)spider(x,y,w*(.5+.5*min(1,a/1.35)),t*9,false);
  else spider(x,y,w,b,true);
  motes(t,true)
 }
 return (s,t)=>{
  let w=canvas.clientWidth,h=canvas.clientHeight,scale=min(devicePixelRatio||1,2,Math.sqrt(2420000/(w*h)));
  if(w!==W||h!==H||D!==scale){
   W=w;H=h;D=scale;M=min(W*.205,H*.186);
   canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);g.setTransform(D,0,0,D,0,0);
   location();still=null
  }
  if(!['paused','lost'].includes(s.mode))sceneT=t; t=sceneT;
  const entry=s.mode==='entry',win=s.mode==='win',menu=s.mode==='menu',p=s.mode==='play';
  let shake=lowMotion?0:entry?.034*max(0,1-s.entry/1.1)**1.5:p&&s.hit?.008*s.hit/.46:0;
  g.save();
  if(shake){g.translate(W*(.5+shake*sin(t*91)),H*(.5+shake*cos(t*116)));g.scale(1+shake*2.2,1+shake*2.2);g.translate(-W*.5,-H*.5)}
  if(win||entry&&s.entry>.58)finalScene(s,t);
  else{
   let lane;
   if(menu){
    if(!still){
     g.drawImage(forest,0,0,W,H);steps(s,t,true);
     still=sheet(canvas.width,canvas.height,q=>q.drawImage(canvas,0,0))
    }else g.drawImage(still,0,0,W,H)
   }else{
    g.drawImage(forest,0,0,W,H);lane=steps(s,t,false)
   }
   motes(t,false);
   if(menu){
    let size=min(H*.288,W*.47),x=W*.5+min(W*.185,H*.215),y=H*.619;
    giant(x,y,size,t*3.4);spider(W*.5-min(W*.14,H*.185),H*.675,min(H*.595,W*.68),t*4.5,false);
    rune(W*.5-min(W*.25,H*.31),H*.401,min(W*.19,H*.147),t)
   }else{
    const objects=[];
    for(const o of s.items){
     let z=o.z-s.distance;if(o.used||z>4.5||z<-.85)continue;
     const [Y,m]=lane(z);const X=W*.5+o.x*m;
     objects.push([z,()=>{
      if(o.coin){shade(X,Y,m*.52);rune(X,Y-m*(.275+.032*sin(t*5+o.z)),m*.59,t+o.z)}
      else g.drawImage(rock,X-m*.38,Y-m*.55,m*.76,m*.619)
     }])
    }
    let [E,u]=lane(-s.gap),[Y,m]=lane(0);
    giant(W*.5+s.enemy*u,E,min(H*.32,u*2.12),s.phase*.28);
    objects.push([0,()=>spider(W*.5+s.x*m,Y,m*1.97,s.phase*.32,false,s.lean)]);
    objects.sort((a,b)=>a[0]-b[0]).forEach(it=>it[1]());
    if(s.spark && s.age-s.spark.t<.34){
     let z=(s.age-s.spark.t)/.34;g.globalAlpha=1-z;
     for(let i=0;i<10;i++)disk(g,'#fff07a',W/2+s.spark.x*m+cos(i*2.4)*z*m*.52,Y-m*(.3+z*.44+sin(i*2.4)*z*.35),m*.028);
     g.globalAlpha=1
    }
    if(p&&s.boost>0){
     for(let j=0;j<24;j++){
      let a=j*2.4,k=.36+((j*13+t*3)%1)*.34;
      streak(g,'#ccffe467',1.8,W*(.5+k*cos(a)),H*(.5+k*sin(a)),W*(.5+k*1.14*cos(a)),H*(.5+k*1.14*sin(a)))
     }
    }
   }
  }
  if(entry){
   let u=s.entry;
   for(let i=0;i<4;i++){let k=(u-i*.12)*1.46;if(k<0||k>1)continue;
    g.strokeStyle='rgba(255,215,100,'+(1-k)+')';g.lineWidth=W*.022*(1-k);g.beginPath();g.arc(W/2,H*.54,k*max(W,H),0,2*PI);g.stroke()}
   g.fillStyle='rgba(255,227,130,'+(.78*max(0,1-abs(u-.58)*6))+')';g.fillRect(0,0,W,H)
  }
  g.restore()
 };
}
