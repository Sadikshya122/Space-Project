const allQuestions = [


{
    question: "Which planet is closest to the Sun?",
    options: ["Earth", "Mercury", "Mars", "Venus"],
    answer: 1
},
{
    question: "Which planet is the hottest?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    answer: 1
},
{
    question: "Which planet supports life?",
    options: ["Mars", "Venus", "Earth", "Neptune"],
    answer: 2
},
{
    question: "Which planet is called the Red Planet?",
    options: ["Jupiter", "Mars", "Saturn", "Earth"],
    answer: 1
},
{
    question: "Which is the biggest planet?",
    options: ["Earth", "Mars", "Jupiter", "Neptune"],
    answer: 2
},
{
    question: "Which planet has a Great Red Spot?",
    options: ["Saturn", "Mars", "Jupiter", "Venus"],
    answer: 2
},
{
    question: "Which planet has rings made of ice and rock?",
    options: ["Earth", "Saturn", "Mars", "Mercury"],
    answer: 1
},
{
    question: "Which planet is tilted on its side?",
    options: ["Neptune", "Uranus", "Earth", "Venus"],
    answer: 1
},
{
    question: "Which planet has the strongest winds?",
    options: ["Mars", "Earth", "Neptune", "Saturn"],
    answer: 2
},
{
    question: "Which planet is farthest from the Sun?",
    options: ["Neptune", "Uranus", "Saturn", "Mars"],
    answer: 0
},
{
    question: "What do we use to explore space?",
    options: ["Cars", "Rockets", "Boats", "Bikes"],
    answer: 1
},
{
    question: "What was the first Moon landing mission?",
    options: ["Apollo 10", "Apollo 11", "Apollo 12", "Apollo 9"],
    answer: 1
},
{
    question: "In which year did humans land on the Moon?",
    options: ["1950", "1969", "1980", "2000"],
    answer: 1
},
{
    question: "Which rover is exploring Mars today?",
    options: ["Curiosity", "Perseverance", "Spirit", "Opportunity"],
    answer: 1
},
{
    question: "Which telescope helps us see distant galaxies?",
    options: ["Hubble Telescope", "Radio", "Camera", "GPS"],
    answer: 0
},
{
    question: "What are stars made of?",
    options: ["Rock", "Gas", "Water", "Ice"],
    answer: 1
},
{
    question: "What process makes stars shine?",
    options: ["Burning wood", "Nuclear fusion", "Electricity", "Wind"],
    answer: 1
},
{
    question: "What is the closest star to Earth?",
    options: ["Polaris", "Sun", "Sirius", "Alpha Centauri"],
    answer: 1
},
{
    question: "What is a galaxy?",
    options: ["Single star", "Group of stars", "Planet", "Moon"],
    answer: 1
},
{
    question: "Which galaxy do we live in?",
    options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
    answer: 1
},
{
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Tool Language", "Home Tool Markup Language"],
    answer: 0
},
{
    question: "What is HTML used for?",
    options: ["Styling", "Structure", "Logic", "Database"],
    answer: 1
},
{
    question: "What does CSS control?",
    options: ["Logic", "Structure", "Design", "Server"],
    answer: 2
},
{
    question: "What does JavaScript do?",
    options: ["Style pages", "Structure content", "Add interaction", "Store data"],
    answer: 2
},
{
    question: "Which is called the 'brain' of a website?",
    options: ["HTML", "CSS", "JavaScript", "Server"],
    answer: 2
}
];

let selectedQuestions= [];

function suffle(array){
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadQuiz(){
     let temp = [...allQuestions];
    suffle(temp);

    selectedQuestions = temp.slice(0, 10);

    const quizDiv = document.getElementById("quiz");
    quizDiv.innerHTML = "";

    selectedQuestions.forEach((q, index) => {

        let html = `<div class="question">
            <h3>${index + 1}. ${q.question}</h3>
        `;

        q.options.forEach((option, i) => {
            html += `
                <label>
                    <input type="radio" name="q${index}" value="${i}">
                    ${option}
                </label><br>
            `;
        });

        html += `</div><br>`;
        quizDiv.innerHTML += html;
    });
}

function submitQuiz(){
    let score = 0;

    selectedQuestions.forEach((q, index) => {
        let selected = document.querySelector(`input[name="q${index}"]:checked`);

        if (selected && parseInt(selected.value) === q.answer) {
            score++;
        }
    });

    let resultText = "Your Score: " + score + " / " + selectedQuestions.length;

    let resultBox = document.getElementById("result");
    resultBox.innerText = resultText;
    resultBox.style.fontSize = "24px";
    resultBox.style.color = "#b3b3ff";
}
