
var rd1=Math.floor(Math.random()*6)+1;
var rd2=Math.floor(Math.random()*6)+1;
if (rd1 > rd2){
    document.querySelector("h1").textContent="Player 1  wins";
}
else if(rd1===rd2){
    document.querySelector("h1").textContent="Tied roll again";
}
else{
    document.querySelector("h1").textContent="Player 2 wins";
}
document.querySelector("img.dice1").setAttribute("src", `dice${rd1}.png`);
document.querySelector("img.dice2").setAttribute("src", `dice${rd2}.png`);