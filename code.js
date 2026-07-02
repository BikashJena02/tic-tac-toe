let boxes= document.querySelectorAll('.box');
let resetBtn= document.getElementById('reset-btn');
let newGameBtn= document.querySelector('#new-btn');
let msgContainer= document.querySelector('.msg-container');
let msg= document.getElementById('msg');
let mainContainer= document.querySelector('main');

let turnO= true; // true for o, false for x

const winPatterns= [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
const resetGame= () => {
  enableBoxes();
  msgContainer.classList.add('hide');
  mainContainer.classList.remove('hide');
  turnO= true;
}
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO){
      box.innerText= 'O';
      turnO= false;
    } else{
      box.innerText= 'X';
      turnO= true;
    }
    box.disabled= true;

    checkWinner();
  })
}); 

const enableBoxes= () => {
  boxes.forEach((box) => {
    box.disabled= false;
    box.innerText= '';
  })
};
const disableBoxes= () => {
  boxes.forEach((box) => {
    box.disabled= true;
  })
}; 
const showWinner= (winner) => {
  msg.innerText= `Congratulations, the Winner is ${winner}`;
  msgContainer.classList.remove('hide');
  mainContainer.classList.add('hide');
  disableBoxes();
};

const checkWinner= () => {
  for(pattern of winPatterns){
    let pos1Val= boxes[pattern[0]].innerText;
    let pos2Val= boxes[pattern[1]].innerText;
    let pos3Val= boxes[pattern[2]].innerText;

    if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
      if (pos1Val === pos2Val && pos2Val === pos3Val){
        showWinner(pos1Val);
      }
    }
  }
}

newGameBtn.addEventListener('click', resetGame);
resetBtn.addEventListener('click', resetGame);