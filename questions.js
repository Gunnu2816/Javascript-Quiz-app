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

function displayQuestion(){
    currentQuestion = filteredQuestions[currentQuesIndex];
    let html = `<h3>Question ${currentQuesIndex+ 1} of ${filteredQuestions.length}</h3>`;
    html += `<h3>${currentQuestion.question}</h3>`; 
    console.log("Only first option:", currentQuestion.options[0]);
    
    for(let i=0;i<currentQuestion.options.length;i++){
        html += `<input type="radio" name="answer" value="${currentQuestion.options[i]}">
        <label>${currentQuestion.options[i]}</label><br>
        `;
    }
    if(currentQuesIndex === filteredQuestions.length-1){
         html += `<button type="button" id = "submit-button"> Submit</button>`;
    } else{
        html += `<button type="button" id = "next-button"> Next</button>`;
    }
    $("#quiz-area").html(html);
}
displayQuestion();

function getSelectedAnswer(){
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
    currentQuesIndex++;

    if (currentQuesIndex < filteredQuestions.length) {
           displayQuestion();
    } 
});

$("#quiz-area").on("click","#submit-button", function() {
    console.log("Submit Button clicked!");
   if(getSelectedAnswer() === false){
        return ;
    }
    $("#quiz-area").html(`<h2>Quiz Finished! Final Score: ${score}/${filteredQuestions.length}</h2>
        <button type="button" id="restart-button">Restart Quiz</button>
    `);
    
});

$("#quiz-area").on("click","#restart-button", function() {
    console.log("Restart button clicked!");
    score = 0;
    currentQuesIndex = 0;
    displayQuestion();
});
});
