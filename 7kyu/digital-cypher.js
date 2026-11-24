// Digital cypher

// Write a function that accepts str string and key number and returns an array of integers representing encoded str.

// Input / Output
// The str input string consists of lowercase characters only.
// The key input number is a positive integer.

// Example
// Encode("scout",1939);  ==>  [ 20, 12, 18, 30, 21]
// Encode("masterpiece",1939);  ==>  [ 14, 10, 22, 29, 6, 27, 19, 18, 6, 12, 8]

// my code 

function encode(str,  n)
{
  let arr = []
  let x = n.toString().padEnd(str.length, n)
  console.log(x)
  
  let letters = str.split('').map(a => a.charCodeAt(0) - 96)
  console.log(letters)
  
  for(let i = 0; i < str.length; i++){
    let y = letters[i] + Number(x[i])
    arr.push(y)
  }
  return arr
}