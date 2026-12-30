let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-button");
let newGamebtn =document.querySelector("#new-btn");
let msgContainer= document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

// 2D array
const winPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes ();
    msgContainer.classList.add ("hide");

};


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        
        if(turnO){
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        } else{
            box.innerText = "x";
           box.style.color = "blue";
             turnO = true;
        }

        box.disabled = true;

        checkWinner();

    })
}
);
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";

    }
}
 
  const showWinner= (winner) => {
    msg.innerText= `Congratulation , winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes () ;
  }

const checkWinner= () => {
    for(let pattern of winPatterns){
       /* console.log(pattern[0],pattern[1],pattern[2]);
        console.log(
            boxes[pattern[0]].innerText,
            boxes[pattern[1]].innerText,
            boxes[pattern[2]].innerText
        );*/

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3va1 = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3va1 != ""){
         
            if (pos1Val === pos2Val && pos2Val ===pos3va1 ) {
               
                showWinner(pos1Val);
            }
        }

        
    }
};

newGamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);