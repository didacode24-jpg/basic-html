const count =  document.getElementById("count");
// const increase = document.getElementById("increase")
// const reset = document.getElementById("reset")
// const decrease = document.getElementById("decrease")
let counter = 0;

 function increaseBtn(){
  counter = counter+4;
  count.textContent = counter;
}
function resetBtn(){
  counter = 0;
  count.textContent = counter;
}
 function decreaseBtn(){
  counter =counter-4;
  count.textContent = counter;
}