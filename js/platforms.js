/* Kurosaw - platforms.js
   Platform list for "Studios & Platforms" (Home tiles + platform.html).
   Each platform picks its titles with the `match` rule below. Edit the words
   (separated by |) to move a show to another platform, or add a new platform. */
var PLATFORMS=[
 {id:'netflix',name:'Netflix',
  match:/stranger things|alice in borderland|all of us are dead|sweet home|hellbound|gyeongseong|d\.p\.|business proposal|the glory|vincenzo|black knight|move to heaven|king the land|weak hero|bloodhounds|parasyte: the grey|blue eye samurai|devil may cry|castlevania|baki|dorohedoro|when life gives you tangerines|tomb raider king|20th century girl|twinkling watermelon|my demon|mercy for none|hierarchy|trauma code|karma|forgotten island|itaewon class|alchemy of souls|true beauty|ranma|sakamoto days|rurouni kenshin|guardian: the lonely/i},
 {id:'prime',name:'Prime Video',
  match:/the mighty nein|vinland saga|ghost in the shell|gundam|game of thrones|terror in resonance|parasyte: the maxim|gantz|the drops of god|undercover high school|final table|the penthouse|the roundup|four hands/i},
 {id:'crunchyroll',name:'Crunchyroll',
  match:/hell's paradise|noble reincarnation|jujutsu|solo leveling|dr\. stone|re:zero|demon slayer|my hero academia|attack on titan|frieren|dan da dan|kaiju no|spy x family|tower of god|blue box|rent-a-girlfriend|black clover|fire force|one piece|dragon ball|fairy tail|haikyu|chainsaw man|mashle|eminence in shadow|overlord|reincarnated as a slime|mushoku tensei|hunter x hunter|naruto|one-punch man|blue lock|mob psycho|jojo|tokyo ghoul|code geass|fullmetal|assassination classroom|food wars|sword art online|dandadan|wind breaker|kaguya|angel next door|quintessential|my happy marriage|dangers in my heart|shangri-la|goblin slayer|no game no life|konosuba|charlotte|toilet-bound|summer time rendering|dead mount|ragna crimson|gachiakuta|mushoku|radiant|clevatess|witch hat|the beginning after the end|log horizon|akudama|black butler|sparks of tomorrow|my dress-up darling|darling in the franxx|welcome to demon school|aoashi|captain tsubasa|blue exorcist|bartender|cells at work|summit of the gods/i},
 {id:'disney',name:'Disney+',
  match:/doraemon|bleach|ne zha|weightlifting fairy|royal cat|boys over flowers|hotarubi|suzume|snow queen/i}
];
function platBrand(id){
 if(id=='netflix')return '<b class="pw nf">NETFLIX</b>';
 if(id=='prime')return '<b class="pw pv"><span>prime</span> <i>video</i></b>';
 if(id=='crunchyroll')return '<b class="pw cr"><u></u>crunchyroll</b>';
 return '<b class="pw dp">Disney<em>+</em></b>';
}
function platItems(id){
 var p=PLATFORMS.filter(function(x){return x.id==id})[0];
 if(!p||!window.A)return [];
 return A.filter(function(a){return p.match.test(a.t)});
}
