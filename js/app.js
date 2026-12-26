(() => {
  const $ = id => document.getElementById(id);
  const state = {screen:"home", stage:0, stars:0, sound:true, completed:[], unit:1};
  const stages = [
    {title:"听一听",type:"listen",prompt:"听一听，认识身体部位！",zh:"点播放，听听这个词。"},
    {title:"找一找",type:"find",prompt:"帮 Dino 找到正确的身体部位！",zh:"听声音，再点选图片。"},
    {title:"放一放",type:"place",prompt:"把鼻子送回 Dino 的脸上！",zh:"点击正确位置，帮助 Dino。"},
    {title:"配一配",type:"match",prompt:"找出相同的图片和单词！",zh:"先听发音，再配对。"},
    {title:"听音辨图",type:"audio",prompt:"听声音，选出你听到的词！",zh:"认真听一听。"},
    {title:"开口说",type:"speak",prompt:"跟着恐龙朋友说一说！",zh:"先听示范，再试着跟读。"},
    {title:"故事时间",type:"story",prompt:"Dino 的五官在哪里？",zh:"看图听故事。"},
    {title:"欢乐嘉年华",type:"party",prompt:"太棒啦！完成身体部位大挑战！",zh:"完成最后挑战，收集星星。"}
  ];
  const words = window.DINO_CONTENT.units[0].words;
  let currentWord = words[0], solved = false, matched = [];
  function speak(word=currentWord.word){ if(!state.sound || !("speechSynthesis" in window)) return; speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(word);u.lang="en-US";u.rate=.82; speechSynthesis.speak(u); }
  function sayFeedback(msg){ $("feedback").textContent=msg; }
  function setScreen(name){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));$(name+"-screen").classList.add("active");state.screen=name;}
  function updateStars(){ $("progress-pill").textContent="⭐ "+state.stars; }
  function chooseWord(){ currentWord=words[Math.floor(Math.random()*words.length)]; }
  function options(correct){const rest=words.filter(w=>w.word!==correct.word).sort(()=>Math.random()-.5).slice(0,2);return [correct,...rest].sort(()=>Math.random()-.5);}
  function complete(){if(solved)return;solved=true;state.stars++;updateStars();$("next-stage").disabled=false;sayFeedback("太棒啦！你做到了！⭐");}
  function render(){
    solved=false;matched=[];const s=stages[state.stage];$("stage-count").textContent=`第 ${state.stage+1} / 8 关`;$("stage-title").textContent=s.title;$("stage-badge").textContent=`GAME 0${state.stage+1}`;$("stage-stars").textContent=state.stars;$("stage-bar").style.width=((state.stage+1)/8*100)+"%";$("next-stage").disabled=true;sayFeedback("准备好了吗？点一点开始吧！");
    const area=$("game-content");area.innerHTML="";
    const prompt=document.createElement("div");prompt.className="game-prompt";prompt.textContent=s.prompt;area.append(prompt);
    if(s.type==="listen"){chooseWord();area.insertAdjacentHTML("beforeend",`<div class="big-emoji">${currentWord.emoji}</div><div class="big-word">${currentWord.word}</div><div>${currentWord.zh}</div>`);$("listen-btn").onclick=()=>{speak();sayFeedback("听到了吗？再听一次也可以！");};setTimeout(()=>speak(),350);}
    if(s.type==="find"||s.type==="audio"||s.type==="party"){chooseWord();area.insertAdjacentHTML("beforeend",`<div class="big-word">${s.type==="audio"?"🔊 听声音找图片":currentWord.word}</div><div class="choice-row" id="choices"></div>`);options(currentWord).forEach(w=>{const b=document.createElement("button");b.className="choice";b.textContent=w.emoji;b.setAttribute("aria-label",w.zh);b.onclick=()=>{if(w===currentWord){b.classList.add("correct");complete();}else{b.classList.add("wrong");sayFeedback("再试一次，你可以的！");setTimeout(()=>b.classList.remove("wrong"),450);}};$("choices").append(b);});$("listen-btn").onclick=()=>{speak();sayFeedback("听一听，再选图片！");};if(s.type==="audio")setTimeout(()=>speak(),350);}
    if(s.type==="place"){area.insertAdjacentHTML("beforeend",`<div class="big-emoji">🦕</div><div class="choice-row"><button class="choice" id="nose-place">👃</button><button class="choice" id="eye-place">👀</button><button class="choice" id="mouth-place">👄</button></div><div>点一点，把鼻子放回去</div>`);$("nose-place").onclick=()=>{complete();sayFeedback("鼻子回到正确位置啦！");};["eye-place","mouth-place"].forEach(id=>$(id).onclick=()=>sayFeedback("再找找看，鼻子在哪里呢？"));$("listen-btn").onclick=()=>speak("nose");}
    if(s.type==="match"){area.insertAdjacentHTML("beforeend",`<div class="choice-row" id="match-row"></div>`);const list=[...words.slice(0,3)].sort(()=>Math.random()-.5);list.forEach(w=>{const b=document.createElement("button");b.className="choice";b.textContent=w.emoji;b.onclick=()=>{if(!matched.includes(w)){matched.push(w);b.classList.add("correct");speak(w.word);sayFeedback("找到了："+w.zh);if(matched.length===list.length)complete();}};$("match-row").append(b);});const labels=document.createElement("div");labels.className="choice-row";labels.style.marginTop="12px";list.forEach(w=>{const b=document.createElement("button");b.className="listen-btn";b.textContent=w.word;b.onclick=()=>{if(matched.includes(w)){sayFeedback("这张已经配好啦！");return;}if(!matched.some(x=>x.word===w.word)){matched.push(w);b.style.background="#dff5e7";speak(w.word);if(matched.length>=list.length)complete();}};labels.append(b);});area.append(labels);$("listen-btn").onclick=()=>speak("nose");}
    if(s.type==="speak"){chooseWord();area.insertAdjacentHTML("beforeend",`<div class="big-emoji">${currentWord.emoji}</div><div class="big-word">${currentWord.word}</div><div>${currentWord.zh}</div><button class="listen-btn" id="try-say">🎤 我来试试</button>`);$("listen-btn").onclick=()=>speak();$("try-say").onclick=()=>{if("speechSynthesis" in window){speak(currentWord.word);sayFeedback("跟着示范声音说一说吧！完成后点继续。");}complete();};}
    if(s.type==="story"){area.insertAdjacentHTML("beforeend",`<div class="big-emoji">🦖 💛 👃 👀 👄</div><div class="big-word">Hello, Dino!</div><p>Dino has a nose, two eyes and a mouth.</p><p>你好，Dino 有鼻子、眼睛和嘴巴。</p>`);$("listen-btn").onclick=()=>{speak("Hello Dino. Dino has a nose, two eyes and a mouth.");};}
    if(s.type==="story"){$("next-stage").disabled=false;}
    if(s.type==="party"){/* choice task above completes */}
    if(state.stage===7){$("next-stage").textContent="完成冒险 ✓";}else{$("next-stage").textContent="继续 ➜";}
  }
  function next(){if(state.stage<7){state.stage++;render();}else{state.completed.push("S-U01");localStorage.setItem("dinoTownProgress",JSON.stringify({stars:state.stars,completed:state.completed}));sayFeedback("恭喜完成身体乐园！你是小小探险家！");$("next-stage").disabled=true;$("next-stage").textContent="返回小镇";$("next-stage").onclick=()=>setScreen("home");}}
  $("start-adventure").onclick=()=>setScreen("unit");$("back-home").onclick=()=>setScreen("home");$("next-stage").onclick=next;
  document.querySelectorAll(".map-node").forEach(n=>n.onclick=()=>{if(n.dataset.unit==="1"){state.stage=0;setScreen("unit");render();}else{alert("这个地点正在建设中，先来身体乐园冒险吧！");}});
  $("sound-toggle").onclick=()=>{state.sound=!state.sound;$("sound-toggle").textContent=state.sound?"🔊":"🔇";if(!state.sound&&"speechSynthesis"in window)speechSynthesis.cancel();};
  try{const saved=JSON.parse(localStorage.getItem("dinoTownProgress")||"{}");state.stars=saved.stars||0;state.completed=saved.completed||[];}catch(e){}updateStars();
})();
