<<<<<<< HEAD
//LEVEL TWO
//2
let text =
'I love teaching and empowering people. I teach HTML, CSS, JS, React, Python.'

let noPunc = text.replaceAll(/[@#$%&;.,]/g, "")
const array1 = noPunc.split(" ")
console.log(array1.length)

//LEVEL THREE
//1
const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24]
let sorted = ages.sort(function(a, b){return a - b})
console.log(sorted)

//function to find lowest/highest in array
function minMax(x){
        console.log(x[0])
        console.log(x[x.length - 1])
}
console.log(minMax(sorted))

//function to find median

function median(y){
        if(Number.isInteger(y.length / 2)){
            console.log(y[(y.length / 2) - 1])
        }else{
           let lowerMiddle = Math.floor(y.length / 2)
           console.log(y[((lowerMiddle - 1) + (lowerMiddle)) / 2])
        }
}

console.log(median(sorted))

//function to average ages

function average(z){
    for(let i = 0; i < z.length; i++){
        total += z[i]
    }

    console.log(total / 2)
}
let total = 0
average(sorted)
=======
console.log(countries)



const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey']

//task 1
if (shoppingCart.includes('Meat')){
    
    console.log('You already have meat')
    console.log(shoppingCart)
}else{

    shoppingCart.unshift('Meat')
    console.log(shoppingCart)
}


const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux']
const backEnd = ['Node','Express', 'MongoDB']

const fullStack = frontEnd.concat(backEnd)
console.log(fullStack)
>>>>>>> d2b791fdc393d18cad6e47ad9165c9e572cf82d3
