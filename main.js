// console.log ("javascript connected")



// Random number guessing game

// Step 1 = Alert // welcome
alert("Welcome to the Random Number Guessing Game!");

// Step 2 = secret number
var secretNumber = Math.floor(Math.random() *10) + 1; // Random number between 1 and 10

// Step 3 = user guessed number = prompt
var userGuess = prompt("Guess a number between 1 and 10:");

// Step 4 = conditions
if (parseInt(userGuess) === secretNumber) {
  alert("Congratulations! You guessed it right. 🎉");
} else {
  alert("Oops! Better luck next time. The correct number was " + secretNumber + ".");
}