// Total amount of points

// Our football team has finished the championship.

// Our team's match results are recorded in a collection of strings. Each match is represented by a string in the format "x:y", where x is our team's score and y is our opponents score.

// For example: ["3:1", "2:2", "0:1", ...]

// Points are awarded for each match as follows:

// if x > y: 3 points (win)
// if x < y: 0 points (loss)
// if x = y: 1 point (tie)
// We need to write a function that takes this collection and returns the number of points our team (x) got in the championship by the rules given above.

// Notes:

// our team always plays 10 matches in the championship
// 0 <= x <= 4
// 0 <= y <= 4

// my code

function points(games) {
  let team1 = []
  let team2 = []
  let score = 0
  
  for(let i = 0; i < games.length; i++){
    team1.push(games[i].slice(0,1))
    team2.push(games[i].slice(-1))
  }
  for(let j = 0; j < games.length; j++){
    if(team1[j] > team2[j]){
      score += 3
    }else if(team1[j] == team2[j]){
      score += 1
    }else{
      
    }
  }
  return score
}
