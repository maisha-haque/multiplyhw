let number = document.getElementById("number")
let numbtn = document.getElementById("numbtn")
let result = document.getElementById("result")

numbtn.addEventListener("click", () => {
    result.innerText="";

  for (let i = 1; i <= 12; i++) {
    result.innerText = `${number.value} x ${i} = ${number.value * i}`;
    
  };
  
  number.value="";
});




// number - the input box
// numbtn - the button
// result - the multiplication