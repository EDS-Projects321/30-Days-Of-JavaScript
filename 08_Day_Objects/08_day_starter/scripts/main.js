let dog = {

    name: 'Ralph',
    legs: 4,
    colour: 'Brown',
    age: 10,

    bark: function(){
        let bark = 'woof'
        return bark + " " + bark
    }
}

console.log(dog.bark())

//1.5

dog.breed = 'German Shepherd'
dog.getDogInfo = function() {

    return `${dog.name} has ${dog.legs} legs, is ${dog.colour} and is ${dog.age} years old`
}

console.log(dog.getDogInfo())

//2

const users = {
     Alex: {
       email: 'alex@alex.com',
       skills: ['HTML', 'CSS', 'JavaScript'],
       age: 20,
       isLoggedIn: false,
       points: 30
     },
     Asab: {
       email: 'asab@asab.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
       age: 25,
       isLoggedIn: false,
       points: 50
     },
     Brook: {
       email: 'daniel@daniel.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
       age: 30,
       isLoggedIn: true,
       points: 50
     },
     Daniel: {
       email: 'daniel@alex.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
       age: 20,
       isLoggedIn: false,
       points: 40
     },
     John: {
       email: 'john@john.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
       age: 20,
       isLoggedIn: true,
       points: 50
     },
     Thomas: {
       email: 'thomas@thomas.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'React'],
       age: 20,
       isLoggedIn: false,
       points: 40
     },
     Paul: {
       email: 'paul@paul.com',
       skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node', 'MERN'],
       age: 20,
       isLoggedIn: false,
       points: 40
     }
   }

   //find most skilled user

let mostSkills = 0;
let mostSkilledUser = "";

for (let user in users) {
    if (users[user].skills.length > mostSkills) {
        mostSkills = users[user].skills.length;
        mostSkilledUser = user;
    }
}

console.log(mostSkilledUser);
console.log(mostSkills);

//count logged in users

let loggedInUsers = 0

for(let user in users) {

    if(users[user].isLoggedIn == true){
        loggedInUsers++
    }
}
console.log(loggedInUsers)

//who is MERN stack developer

let isMernDeveloper = []

for(let user in users) {

    if (users[user].skills.includes("MERN", 0)){
        isMernDeveloper.push(user)
    }
}

if(isMernDeveloper.length == 0) {

    console.log("None of the users are MERN developers")
}else{

    console.log(isMernDeveloper + " is/are MERN developers")
}

//add another without modifying original

const newUsers = {

  ...users,

  Ryan: {
    email: 'Ryan@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 29,
    isLoggedIn: true,
    points: 35
  }
}
console.log(newUsers)

//get keys

const keys = Object.keys(newUsers)

console.log(keys)

//get values

let values = []

for(let user in newUsers) {

  values.push(Object.values(newUsers[user]))
}

console.log(values)

//////////////level 3

    const accounts = [
    {
        _id: 'ab12ex',
        username: 'Alex',
        email: 'alex@alex.com',
        password: '123123',
        createdAt:'08/01/2020 9:00 AM',
        isLoggedIn: false
    },
    {
        _id: 'fg12cy',
        username: 'Asab',
        email: 'asab@asab.com',
        password: '123456',
        createdAt:'08/01/2020 9:30 AM',
        isLoggedIn: true
    },
    {
        _id: 'zwf8md',
        username: 'Brook',
        email: 'brook@brook.com',
        password: '123111',
        createdAt:'08/01/2020 9:45 AM',
        isLoggedIn: true
    },
    {
        _id: 'eefamr',
        username: 'Martha',
        email: 'martha@martha.com',
        password: '123222',
        createdAt:'08/01/2020 9:50 AM',
        isLoggedIn: false
    },
    {
        _id: 'ghderc',
        username: 'Thomas',
        email: 'thomas@thomas.com',
        password: '123333',
        createdAt:'08/01/2020 10:00 AM',
        isLoggedIn: false
    }
    ];

//Create a function called signUp which allows user to add to the collection. 
// If user exists, inform the user that he has already an account.


function signUp() {

    const input = prompt("Enter your email here"); //taking email to signup

    if (
        !input ||
        !input.includes('@') ||
        (!input.endsWith('.com') && !input.endsWith('.co.uk'))
    ) {
        return "Please enter a valid email.";
    }

    if (accounts.find(account => account.email.toLowerCase() === input.toLowerCase())) {

        return "You already have an account"

    }

    const enterUN = prompt("Create a username")
    const enterPW = prompt("Create a password")

    const newAccount = {
        _id: Math.random().toString(36).slice(2, 8),
        username: enterUN,
        email: input,
        password: enterPW,
        createdAt: new Date().toLocaleString(),
        isLoggedIn: false
    };

    accounts.push(newAccount);

    return "Account created successfully.";

}


alert(signUp())


//login function



function logIn() {

    const UNlogin = prompt("Please enter your username");

    const user = accounts.find(account => account.username === UNlogin);

    if (user) {

        for (let i = 0; i < 3; i++) {

            let attemptsRemaining = 2 - i;

            let PWlogin = prompt("Please enter your password");

            if (user.password === PWlogin) {

                user.isLoggedIn = true;

                alert("You have logged in");

                return;

            } else {

                if (attemptsRemaining > 0) {
                    alert(`Incorrect password. You have ${attemptsRemaining} attempts remaining`);
                }

            }

        }

        alert("Incorrect password entered too many times");

    } else {

        alert("Username not found");

    }

    const choice = prompt("Would you like to sign up? Enter 1 for yes, 2 to end");

    if (choice == 1) {
        signUp();
    }

}

