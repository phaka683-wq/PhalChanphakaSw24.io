var intervalId=null;
var isRunning=false;

function generateNumber() {
    if (! isRunning) {
        //start loop
        intervalId = setInterval(() => {
        for(let i=1;i<=5;i++){
            var randomNumber = Math.floor(Math.random() * 100) + 1; // Generates a number between 1 and 200
            document.getElementById("n"+i).innerText = randomNumber;
        }
    }, 150);
        document.getElementById('btn').innerHTML="Stop";
        isRunning=true; 
    } else {
        //stop loop
        clearInterval(intervalId);
        document.getElementById('btn').innerHTML="Start";
        isRunning=false;    
        
    }
    // var randomNumber = Math.floor(Math.random() * 200) + 1; // Generates a number between 1 and 100
    // document.getElementById('result').innerText = randomNumber;
}   