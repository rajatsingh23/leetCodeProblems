// 394. Decode String
// Solved
// Medium
// Topics
// premium lock icon
// Companies
// Given an encoded string, return its decoded string.

// The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times. Note that k is guaranteed to be a positive integer.

// You may assume that the input string is always valid; there are no extra white spaces, square brackets are well-formed, etc. Furthermore, you may assume that the original data does not contain any digits and that digits are only for those repeat numbers, k. For example, there will not be input like 3a or 2[4].

// The test cases are generated so that the length of the output will never exceed 105.

 

// Example 1:

// Input: s = "3[a]2[bc]"
// Output: "aaabcbc"
// Example 2:

// Input: s = "3[a2[c]]"
// Output: "accaccacc"
// Example 3:

// Input: s = "2[abc]3[cd]ef"
// Output: "abcabccdcdcdef"
 

// Constraints:

// 1 <= s.length <= 30
// s consists of lowercase English letters, digits, and square brackets '[]'.
// s is guaranteed to be a valid input.
// All the integers in s are in the range [1, 300].

//solution

//AI Solution
var decodeString = function(s) {
    let countStack = [];
    let stringStack = [];

    let currentNum = 0;
    let currentString = "";

    for (let char of s) {

        if (!isNaN(char)) {
            currentNum = currentNum * 10 + Number(char);
        }

        else if (char === '[') {
            countStack.push(currentNum);
            stringStack.push(currentString);

            currentNum = 0;
            currentString = "";
        }

        else if (char === ']') {
            let repeatCount = countStack.pop();
            let previousString = stringStack.pop();

            currentString = previousString +
                currentString.repeat(repeatCount);
        }

        else {
            currentString += char;
        }
    }

    return currentString;
};

//-----------------------------------------------------------------------------------------------

//My Solution



var decodeString = function(s) {
    //make two stack;
    //one of currentNum;
    //one of currentstring;
    //loop through the s;
    //if num add to currentNum stack;
    //if not ']' keep adding to currentstring;
    //if ']' create a temp str;
    //while not open keep doing lastStr + temp;
    //if '[' pop it and repeat the str currentNum - 1 times and push to string stack;
    //return string[0];
    let currentNum = [];
    let currentStr = [];
    let num = 0;

    for(let ch of s){
        if(!isNaN(ch)){
            num = num * 10 + Number(ch);
        }else if(ch !== ']'){
            if(num !== 0){
                currentNum.push(num);
                num = 0;
            }
            currentStr.push(ch)
        }else{
            let temp = ''
            while(currentStr[currentStr.length - 1] !== '['){
                temp = currentStr[currentStr.length - 1] + temp;
                currentStr.pop();
            }
            currentStr.pop();
            currentStr.push(temp.repeat(currentNum[currentNum.length - 1]));
            currentNum.pop();
        }
    }
    return currentStr.join('')
};
