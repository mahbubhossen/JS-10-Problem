//Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countVowels(str){
    let count = 0;
    for(const char of str.toLowerCase()){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++;
        }
    }
    return count;
}
console.log(countVowels("programming"));