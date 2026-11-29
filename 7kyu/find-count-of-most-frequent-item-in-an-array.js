// Find Count of Most Frequent Item in an Array

// Description:
// Complete the function to find the count of the most frequent item of an array. You can assume that input is an array of integers. For an empty array return 0

// Example
// input array: [3, -1, -1, -1, 2, 3, -1, 3, -1, 2, 4, 9, 3]
// ouptut: 5 
// The most frequent number in the array is -1 and it occurs 5 times.

// my code 

function mostFrequentItemCount(collection) {
if (collection.length === 0) return 0
  const counts = new Map()
  let max = 0
  let common = collection[0]
  
  for (const item of collection){
    const count = (counts.get(item) || 0) + 1
    counts.set(item, count)
    
    if(count > max){
      max = count
      common = item
    }
  }
  return max
}