/* Shared audio mixer. One music element for the entire game. */
const AudioMix=(()=>{
  const read=(k,f)=>{try{return store96.getItem(k)??f}catch{return f}};
  const write=(k,v)=>{try{store96.setItem(k,String(v))}catch{}};
  const clamp=(v,f)=>Number.isFinite(Number(v))?Math.max(0,Math.min(100,Number(v))):f;
  const state={music:clamp(read('berryMusicVolume',45),45),effects:clamp(read('berryEffectsVolume',85),85),mute:read('pokemonBerryMuted','0')==='1'};
  const bgm=new Audio('assets/audio/ninja-theme.mp3?v=970');bgm.loop=true;bgm.preload='none';bgm.playsInline=true;
  const panel=document.getElementById('audioSettings');
  const effects=new Map();let context=null,musicBus=null,effectsBus=null,unlocked=false,active=true,playPending=false;
  const api={state,bgm,get effectsBus(){return effectsBus},onchange:null};
  function registerEffect(el,level){effects.set(el,{level,node:null});apply();}
  function connectEffects(){for(const [el,def] of effects)if(!def.node&&context&&effectsBus){try{def.node=context.createMediaElementSource(el);const gain=context.createGain();gain.gain.value=def.level;def.node.connect(gain).connect(effectsBus);el.volume=1;}catch{}}}
  function activate(){
    if(!context){const AC=window.AudioContext||window.webkitAudioContext;if(AC){try{
      context=new AC();musicBus=context.createGain();effectsBus=context.createGain();
      const mix=context.createDynamicsCompressor();
      mix.threshold.value=-8;mix.knee.value=5;mix.ratio.value=4;mix.attack.value=.004;mix.release.value=.15;
      const warmth=context.createBiquadFilter();warmth.type='highshelf';warmth.frequency.value=4300;warmth.gain.value=-1.8;
      const rumble=context.createBiquadFilter();rumble.type='highpass';rumble.frequency.value=32;
      musicBus.connect(rumble).connect(warmth).connect(mix);effectsBus.connect(mix);mix.connect(context.destination);
      context.onstatechange=()=>{if(context.state==='interrupted'&&active&&!document.hidden&&unlocked)context.resume().catch(()=>{})};
      connectEffects();
    }catch{musicBus=null}}}
    // Must occur directly within a user gesture on mobile.
    if(context&&active&&!document.hidden)context.resume().catch(()=>{});
    apply();return context;
  }
  function smooth97(param,v){
    if(param.next97===v)return;
    const now=context.currentTime;
    if(param.next97==null)param.value=v;
    else {param.cancelScheduledValues(now);param.setTargetAtTime(v,now,.009)}
    param.next97=v;
  }
  function apply(){
    const gate=state.mute?0:1;
    if(musicBus&&!fallback){bgm.volume=1;smooth97(musicBus.gain,gate*state.music/100);}else bgm.volume=gate*state.music/100;
    if(effectsBus)smooth97(effectsBus.gain,gate*state.effects/100);
    for(const [el,def] of effects)if(!def.node)el.volume=gate*def.level*state.effects/100;
  }
  let source=null,fallback=false;
  // Match both channels at one shared splice. Keep transients and avoid phase cancellation.
  function joinLoop(buffer){
    const rate=buffer.sampleRate,n=buffer.length,channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
    if(n<rate)return buffer;
    let best=-Infinity,k=0;
    for(let m=Math.round(rate*.038);m<rate*.084;m+=2){
      let ab=0,aa=0,bb=0;
      for(const x of channels)for(let j=0;j<m;j+=6){
        const u=x[n-m+j],v=x[j];ab+=u*v;aa+=u*u;bb+=v*v;
      }
      const score=2*ab/(aa+bb+1e-12);
      if(score>best){best=score;k=m}
    }
    const out=context.createBuffer(channels.length,n-k,rate);
    channels.forEach((x,c)=>{
      const y=out.getChannelData(c);y.set(x.subarray(0,n-k));
      for(let j=0;j<k;j++){
        const u=j/(k-1),angle=1.57079632679*u*u*(3-2*u);
        const a=Math.cos(angle),b=Math.sin(angle);
        y[j]=(x[n-k+j]*a+x[j]*b)/Math.sqrt(1+2*a*b*Math.max(0,best));
      }
    });
    return out;
  }
  async function play(){
    if(!unlocked||!active||document.hidden||playPending||source||!bgm.paused)return;
    playPending=true;
    try{
      if(!context||!musicBus||fallback)throw Error('media fallback');
      const response=await fetch(bgm.src);
      if(!response.ok)throw Error('audio unavailable');
      const bytes=await response.arrayBuffer(),bytesLength=bytes.byteLength,raw=await context.decodeAudioData(bytes);
      let buffer=raw,start=0,end=raw.duration;
      // Match two performances of the same phrase. The intro plays just once.
      if(bytesLength===878872 && Math.abs(raw.duration-36.9)<.04){
        const rate=raw.sampleRate;let delay=Math.round(rate*1094272/44100);
        const a=Math.round(rate*11.23),n=Math.round(rate*.23);
        // Refine the splice for resampling on mobile audio devices.
        const left=raw.getChannelData(0);let bestMatch=-Infinity,shift=0;
        for(let off=-5;off<=5;off++){let m=0;
          for(let j=a;j<a+n;j+=4)m+=left[j]*left[j+delay+off];
          if(m>bestMatch){bestMatch=m;shift=off}
        }
        delay+=shift;
        let xy=0,xx=0,yy=0;
        for(let c=0;c<raw.numberOfChannels;c++){
          const x=raw.getChannelData(c);
          for(let j=a;j<a+n;j+=3){xy+=x[j]*x[j+delay];xx+=x[j]*x[j];yy+=x[j+delay]*x[j+delay]}
        }
        const corr=xy/Math.sqrt(xx*yy+1e-18);
        if(corr>.65){
          for(let c=0;c<raw.numberOfChannels;c++){
            const x=raw.getChannelData(c);
            for(let i=0;i<n;i++){
              const j=a+i,u=i/(n-1),m=u*u*(3-2*u);
              x[j+delay]=((1-m)*x[j+delay]+m*x[j])/Math.sqrt(1-2*m*(1-m)*(1-corr));
            }
          }
          start=(a+n)/rate;end=(a+n+delay)/rate;
        }
      }
      if(!start){buffer=joinLoop(raw);end=buffer.duration}
      const node=context.createBufferSource();node.buffer=buffer;node.loop=true;
      node.loopStart=start;node.loopEnd=end;
      if(!active||document.hidden)await context.suspend().catch(()=>{});
      const onset=context.createGain();
      node.connect(onset).connect(musicBus);
      onset.gain.setValueAtTime(0,context.currentTime);onset.gain.linearRampToValueAtTime(1,context.currentTime+.04);
      node.start(0);source=node;
    }catch(error){
      fallback=true;apply();
      if(active&&!document.hidden&&bgm.paused)try{await bgm.play();if(!active||document.hidden)bgm.pause()}catch{}
    }finally{playPending=false}
  }
  Object.defineProperty(api,'loopSource',{get:()=>source});
  function unlock(){if(document.hidden||!active)return;unlocked=true;activate();play();}
  function sleep(){active=false;bgm.pause();if(context&&context.state!=='closed')context.suspend().catch(()=>{});}
  function wake(){if(document.hidden)return;active=true;if(unlocked){activate();play();}}
  function refresh(){
    apply();
    const silent=state.mute||(state.music===0&&state.effects===0);
    for(const id of ['coverMuteBtn','hudMuteBtn']){
      const b=document.getElementById(id);
      b.title=L('音量設定','Audio settings','音量設定');b.setAttribute('aria-label',silent?L('音量設定（靜音）','Audio (muted)','音量設定（ミュート）'):L('音量設定','Audio settings','音量設定'));b.setAttribute('aria-haspopup','dialog');
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3Z" fill="#e6c17755"/>'+(silent?'<path d="M16 9L22 15M22 9L16 15"/>':'<path d="M15 8Q20 12 15 16M18 4Q26 12 18 20"/>')+'</svg>';
    }
    for(const [id,key] of [['musicLevel','music'],['effectsLevel','effects']]){
      const el=document.getElementById(id);el.value=state[key];el.style.setProperty('--level',state[key]+'%');
      document.getElementById(key+'Value').textContent=state[key]+'%';
    }
    const button=document.getElementById('muteAll');button.textContent=state.mute?L('解除靜音','Unmute all','ミュート解除'):L('全部靜音','Mute all','すべてミュート');button.setAttribute('aria-pressed',String(state.mute));
  }
  function save(){write('berryMusicVolume',state.music);write('berryEffectsVolume',state.effects);write('pokemonBerryMuted',+state.mute);refresh();api.onchange?.();}
  for(const [id,key] of [['musicLevel','music'],['effectsLevel','effects']])document.getElementById(id).addEventListener('input',e=>{state[key]=clamp(e.target.value,0);save();});
  document.getElementById('muteAll').onclick=()=>{state.mute=!state.mute;save();unlock();};
  document.getElementById('audioClose').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();}});
  // Do not tie music to game screen changes, pause, retry, or result.
  document.addEventListener('pointerdown',unlock,{capture:true,passive:true});document.addEventListener('keydown',unlock,{capture:true});
  document.addEventListener('visibilitychange',()=>document.hidden?sleep():wake());
  window.addEventListener('pagehide',sleep);window.addEventListener('pageshow',wake);
  window.addEventListener('blur',()=>{if(document.hidden)sleep()});window.addEventListener('focus',wake);
  document.addEventListener('freeze',sleep);document.addEventListener('resume',wake);
  bgm.addEventListener('pause',()=>{if(unlocked&&active&&!document.hidden&&!bgm.ended)setTimeout(play,300)});
  Object.assign(api,{activate,registerEffect,refresh,open(){refresh();if(!panel.open)panel.showModal();},sleep,wake});
  return api;
})();
