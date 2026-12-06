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

