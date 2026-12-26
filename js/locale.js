// Keep the game playable even if the browser blocks persistent storage.
const store96=(()=>{const ram=new Map();return {
 getItem(k){if(ram.has(k))return ram.get(k);try{return localStorage.getItem(k)}catch{return null}},
 setItem(k,v){try{localStorage.setItem(k,String(v));ram.delete(k)}catch{ram.set(k,String(v))}},
 object(k){try{const v=JSON.parse(this.getItem(k));if(v&&typeof v==='object')return v}catch{}return {}}
}})();
// Shared runtime localization. Switch language in the existing document (no reload).
const initialLang=(()=>{const q=new URLSearchParams(location.search).get('lang'),file=location.pathname.split('/').pop(),valid=v=>['zh','en','ja'].includes(v);let saved;try{saved=store96.getItem('berryNinjaLang')}catch{};return valid(q)?q:valid(saved)?saved:file==='en.html'?'en':file==='ja.html'?'ja':navigator.language?.startsWith('ja')?'ja':navigator.language?.startsWith('en')?'en':'zh'})();
let locale=initialLang;
const L=(zh,en,ja)=>locale==='en'?en:locale==='ja'?ja:zh;
const localizedDOM={"4":{"text":["請將裝置橫放","Rotate your device","端末を横向きにしてください"]},"5":{"text":["轉為橫向後即可點擊右上角「全螢幕」並開始遊戲","Turn to landscape, then tap fullscreen to play.","横向きにしてから右上の全画面ボタンを押すと遊べます。"]},"7":{"aria-label":["音量設定","Audio settings","音量設定"]},"8":{"aria-label":["切換全螢幕","Toggle fullscreen","全画面切替"]},"13":{"text":["最高分：0","Best: 0","最高得点：0"]},"17":{"aria-label":["音量設定","Audio settings","音量設定"]},"18":{"aria-label":["暫停遊戲","Pause game","一時停止"],"title":["暫停遊戲","Pause game","一時停止"]},"21":{"aria-label":["切換全螢幕","Toggle fullscreen","全画面切替"]},"22":{"aria-label":["音量設定","Audio settings","音量設定"]},"24":{"text":["音量設定","Audio settings","音量設定"]},"25":{"aria-label":["關閉音量設定","Close audio settings","音量設定を閉じる"]},"27":{"text":["背景音樂","Music","音楽"]},"29":{"aria-label":["背景音樂音量","Music volume","音楽の音量"]},"31":{"text":["遊戲音效","Effects","効果音"]},"33":{"aria-label":["遊戲音效音量","Effects volume","効果音の音量"]},"34":{"text":["全部靜音","Mute all","すべてミュート"]},"43":{"text":["完成調飲","Finish blend","調合完了"]},"44":{"aria-label":["飛水手裡劍","Water Shuriken","みずしゅりけん"]},"61":{"text":["特別修行","Trials","特別修行"]},"62":{"text":["修行卷物","Scrolls","修行巻物"]},"75":{"text":["甲賀忍蛙","Greninja","ゲッコウガ"]},"78":{"text":["錦繪・居合道場","Woodblock Iaido","錦絵・居合道場"]},"79":{"text":["寶可夢樹果忍者","Pokémon Berry Ninja","ポケモン きのみ忍者"]},"83":{"text":["樹果圖鑑","Berries","きのみ図鑑"]},"84":{"text":["寶可夢圖鑑","Pokémon","ポケモン図鑑"]},"86":{"aria-label":["上一頁樹果","Previous berries","前のきのみ"]},"89":{"aria-label":["下一頁樹果","Next berries","次のきのみ"]},"96":{"text":["橙橙果","Oran Berry","オレンのみ"]},"97":{"text":["中型・+15","Medium · +15","中型・+15"]},"98":{"text":["五味","All flavors","五味"]},"101":{"text":["文柚果","Sitrus Berry","オボンのみ"]},"102":{"text":["大型・+1 HP","Large · +1 HP","大型・+1 HP"]},"103":{"text":["五味","All flavors","五味"]},"106":{"text":["蘋野果","Leppa Berry","ヒメリのみ"]},"107":{"text":["中型・+1 PP","Medium · +1 PP","中型・+1 PP"]},"108":{"text":["辣","Spicy","辛"]},"111":{"text":["莓莓果","Rawst Berry","チーゴのみ"]},"112":{"text":["小型・+25","Small · +25","小型・+25"]},"113":{"text":["苦","Bitter","苦"]},"116":{"text":["凰梨果","Pinap Berry","パイルのみ"]},"117":{"text":["大型・+10","Large · +10","大型・+10"]},"118":{"text":["辣・酸","Spicy・Sour","辛・酸"]},"121":{"text":["莓榴果","Tamato Berry","マトマのみ"]},"122":{"text":["中型・+20","Medium · +20","中型・+20"]},"123":{"text":["辣・澀","Spicy・Dry","辛・渋"]},"126":{"text":["金枕果","Durin Berry","ドリのみ"]},"127":{"text":["大型・+14","Large · +14","大型・+14"]},"128":{"text":["苦・酸","Bitter・Sour","苦・酸"]},"131":{"text":["玉黍果","Cornn Berry","モコシのみ"]},"132":{"text":["中型・+22","Medium · +22","中型・+22"]},"133":{"text":["甜・苦","Sweet・Bitter","甘・苦"]},"136":{"text":["樂芭果","Aguav Berry","バンジのみ"]},"137":{"text":["中型・+18","Medium · +18","中型・+18"]},"138":{"text":["辣・甜","Spicy・Sweet","辛・甘"]},"141":{"text":["異奇果","Wiki Berry","ウイのみ"]},"142":{"text":["小型・+25","Small · +25","小型・+25"]},"143":{"text":["甜・澀","Sweet・Dry","甘・渋"]},"146":{"text":["椰木果","Pamtre Berry","シーヤのみ"]},"147":{"text":["大型・+12","Large · +12","大型・+12"]},"148":{"text":["澀・苦","Dry・Bitter","渋・苦"]},"151":{"text":["櫻子果","Cheri Berry","クラボのみ"]},"152":{"text":["小型・+30","Small · +30","小型・+30"]},"153":{"text":["辣","Spicy","辛"]},"156":{"text":["零餘果","Chesto Berry","カゴのみ"]},"157":{"text":["小型・+20","Small · +20","小型・+20"]},"158":{"text":["酸","Sour","酸"]},"161":{"text":["木子果","Lum Berry","ラムのみ"]},"162":{"text":["中型・+20","Medium · +20","中型・+20"]},"163":{"text":["辣甜澀苦","Spicy, Sweet, Dry, Bitter","辛・甘・渋・苦"]},"166":{"text":["桃桃果","Pecha Berry","モモンのみ"]},"167":{"text":["中型・+18","Medium · +18","中型・+18"]},"168":{"text":["甜","Sweet","甘"]},"171":{"text":["利木果","Aspear Berry","ナナシのみ"]},"172":{"text":["中型・+18","Medium · +18","中型・+18"]},"173":{"text":["澀","Dry","渋"]},"176":{"text":["福祿果","Payapa Berry","ウタンのみ"]},"177":{"text":["中型・+20","Medium · +20","中型・+20"]},"178":{"text":["酸・甜","Sour・Sweet","酸・甘"]},"181":{"text":["番荔果","Yache Berry","ヤチェのみ"]},"182":{"text":["大型・+14","Large · +14","大型・+14"]},"183":{"text":["酸・澀","Sour・Dry","酸・渋"]},"186":{"text":["西梨果","Wepear Berry","セシナのみ"]},"187":{"text":["小型・+25","Small · +25","小型・+25"]},"188":{"text":["酸・苦","Sour・Bitter","酸・苦"]},"192":{"text":["啃果蟲 ","Applin ","カジッチュ "]},"194":{"text":["蟲撲","Pounce","とびつく"]},"198":{"text":["櫻花寶 ","Cherubi ","チェリンボ "]},"200":{"text":["櫻花寶使用大晴天","Cherubi used Sunny Day!","チェリンボのにほんばれ！"]},"201":{"text":["視線干擾2.2秒","Vision obscured for 2.2s","2.2秒間視界妨害"]},"204":{"text":["甜竹竹 ","Bounsweet ","アマカジ "]},"206":{"text":["甜甜香氣","Sweet Scent","あまいかおり"]},"207":{"text":["招引啃果蟲 6 秒","Attract Applin for 6s","6秒間カジッチュを引き寄せる"]},"209":{"aria-label":["開始遊戲","Start game","ゲーム開始"]},"212":{"text":["開始","Start","開始"]},"213":{"text":["修 行","TRAIN","修行"]},"216":{"tail":["滑動切開樹果，連擊得高分","Swipe berries; chain slices for points.","きのみをスワイプで斬り、連撃で高得点。"]},"220":{"tail":["漏切樹果或切到啃果蟲，扣一顆心","Missing berries or slicing Applin costs a life.","きのみを逃すかカジッチュを斬るとライフ減少。"]},"229":{"text":["敏捷蟲","Accelgor","アギルダー"]},"231":{"aria-label":["暫停修行","Paused","修行中断"]},"233":{"text":["暫停修行","Paused","修行中断"]},"234":{"text":["目前分數：0","Score: 0","現在の得点：0"]},"236":{"text":["音量設定","Audio settings","音量設定"]},"237":{"text":["繼續遊戲","Resume","再開"]},"238":{"text":["返回主畫面","Back to title","タイトルへ"]},"242":{"text":["修行結束","Training complete","修行終了"]},"251":{"text":["五 味 譜","Flavor profile","五味の譜"]},"258":{"text":["分","pts","点"]},"259":{"text":["新紀錄","NEW","新記録"]},"265":{"text":["回標題","Title","タイトルへ"]},"266":{"text":["再玩一次","Play again","もう一度"]}};
function applyLocaleDOM(){
 document.documentElement.lang=L('zh-Hant','en','ja');
 document.title=L('寶可夢樹果忍者','Pokémon Berry Ninja','ポケモン きのみ忍者')+' · V9.7';
 const i=locale==='en'?1:locale==='ja'?2:0;
 for(const el of document.querySelectorAll('[data-locale-node]')){
  const translations=localizedDOM[el.dataset.localeNode];if(!translations)continue;
  for(const [key,values] of Object.entries(translations)){
   const value=values[i];if(key==='text'){
    const node=[...el.childNodes].find(n=>n.nodeType===3);if(node)node.nodeValue=value;else el.prepend(document.createTextNode(value));
   }else if(key==='tail'){if(el.nextSibling?.nodeType===3)el.nextSibling.nodeValue=value;}else el.setAttribute(key,value);
  }
 }
 const b=document.getElementById('languageBtn');b.title=L('語言','Language','言語');b.setAttribute('aria-label',b.title);
 document.querySelectorAll('#languageMenu button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.lang===locale)));
}
function setLocale(lang){
 if(!['zh','en','ja'].includes(lang))return;
 locale=lang;try{store96.setItem('berryNinjaLang',lang)}catch{};
 // replaceState keeps bookmarked language in sync, without navigation or fullscreen exit.
 const u=new URL(location.href);u.searchParams.set('lang',lang);try{history.replaceState(null,'',u)}catch{};
 applyLocaleDOM();refreshLocalizedGame();AudioMix.refresh();updateFsButtons();
}
applyLocaleDOM();try{store96.setItem('berryNinjaLang',locale)}catch{};
const languageMenu=document.getElementById('languageMenu'),languageBtn=document.getElementById('languageBtn');
function closeLanguageMenu(){languageMenu.hidden=true;languageBtn.setAttribute('aria-expanded','false')}
languageBtn.onclick=e=>{e.stopPropagation();languageMenu.hidden=!languageMenu.hidden;languageBtn.setAttribute('aria-expanded',String(!languageMenu.hidden))};
languageMenu.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-lang]');if(b){setLocale(b.dataset.lang);closeLanguageMenu();languageBtn.focus()}};
document.addEventListener('click',e=>{if(!e.target.closest('#languageMenu')&&!e.target.closest('#languageBtn'))closeLanguageMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!languageMenu.hidden){closeLanguageMenu();languageBtn.focus()}});
localizedDOM["200"].text = [
  "大晴天",
  "Sunny Day",
  "にほんばれ"
];
applyLocaleDOM();
