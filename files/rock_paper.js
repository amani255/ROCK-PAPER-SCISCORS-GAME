let counter = 0;
const buttons = document.querySelectorAll ('.choice-btn');
const humanbox = document.getElementById('human-box');
const botbox = document.getElementById('robot-box');
const thechoices = ['ROCK', 'PAPER', 'SCISSORS'];
const statusText = document.querySelector('header p');
const result = document.getElementById('result-box');


buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        if(counter === 5) return;
    const humanchoice = humanbox.textContent = event.currentTarget.dataset.choice;
    
    const pcrandom = Math.floor(Math.random() * thechoices.length);
    const botchoice = botbox.textContent = thechoices[pcrandom];

    if (humanchoice === botchoice){
        result.textContent = "DRAW";
    }else if(humanchoice === 'ROCK' && botchoice === 'SCISSORS'){
        result.textContent = 'YOU WON';
    }else if(humanchoice === 'PAPER' && botchoice === 'ROCK'){
        result.textContent = "YOU WON";
    }else if(humanchoice === 'SCISSORS' && botchoice === 'PAPER'){
        result.textContent = 'YOU WON';
    }else{
        result.textContent = 'better luck next time';
    }
    counter++; 
    statusText.textContent = `Round ${counter} of 5`;
    if(counter === 5){
        alert(statusText.textContent = 'all ROUNDS are done')
    }
    });
});


