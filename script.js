console.log("BrainBattle JavaScript is working!");
let score = 0;
function selectArena(arenaName){
    document.querySelector("#quiz-title").textContent
    =
      arenaName + "Arena";
    document.querySelector("#question-text").textContent
    =
    "Which language is mainly used to create the structure of website?";
    document.querySelector("#answer-options").innerHTML =
    '<button onclick="checkAnswer(&quot;HTML&quot;)">HTML</button>' +
    '<button onclick="checkAnswer(&quot;CSS&quot;)">CSS</button>' +
    '<button onclick="checkAnswer(&quot;Python&quot;)">Python</button>' +
    '<button onclick="checkAnswer(&quot;Java&quot;):>Java</button>';
    document.querySelector("#quiz-area").scrollIntoView
    ({
        behavior:"smooth"
    });
}
function checkAnswer(answer){
    if(answer=="HTML"){
        document.querySelector("#quiz-feedback").textContent =
        "Correct! HTML creates the structure of a website.";
    } else{
        document.querySelector("#quiz-feedback").textContent =
        "Not quite! Try again";
    }
}
