let score =
Number(localStorage.getItem("brainbattleScore"))|| 0;
let answered=false;
let totalCorrect=
Number(localStorage.getItem("totalCorrect"))||0;
let currentStreak=
Number(localStorage.getItem("brainbattleStreak"))||0;
let bestStreak=
Number(localStorage.getItem("bestStreak"))||0;
console.log("BrainBattle JavaScript is working!");
document.querySelector("#score").textContent =
score;
document.querySelector("#nav-score").textContent 
=score;
document.querySelector("#leaderboard-points").textContent 
=score;
document.querySelector("#total-correct").textContent=
totalCorrect;
document.querySelector("#current-streak").textContent=
currentStreak;
document.querySelector("#best-streak").textContent=
bestStreak;
let correctAnswer="HTML"
function selectArena(arenaName){
    document.querySelector("#quiz-title").textContent
     = 
    arenaName + "Arena";
    const challenges ={
        "Subject Challenge":{
            question:"Which planet is known as the Red Planet?",
            options:["Earth","Mars","Venus","Jupiter"],
            answer:"Mars"
        },
        "Mystery Puzzles":{
            question:"What has keys but cannot open locks?",
            options:["Doors","Piano","Box","Map"],
            answer:"Piano"
        },
        "Coding Challenge":{
            question:"Which language creates website structure?",
            options:["HTML","CSS","Python","Java"],
            answer:"HTML"
        },
        "Real-Life Problem Solving":{
            question:"What should you do first during a fire emergency?",
            options:["Hide","Raise Alarm","Take Photos","Ignore It"],
            answer:"Raise Alarm"
        },
        "Team Competitions":{
            question:"What is important for successful teamwork?",
            options:["Communication","Silence","Arguments","Competitions"],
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
            question:"What does learning from misakes help you do?",
            options:["Give Up","Improve","Forget","Avoid Learning"],
            answer:"Improve"
        }
    };
    const challenge=challenges[arenaName];
    console.log("Selected challenge:",challenge);
    if(!challenge){
        console.log("Challenge not found:",arenaName);
        return;
    }
    correctAnswer=challenge.answer;
    answered=false;
    document.querySelector("#quiz-feedback").textContent="";
    document.querySelector("#question-text").textContent=
    challenge.question;
    document.querySelector("#answer-options").innerHTML=
    challenge.options.map(option=>
        `<button onclick="checkAnswer('${option}',this)">${option}</button>`
    ).join("");
    document.querySelector(".score-info").scrollIntoView({
        behavior:"smooth",
        block:"start"
    });
}
function checkAnswer(answer,button){
    if(answered){
        return;
    }
    answered=true;
    if(answer===correctAnswer){
        button.classList.add("correct-answer");
        score=score+10;
        totalCorrect++;
        currentStreak++;
        localStorage.setItem("brainbattleStreak",currentStreak);
        if(currentStreak>bestStreak){
            bestStreak=currentStreak;
            
        }
        localStorage.setItem("totalCorrect",totalCorrect);
        localStorage.setItem("bestStreak",bestStreak);
        document.querySelector("#total-correct").textContent=
        totalCorrect;
        document.querySelector("#current-streak").textContent=
        currentStreak;
        document.querySelector("#best-streak").textContent=
        bestStreak;
        localStorage.setItem("brainbattleScore",score);
        document.querySelector("#score").textContent=
        score;
        document.querySelector("#leaderboard-points").textContent
        =score;
        updateAchievement();
        document.querySelector("#nav-score").textContent =
        score;
        updateAchievement();
        document.querySelector("#quiz-feedback").innerHTML=
        "&#10004;Correct!Excellent work!";}else{
            button.classList.add("wrong-answer");
            currentStreak=0;
            document.querySelector("#current-streak").textContent=
            currentStreak;
            document.querySelector("#quiz-feedback").innerHTML=
            "&#10006:Not quite!Your streak has reset,Keep trying!"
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
function updateAchievement(){
    let achievement ="&#127793;Beginner";
    if(score>=500){
        achievement="&#128081;Champion";
    }
    else if(score>=250){
        achievement="&#129504;Brain Master";
    }
    else if(score>=100){
        achievement="&#11088;Rising Star";
    }
    document.querySelector("#achievement").innerHTML 
    =achievement;
}
updateAchievement(score);
function updateLeaderboard() {
    const leaderboard = document.querySelector(".leaderboard-card");
    const players = Array.from(leaderboard.querySelectorAll(".leader"));

    players.sort((a, b) => {
        const scoreA=parseInt(a.querySelector("p").textContent, 10);  
        const scoreB=parseInt(b.querySelector("p").textContent, 10);     
         return scoreB - scoreA;
    });

    players.forEach((player, index) => {
        player.querySelector("span").innerHTML =
            ["&#129351;", "&#129352;", "&#129353;"][index];

        leaderboard.appendChild(player);
    });
}

updateLeaderboard();