let score =
Number(localStorage.getItem("brainbattleScore"))|| 0;
let answered=false;
console.log("BrainBattle JavaScript is working!");
document.querySelector("#score").textContent =
score;
document.querySelector("#nav-score").textContent 
=score;
document.querySelector("#leaderboard-points").textContent 
=score;
let correctAnswer="HTML"
function selectArena(arenaName){
    document.querySelector("#quiz-title").textContent 
    =
    arenaName + "Arena";
    const challenges={
        "Subject Challenge":{
            question:"Which planet is known as the Red Planet?",
            options:["Earth","Mars","Venus","Jupiter"],
            answer:"Mars"
        },
        "Mystery Puzzles":{
            question:"What has keys but cannot open locks?",
            options:["Door","Piano","Box","Map"],
            answer:"Piano"
        },
        "Coding Challenge":{
            question:"Which language creates website structure?",
            options:["HTML","CSS","Python","Java"],
            answer:"HTML"
        },
        "Real-Life Problem Solving":{
            question:"What is important for successful teamwork?",
            options:["Communication","Silence","Arguments","Competition"],
            answer:"Communication"
        },
        "Boss Battle":{
            question:"What is 12*12?",
            options:["124","144","132","154"],
            answer:"144"
        },
        "Brain Power-Ups":{
            question:"Which skill helps solve problems?",
            options:["Critical Thinking","Guessing","Ignoring","Memorising"],
            answer:"Critical Thinking"
        },
        "Adaptive Challenge":{
            question:"What does learning from mistakes help you do?",
            options:["Give Up","Improve","Forget","Avoid Learning"],
            answer:"Improve"
        }
    };
    const challenge=challenges[arenaName];
    correctAnswer=challenge.answer;
    answered=false;
    document.querySelector("#quiz-feedback").textContent="";
    document.querySelector("#question-text").textContent=
    challenge.question;
    document.querySelector("#answer-options").innerHTML=
    challenge.options.map(option =>
        `<button onclick="checkAnswer('${option}')">${option}</button>`
    ).join("");

        document.querySelector("#quiz-area").scrollIntoView
        ({
            behavior:"smooth"
        });
    }
function checkAnswer(answer){
    if(answered){
        return;
    }
    answered=true;
    if(answer===correctAnswer){
        score=score+10;
        localStorage.setItem("brainbattleScore",score);
        document.querySelector("#score").textContent=
        score;
        document.querySelector("#leaderboard-points").textContent
        =score;
        document.querySelector("#nav-score").textContent =
        score;
        document.querySelector("#quiz-feedback").innerHTML=
        "&#10004;Correct!Excellent work!";}else{
        document.querySelector("#quiz-feedback").innerHTML =
        "&#10006;Not quite! Try again.";
    }
}

function saveNickname(){
    let nickname=
    document.querySelector("#nickname-input").value.trim();
    if(nickname==""){
        alert("Please enter a nickname!");
        return;
    }
    localStorage.setItem("brainbattleNickname",nickname);
    document.querySelector("#profile-name").textContent=nickname;
    document.querySelector("#leaderboard-name").textContent
    =nickname;
    document.querySelector("#nickname-input").style.display =
    "none";
    document.querySelector("#profile button").style.display
    ="none";
}
let savedNickname =
localStorage.getItem("brainbattleNickname");
if(savedNickname){
    document.querySelector("#profile-name").textContent
    = savedNickname;
    document.querySelector("#leaderboard-name").textContent
    =savedNickname;
    document.querySelector("#nickname-input").style.display=
    "none";
    document.querySelector("#profile button").style.display
    ="none";
}
