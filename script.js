
var idleImageNo = 1;
var idleWorkerNo = 0;

function idle() {

    idleWorkerNo = setInterval(() => {

    idleImageNo = idleImageNo + 1;

    if (idleImageNo ==16) {
        idleImageNo = 1;
    }

    document.getElementById("zombie").src="idle" + idleImageNo + ".png";

    }, 100);
}



 var runImageNo = 1;
 var runWorkerNo = 0;
 var runMarginleft = 80;
 var runSound = new Audio("run.mp3");

function run () {

    runSound.play();

    runWorkerNo = setInterval(() => {

     runImageNo = runImageNo + 1;

     if (runImageNo ==11) {
        runImageNo = 1;
     }  

    
    document.getElementById("knight").src = "run" + runImageNo + ".png";

     runMarginleft = runMarginleft + 10 ;

     document.getElementById("knight").style.marginLeft = runMarginleft + "px";

     if (runMarginleft==1100) {
        clearInterval(runWorkerNo);
        runSound.pause();
        attack();
     }
    },100);

}


var time = 30;
var timeWorkerNo = 0;

function timer() {

    timeWorkerNo = setInterval(() =>{


    time = time - 1;

    if (time == 0){
        alert("Game Over! Do you want to play again?");
        window.location.reload();
    }

    document.getElementById("time").innerHTML = "Time : " + time;
    },1000);
}


var attackImageNo = 1 ;
var attackWorkerNo = 0 ;
var attackSound = new Audio("attack.mp3");
var attackCount = 0;
  
function attack(){
   
    attackSound.play();

    attackWorkerNo = setInterval(() => {

        attackImageNo = attackImageNo + 1 ;
        
        if (attackImageNo==11){
            attackImageNo = 1;
            clearInterval(attackWorkerNo);

            attackCount = attackCount + 1;
            if (attackCount == 5) {
                 alert("You Win ! Press ok to play again");
                 window.location.reload();
            
            }

        }
        document.getElementById("knight").src = "attack" + attackImageNo + ".png";
    }, 100);


}

function play(event){
    
    if (event.code == "Enter" & timeWorkerNo == 0) {
        idle();
        run();
        timer();
        
    }

    if (event.code == "Space" & runMarginleft == 1100 & attackImageNo == 1) {
        attack();
    }
}