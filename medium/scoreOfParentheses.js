// 856. Score of Parentheses
// Solved
// Medium
// Topics
// premium lock icon
// Companies
// Given a balanced parentheses string s, return the score of the string.

// The score of a balanced parentheses string is based on the following rule:

// "()" has score 1.
// AB has score A + B, where A and B are balanced parentheses strings.
// (A) has score 2 * A, where A is a balanced parentheses string.
 

// Example 1:

// Input: s = "()"
// Output: 1
// Example 2:

// Input: s = "(())"
// Output: 2
// Example 3:

// Input: s = "()()"
// Output: 2
 

// Constraints:

// 2 <= s.length <= 50
// s consists of only '(' and ')'.
// s is a balanced parentheses string.

//solution

/**
 * @param {string} s
 * @return {number}
 */
var scoreOfParentheses = function(s) {
    let stack = [0];
    for(let ch of s){
        if(ch === '('){
            stack.push(0)
        }else{
            let inner = stack.pop();
            let score = Math.max(2 * inner, 1);
            stack[stack.length - 1] += score;
        }
    }
    return stack[0]
};