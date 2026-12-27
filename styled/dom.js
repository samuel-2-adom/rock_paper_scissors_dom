const js_rock = document.querySelector('.js-rock');
const js_paper = document.querySelector('.js-paper');
const js_scissors = document.querySelector('.js-scissors');

js_rock.addEventListener('click',() => {
data = compMove('Rock')
result = data[1];
move = data[0];
scores(result);
wlt();
m_r('Rock',move,result)
})

js_paper.addEventListener('click',() => {
data = compMove('Paper');
result = data[1]
move = data[0];
scores(result);
wlt();
m_r('Paper',move,result)
})

js_scissors.addEventListener('click',() => {
data = compMove('Scissors');
result = data[1];
move = data[0];
scores(result);
wlt();
m_r('Scissors',move,result)
})


function handelkeyDown(event) {
    if (event.key === 'Enter') {
        shippingCal()
    }
}
/*For Subcription*/
function changeSub() {
    const buttonElement = document.querySelector('.js-sub');

    if (buttonElement.innerText === 'Subscribe') {
        buttonElement.innerHTML='Subscribed';
        buttonElement.classList.add('is-subed')
    }
    else {buttonElement.innerHTML = 'Subscribe';
        buttonElement.classList.remove('is-subed')
    }

}

/*Global variables for Rock paper Scissors*/
let data = ''
let move = ''
let result = ''
let score = JSON.parse(localStorage.getItem('score'))
let autoPlayCount = false
let intervalId = ''

if (!score) {
    score = {win : 0,
        loose : 0,
        tie : 0
    }
}

function randomMoves() {
    let computerMove = '';

    const randomNumber = Math.random()

    if (randomNumber > 0 && randomNumber <= 1/3) {
        computerMove = 'Rock'
    }
    else if (randomNumber > 1/3 && randomNumber <= 2/3) {
        computerMove = 'Paper'
    }
    else {computerMove = 'Scissors'}

    return computerMove
}


function autoPlay() {
    let auto = document.querySelector('.r_p_s .auto_play')
    
    if (!autoPlayCount) {
        if (auto.innerHTML === "Auto Play") {
        auto.innerHTML = "Stop Play";
        intervalId = setInterval(() => {
        randomM = randomMoves()
        let data = compMove(randomM);
        let move = data[0];
        let result = data[1];
        scores(result);
        wlt();
        m_r(randomM,move,result)
        },1000);
        autoPlayCount = true}
    }
    else {clearInterval(intervalId);
        autoPlayCount = false;
        if (auto.innerHTML === "Stop Play")
        {auto.innerHTML = "Auto Play";}
    }
}


/*Computer Move for rock_paper_scisors*/
function compMove(n) {
    let computerMove = '';

    const randomNumber = Math.random()

    if (randomNumber > 0 && randomNumber <= 1/3) {
        computerMove = 'Rock'
    }
    else if (randomNumber > 1/3 && randomNumber <= 2/3) {
        computerMove = 'Paper'
    }
    else {computerMove = 'Scissors'}

    let result = '';
    if (n === "Rock") {
        if (computerMove === 'Rock') {
        result = 'Tie'
        }
        else if (computerMove === 'Scissors')
        { result = 'You Win'}
        else if (computerMove === 'Paper') {
            result = 'You Loose'
        }
    }

    else if (n === "Paper") {
        if (computerMove === 'Rock') {
        result = 'You Win'
        }
        else if (computerMove === 'Scissors')
        { result = 'You Loose'}
        else if (computerMove === 'Paper') {
            result = 'Tie'
        }
    }

    else if (n === "Scissors") {
        if (computerMove === 'Rock') {
        result = 'You Loose'
        }
        else if (computerMove === 'Scissors')
        { result = 'Tie'}
        else if (computerMove === 'Paper') {
            result = 'You Win'
        }
    }
    
    return [computerMove,result]
}

/*Get Scores for every move*/
function scores(result) {
    if (result === 'You Win') {
    score.win += 1
    }else if (result === 'You Loose') {
        score.loose += 1
    }else if (result === 'Tie') {
        score.tie += 1
    }

    localStorage.setItem('score',JSON.stringify(score))
}

/*Reset Scores*/
function resetScore() {
    score.win = 0;
    score.loose = 0;
    score.tie = 0;
}

/*Update Win Loose Tie*/
function wlt() {
    const win = document.querySelector('.r_p_s .win')
    const loss = document.querySelector('.r_p_s .loss')
    const tie = document.querySelector('.r_p_s .tie')

    win.innerHTML = score.win
    loss.innerHTML = score.loose
    tie.innerHTML = score.tie   
}
/*Call Win Loose Tie for updates*/
wlt()

/*Update move and result*/
function m_r(n,m=null,r=null) {
    const move = document.querySelector('.r_p_s .move')
    const result = document.querySelector('.r_p_s .result')

    result.innerHTML = `${r}`

    if (n ==="Rock") {
        if (m === "Rock") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png">  Computer`
        }
        else if (m === "Paper") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png">  Computer`
        }
        else if (m === "Scissors") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png">  Computer`
        }
    }

    if (n ==="Paper") {
        if (m === "Rock") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png">  Computer`
        }
        else if (m === "Paper") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png">  Computer`
        }
        else if (m === "Scissors") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png">  Computer`
        }
    }

    if (n ==="Scissors") {
        if (m === "Rock") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/rock-emoji.png">  Computer`
        }
        else if (m === "Paper") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/paper-emoji.png">  Computer`
        }
        else if (m === "Scissors") {
            move.innerHTML = `You <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png" alt="Rock">  <img class='gho' src="https://supersimple.dev/projects/rock-paper-scissors/images/scissors-emoji.png">  Computer`
        }
    }
    
}

/*Amazon Shipping Cal*/
function toPesewas(amount) {
    return Math.round(Number(amount) * 100);
    }

function shippingCal() {
    const order = document.querySelector('.amazon .order')

    let userText = Number(order.value) * 100;
    if (userText < 3500) {
        userText += 1000
    }
    else if (userText >= 40) {
    }

    else {userText = NaN}

    document.querySelector('.amazon .result').innerHTML = `$${userText/100}`
    };