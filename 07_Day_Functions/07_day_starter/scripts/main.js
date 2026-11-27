console.log(countries)

//1.2

function _fullName_(firstName, lastName){
    
   let fullName = firstName + "-" + lastName
   return fullName
}

console.log(_fullName_("Michael", "Jackson"))

//1.3

function _sum(num1, num2){

    let total = num1 + num2
    return total
}

console.log(_sum(25, 53))

//2

function _printArray_(arr){

    for(i=0; i < arr.length; i++){
        console.log(arr[i])
    }
}

const myArray = [5, 7, 9, 10, 13, 16]

_printArray_(myArray)

//

function evensAndOdds(num){

   let evenCount = 0
   let oddCount = 0

    while(num != 0){

        if(Number.isInteger(num/2)){
            evenCount++
        }else{
            oddCount++
        }

        num--
    }

    return `evens: ${evenCount} odds: ${oddCount}`
}

console.log(evensAndOdds(7))