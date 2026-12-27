let score =
Number(localStorage.getItem("brainbattleScore"))|| 0;
let answered=false;
let totalCorrect=
Number(localStorage.getItem("totalCorrect"))||0;
let currentStreak=
Number(localStorage.getItem("brainbattleStreak"))||0;
let bestStreak=
Number(localStorage.getItem("bestStreak"))||0;
let completedChallenges = Number(
    localStorage.getItem("completedChallenges")
) || 0;
let completedChallengeTypes = JSON.parse(
    localStorage.getItem("completedChallengeTypes")
) || [];
let currentQuestionIndex = 0;
let currentChallengeQuestions = [];
let selectedDifficulty = "Easy";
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
let correctAnswer="HTML";
let currentArena="";
let mysteryMissionLevel=0;
let mysteryMissionCompleted=false;
let bossBattleLevel = 0;
let bossBattleCompleted=false;
let timerInterval = null;
let timeLeft = 30;
let totalTime = 30;
const mysteryMissionQuestions = [
    {
        question: "What has keys but cannot open locks?",
        options: ["Door", "Piano", "Box", "Map"],
        answer: "Piano"
    },
    {
        question: "What has a face and two hands but no arms or legs?",
        options: ["Clock", "Robot", "Doll", "Statue"],
        answer: "Clock"
    },
    {
        question: "What gets wetter the more it dries?",
        options: ["Soap", "Towel", "Sponge", "Rain"],
        answer: "Towel"
    }
];

const bossBattleQuestions = [
    {
        question: "What is 17 * 18?",
        options: ["296", "306", "316", "286"],
        answer: "306"
    },
    {
        question: "Find the next number: 2, 6, 12, 20, 30, ?",
        options: ["36", "40", "42", "44"],
        answer: "42"
    },
    {
        question: "What is the decimal value of binary 101101?",
        options: ["43", "44", "45", "46"],
        answer: "45"
    }
];
const challengeQuestionBank = {

    "Subject Challenge": [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Venus", "Jupiter"],
            answer: "Mars"
        },
        {
            question: "What is the largest ocean?",
            options: ["Atlantic", "Indian", "Pacific", "Arctic"],
            answer: "Pacific"
        },
        {
            question: "What is the chemical symbol for Gold?",
            options: ["Ag", "Au", "Fe", "Go"],
            answer: "Au"
        },
        {
            question: "What is 15 multiplied by 4?",
            options: ["45", "50", "60", "65"],
            answer: "60"
        },
        {
            question: "Which gas do plants absorb?",
            options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
            answer: "Carbon dioxide"
        }
    ],
    "Coding Challenge": [
    {
        question: "Which language creates website structure?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "C", "SQL"],
        answer: "CSS"
    },
    {
        question: "Which symbol ends most statements in C?",
        options: [".", ";", ":", ","],
        answer: ";"
    },
    {
        question: "Which data type stores whole numbers in C?",
        options: ["float", "char", "int", "double"],
        answer: "int"
    },
    {
    question: "Which HTML tag creates a hyperlink?",
    options: ["link tag", "a tag", "p tag", "h1 tag"],
    answer: "a tag"
    }
],
"Real-Life Problem Solving": [
    {
        question: "What should you do first during a fire emergency?",
        options: ["Hide", "Raise Alarm", "Take Photos", "Ignore It"],
        answer: "Raise Alarm"
    },
    {
        question: "What should you do if you find a lost wallet?",
        options: ["Keep It", "Throw It", "Report It", "Ignore It"],
        answer: "Report It"
    },
    {
        question: "What is the best way to save water?",
        options: ["Leave Taps Open", "Fix Leaks", "Waste Water", "Ignore Leaks"],
        answer: "Fix Leaks"
    },
    {
        question: "What should you do before crossing a road?",
        options: ["Run Quickly", "Look Both Ways", "Use Phone", "Close Eyes"],
        answer: "Look Both Ways"
    },
    {
        question: "What is the best response to cyberbullying?",
        options: ["Fight Back", "Share Password", "Report and Block", "Ignore Safety"],
        answer: "Report and Block"
    }
],
"Team Competitions": [
    {
        question: "What is important for successful teamwork?",
        options: ["Communication", "Silence", "Arguments", "Competition"],
        answer: "Communication"
    },
    {
        question: "What should team members do when someone shares an idea?",
        options: ["Ignore", "Listen", "Laugh", "Interrupt"],
        answer: "Listen"
    },
    {
        question: "What helps a team achieve its goals?",
        options: ["Cooperation", "Fighting", "Blaming", "Avoiding Work"],
        answer: "Cooperation"
    },
    {
        question: "What should happen when a team faces a problem?",
        options: ["Give Up", "Blame Others", "Work Together", "Ignore It"],
        answer: "Work Together"
    },
    {
        question: "Which quality makes a good team leader?",
        options: ["Selfishness", "Leadership", "Anger", "Carelessness"],
        answer: "Leadership"
    }
],
"Brain Power-Ups": [
    {
        question: "Which skill helps solve problems?",
        options: ["Critical Thinking", "Guessing", "Ignoring", "Memorising"],
        answer: "Critical Thinking"
    },
    {
        question: "What helps improve memory?",
        options: ["Regular Practice", "Avoiding Study", "Distraction", "Sleeping Less"],
        answer: "Regular Practice"
    },
    {
        question: "Which activity improves logical thinking?",
        options: ["Puzzle Solving", "Random Guessing", "Ignoring Problems", "Copying"],
        answer: "Puzzle Solving"
    },
    {
        question: "What is the best way to learn from mistakes?",
        options: ["Repeat Them", "Ignore Them", "Understand Them", "Give Up"],
        answer: "Understand Them"
    },
    {
        question: "Which skill helps generate new ideas?",
        options: ["Creativity", "Carelessness", "Laziness", "Fear"],
        answer: "Creativity"
    }
],
"Adaptive Challenge": [
    {
        question: "What does learning from mistakes help you do?",
        options: ["Give Up", "Improve", "Forget", "Avoid Learning"],
        answer: "Improve"
    },
    {
        question: "If a problem is difficult, what should you do?",
        options: ["Quit", "Try Another Method", "Ignore It", "Panic"],
        answer: "Try Another Method"
    },
    {
        question: "What helps you understand a difficult topic?",
        options: ["Practice", "Avoidance", "Guessing", "Distraction"],
        answer: "Practice"
    },
    {
        question: "What should happen when a challenge becomes harder?",
        options: ["Stop Learning", "Adapt Your Strategy", "Give Up", "Ignore Feedback"],
        answer: "Adapt Your Strategy"
    },
    {
        question: "What is the main benefit of continuous learning?",
        options: ["Personal Growth", "Less Knowledge", "Avoiding Change", "No Improvement"],
        answer: "Personal Growth"
    }
]
};
const academicArenaQuestionSets = {
"Class 10": "Subject Challenge",
"Plus One": "Subject Challenge",
"Plus Two": "Subject Challenge",
"College Arena": "Subject Challenge",
"Open Arena": "Subject Challenge"
};
function selectDifficulty(level, button){

    selectedDifficulty = level;

    document.querySelector("#selected-difficulty").textContent =
        "Difficulty: " + level;

    document.querySelectorAll(".difficulty-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}
function selectArena(arenaName){
    console.log("Arena clicked:",arenaName);
    currentArena=arenaName;
    const questionSetName =
        academicArenaQuestionSets[arenaName] || arenaName;
    document.querySelector("#quiz-title").textContent = arenaName;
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
    const challenge=challenges[questionSetName];
    if(arenaName==="Mystery Puzzles"){
        mysteryMissionLevel=0;
        mysteryMissionCompleted=false;
    }
    if (arenaName === "Boss Battle") {
    bossBattleLevel = 0;
    bossBattleCompleted = false;

    document.querySelector("#boss-health-container").style.display = "block";
    document.querySelector("#boss-health").textContent = 100;
    document.querySelector("#boss-health-fill").style.width = "100%";
    document.querySelector("#boss-health-fill").style.background =
    "#22c55e";
}
else {
    document.querySelector("#boss-health-container").style.display = "none";
}
console.log("Boss questions:",bossBattleQuestions);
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
    if (arenaName === "Mystery Puzzles") {
    correctAnswer = mysteryMissionQuestions[0].answer;

    document.querySelector("#question-text").textContent =
        mysteryMissionQuestions[0].question;

    document.querySelector("#answer-options").innerHTML =
        mysteryMissionQuestions[0].options.map(option =>
            `<button onclick="checkAnswer('${option}', this)">${option}</button>`
        ).join("");
    }
    if (arenaName === "Boss Battle") {
    correctAnswer = bossBattleQuestions[0].answer;

    document.querySelector("#question-text").textContent =
        bossBattleQuestions[0].question;

    document.querySelector("#answer-options").innerHTML =
        bossBattleQuestions[0].options.map(option =>
            `<button onclick="checkAnswer('${option}', this)">${option}</button>`
        ).join("");
}
if(challengeQuestionBank[questionSetName]){
    currentChallengeQuestions = challengeQuestionBank[questionSetName];
    currentQuestionIndex = 0;

    correctAnswer = currentChallengeQuestions[0].answer;

    document.querySelector("#question-text").textContent =
        currentChallengeQuestions[0].question;

    document.querySelector("#answer-options").innerHTML =
        currentChallengeQuestions[0].options.map(option =>
            `<button onclick="checkAnswer('${option}', this)">${option}</button>`
        ).join("");
}
    const timeLimits = {
    "Subject Challenge": 20,
    "Mystery Puzzles": 30,
    "Coding Challenge": 60,
    "Real-Life Problem Solving": 45,
    "Team Competitions": 60,
    "Boss Battle": 30,
    "Brain Power-Ups": 20,
    "Adaptive Challenge": 30
};

startChallengeTimer(timeLimits[questionSetName] || 30);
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
    clearInterval(timerInterval);

    if(answer===correctAnswer){
        button.classList.add("correct-answer");

        let speedBonus = 0;

if(timeLeft >= totalTime - 5){
    speedBonus = 20;
}
else if(timeLeft >= totalTime - 10){
    speedBonus = 15;
}
else if(timeLeft >= totalTime - 15){
    speedBonus = 10;
}


        totalCorrect++;
        currentStreak++;
        if(currentStreak >= 10){
    document.querySelector("#combo-badge").style.display = "block";
    localStorage.setItem("comboBadgeUnlocked", "true");
}
if(currentStreak >= 25){
    document.querySelector("#combo-badge-25").style.display = "block";
    localStorage.setItem("comboBadge25Unlocked", "true");
}
if(currentStreak >= 50){
    document.querySelector("#combo-badge-50").style.display = "block";
    localStorage.setItem("comboBadge50Unlocked", "true");
}
if(currentStreak >= 100){
    document.querySelector("#combo-badge-100").style.display = "block";
    localStorage.setItem("comboBadge100Unlocked", "true");
}
if(currentStreak >= 200){
    document.querySelector("#combo-badge-200").style.display = "block";
    localStorage.setItem("comboBadge200Unlocked", "true");
}
        if(currentStreak >= 10){
    document.querySelector("#combo-streak-message").textContent =
        "Amazing! 10x Combo!";
}
else if(currentStreak >= 5){
    document.querySelector("#combo-streak-message").textContent =
        "Great! 5x Combo!";
}
else if(currentStreak >= 3){
    document.querySelector("#combo-streak-message").textContent =
        "Awesome! 3x Combo!";
}
else{
    document.querySelector("#combo-streak-message").textContent =
        "Keep going!";
}if(
    currentStreak === 3 ||
    currentStreak === 5 ||
    currentStreak === 10
){
    document.querySelectorAll(".streak-card")[1]
        .classList.add("combo-glow");
}
        let comboBonus = 0;

if(currentStreak === 3){
    comboBonus = 10; 
}
else if(currentStreak === 5){
    comboBonus = 20;
}
else if(currentStreak === 10){
    comboBonus = 50;
}

score = score + 10 + speedBonus + comboBonus;

        localStorage.setItem("brainbattleStreak",currentStreak);

        if(currentStreak>bestStreak){
            bestStreak=currentStreak;
        }

        localStorage.setItem("totalCorrect",totalCorrect);
        localStorage.setItem("bestStreak",bestStreak);

        document.querySelector("#total-correct").textContent=totalCorrect;
        document.querySelector("#current-streak").textContent=currentStreak;
        document.querySelector("#best-streak").textContent=bestStreak;

        localStorage.setItem("brainbattleScore",score);

        document.querySelector("#score").textContent=score;
        document.querySelector("#leaderboard-points").textContent=score;
        document.querySelector("#nav-score").textContent=score;
        updateLeaderboard();

        updateAchievement(score);

        document.querySelector("#quiz-feedback").innerHTML=
    "&#10004; Correct! Excellent work! +" +

    speedBonus + " Speed Bonus + " +

    comboBonus + " Combo Bonus!";
        // MYSTERY MISSION
        if(currentArena==="Mystery Puzzles"){

            if(mysteryMissionLevel<2){
                mysteryMissionLevel++;

                const nextMission=
                    mysteryMissionQuestions[mysteryMissionLevel];

                correctAnswer=nextMission.answer;
                answered=false;

                document.querySelector("#question-text").textContent=
                    nextMission.question;

                document.querySelector("#answer-options").innerHTML=
                    nextMission.options.map(option =>
                        `<button onclick="checkAnswer('${option}', this)">${option}</button>`
                    ).join("");
                    startChallengeTimer(30);

                document.querySelector("#quiz-feedback").innerHTML=
                    "&#127919; Level unlocked! Keep going!";

            }else{

                if(!mysteryMissionCompleted){
                    score+=30;
                    mysteryMissionCompleted=true;
                    completeChallenge();
                }

                localStorage.setItem("brainbattleScore",score);

                document.querySelector("#score").textContent=score;
                document.querySelector("#nav-score").textContent=score;
                document.querySelector("#leaderboard-points").textContent=score;
                updateLeaderboard();

                updateAchievement(score);

                document.querySelector("#quiz-feedback").innerHTML=
                    "&#127942; Mystery Mission Complete! Excellent work!";
            }
        }

        // BOSS BATTLE
        if(currentArena==="Boss Battle"){
            const bossHealth = Math.max(
    0,
    Math.round(100 - ((bossBattleLevel + 1) * 100 / 3))
);

document.querySelector("#boss-health").textContent = bossHealth;

document.querySelector("#boss-health-fill").style.width =
    bossHealth + "%";
    if(bossHealth > 67){
    document.querySelector("#boss-health-fill").style.background =
        "#22c55e";
}
else if(bossHealth > 33){
    document.querySelector("#boss-health-fill").style.background =
        "#F5C875";
}
else{
    document.querySelector("#boss-health-fill").style.background =
        "#ff3b5c";
}

            if(bossBattleLevel<2){
                bossBattleLevel++;

                const nextBossQuestion=
                    bossBattleQuestions[bossBattleLevel];

                correctAnswer=nextBossQuestion.answer;
                answered=false;

                document.querySelector("#question-text").textContent=
                    nextBossQuestion.question;

                document.querySelector("#answer-options").innerHTML=
                    nextBossQuestion.options.map(option =>
                        `<button onclick="checkAnswer('${option}', this)">${option}</button>`
                    ).join("");
                    startChallengeTimer(30);

                document.querySelector("#quiz-feedback").innerHTML=
                    "&#127919; Next Boss Level Unlocked!";
            }
            else if(!bossBattleCompleted){

    bossBattleCompleted = true;
    completeChallenge();

    score += 50;

    localStorage.setItem("brainbattleScore", score);

    document.querySelector("#score").textContent = score;
    document.querySelector("#nav-score").textContent = score;
    document.querySelector("#leaderboard-points").textContent = score;
    updateLeaderboard();

    updateAchievement(score);

    document.querySelector("#quiz-feedback").innerHTML =
        "&#127942; Boss Battle defeated! 50 XP bonus earned!";
     }
 }
 if(
    currentArena !== "Mystery Puzzles" &&
    currentArena !== "Boss Battle"
){
    if(currentQuestionIndex < currentChallengeQuestions.length - 1){

        currentQuestionIndex++;

        const nextQuestion =
            currentChallengeQuestions[currentQuestionIndex];

        correctAnswer = nextQuestion.answer;
        answered = false;

        document.querySelector("#question-text").textContent =
            nextQuestion.question;

        document.querySelector("#answer-options").innerHTML =
            nextQuestion.options.map(option =>
                `<button onclick="checkAnswer('${option}', this)">${option}</button>`
            ).join("");

        const timeLimits = {
            "Subject Challenge": 20,
            "Coding Challenge": 60,
            "Real-Life Problem Solving": 45,
            "Team Competitions": 60,
            "Brain Power-Ups": 20,
            "Adaptive Challenge": 30
        };

        startChallengeTimer(
            timeLimits[academicArenaQuestionSets[currentArena] || currentArena] || 30
        );

        document.querySelector("#quiz-feedback").innerHTML =
            "&#127919; Next Question Unlocked!";

   }else {
    completeChallenge();

    document.querySelector("#quiz-feedback").innerHTML =
        `&#127942; ${currentArena} Completed! Excellent work!`;
}
}
if(comboBonus > 0){
    document.querySelector("#quiz-feedback").innerHTML +=
        "<br>&#127942; Combo Bonus: +" + comboBonus + " XP!";
}
    }else{

        button.classList.add("wrong-answer");
        document.querySelectorAll("#answer-options button").forEach(button => {
    button.disabled = true;
});

        currentStreak=0;
        localStorage.setItem("brainbattleStreak",currentStreak);
        document.querySelectorAll(".streak-card")[1]
    .classList.remove("combo-glow");
        document.querySelector("#combo-streak-message").textContent =
    "Keep going!";

        document.querySelector("#current-streak").textContent=currentStreak;

        if(currentArena==="Boss Battle"){
    document.querySelector("#quiz-feedback").innerHTML=
    "&#128128; Boss Battle Failed! Try again and defeat the boss!";

document.querySelector("#quiz-feedback").innerHTML +=
    `<br><button onclick="restartBossBattle()">&#128260; Retry Boss Battle</button>`;
}else{
    document.querySelector("#quiz-feedback").innerHTML=
        "&#10006; Not quite! Your streak has reset. Keep trying!";
}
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
function restartBossBattle(){

    bossBattleLevel = 0;
    bossBattleCompleted = false;

    selectArena("Boss Battle");

}
function startChallengeTimer(seconds){

    clearInterval(timerInterval);

    totalTime = seconds;
    timeLeft = seconds;

    answered = false;

    document.querySelector("#timer-container").style.display = "block";
    document.querySelector("#timer").textContent = timeLeft;
    document.querySelector("#timer-fill").style.width = "100%";
    document.querySelector("#timer-fill").style.background = "#22c55e";

    timerInterval = setInterval(function(){

        timeLeft--;
        let currentBonus = 0;

if(timeLeft >= totalTime - 5){
    currentBonus = 20;
}
else if(timeLeft >= totalTime - 10){
    currentBonus = 15;
}
else if(timeLeft >= totalTime - 15){
    currentBonus = 10;
}

document.querySelector("#speed-bonus-indicator").innerHTML=
    "&#9889; Current Speed Bonus: +" + currentBonus + " XP";

        document.querySelector("#timer").textContent = timeLeft;

        document.querySelector("#timer-fill").style.width =
            (timeLeft / totalTime * 100) + "%";

        if(timeLeft <= 5){
            document.querySelector("#timer-fill").style.background = "#ff3b5c";
        }

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            answered = true;

            document.querySelector("#quiz-feedback").innerHTML =
                "&#9200; Time's up! Try again!";

            document.querySelectorAll("#answer-options button").forEach(button => {
                button.disabled = true;
            });
            document.querySelector("#quiz-feedback").innerHTML +=
    `<br><button onclick="retryQuestion()">&#128260; Retry</button>`;
        }

    }, 1000);
}
function retryQuestion(){
    selectArena(currentArena);
}

updateLeaderboard();
if(localStorage.getItem("comboBadgeUnlocked") === "true"){
    document.querySelector("#combo-badge").style.display = "block";
}
if(localStorage.getItem("comboBadge25Unlocked") === "true"){
    document.querySelector("#combo-badge-25").style.display = "block";
}
if(localStorage.getItem("comboBadge50Unlocked") === "true"){

    document.querySelector("#combo-badge-50").style.display = "block";
}
if(localStorage.getItem("comboBadge100Unlocked") === "true"){
    document.querySelector("#combo-badge-100").style.display = "block";
}
if(localStorage.getItem("comboBadge200Unlocked") === "true"){
    document.querySelector("#combo-badge-200").style.display = "block";
}
function completeChallenge(){

    completedChallenges++;

    const challengeType =
        academicArenaQuestionSets[currentArena] || currentArena;

    if(!completedChallengeTypes.includes(challengeType)){
        completedChallengeTypes.push(challengeType);
    }

    localStorage.setItem(
        "completedChallenges",
        completedChallenges
    );

    localStorage.setItem(
        "completedChallengeTypes",
        JSON.stringify(completedChallengeTypes)
    );

    updateChallengeAchievements();
}
function updateChallengeAchievements(){

    // Rising Star
    let progress5 = Math.min(completedChallenges / 5 * 100, 100);

    document.querySelector("#progress-5").style.width =
        progress5 + "%";

    document.querySelector("#count-5").textContent =
        Math.min(completedChallenges, 5) + " / 5";

    if(completedChallenges >= 5){
        document.querySelector("#status-5").innerHTML =
            "&#10004; Unlocked";
    }else{
        document.querySelector("#status-5").textContent = "Locked";
    }

   // Challenge Expert
let progress10 = Math.min(completedChallenges / 10 * 100, 100);

document.querySelector("#progress-10").style.width =
    progress10 + "%";

document.querySelector("#count-10").textContent =
    Math.min(completedChallenges, 10) + " / 10";

if(completedChallenges >= 10){
    document.querySelector("#status-10").innerHTML =
        "&#10004; Unlocked";
}else{
    document.querySelector("#status-10").textContent = "Locked";
}

   // Challenge Master
let progress25 = Math.min(completedChallenges / 25 * 100, 100);

document.querySelector("#progress-25").style.width =
    progress25 + "%";

document.querySelector("#count-25").textContent =
    Math.min(completedChallenges, 25) + " / 25";

if(completedChallenges >= 25){
    document.querySelector("#status-25").innerHTML =
        "&#10004; Unlocked";
}else{
    document.querySelector("#status-25").textContent = "Locked";
}

   // Ultimate Champion
let progressAll = Math.min(completedChallengeTypes.length / 8 * 100, 100);

document.querySelector("#progress-all").style.width =
    progressAll + "%";

document.querySelector("#count-all").textContent =
    Math.min(completedChallengeTypes.length, 8) + " / 8";

if(completedChallengeTypes.length >= 8){
    document.querySelector("#status-all").innerHTML =
        "&#10004; Unlocked";
}else{
    document.querySelector("#status-all").textContent = "Locked";
}
}

function completeChallenge(){

    completedChallenges++;

    const challengeType =
        academicArenaQuestionSets[currentArena] || currentArena;

    if(!completedChallengeTypes.includes(challengeType)){
        completedChallengeTypes.push(challengeType);
    }

    localStorage.setItem(
        "completedChallenges",
        completedChallenges
    );

    localStorage.setItem(
        "completedChallengeTypes",
        JSON.stringify(completedChallengeTypes)
    );

    updateChallengeAchievements();
}
updateChallengeAchievements();