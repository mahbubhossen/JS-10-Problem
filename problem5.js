//Write a function that removes all duplicate numbers from an array.

function removeDuplicate(array){
    let uniqueArray = [];
    for(const num of array){
        if(!uniqueArray.includes(num)){
            uniqueArray.push(num);
        }
    }
    return uniqueArray;
}
console.log(removeDuplicate([1, 2, 2, 3, 4, 4]));