// Write a function that returns the sum of all numbers in an array.

function sumArray(numbers){
    let total = 0;
    for(const num of numbers){
        total += num;
    }
    return total;
}
console.log(sumArray([1, 2, 3, 4]));
