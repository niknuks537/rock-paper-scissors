console.log("Let's play Rock, Paper, Scissors!");
let humanScore = 0
let computerScore = 0

function getComputerChoice(){
    let choice = Math.random();
    if (choice <= 0.333){
        console.log("Computer picked: Rock")
        return ("Rock");
    }else if (choice > 0.333 && choice <= 0.666){
        console.log("Computer picked: Paper")
        return ("Paper");
    }else{
        console.log("Computer picked: Scissors")
        return ("Scissors");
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
    }else if(humanChoice === "Rock" && computerChoice === "Paper"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "Rock" && computerChoice === "Scissors"){
        console.log("Human wins!");
        humanScore ++;
    }else if(humanChoice === "Paper" && computerChoice === "Scissors"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "Paper" && computerChoice === "Rock"){
        console.log("Human wins!");
        humanScore ++;
    }else if(humanChoice === "Scissors" && computerChoice === "Rock"){
        console.log("Computer wins!");
        computerScore ++;
    }else if(humanChoice === "Scissors" && computerChoice === "Paper"){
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