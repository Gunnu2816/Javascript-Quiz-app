let currentQuesIndex = 0;
let score = 0;
let currentQuestion;
let timeLeft = 30;
let timer;
let reviewAnswers = [];
let selectedTopics = [];
let selectedDiff = "";
let filteredQuestions = [];
const questions = [
{
    topic: "Arrays",
    difficulty: "easy",
    question: "What is indexing?",
    options: [
        "Accessing elements using positions",
        "Sorting",
        "Searching",
        "Deleting"
    ],
    answer: "Accessing elements using positions"
},
{
    topic: "Arrays",
    difficulty: "easy",
    question: "What is the index of the first element in an array?",
    options: [
        "0",
        "1",
        "-1",
        "Depends on the array"
    ],
    answer: "0"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which operation adds an element to the end of an array in JavaScript?",
    options: [
        "push()",
        "pop()",
        "shift()",
        "unshift()"
    ],
    answer: "push()"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which operation removes the last element from an array in JavaScript?",
    options: [
        "push()",
        "shift()",
        "pop()",
        "slice()"
    ],
    answer: "pop()"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which property returns the number of elements in an array?",
    options: [
        "size",
        "count",
        "length",
        "index"
    ],
    answer: "length"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which loop is commonly used to traverse every element of an array?",
    options: [
        "for loop",
        "switch statement",
        "if statement",
        "try-catch"
    ],
    answer: "for loop"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "What happens if you try to access an array index that does not exist?",
    options: [
        "Returns undefined",
        "Returns 0",
        "Creates a new element",
        "Throws an error"
    ],
    answer: "Returns undefined"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Can an array store elements of different data types in JavaScript?",
    options: [
        "Yes",
        "No",
        "Only numbers",
        "Only strings"
    ],
    answer: "Yes"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which method removes the first element from an array?",
    options: [
        "shift()",
        "pop()",
        "push()",
        "concat()"
    ],
    answer: "shift()"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which method adds an element to the beginning of an array?",
    options: [
        "push()",
        "shift()",
        "unshift()",
        "splice()"
    ],
    answer: "unshift()"
},

{
    topic: "Arrays",
    difficulty: "easy",
    question: "Which of the following is a valid way to create an empty array in JavaScript?",
    options: [
        "[]",
        "{}",
        "()",
        "<>"
    ],
    answer: "[]"
},

{
    topic: "Trees",
    difficulty: "easy",
    question: "Which traversal uses a queue?",
    options: [
        "DFS",
        "BFS",
        "Inorder",
        "Preorder"
    ],
    answer: "BFS"
}
];


$("#start-btn").click(async function (){
    console.log("Button clicked!");
    selectedTopics = [];
    $(".topic:checked").each(function(){
        selectedTopics.push($(this).val());
    });
    selectedDiff = $("input[name = 'difficulty']:checked").val() || "None selected";

    console.log("Selected Topics:");
    console.log(selectedTopics);
    console.log("\nDifficulty:");
    console.log(selectedDiff);
    $(".hero").hide();
    $(".selection-grid").hide();
    $(".start-section").hide();
    $(".features").hide();
    showLoadingScreen();
    filteredQuestions = await generateQuestions(
        selectedTopics,
        selectedDiff,
        10
    );
    if(filteredQuestions.length === 0){
        $("#quiz-area").html("<p>Failed to load questions. Please try again.</p>");
        return;
    }
    // filteredQuestions = questions.filter(function(question){
        
    //     return selectedTopics.includes(question.topic) &&
    //     question.difficulty === selectedDiff;
        
    // });
    // filteredQuestions.sort(() => Math.random() - 0.5);
    // console.table(filteredQuestions);
    
    // if(filteredQuestions.length === 0){
        
    //     $("#quiz-area").fadeOut(250, function(){
    //         $("#quiz-area").html("<p>No questions found for the selected topic and difficulty.</p>").fadeIn(250);
    //     });
    //     return;
    // }
    currentQuesIndex = 0;
    score = 0;
    reviewAnswers = [];
    $(".progress-container").show();
    displayQuestion();
});


function displayQuestion(){
let html = "";
console.log("Current Index:", currentQuesIndex);
currentQuestion = filteredQuestions[currentQuesIndex];
let shuffledOptions = [...currentQuestion.options];
shuffledOptions.sort(() => Math.random() - 0.5);
html += `<div class="question-header">
                <div class="question-info">
                    <span class="question-count">Question ${currentQuesIndex + 1}</span>
                    <span class="question-total">/ ${filteredQuestions.length}</span>
                </div>
                <div class="question-badges">
                    <span class="topic-badge">
                        ${selectedTopics.join(", ")}
                    </span>
                    <span class="difficulty-badge">${selectedDiff.toUpperCase()}</span>
                    <span id="timer-badge">⏱ 30s</span>
                </div>
        </div>
        <h2 class="question-text">${currentQuestion.question}</h2>`;
console.log(currentQuestion);
console.log("Question", currentQuesIndex + 1);

for(let i = 0; i < shuffledOptions.length; i++){
    html += `<label class="option-card">
        <input type="radio" name="answer" value="${shuffledOptions[i]}">
        <span class="option-letter">${String.fromCharCode(65 + i)}.</span>
        <span class="option-text">${shuffledOptions[i]}</span></label>`;
        }
if(currentQuesIndex === filteredQuestions.length-1){
    html += `<div class="quiz-footer">
                <button type="button" id="submit-button"> Submit → </button>
            </div>`;
} else{
    html += `<div class="quiz-footer">
                <button type="button" id="next-button"> Next → </button>
            </div>`;
} 
$("#quiz-area").fadeOut(500, function(){
    
    $("#quiz-area").html(html);
    
    progressUpdate();
    
    $("#quiz-area").fadeIn(500, function(){
        
        startTimer();
        
    });
});
}
function getSelectedAnswer(){
        console.log(currentQuestion.question);
        let selectedans = $("input[name='answer']:checked").val();
        console.log("User Selected answer is:", selectedans);
        if(selectedans === undefined){
            console.log("Please select an option first.");
            return false;
        }
        if(selectedans === currentQuestion.answer){
            score++;
            console.log(`Correct!, Score is: ${score}`);
        }
        else {
            console.log("Wrong! Correct answer was:", currentQuestion.answer);
        }
        
        reviewAnswers.push({
            question: currentQuestion.question,
            selectedAnswer: selectedans,
            correctAnswer: currentQuestion.answer ,
            isCorrect: selectedans === currentQuestion.answer,
            explanation: currentQuestion.explanation || "No explanation provided."
        });
        console.log("Review Answers:", reviewAnswers);
            return true;
        }

$("#quiz-area").on("click","#next-button", function() {
    console.log("Next Button clicked!");
    if(getSelectedAnswer() === false){
        $(".quiz-card").addClass("shake");
        setTimeout(() => {
            $(".quiz-card").removeClass("shake");
        }, 500);
        return ;
    }
    goToNextQuestion();
});

$("#quiz-area").on("click","#submit-button", function() {
    console.log("Submit Button clicked!");
   if(getSelectedAnswer() === false){
        return ;
    }
    goToNextQuestion();
    
});

$("#quiz-area").on("click","#restart-button", function() {
    console.log("Restart button clicked!");
    clearInterval(timer);
    currentQuesIndex = 0;
    score = 0;
    reviewAnswers = [];
    $("#quiz-area").empty();
    $(".hero").show();
    $(".selection-grid").show();
    $(".start-section").show();
    $(".features").show();
    $(".progress-container").hide();

    $(".topic").prop("checked", false);

    $("input[name='difficulty']").prop("checked", false);
    $("#progress-bar").css("width", "0%");
});

function progressUpdate(){
    let percentage = ((currentQuesIndex+1)/filteredQuestions.length)*100;
    console.log("Progress:", percentage);
    $("#progress-bar").css("width", `${percentage}%`);
}

function startTimer(){
    clearInterval(timer);
    timeLeft = 30;
    timer = setInterval(function(){
        timeLeft--;
        $("#timer-badge").text(`⏱ ${timeLeft}s`);
        if(timeLeft === 0){
            clearInterval(timer);
            goToNextQuestion();
        }
        console.log(timeLeft);
    },1000);
}
function goToNextQuestion(){
    currentQuesIndex++;
    if(currentQuesIndex < filteredQuestions.length){
        displayQuestion();
    }
    else{
        clearInterval(timer);
        let message = "";
        if(score === filteredQuestions.length){
            message = "🏆 Excellent!";
        }
        else if(score >= filteredQuestions.length/2){
            message = "🎉 Great Going! Keep it up!";
        }
        else if(score < filteredQuestions.length/2){
            message = "📚 Don't Give Up! Keep Practicing!";
        }   
        let storageKey = `bestScore_${selectedTopics.join("-")}_${selectedDiff}`;
        let bestScore = localStorage.getItem(storageKey);
        let isNewBest = false;
            if (bestScore === null) {
                localStorage.setItem(storageKey, score);
                bestScore = score;
                isNewBest = true;
            } else {
                bestScore = Number(bestScore);
                if (score > bestScore) {
                    localStorage.setItem(storageKey, score);
                    bestScore = score;
                    isNewBest = true;
                }
            }
            let accuracy = Math.round(
    (score / filteredQuestions.length) * 100
);
let endHtml = "";
endHtml += `<div class="result-header">
            <div class="result-emoji">🏆
            </div><h2 class="result-message">${message}</h2>
            <h1 class="final-score">${score}/${filteredQuestions.length}</h1>
            <p class="accuracy-text">Accuracy ${accuracy}%</p></div>`;
endHtml += `<div class="stats-grid">
                <div class="stat-card">
                    <span class="stat-label">Correct</span>
                    <span class="stat-value">${score}</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Wrong</span>
                    <span class="stat-value">${filteredQuestions.length-score}</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Difficulty</span>
                    <span class="stat-value">${selectedDiff}</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Topics</span>
                    <span class="stat-value">${selectedTopics.join(", ")}</span>
                </div>
            </div>`;
            if (isNewBest) {
                endHtml += `<p class="best-score-text">New Best Score! 🏅</p>`;
            }

            endHtml += `<p class="best-score-text">Best Score: ${bestScore}/${filteredQuestions.length}</p>`;
            endHtml += `<button type="button" id="restart-button">Restart Quiz</button>`;
            endHtml += `<h2 class="review-title">📖 Review Answers</h2>`;

        for(let i = 0; i < reviewAnswers.length; i++){
            endHtml += `<div class="review-card">`;
            endHtml += `<div class="review-header">
                                <span class="review-number">Question ${i+1}</span>
                                <span class="${
                                    reviewAnswers[i].isCorrect
                                    ? "correct-badge"
                                    : "wrong-badge"
                                }">${
                                        reviewAnswers[i].isCorrect
                                        ? "✓ Correct"
                                        : "✗ Incorrect"
                                    }</span>
                        </div>
                            `;
            endHtml += `<p class="${reviewAnswers[i].isCorrect ? "correct" : "incorrect"}">
                        ${reviewAnswers[i].isCorrect ? "✅ Correct" : "❌ Incorrect"}
                        </p>`;
            endHtml += `<p class="review-question">
            ${reviewAnswers[i].question}
            </p>`;
            endHtml += `<div class="answer-box">
                            <span>Your Answer</span>
                            <p>${reviewAnswers[i].selectedAnswer}</p>
                        </div>`;
            endHtml += `<div class="answer-box correct-answer">
                            <span>Correct Answer</span>
                            <p>${reviewAnswers[i].correctAnswer}</p>
                        </div>`;

            endHtml += `
                <div class="review-explanation">
                    <strong>💡 Explanation</strong>
                    <p>${reviewAnswers[i].explanation}</p>
                </div>
            `;
            endHtml += `</div>`;
        }
            $("#quiz-area").fadeOut(500, function() {
            $("#quiz-area").html(endHtml).fadeIn(500);
        });
    }
};

$("#theme-toggle").click(function(){
    $("body").toggleClass("dark-mode");
    let isDark = $("body").hasClass("dark-mode");
    localStorage.setItem(
    "theme-toggle",
    isDark ? "dark" : "light"
    );
    if(isDark){
        $("#theme-toggle").text("☀️");
    }
    else{
        $("#theme-toggle").text("🌙");
    }
});

let savedTheme = localStorage.getItem("theme-toggle");
if(savedTheme === "dark"){
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("☀️");
}
else{
    $("#theme-toggle").text("🌙");
}
$(document).keydown(function(event){
    
    if(
        event.key === "1" ||
        event.key === "2" ||
        event.key === "3" ||
        event.key === "4"
    ){
        let index = event.key - 1;
        $("input[name='answer']")
        .eq(index)
        .prop("checked", true);
    }
    if(event.key === "Enter"){
        if(currentQuesIndex === 
            filteredQuestions.length - 1){
            $("#submit-button").click();
        }else{
            $("#next-button").click();
        }
    }
});
function showLoadingScreen(){
    let loadingHtml = `
    <div class="loading-screen">
        <div class="loading-container">

            <img src="images/hourglass.png"
                 class="loading-icon"
                 alt="Loading">

            <h2>Generating AI Questions...</h2>

            <p class="loading-text">
                Creating your personalized interview quiz...
            </p>

            <div class="loading-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>

        </div>
    </div>`;

    $("#quiz-area").html(loadingHtml);
}



