let userscore=0;
let compscore=0;

let msg = document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const genCompChoice = () =>{
        const options =["rock", "paper","scissors"];
        const randix=Math.floor(Math.random()*3);
        return options[randix];
}

const drawGame=()=>
{
    console.log("game was drawn");
    msg.innerText="Game drawn";
    msg.style.backgroundColor="#081b31";
}

const showwinner=(userwin)=>
{
    if(userwin)
        {
            msg.innerText="You Win";
           msg.style.backgroundColor="green";
            userscore++;
            userscorepara.innerText=userscore;
        }
    else 
        {
            msg.innerText="You Lose";
            msg.style.backgroundColor="red";
            compscore++;
            compscorepara.innerText=compscore;
        }
}
const playGame=(userChoice)=>{
    console.log("user choice= ",userChoice);
    const compchoice=genCompChoice();
    console.log("comp choice= ",compchoice);

    if(compchoice===userChoice)
    {
        drawGame();
    }
    else{
        let userwin=true;
        if(userChoice==="rock")
        {
            if(compchoice==="paper")userwin=false;
            else userwin=true;
        }
        else if(userChoice==="paper")
        {
            if(compchoice==="scissors")userwin=false;
            else userwin=true;
        }
        else{
            if(compchoice==="rock")userwin=false;
            else userwin=true;
        }
        showwinner(userwin);
    }
    
}


choices.forEach((choice) =>
{
    choice.addEventListener("click",() =>
    {
         const userChoice = choice.getAttribute("id");
         console.log("choice was selected", userChoice);
         playGame(userChoice);
    })
})