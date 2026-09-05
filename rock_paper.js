
function getComputerChoice() {
    const game = ["rock", "paper", "scissors"];
    const RandomItem = Math.floor(Math.random() * game.length);
    return game[RandomItem];
}

function getHumanChoice() {
    const choice = prompt("enter your choice ");
    return choice.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            return "you match try again";
        }
        else if (
            humanChoice === "rock" && computerChoice === "scissors" ||
            humanChoice === "scissors" && computerChoice === "paper" ||
            humanChoice === "paper" && computerChoice === "rock"
        ) {
            humanScore += 1;
            return "you win!!!";
        }
        else {
            computerScore += 1;
            return "you lose better luck next time";
        }
    }

    for (let i = 1; i <= 5; i++) {
        let choice1 = getHumanChoice();
        let choice2 = getComputerChoice();
        console.log(playRound(choice1, choice2));
    }

    if (humanScore > computerScore) {
        return "YOU WON";
    }
    else if (humanScore < computerScore) {
        return "YOU LOST";
    }
    else {
        return "YOU'RE EQUAL";
    }
}

console.log(playGame());

