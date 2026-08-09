const max = prompt("enter a max number");

const random = Math.floor(Math.random() * max) + 1 ;

let guess = prompt("guess the number");

while(true){
    if(guess == "quit"){
        console.log("Quit the game");
        break;
    }
    if(guess == random){
        console.log("Congrat..!  you are win.! Random no. was",random);
        break;
    }
    else if(guess < random){
       guess = prompt("Hint : your guess was to Small.Pls try again");
    }else{
        guess = prompt("Hint : your guess was to Large.Pls try again");
    }
}


