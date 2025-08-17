//Write a function that takes an array of numbers and returns the largest number.

function largeNumber(number){
    let max = number[0];
    for(let i=1; i<number.length; i++){
        if(number[i]>max){
            max=number[i];
        }
    }
    return max;
}
console.log(largeNumber([5, 1, 9, 3]));