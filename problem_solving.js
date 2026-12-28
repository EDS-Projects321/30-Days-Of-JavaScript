//going through an array and making a new one tracking the total of previous elements
var runningSum = function(nums) {

    let runningTotal = 0
    sumArray = []

    for(i = 0; i < nums.length; i++){

        runningTotal += nums[i]
        sumArray.push(runningTotal)
    }

    return(sumArray)
};


//finding which person has the highest total. Nested arrays
var maximumWealth = function(accounts) {

    let maxBalance = 0

    for(let i = 0; i < accounts.length; i++){
        let accSum = 0
        
        for(let j = 0; j < accounts[i].length; j++){
            
            accSum += accounts[i][j]
        }
        
        if(accSum > maxBalance){

            let maxBalance = accSum
        }
    }

    return(maxBalance)

};

//checking if an array has dupe number, return boolean

var containsDuplicate = function(nums) {

    nums.sort(function(a, b){return a - b})
    
    for(let i = 0; i < nums.length; i++){

        if(nums[i] == nums[i + 1]){

            return true
        }
    }
    return false
};