// TODO: Create a function called sum. The function will take in a parameter and
//calculate all the numbers from 0-> the parameter. You must check if the parameter is
//an integer first before any calculation is made. If the parameter is not a number,
//return a message stating, “The value passed is not a number”. You are NOT allowed to
//use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum(parameter) {
    if (typeof parameter !== "number") {
        return "The value passed is not a number";
    }
    if (parameter % 1 !== 0) {
        return "The value passed is not an integer";
    }

    let total = 0;
    for (let number = 0; number <= parameter; number++) {
        total += number;
    }
    return total;
}
console.log(sum(5));
// TODO: Create a function called ‘factorial’ that takes in a number as a parameter.
//The function will print the factorial of the entered number, e.g. factorial(4)->
4*3*2*1 //output 24
function factorial(n) {
    if (typeof n !== "number") {
        return "The value passed is not a number";
    }
    if (n % 1 !== 0 || n < 0) {
        return "The value passed is not a non-negative integer";
    }

    let result = 1;
    for (let number = 2; number <= n; number++) {
        result *= number;
    }

    return result;
}
console.log(factorial(4))
// TODO: Create a function called funkyMath . If this function is called with 2
//arguments the function will subtract the first from the second. If the function is called
//with 3 arguments it will add all 3 numbers together. If the function is called with 4
//arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide
//them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25
function funkyMath(...args) {
    if (args.length === 2) {
        return args[1] - args[0];
    }
    if (args.length === 3) {
        return args[0] + args[1] + args[2];
    }
    if (args.length === 4) {
        return (args[0] + args[1]) / (args[2] + args[3]);
    }
    return "The function requires 2, 3, or 4 arguments";
}
console.log(funkyMath(2,10))
// TODO: Create a loop that will remove all the odd numbers from the array and add
//them to a new array. Use the current array [1, 2 , 33, 45, 6,44].
//Bonus: Make sure to arrange them from smallest to biggest.()
let numbers = [1, 2, 6, 33, 44, 45];
let oddNumbers = [];
for (let i = 0; i < numbers.length;) {
    if (numbers[i] % 2 !== 0) {
        oddNumbers.push(numbers[i]);
    } else {
    }
    i++;
}
oddNumbers.sort(function(a,b) {
    return a - b;
});
console.log(oddNumbers.sort((a, b) => a - b));

// TODO: Create an object called ‘me’ with properties of first name, last name, age,favourite colour, dream car
let me ={
    firstName: "Sinoyolo",
    lastName: "Nkosana",
    age: 24,
    "favourite colour": "beige",
    "dream car": "Range rover"
}
console.log(me)
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me = {
    firstName: "Sinoyolo",
    lastName: "Nkosana",
    age: 24,
    "favourite colour": "beige",
    "favourite food": "prawn pasta",
    "dream car": "Range rover"
}
console.log(me)
// TODO: . Now delete the age property from the object
delete me.age;
console.log(me)