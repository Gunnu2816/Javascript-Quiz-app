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

$("#start-btn").click(function(){
    console.log("Button clicked!");
    let selectedTopics = [];
    $(".topic:checked").each(function(){
        selectedTopics.push($(this).val());
    });
    let selectedDiff = $("input[name = 'difficulty']:checked").val() || "None selected";

    console.log("Selected Topics:");
    console.log(selectedTopics);
    console.log("\nDifficulty:");
    console.log(selectedDiff);

 
let filteredQuestions = questions.filter(function(question){

   return selectedTopics.includes(question.topic) &&
       question.difficulty === selectedDiff;

});
console.table(filteredQuestions);

if(filteredQuestions.length === 0){
    $("#quiz-area").html("<p>No ques found for this section, oops.</p>");
    return;
}
let currentQuesIndex = 0;
let score = 0;
let currentQuestion;
let timeLeft = 30;
let timer;

function displayQuestion(){
    console.log("Current Index:", currentQuesIndex);
    currentQuestion = filteredQuestions[currentQuesIndex];
    let html = `<h3 class="question-title ">Question ${currentQuesIndex+ 1} of ${filteredQuestions.length}</h3>`;
    html += `<h3 class="question-title ">${currentQuestion.question}</h3>`; 
    console.log(currentQuestion);
    console.log("Question", currentQuesIndex + 1);
    console.log(currentQuestion.question);
    console.log("Correct Answer:", currentQuestion.answer);
    
    for(let i=0;i<currentQuestion.options.length;i++){
        html += `<label class="option">
        <input type="radio" name="answer" value="${currentQuestion.options[i]}">
        ${currentQuestion.options[i]}</label>
        `;
    }
    if(currentQuesIndex === filteredQuestions.length-1){
         html += `<button type="button" id = "submit-button"> Submit</button>`;
    } else{
        html += `<button type="button" id = "next-button"> Next</button>`;
    }
    html += `<h4 id="timer">Time Left: 30 seconds</h4>`;
    $("#quiz-area").html(html);
    progressUpdate();
    startTimer();
}
displayQuestion();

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
        return true;
    }

$("#quiz-area").on("click","#next-button", function() {
    console.log("Next Button clicked!");
    if(getSelectedAnswer() === false){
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
    score = 0;
    currentQuesIndex = 0;
    clearInterval(timer);
    displayQuestion();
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
        $("#timer").text(`Time Left: ${timeLeft} seconds`);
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
        $("#quiz-area").html(`<h2>Quiz Finished! Final Score: ${score}/${filteredQuestions.length}</h2>
            <button type="button" id="restart-button">Restart Quiz</button>
            `);
        }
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
        if(fliteredQuestions.length >= 1 && currentQuesIndex < filteredQuestions.length-1){
            $("#next-button").click();
        }
        else if(currentQuesIndex === filteredQuestions.length - 1){
            $("#submit-button").click();
        }
    }

});

});
