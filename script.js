let IncrementButton = document.getElementById('inc');
let countElement = document.getElementById('count');
let decrementButton = document.getElementById('dec');
let error = document.getElementById('error');
let clearButton = document.getElementById('clr');

let count = 1;

function updateUI(){
    countElement.textContent = count;

    if(count === 0){
        error.textContent = "Error : Cannot go below 0";
        decrementButton.disabled = true;
    }else{
        error.textContent = "";
        decrementButton.disabled = false;
    }
}
IncrementButton.addEventListener('click', () => {
    count++;
    updateUI();
})

decrementButton.addEventListener('click', () => {
    count--;
    updateUI();
})

clearButton.addEventListener('click', () => {
    count =0;
    updateUI();
})
