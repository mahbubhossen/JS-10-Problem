//Write a function that takes a string and returns it reversed.

function reversedString (str){
    let reversed = "";
    for(const char of str){
        reversed = char + reversed;
    }
    return reversed;
}
console.log(reversedString("hello")); 