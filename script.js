console.log("BrainBattle JavaScript is working!");
function selectArena(arenaName){
    document.querySelector("#quiz-title").textContent
    =
      arenaName + "Arena";
    document.querySelector("#question-text").textContent
    =
    "Your challenge is ready! Get ready to text your knowledge.";
    document.querySelector("#quiz-area").scrollIntoView
    ({
        behavior:"smooth"
    });
}