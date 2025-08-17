//Write a function that checks if a string is a palindrome (reads the same forward and backward).

function isPalindrome(str){
    let reverse = "";
    for(const char of str){
        reverse = char + reverse;
    }
    return reverse === str;
}
console.log(isPalindrome("madam"));