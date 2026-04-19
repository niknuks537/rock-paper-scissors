console.log("Let's play Rock, Paper, Scissors!");
let humanScore = 0
let computerScore = 0

function getComputerChoice(){
    let choice = Math.random();
    if (choice <= 0.333){
        console.log("Computer picked: Rock")
        return ("rock");
    }else if (choice > 0.333 && choice <= 0.666){
        console.log("Computer picked: Paper")
        return ("paper");
    }else{
        console.log("Computer picked: Scissors")
        return ("scissors");
    }
}

function getHumanChoice(){
    let choice = prompt("What's your pick?")
    console.log("Human picked: " + choice)
    return choice;
}

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        console.log("Draw!");
    }else if(humanChoice === "rock" && computerChoice === "paper"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "rock" && computerChoice === "scissors"){
        console.log("Human wins!");
        humanScore ++;
    }else if(humanChoice === "paper" && computerChoice === "scissors"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "paper" && computerChoice === "rock"){
        console.log("Human wins!");
        humanScore ++;
    }else if(humanChoice === "scissors" && computerChoice === "rock"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "scissors" && computerChoice === "paper"){
        console.log("Human wins!");
        humanScore ++;
    }

}

function playGame(){
    let counter = 1;
    do{

        playRound(getHumanChoice(), getComputerChoice());
        counter ++;
    }while(counter < 6){}

    console.log("Final score:");
    console.log("Human score: "+ humanScore);
    console.log("Computer score: " + computerScore);
}

playGame();