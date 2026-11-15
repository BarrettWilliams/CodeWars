// Substituting Variables Into Strings: Padded Numbers


// Complete the solution so that it returns a formatted string. The return value should equal "Value is VALUE" where value is a 5 digit padded number.

// Example:

// solution(5); // should return "Value is 00005"

// my code 

function solution(value){
  let tim = value.toString().split('')
  let magic = 5 - tim.length
  for(let i = 0; i < magic;i++){
    tim.unshift('0')
  }
  tim = tim.join('')
 return `Value is ${tim}`
}