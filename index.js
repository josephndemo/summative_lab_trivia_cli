const prompt = require("prompt-sync")({ sigint: true });

// Quiz questions stored in an array
const quiz = [
  {
    question: "1. How many countied to we have in kenya?",
    answer: "47"
  },
  {
    question: "2. Whats the presidents nick name?",
    answer: "kasongo"
  },
  {
    question: "3. Whats the capital city of Kenya?",
    answer: "Nairobi"
  },
  {
    question: "4. Who is the governor of Nairobi?",
    answer: "sakaja"
  },
  {
    question: "5. Whats the name of your school?",
    answer: "moringa"
  }
];

let score = 0;

console.log("\n ------ Quiz Time!--------");
console.log("The quiz starts now...\n");

// Start timing
const startTime = Date.now();

// Loop through questions sequentially
for (let i = 0; i < quiz.length; i++) {
  console.log(quiz[i].question);
  const userAnswer = prompt("Your answer: ").toLowerCase().trim();

  if (userAnswer === quiz[i].answer) {
    console.log("Correct!\n");
    score++;
  } else {
    console.log(`!Incorrect! The correct answer is: ${quiz[i].answer}\n`);
  }
}

// End timing
const endTime = Date.now();
const timeTaken = ((endTime - startTime) / 1000).toFixed(2);

// Final feedback
console.log("Quiz Completed!");
console.log("----------------------");
console.log(`Your Score: ${score} / ${quiz.length}`);
console.log(`Time Taken: ${timeTaken} seconds`);