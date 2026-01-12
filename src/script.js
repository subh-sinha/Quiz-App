const quizData = [
  {
    que: "Which is the only continent that lies in all four hemispheres?",
    options: ["Africa", "Asia", "Europe", "South America"],
    correct: 0
  },
  {
    que: "Which element on the Periodic Table has the chemical symbol Au?",
    options: ["Silver", "Gold", "Copper", "Iron"],
    correct: 1
  },
  {
    que: "In which year did the Titanic sink?",
    options: ["1905", "1912", "1920", "1935"],
    correct: 1
  },
  {
    que: "What is the only mammal capable of true flight?",
    options: ["Flying Squirrel", "Eagle", "Bat", "Ostrich"],
    correct: 2
  },
  {
    que: "Who is often called the 'Father of the Computer'?",
    options: ["Alan Turing", "Steve Jobs", "Bill Gates", "Charles Babbage"],
    correct: 3
  },
  {
    que: "Which planet is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1
  },
  {
    que: "What is the largest organ of the human body?",
    options: ["Heart", "Liver", "Skin", "Lungs"],
    correct: 2
  },
  {
    que: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "Mark Twain", "William Shakespeare", "Jane Austen"],
    correct: 2
  },
  {
    que: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Argentina", "Italy", "Brazil"],
    correct: 3
  },
  {
    que: "What is the name for a polygon that has eight sides?",
    options: ["Hexagon", "Octagon", "Pentagon", "Decagon"],
    correct: 1
  }
];


let question= document.querySelector(".question");
let start_btn = document.querySelector(".start-btn");
let timer = document.querySelector(".timer");
let options_grid = document.querySelector(".options-grid"); 

let cooldown;
let currentIndex = 0;

function showQuestion(){
    let options_grid = document.querySelector(".options-grid"); 
    let currentQ = quizData[currentIndex];
    options_grid.innerHTML="";
    question.textContent = currentQ.que;
    currentQ.options.forEach((opt)=>{
        let li =  document.createElement("li");
        li.classList.add("btn");
        li.textContent = opt;
        options_grid.appendChild(li);
        // console.log(opt);
        
    });
    showTimer();
}

function correctAns(e){
    e.target.parentElement.children[quizData[currentIndex].correct].style.background="green";
      e.target.style.transform="scale(1.1)"
    setTimeout(()=>{
        console.log(e.target);
        nextQuestion();

    },2000);
}
function wrongAns(e){
  e.target.style.background="red";
  e.target.style.transform="scale(1.1)";
  e.target.classList.add("shake");
  setTimeout(()=>{
    e.target.classList.remove("shake");
  },300);
} 

options_grid.addEventListener("click",(e)=>{
    correctAns(e);
    if(e.target.textContent==quizData[currentIndex].options[quizData[currentIndex].correct]){
        console.log(quizData.options);
        clearInterval(cooldown);
    }else{
        clearInterval(cooldown);
        wrongAns(e);
    }
});

function showTimer(){
    let counter = 5;
    timer.textContent = `${counter} S`;
    clearInterval(cooldown);
    cooldown = setInterval(()=>{
            counter--;
            timer.textContent = `${counter} S`;
        if(counter == 0){
            clearInterval(cooldown);
            nextQuestion();
        }
    },1000);
}

function nextQuestion(){
    if(currentIndex<quizData.length){
        currentIndex++;
        showQuestion();
    }else{
        question.textContent="";
        options_grid.textContent="";
        alert("completed");
        console.log("hey completed");

    }
}

start_btn.addEventListener("click",(e)=>{
    e.target.classList.add("hide");
    e.target.parentElement.children[3].classList.remove("hide");
//    e.target.parentElement.children[1].textContent = questions[0].que;
    showQuestion();
    

});
