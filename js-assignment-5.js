//Assignment 2
//Question-1

// Write a function that takes a user as an input and greets them with their name and age

function greetUser(myDetails) {
    console.log("Hello My name is", myDetails.name, "and", myDetails.age, "year old");
}

const myDetails = {
    name: "Rajiv Nayan",
    age: 40
};

greetUser(myDetails);