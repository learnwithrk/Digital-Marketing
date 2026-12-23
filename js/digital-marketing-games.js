/* LearnWithRK Digital Marketing Games — standalone module, no build step. */
(() => {
const games = [
{id:"quiz",title:"Marketing Quiz Challenge",desc:"Timed questions on core digital marketing concepts.",kind:"quiz"},
{id:"match",title:"Match the Marketing Terms",desc:"Match key terms with their correct meanings.",kind:"match"},
{id:"sort",title:"Digital Marketing Sorter",desc:"Classify channels and media into the right groups.",kind:"sort"},
{id:"strategy",title:"Marketing Strategy Simulator",desc:"Choose actions for acquisition, retention and brand trust.",kind:"strategy"},
{id:"word",title:"Marketing Word Hunt",desc:"Find the key terms hidden in a word list.",kind:"word"},
{id:"artha",title:"Artha Branding Challenge",desc:"Apply ethical values to branding decisions.",kind:"artha"},
{id:"cac",title:"CAC and CLV Calculator",desc:"Calculate acquisition cost and customer lifetime value.",kind:"cac"},
{id:"ropo",title:"ROPO vs ROBO Detective",desc:"Identify cross-channel shopping behaviour.",kind:"ropo"}
];
const banks = {
quiz:[
["SEO primarily aims to…",["Improve organic search visibility","Pay for every impression","Replace customer service"],0],
["CAC means…",["Customer acquisition cost","Customer account credit","Campaign audience count"],0],
["CLV estimates…",["Total value of a customer relationship","Cost of a single click","Number of website visits"],0],
["Which is an owned channel?",["A brand's email newsletter","A customer's review","A paid search advert"],0],
["A high bounce rate may indicate…",["A mismatch between visitor intent and page","Guaranteed loyalty","High customer lifetime value"],0]
],
match:[
["CAC","Cost of acquiring one customer"],["CLV","Expected value over the customer relationship"],["SEO","Improving unpaid search visibility"],["SEM","Marketing through paid search"],["ROPO","Research online, purchase offline"],["ROBO","Research offline, buy online"],["CTR","Clicks divided by impressions"],["CRM","Managing customer relationships"]
],
sort:[
["Brand website","Owned media"],["Customer review","Earned media"],["Sponsored Instagram ad","Paid media"],["Email newsletter","Owned media"],["Influencer's unpaid mention","Earned media"],["Search advertisement","Paid media"]
],
strategy:[
["A campaign attracts many first-time buyers, but few return. What should you prioritise?",["Improve onboarding, service and retention","Increase discounts without measuring","Stop collecting feedback"],0],
["A small brand has a limited budget and strong customer reviews. What is a sensible next step?",["Encourage genuine referrals and useful content","Buy fake reviews","Hide all customer comments"],0],
["A checkout page has high abandonment. What should you test first?",["Simplify checkout and show total costs early","Add more mandatory fields","Make delivery charges unclear"],0]
],
artha:[
["A creator is paid to promote a product. What builds trust?",["Clearly disclose the sponsorship","Pretend it is an independent review","Make unsupported claims"],0],
["A company collects customer data for personalisation. What is the ethical choice?",["Explain purpose and collect only necessary data","Collect every available data point","Make withdrawal difficult"],0],
["A brand makes a mistake. What reflects Satya (truthfulness)?",["Acknowledge it and explain the remedy","Delete all criticism","Blame customers"],0]
],
ropo:[
["A shopper reads phone reviews online and buys from a local shop.",["ROPO","ROBO"],0],
["A shopper tests shoes in a store and orders them online.",["ROPO","ROBO"],1],
["A buyer compares prices on websites and completes purchase in a showroom.",["ROPO","ROBO"],0],
["A buyer checks a product in-store and later buys through an app.",["ROPO","ROBO"],1]
]
};
let db=null, fallback=true, name=localStorage.getItem("dm_game_name")||"";
try{if(window.FIREBASE_CONFIG&&window.firebase){if(!firebase.apps.length)firebase.initializeApp(window.FIREBASE_CONFIG);db=firebase.firestore();fallback=false;}}catch(e){console.warn(e);}
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function identity(){if(name)return Promise.resolve(name);let n=prompt("Enter your name for the leaderboard:");if(!n||!n.trim())return Promise.reject(Error("A name is required to play."));name=n.trim().slice(0,40);localStorage.setItem("dm_game_name",name);return Promise.resolve(name);}
function render(){ $("player").textContent=name?"Player: "+name:"Name will be requested when you start";$("games").innerHTML=games.map(g=>'<article class="game-tile"><h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p><button data-game="'+g.id+'">Play game</button></article>').join("");$("games").querySelectorAll("button").forEach(b=>b.onclick=()=>start(b.dataset.game));}
function questionView(title,items,mode){let i=0,score=0;const root=$("play");$("catalog").hidden=true;root.hidden=false;
function next(){if(i>=items.length){finish(title,score,items.length);return;}let item=items[i];let promptText=mode==="match"?"What does "+item[0]+" mean?":item[0];let opts=mode==="match"?[item[1],"A different marketing concept","None of these"]:item[1];root.innerHTML='<div class="play-panel"><div class="game-top"><strong>'+esc(title)+'</strong><span>Question '+(i+1)+' / '+items.length+'</span></div><h2>'+esc(promptText)+'</h2>'+opts.map((o,j)=>'<button class="choice" data-i="'+j+'">'+esc(o)+'</button>').join("")+'<p id="feedback" class="muted"></p></div>';root.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{root.querySelectorAll("button").forEach(x=>x.disabled=true);let correct=mode==="match"?Number(b.dataset.i)===0:Number(b.dataset.i)===item[2];if(correct)score++;$("feedback").textContent=correct?"Correct!":"Not quite. "+(mode==="match"?item[1]:item[1][item[2]]);let n=document.createElement("button");n.className="action";n.textContent="Continue";n.onclick=()=>{i++;next();};root.querySelector(".play-panel").append(n);});}
next();}
function start(id){identity().then(()=>{let g=games.find(x=>x.id===id);if(id==="cac"){calculator(g);return;}if(id==="word"){wordhunt(g);return;}if(id==="sort"){sorter(g);return;}questionView(g.title,banks[id],id==="match"?"match":"quiz");}).catch(e=>alert(e.message));}
function calculator(g){$("catalog").hidden=true;$("play").hidden=false;$("play").innerHTML='<div class="play-panel"><h2>'+g.title+'</h2><p>Enter total marketing spend and new customers acquired.</p><label>Marketing spend (₹)<input id="spend" type="number" min="0" value="30000"></label><br><label>New customers<input id="customers" type="number" min="1" value="100"></label><br><label>Average revenue per customer per year (₹)<input id="revenue" type="number" min="0" value="6000"></label><br><label>Gross margin (%)<input id="margin" type="number" min="0" max="100" value="40"></label><br><label>Expected relationship (years)<input id="years" type="number" min="0" value="3"></label><p id="calcresult"></p><button class="action" id="calc">Calculate</button><button class="action" id="calcfinish">Save activity</button></div>';const calc=()=>{let s=+$("spend").value,c=+$("customers").value,r=+$("revenue").value,m=+$("margin").value/100,y=+$("years").value;if(c<=0||m<0||m>1||[s,c,r,y].some(v=>v<0)){alert("Enter valid non-negative values; customers must be above zero.");return null;}let cac=s/c,clv=r*m*y,ratio=cac?clv/cac:0;$("calcresult").innerHTML='<div class="result">CAC: ₹'+cac.toFixed(2)+' · Estimated CLV: ₹'+clv.toFixed(2)+' · CLV:CAC: '+ratio.toFixed(2)+':1<br>'+(ratio>=3?"At or above the commonly used 3:1 reference.":"Below the commonly used 3:1 reference.")+'</div>';return ratio>=3?1:0;};$("calc").onclick=calc;$("calcfinish").onclick=()=>finish(g.title,calc()??0,1);}
function sorter(g){let i=0,score=0;let data=banks.sort;function next(){if(i===data.length){finish(g.title,score,data.length);return;}let [term,ans]=data[i];$("play").innerHTML='<div class="play-panel"><h2>'+g.title+'</h2><p>Classify: <strong>'+term+'</strong></p>'+["Owned media","Earned media","Paid media"].map(x=>'<button class="choice">'+x+'</button>').join("")+'</div>';$("play").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(b.textContent===ans)score++;i++;next();});} $("catalog").hidden=true;$("play").hidden=false;next();}
function wordhunt(g){const words=["SEO","SEM","BRAND","CLICK","EMAIL","MEDIA","LEAD","COST","VALUE"];let i=0;const shuffled=words.slice().sort(()=>Math.random()-.5);$("catalog").hidden=true;$("play").hidden=false;$("play").innerHTML='<div class="play-panel"><h2>'+g.title+'</h2><p>Find each marketing term in the list. Type the word exactly as shown.</p><p>'+shuffled.join(" · ")+'</p><input id="wordanswer" placeholder="Enter a term"><button class="action" id="wordcheck">Check</button><p id="wordfeedback"></p></div>';let score=0;const found=new Set();$("wordcheck").onclick=()=>{let v=$("wordanswer").value.trim().toUpperCase();if(words.includes(v)&&!found.has(v)){found.add(v);score++;$("wordfeedback").textContent="Found "+v+" ("+score+"/9)";}else $("wordfeedback").textContent="Try an unfound term from the list.";if(found.size===9)finish(g.title,score,9);};}
async function finish(title,score,total){$("play").innerHTML='<div class="play-panel"><h2>Activity complete</h2><div class="result"><strong>'+score+' / '+total+'</strong> correct</div><p>'+esc(title)+'</p><button class="action" id="again">Back to games</button></div>';$("again").onclick=()=>{$("play").hidden=true;$("catalog").hidden=false;render();};const rec={name,quizId:"dm-"+title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),quizTitle:title,score,total,percent:Math.round(score/total*100),timestamp:Date.now()};try{if(db){await db.collection("scores").add({...rec,timestamp:firebase.firestore.FieldValue.serverTimestamp()});}else{let a=JSON.parse(localStorage.getItem("dm_scores")||"[]");a.push(rec);localStorage.setItem("dm_scores",JSON.stringify(a));}}catch(e){console.warn("Score save failed",e);let a=JSON.parse(localStorage.getItem("dm_scores")||"[]");a.push(rec);localStorage.setItem("dm_scores",JSON.stringify(a));}loadBoard();}
async function loadBoard(){let rows=[];try{if(db){let s=await db.collection("scores").orderBy("score","desc").limit(100).get();rows=s.docs.map(d=>d.data()).filter(x=>String(x.quizId||"").startsWith("dm-")).slice(0,20);}else rows=JSON.parse(localStorage.getItem("dm_scores")||"[]").sort((a,b)=>b.percent-a.percent).slice(0,20);}catch(e){rows=JSON.parse(localStorage.getItem("dm_scores")||"[]");} $("leaderboard").innerHTML=rows.length?'<table class="lb"><tr><th>Name</th><th>Game</th><th>Score</th><th>%</th></tr>'+rows.map(r=>'<tr><td>'+esc(r.name||"Learner")+'</td><td>'+esc(r.quizTitle||"")+'</td><td>'+r.score+'/'+r.total+'</td><td>'+r.percent+'%</td></tr>').join("")+'</table>':'<p class="muted">No scores yet. Be the first to play.</p>';}
render();loadBoard();
})();