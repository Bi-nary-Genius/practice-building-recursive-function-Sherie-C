function reverseString (str){
    if (str.length <= 1){
return str;
    }
    return str[str.length - 1] + reverseString(str.slice(0, str.length - 1));

}
console.log(reverseString("hello"));
console.log(reverseString("recursion"));
console.log(reverseString("a"));
console.log(reverseString(""));
console.log(reverseString("sherie"));
console.log(reverseString("chandler"));
console.log(reverseString("Happy Friday"));