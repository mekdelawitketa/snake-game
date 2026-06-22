//include 2d
const canvas=document.querySelector(".canvas");
const ctx = canvas.getContext("2d");
console.log(ctx);
// let divide the canves into 20 by 20 small squares
 const scale=20;
 const row=canvas.height /scale;
 const columns=canvas.width/scale;
 //snake
 let  snake =[];
 snake[0]={
    // x:20,
    // y:40,
    x:Math.floor(Math.random ()*columns)*scale,
    y:Math.floor(Math.random() *row)*scale,
 };
//  food object
 let food ={
    x:Math.floor(Math.random ()*columns)*scale,
    y:Math.floor(Math.random() *row)*scale,
 };
 ctx.fillStyle="#fff";
 ctx.strokestyle="red";
 ctx.fillRect(snake[0].x ,snake[0].y,scale,scale);
//    call our draw function every 100ms
let d="up";
document.onkeydown=directon;
function directon(event){
    let key=event.keyCode;
    if(key==37 && d !="right"){
        d="left";
    }else if (key==38 && d!="down"){
        d="up";
    }else if (key==39 && d!="left"){
        d="right";
    }else if(key==40 && d!="up"){
        d="down";
    }
}
let playGame= setInterval(draw,200);
 
 function draw(){
   ctx.clearRect(0, 0, canvas.width, canvas.height);
    for(let i=0;i <snake.length;i++)
        {
            // draw snak
     ctx.fillStyle="#fff";
     ctx.strokestyle="red";
   ctx.fillRect(snake[i].x ,snake[i].y,scale,scale);
//    ctx.fillRect(snake[0].x ,snake[0].y,scale,scale);
}
// draw food
 ctx.fillStyle="#ff0";
     ctx.strokestyle="green";
   ctx.fillRect(food.x ,food.y,scale,scale);
   ctx.fillRect(food.x ,food.y,scale,scale);

// old position
    let snakex=snake[0].x;
    let snakey=snake[0].y;
    //console.log(snakeX);
    // which directon
    // new position
    if (d=="left")snakex-=scale;
    if (d=="up")snakey-=scale;
    if (d=="right")snakex+=scale;
    if (d=="down")snakey+=scale;

    if(snakex>=canvas.width){
        snakex=0;
    }
     if(snakey>=canvas.height){
        snakey=0;
    }
     if(snakex<0){
        snakex=canvas.width-scale;
    } if(snakey<0){
        snakey=canvas.height-scale;
    }
    // check if new head hits any existing body segment
    let score=0;
for(let i=0; i<snake.length; i++){
    if(snake[i].x === snakex && snake[i].y === snakey){
        clearInterval(playGame);
        alert("Game over! Score: " + score);
        return;   // stop draw() here, don't move the snake into itself
    }
}

let newHead={
    x:snakex,
    y:snakey,
};
if (snakex== food.x && snakey== food.y){
     score++;
    food={
    x:Math.floor(Math.random ()*columns)*scale,
    y:Math.floor(Math.random() *row)*scale,    
    };
} else {
 snake.pop();
}
 snake.unshift(newHead);
 
//console.log(snake);
 }
 

 //now we need an array to save the bodies of our snake
