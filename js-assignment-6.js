//Assignment 2
//Question-1
// Write a function that takes a new object as input which has name, 
// age and gender and greets the user with their gender (Hi Mr/Mrs/Others harkirat, your age is 21)

function userDetails(user) {
    let userGender = "";

    if (user.gender === "Male") {
        userGender = "Mr";
    } else if (user.gender === "Female") {
        userGender = "Mrs";
    } else {
        userGender = "Other";
    }

    console.log("Hi ", userGender, user.name, "your age is " user.age);
}

const userInput = {
    name: "Rajiv Nayan",
    age: 40,
    gender: "Male"
};

userDetails(userInput);