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