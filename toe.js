let but = document.querySelectorAll(".but");
let reset=document.querySelector("#reset");
let msg=document.querySelector("#mes");
let newgame=document.querySelector("#newgame");
let turn = true;
const win=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
   
]

but.forEach((b) => {
    b.onclick = () => {
        if (turn) {
            b.innerText = "X";
            turn = false;
        } else {
            b.innerText = "O";
            turn = true;
        }
        b.disabled=true;
        checkwinner();
    };
});
// but.forEach((b) => {
//     reset.onclick = () => {
//         if (b.innerText="X" || b.innerText="O" ) {
//             b.innerText = "";
        
//     };
// });
const showWinner=(winner)=>{
    msg.innerText="Congratulations winner is  "+ winner;
    return 1;
}
const disable=()=>{
    for(b of but){
        b.disabled=true;
    }
}

const enable=()=>{
    for(b of but){
        b.disabled=false;
    }
}
reset.onclick=()=>{
     msg.innerText="Winner";
    for(b of but){
        b.innerText="";
       
    }
    enable();
    
    turn=true;
}
newgame.onclick=()=>{
    msg.innerText="Winner";
    for(b of but){
        b.innerText="";
       
    }
    enable();
    
    turn=true;
}
const checkwinner=()=>{
    for(w of win){
     let p1=  but[w[0]].innerText;
     let p2=  but[w[1]].innerText;
     let p3=  but[w[2]].innerText;
  
     
     if(p1!=="" && p3!=="" && p2!==""){
        if(p1===p2 && p2===p3){
        showWinner(p1);  
          disable();
        }
     }
         
    }
}
