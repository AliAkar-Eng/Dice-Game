//player 1 image changer//

var randomNumber1=Math.floor(Math.random()*6)+1;

var newSrc1="images/dice"+randomNumber1+".png";

document.querySelector(".img1").setAttribute("src",newSrc1);


//player 2 image changer//

var randomNumber2=Math.floor(Math.random()*6)+1;

var newSrc2="images/dice"+randomNumber2+".png";

document.querySelector(".img2").setAttribute("src",newSrc2);


//changing h1 element to see who won//

if(randomNumber1>randomNumber2){

    document.querySelector("h1").textContent="🚩Player 1 Wins!";
}else if(randomNumber1<randomNumber2){

    document.querySelector("h1").textContent="Player 2 Wins🚩!";

}else{

    document.querySelector("h1").textContent="Draw!";
}

  title.style.opacity = 1;

