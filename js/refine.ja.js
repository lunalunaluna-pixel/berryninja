const prefs=JSON.parse(localStorage.getItem('bn95options')||'{}'),quality=JSON.parse(localStorage.getItem('bn95cups')||'{}')
let daily=false,dayKey='',seed95=1,streak=0,longest=0,level=-1,freeze=0
const grades=['未完成','普通','上品','特上','極品']
function date95(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date())}
function random95(){return daily?(seed95=seed95*16807%2147483647)/2147483647:Math.random()}
function tier(){return daily?Math.min(4,Math.floor(wave/10)): [500,1500,3000,5000].filter(n=>score>=n).length}
function grade95(){
 if(stage!==4||!brewMatch())return 0
 let s=computeFlavorProfile().sums,a=s.map(x=>x/s.reduce((u,v)=>u+v)),[l,t,d,b,r]=a,n=new Set(slicedBerries.map(x=>x.id)).size
 let fine=[Math.min(t,b)>=.4&&Math.abs(t-b)<=.12,l>=.8,Math.min(d,r)>=.4,Math.max(...a)-Math.min(...a)<=.06,t>=.8,Math.min(b,r)>=.43,d>=.8,r>=.8,b>=.8,n>=10,n>=4][brewTarget]
 return !fine?1:slicedCount<6?2:perfect<4?3:4
}
function extra95(which,g){
 if(which==='options'){
 for(let [key,name] of [['low','軽量エフェクト'],['dim','点滅軽減'],['buzz','精密斬り振動']]){
 let el=document.createElement('button');function sync(){el.textContent=name+' · '+(prefs[key]?'開':'關');el.setAttribute('aria-pressed',!!prefs[key])}
 el.onclick=()=>{prefs[key]=!prefs[key];localStorage.setItem('bn95options',JSON.stringify(prefs));sync()};sync();g.append(el)}
 }
 if(which==='daily'){
 let day=date95(),a=document.createElement('button');a.className='daily-card';a.style.gridColumn='1/-1'
 a.innerHTML='<b>日替わり修行 ／ '+day+'</b><span>45秒・ライフ3・固定きのみ順</span><span>'+['精密斬り+5点','連撃ボーナス2倍','きのみごとに+3点'][Number(day.replaceAll('-',''))%3]+'</span><span>今日の最高 '+(localStorage.getItem('bn95day'+day)||0)+' 点</span><b>挑戦開始</b>'
 a.onclick=()=>{archive.close();stage=0;practice=false;daily=true;startGame()};g.append(a)
 }
}
function ink95(){
 if(prefs.low)return
 ctx.save()
 if(stage===1){
 ctx.strokeStyle=['#ffe598','#eda49b','#98dcce','#ffde8a','#fff4d4'][Math.min(4,loot>>2)]
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(ax,ay-height*.14,36+i*5+Math.sin(elapsed*4)*3,6+i*2,0,0,7);ctx.lineWidth=2;ctx.stroke()}
 }else if(stage===2){
 ctx.strokeStyle='#fff1c4aa'
 for(let i=0;i<6;i++){let x=ax-(Math.cos(elapsed*1.35)>0?1:-1)*(35+(elapsed*115+i*26)%180),y=ay+i*5;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+25,y-9,x+75,y-5);ctx.stroke()}
 }else if(stage===3){
 for(let e of entities)if(e.mark&&!e.sliced&&e.age>=e.lock){ctx.strokeStyle='#ffdf89';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,e.radius+12,-1.57,-1.57+6.28*(e.limit-e.age)/(e.limit-e.lock));ctx.stroke()}
 }
 ctx.restore()
}
const fine95=['甘さ・苦さが各40%以上、差12%以内','辛さ80%以上','渋さ・酸味が各40%以上','五味の差6%以内','甘さ80%以上','苦さ・酸味が各43%以上','渋さ80%以上','酸味80%以上','苦さ80%以上','きのみ10種類','きのみ4種類']
function seal95(c){
 c.save();c.translate(185,35);c.rotate(-.12);c.strokeStyle='#aa3926';c.fillStyle='#a53221';c.lineWidth=2;c.strokeRect(-16,-20,32,40);c.strokeRect(-13,-17,26,34);c.font='15px Yuji,Iansui,serif';c.textAlign='center';let word=stage===4?grades[grade95()]:'錦醸';c.fillText(word[0],0,-3);c.fillText(word[1],0,13);c.restore()
}
