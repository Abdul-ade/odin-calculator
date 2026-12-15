let num1;
let operand;
let num2;

function add(num1, num2) {
    console.log(num1 + num2);
    return num1 + num2;
}
function subtract(num1, num2) {
    return num2 - num1;
}
function multiply(num1, num2) {
    return num1 * num2;
}
function divide(num1, num2) {
    return num1 / num2;
}
function operate(num1, operand, num2) {
    if(operand === '+') {
        add(num1, num2);
    }else if(operand === '-') {
        subtract(num1, num2);
    }else if(operand === '*') {
        multiply(num1, num2);
    }else {
        divide(num1, num2);
    }
    
}

let buttons = document.querySelector('#keys');
let button = buttons.querySelectorAll('button');
let display = document.querySelector("#display");
let operation = [];

// Add Event Listener on Each Button and Update Display
button.forEach((button) => {
    button.addEventListener("click", () => {
        num1 = button.textContent;
        operation.push(button.textContent);
        console.log(operation);
        display.textContent += button.textContent;
    });
});

// Give Functionality to the Clear Button
let clear = document.querySelector('#clear');
clear.addEventListener("click", () => 
    display.textContent = ""
);


let equals = document.querySelector('#equals');
equals.addEventListener('click', () => {
    operate();
});

// buttons.addEventListener("click", (event) => {
//     console.log(event.target.textContent);
// });

// Update Display
