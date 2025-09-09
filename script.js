let us=0;
let cs=0;
let choices=document.querySelectorAll("#pics .image");
let msg=document.querySelector("#game p");
let msgc=document.querySelector("#game");

let users=document.querySelector("#userc");
let comps=document.querySelector("#compc");
const getCompChoice=()=>{
    const options=["rock","paper","scissor"];
    let idx=Math.floor(Math.random()*3);
    return options[idx];
}
const drawGame=()=>{
    msg.innerText="Game Draw";
    msgc.style.backgroundColor="rgb(17, 7, 65)";
}

const showWinner=(userWin,user,comp)=>{
  if(userWin){
    us++;
    users.innerText=us;
    msg.innerText=`You Win! Your ${user} beats ${comp}`;
    msgc.style.backgroundColor="green";

  }
  else{
    cs++;
    comps.innerText=cs;
   msg.innerText=`You Loose! ${comp} beats your ${user}`;
   msgc.style.backgroundColor="red";
 }
}
const playGame=(user)=>
{
     const comp=getCompChoice();
     if(user==comp)
        drawGame();
    else{
        let userwin=true;
        if(user==="rock"){
            userwin= comp==="paper"?false:true;
        }
        else if(user==="paper"){
            userwin= comp==="scissor"?false:true;
        }
        else if(user==="scissor"){
            userwin=comp==="rock"?false:true;
        }
         showWinner(userwin,user,comp);
    }
    
    }
choices.forEach((choice)=>{
   choice.addEventListener("click",()=>{
      let user=choice.getAttribute("id");
      playGame(user);
   });
});