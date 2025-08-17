// Write a function that returns all even numbers from a given array.

function getEvenNumbers(array){
    let evenNumbers = [];
    for(const num of array){
        if(num % 2 === 0){
            evenNumbers.push(num);
        }
    }
    return evenNumbers;
}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));
