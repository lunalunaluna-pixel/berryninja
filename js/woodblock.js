// All dimensions are local to the 180 × 110 print. Each glaze has a separate silhouette and motif.
const vessels97=[
 [38,21,12,'#704470','#372748','#e9c681','M-38 -9Q-34 10 -10 15L-10 20L-19 25H19L10 20V15Q34 10 38 -9Z'],
 [35,16,12,'#b83c2a','#632336','#ffcc76','M-35 -9L-28 5L-20 11L-12 18V24H12V18L20 11L28 5L35 -9Z'],
 [25,20,9,'#54927c','#174f53','#eee19e','M-25 -15L-22 23Q0 29 22 23L25 -15Z'],
 [39,25,13,'#254866','#102f42','#f7cb70','M-39 -9Q-39 12 -23 19L-21 25H21L23 19Q39 12 39 -9Z'],
 [36,24,12,'#bf743d','#693b2d','#ffe9a7','M-36 -9Q-41 26 0 26Q41 26 36 -9Z'],
 [24,19,9,'#49406a','#241933','#d9c4ee','M-24 -15Q-15 -7 -27 4Q-36 25 0 26Q36 25 27 4Q15 -7 24 -15Z'],
 [22,20,8,'#377a84','#184056','#bcdfd1','M-22 -17L-16 22Q0 30 16 22L22 -17Z'],
 [40,17,13,'#dce5da','#6595a9','#23405c','M-40 -9Q-35 9 -16 15L-14 23H14L16 15Q35 9 40 -9Z'],
 [29,23,11,'#424242','#18242a','#e3c493','M-29 -12Q-30 17 -19 21L-17 25H17L19 21Q30 17 29 -12Z'],
 [36,26,12,'#2f6570','#153c53','#f3d098','M-36 -10L-31 13L-18 24H18L31 13L36 -10Z'],
 [32,20,11,'#ad505d','#702e48','#ffe1b5','M-32 -10Q-24 18 -9 15V21L-20 25H20L9 21V15Q24 18 32 -10Z']
];
const cupCache97=new Map();
function vessel97(c,x,y,i,t=0,pour=0){
 const [r,,h,body,dark,gold,d]=vessels97[i],lip=[-9,-9,-15,-9,-9,-15,-17,-9,-12,-10,-10][i],ink='#212536',milk='#fff0c6',juice=drinks[i][1];
 c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';
 if(!cupCache97.has(i)){
 const a=document.createElement('canvas');a.width=360;a.height=300;const g=a.getContext('2d');g.scale(3,3);g.translate(60,60);g.lineJoin=g.lineCap='round';
 function paint(p,f,s=ink,w=1.6){if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}}
 function path(d,...args){paint(new Path2D(d),...args)}
 function oval(x,y,w,h,f,s=null,l=1.4,rot=0){let p=new Path2D();p.ellipse(x,y,w,h,rot,0,7);paint(p,f,s,l)}
 function flower(x,y,size,n,f){g.save();g.translate(x,y);for(let j=0;j<n;j++){g.rotate(2*Math.PI/n);oval(0,-size*.6,size*.29,size*.56,f,ink,.55)}oval(0,0,size*.25,size*.25,'#eab554');g.restore()}
 oval(0,27,37,5,'#16293b55');oval(0,26,23,3,'#16293b66');
 if(i===8)path('M23 -6Q49 -15 38 5Q32 14 24 14L23 9Q38 5 35 -2Q34 -5 25 1Z',body);
 const shape=new Path2D(d);paint(shape,body,ink,2.3);g.save();g.clip(shape);
 path('M-48 -2Q-10 26 32 -7L46 -6V33H-48Z',dark,null);
 for(let j=-55;j<55;j+=3)path('M'+j+' 28l22 -27',null,'#141f3440',.7);
 path('M-40 -4Q0 17 40 -4M-33 14Q0 28 33 14',null,gold,1.25);
 if(i===0||i===5){oval(-2,10,8,8,gold);oval(1,7,7,7,dark);for(let j of [-16,11,16])oval(j,10+j%3,1,1,gold)}
 if(i===1||i===10)flower(0,9,8,i===1?8:5,gold);
 if(i===2||i===6){for(let j=-18;j<22;j+=7)path('M'+j+' -3q-4 13 0 26',null,gold,1);path('M-24 13Q0 19 24 13',null,gold,2)}
 if(i===3)for(let j=-2;j<=2;j++){g.save();g.translate(j*12,12-Math.abs(j)*2);path('M0 -6L6 0L0 6L-6 0Z',[juice,'#c64f34','#b4c88c','#e8bc52','#ac869e'][j+2],gold,1);g.restore()}
 if(i===4)for(let j=-28;j<=30;j+=8)path('M'+j+' -4q-5 16 4 27',null,gold,1.2);
 if(i===7||i===9){for(let j=-3;j<=3;j++)for(let k=0;k<3;k++)path('M'+(j*14-7+k*2)+' 15a'+(7-k*2)+' '+(7-k*2)+' 0 0 1 '+(14-4*k)+' 0',null,gold,1);if(i===9)path('M-18 11L-3 -1L4 6L9 0L20 11',milk,ink,1)}
 if(i===8)for(let j=-3;j<=3;j++)path('M'+(j*6)+' 3l-4 10',null,gold,1);
 g.restore();oval(0,lip,r,h,milk,ink,2);oval(0,lip,r-3,h-2,dark);oval(0,lip+1,r-4,h-3,juice,ink,.8);
 path('M'+(-r*.68)+' '+lip+'q8 -6 19 -4',null,milk,2);
 if([0,1,5,8,10].includes(i)){
  path('M6 '+lip+'L25 -39',null,ink,3.5);path('M6 '+lip+'L25 -39',null,gold,1.6)
  if(i===5||i===0){for(let j=0;j<3;j++)oval(15+j*5,-25-j*6,5,5,[milk,juice,gold][j],ink)}
  else if(i===8){path('M17 -26Q3 -27 6 -40Q20 -36 17 -26M21 -31Q33 -42 39 -37Q35 -25 21 -31','#91a65b')}
  else flower(24,-35,11,i===1?8:5,i===1?'#de5534':'#ffd6c4')
 }else{
  for(let j=0;j<3;j++){g.save();g.translate(11,lip-4);g.rotate(-.8+j*.91);path('M0 0Q-10 -14 3 -29Q8 -10 0 0',j===1?'#659451':'#a9b85a');path('M1 -2L2 -22',null,ink,.7);g.restore()}
  if(i===7||i===2){oval(-14,lip-9,11,11,'#f8d45f',ink);oval(-14,lip-9,8,8,'#f4bc52',milk);for(let j=0;j<6;j++){g.save();g.translate(-14,lip-9);g.rotate(j*Math.PI/3);path('M0 0V-8',null,milk,1);g.restore()}}
  else if(i===6)flower(15,-30,8,5,'#83b6cf')
  else for(let j=0;j<3;j++){let x=-20+9*j,y=lip-7-j%2*5;oval(x,y,6,6,['#bc4136','#e5b34e','#576a91'][j],ink);oval(x-2,y-2,1.5,1,milk)}
 }
 cupCache97.set(i,a)
 }
 c.drawImage(cupCache97.get(i),-60,-60,120,100);
 c.strokeStyle=milk;c.lineWidth=1.3;c.beginPath();c.ellipse(0,lip+2,r*.49,h*.32,0,t,t+2.4);c.stroke();
 if(pour){c.globalAlpha=pour;for(let j=0;j<3;j++){c.beginPath();c.ellipse(-9+6*j,lip-5-(t*19+j*7)%19,1.6,2.4,0,0,7);c.fillStyle=milk;c.fill()}}
 c.restore()
}
