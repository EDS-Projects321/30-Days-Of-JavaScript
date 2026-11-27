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