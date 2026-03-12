// --- GLOBAL NAVIGATION ---
function hideAll() { document.querySelectorAll('.container').forEach(el => el.classList.add('hidden')); }
function goHome() { hideAll(); document.getElementById('page-menu').classList.remove('hidden'); }
function openGame(gameId) {
    hideAll(); 
    document.getElementById('page-' + gameId).classList.remove('hidden');
    if(gameId === 'game-spelling') { spIndex = 0; spNext(); }
    if(gameId === 'game-grammar') { grIndex = 0; grNext(); }
    if(gameId === 'game-sentence') { sbIndex = 0; sbNext(); }
    if(gameId === 'game-pointing') ptNext();
    if(gameId === 'game-colour') { clNext(); }
    if(gameId === 'game-book') bkStart();
}

function speak(text) {
    if ('speechSynthesis' in window) {
        let u = new SpeechSynthesisUtterance(text); u.rate = 0.9; window.speechSynthesis.speak(u);
    }
}

// --- GAME 1: SPELLING & PLURALS ---
const spData = [
    { emojis: "🐱🐱🐱", numWord: "three", itemWrong: "cat", itemRight: "cats" },
    { emojis: "🐶", numWord: "one", itemWrong: "dogs", itemRight: "dog" }
];
let spIndex = 0, spStage = 1; 

function spNext() {
    if(spIndex >= spData.length) { document.getElementById('sp-visual').innerHTML = "🎉 Done!"; return; }
    spStage = 1;
    document.getElementById('sp-blank1').innerText = "___"; document.getElementById('sp-blank2').innerText = "___";
    document.getElementById('sp-feedback').innerText = ""; document.getElementById('sp-next').style.display = "none";
    document.getElementById('sp-visual').innerText = spData[spIndex].emojis;
    spLoadOptions();
}

function spLoadOptions() {
    let opts = document.getElementById('sp-options'); opts.innerHTML = ""; let q = spData[spIndex];
    let arr = spStage === 1 ? [q.numWord, "two"].sort(()=>Math.random()-0.5) : [q.itemRight, q.itemWrong].sort(()=>Math.random()-0.5);
    
    arr.forEach(word => {
        let btn = document.createElement('button'); btn.className = 'option-btn'; btn.innerText = word;
        btn.onclick = () => {
            if((spStage === 1 && word === q.numWord) || (spStage === 2 && word === q.itemRight)) {
                if(spStage === 1) { document.getElementById('sp-blank1').innerText = word; spStage = 2; spLoadOptions(); } 
                else { 
                    document.getElementById('sp-blank2').innerText = word; 
                    document.getElementById('sp-feedback').innerHTML = "⭐ Correct! ⭐"; document.getElementById('sp-feedback').className="correct";
                    opts.innerHTML = ""; document.getElementById('sp-next').style.display = "block"; spIndex++;
                }
            } else { speak("Try again"); }
        };
        opts.appendChild(btn);
    });
}

// --- GAME 2: GRAMMAR HERO ---
const grData = [
    { text: "I <span id='gr-blank' class='blank'>___</span> Ken.", ans: "am", opts: ["am", "is", "are"] },
    { text: "Jim <span id='gr-blank' class='blank'>___</span> three turtles.", ans: "has", opts: ["has", "have"] }
];
let grIndex = 0;
function grNext() {
    if(grIndex >= grData.length) { document.getElementById('gr-sentence').innerHTML = "🎉 Done!"; document.getElementById('gr-options').innerHTML=""; return; }
    let q = grData[grIndex]; document.getElementById('gr-sentence').innerHTML = q.text;
    document.getElementById('gr-feedback').innerText = ""; document.getElementById('gr-next').style.display = "none";
    let opts = document.getElementById('gr-options'); opts.innerHTML = "";
    q.opts.forEach(w => {
        let btn = document.createElement('button'); btn.className = 'option-btn'; btn.innerText = w;
        btn.onclick = () => {
            if(w === q.ans) {
                document.getElementById('gr-blank').innerText = w; document.getElementById('gr-feedback').innerText = "⭐ Wonderful!";
                document.getElementById('gr-feedback').className = "correct"; opts.innerHTML = ""; document.getElementById('gr-next').style.display = "block"; grIndex++;
            } else { speak("Try again"); }
        };
        opts.appendChild(btn);
    });
}

// --- GAME 3: SENTENCE BUILDER ---
const sbData = [ 
    { words: ["The", "horse", "is", "big."], ans: "The horse is big." },
    { words: ["What", "colours", "are", "the", "hamsters?"], ans: "What colours are the hamsters?" }
];
let sbIndex = 0, currentSbBuild = [];

function sbNext() {
    if(sbIndex >= sbData.length) { 
        document.getElementById('built-sentence').innerHTML = "🎉 Done!"; 
        document.getElementById('sb-options').innerHTML = ""; 
        document.getElementById('sb-clear').style.display = "none";
        document.getElementById('sb-next').style.display = "none";
        return; 
    }
    sbRender(); 
}

function sbRender() {
    currentSbBuild = []; 
    document.getElementById('built-sentence').innerHTML = ""; 
    document.getElementById('sb-feedback').innerText = ""; 
    document.getElementById('sb-next').style.display = "none";
    
    let q = sbData[sbIndex]; 
    let shuffled = [...q.words].sort(()=>Math.random()-0.5);
    let opts = document.getElementById('sb-options'); 
    opts.innerHTML = "";
    
    shuffled.forEach(w => {
        let btn = document.createElement('div'); btn.className = 'word-tile'; btn.innerText = w;
        btn.onclick = () => {
            currentSbBuild.push(w); btn.style.display = "none";
            document.getElementById('built-sentence').innerHTML = currentSbBuild.map(word => `<div class="word-tile">${word}</div>`).join('');
            
            if(currentSbBuild.length === q.words.length) {
                if(currentSbBuild.join(" ") === q.ans) {
                    document.getElementById('sb-feedback').innerText = "⭐ Great Job!"; 
                    document.getElementById('sb-feedback').className="correct";
                    document.getElementById('sb-next').style.display = "block"; 
                    sbIndex++;
                } else { 
                    document.getElementById('sb-feedback').innerText = "Oops! Click 'Clear' to try again."; 
                    document.getElementById('sb-feedback').className="incorrect"; 
                }
            }
        };
        opts.appendChild(btn);
    });
}

function sbClear() {
    if(sbIndex < sbData.length) {
        sbRender(); // Reloads the current sentence without skipping ahead
    }
}

// --- GAME 4: POINTING GAME ---
function ptNext() {
    document.getElementById('pt-feedback').innerText = ""; document.getElementById('pt-next').style.display = "none";
    document.getElementById('pt-blank').innerText = "___";
    let btns = document.querySelectorAll('#pt-options .option-btn'); btns.forEach(b => b.disabled = false);
    
    window.ptIsNear = Math.random() < 0.5; window.ptIsSingular = Math.random() < 0.5;
    window.ptAns = (window.ptIsNear && window.ptIsSingular) ? "this" : (!window.ptIsNear && window.ptIsSingular) ? "that" : (window.ptIsNear && !window.ptIsSingular) ? "these" : "those";
    
    let emoji = window.ptIsSingular ? "🚗" : "🚗🚗🚗";
    document.getElementById('pt-visual').innerHTML = `<div>👉</div> ${window.ptIsNear ? '' : '<div class="spacer"></div>'} <div>${emoji}</div>`;
    document.getElementById('pt-word').innerText = window.ptIsSingular ? "car" : "cars";
}
function ptCheck(ans) {
    if(ans === window.ptAns) {
        document.getElementById('pt-blank').innerText = ans; document.getElementById('pt-feedback').innerText = "⭐ Perfect!";
        document.getElementById('pt-feedback').className = "correct"; document.getElementById('pt-next').style.display = "block";
        document.querySelectorAll('#pt-options .option-btn').forEach(b => b.disabled = true);
    } else { document.getElementById('pt-feedback').innerHTML = "Try again! Look at the space and the objects."; document.getElementById('pt-feedback').className = "incorrect"; }
}

// --- GAME 5: COLOUR MATCH ---
function clNext() {
    document.getElementById('cl-feedback').innerText = ""; document.getElementById('cl-next').style.display = "none";
    document.getElementById('cl-blank').innerText = "_______";
    document.querySelectorAll('#cl-options .option-btn').forEach(b => b.disabled = false);
    
    window.clIsPlural = Math.random() < 0.5;
    document.getElementById('cl-visual').innerHTML = window.clIsPlural ? "🍎🍎" : "🍎";
    document.getElementById('cl-item').innerText = window.clIsPlural ? "two apples" : "an apple";
    document.getElementById('cl-color').innerText = "red";
    window.clAns = window.clIsPlural ? "They are" : "It is";
}
function clCheck(ans) {
    if(ans === window.clAns) {
        document.getElementById('cl-blank').innerText = ans; document.getElementById('cl-feedback').innerText = "⭐ Awesome!";
        document.getElementById('cl-feedback').className = "correct"; document.getElementById('cl-next').style.display = "block";
        document.querySelectorAll('#cl-options .option-btn').forEach(b => b.disabled = true);
    } else { document.getElementById('cl-feedback').innerText = "Try again!"; document.getElementById('cl-feedback').className = "incorrect"; }
}

// --- GAME 6: BOOK EXPLORER ---
function bkStart() {
    document.getElementById('bk-title').innerText = "Happy Pets"; document.getElementById('bk-author').innerText = "Mr. Bean";
    document.getElementById('bk-illustrator').innerText = "Miss Honey"; document.getElementById('bk-art').innerText = "🐶🐱";
    window.bkQuestions = [
        { q: "Who is the author?", ans: "Mr. Bean", opts: ["Mr. Bean", "Miss Honey"] },
        { q: "<span id='bk-blank' class='blank'>____</span> draws the pictures.", ans: "Miss Honey", opts: ["Mr. Bean", "Miss Honey"] }
    ];
    window.bkIndex = 0; bkNext();
}
function bkNext() {
    if(window.bkIndex >= window.bkQuestions.length) { document.getElementById('bk-question').innerHTML = "🎉 Book Finished!"; document.getElementById('bk-options').innerHTML=""; document.getElementById('bk-next').style.display="none"; return; }
    let q = window.bkQuestions[window.bkIndex];
    document.getElementById('bk-question').innerHTML = q.q; document.getElementById('bk-feedback').innerText = ""; document.getElementById('bk-next').style.display = "none";
    let opts = document.getElementById('bk-options'); opts.innerHTML = "";
    q.opts.forEach(w => {
        let btn = document.createElement('button'); btn.className = 'option-btn'; btn.innerText = w;
        btn.onclick = () => {
            if(w === q.ans) {
                if(document.getElementById('bk-blank')) document.getElementById('bk-blank').innerText = w;
                document.getElementById('bk-feedback').innerText = "⭐ Great!"; document.getElementById('bk-feedback').className="correct";
                opts.innerHTML = ""; document.getElementById('bk-next').style.display = "block"; window.bkIndex++;
            } else { document.getElementById('bk-feedback').innerText = "Look closely at the cover!"; document.getElementById('bk-feedback').className="incorrect"; }
        };
        opts.appendChild(btn);
    });
}
