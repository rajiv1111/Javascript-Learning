//Assignment 2
//Question-1
//Write a function sum that finds the sum of two numbers. 
// Side quest - Try passing in a string instead of a number and see what happens?

function sumNumber(a, b) {
    return a + b;
}

//If both values are numbers
console.log(sumNumber(5, 10)); // 15

//If one value is a string
console.log(sumNumber(5, "10")); // 510


//Question-2
//Write a function called canVote that returns true or false if the age of a user is > 18

function canVote(age) {
    return age > 18;
}

console.log(canVote(16)); // false
console.log(canVote(20)); // true