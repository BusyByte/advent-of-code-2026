const waypoints = "roygbv"
const waypointsLength = waypoints.length;

function distance(a, b) {
  if(a == b) return waypointsLength;
  const indexA = waypoints.indexOf(a);
  const indexB = waypoints.indexOf(b);
  if(indexA < indexB) return indexB - indexA;

  // A > B
  const distanceToEnd = (waypointsLength - indexA);
  const distanceToStart = indexB;
  return distanceToEnd + distanceToStart;
}

function solve(rawProgram) {
  var program = rawProgram.trim();
  const pogramLength = program.length;
  var currentPos = 0;
  for(let i = 0; i < pogramLength; i++) {
    var targetWaypoint = program[i];
    const currentIndex = currentPos % waypointsLength;
    const currentWaypoint = waypoints[currentIndex]
    var stepDistance = distance(currentWaypoint, targetWaypoint);
    const candidates = [...new Set(program.substring(i))];
    const candidateEvaluation = candidates.map(candidate => ({candidate, distance: distance(currentWaypoint, candidate)}));
    const bestCandidate = candidateEvaluation.reduce((best, current) => current.distance > best.distance ? current : best, {distance: -1});
    if(bestCandidate.distance > stepDistance) {
      
      const candidateIndex = program.indexOf(bestCandidate.candidate, i);
      const programArray = [...program];

      programArray[candidateIndex] = targetWaypoint;
      programArray[i] = bestCandidate.candidate;

      program = programArray.join('');

      stepDistance = bestCandidate.distance;
      targetWaypoint = bestCandidate.candidate;
    }
    
    currentPos += stepDistance;
  }


  return currentPos;
}

export {solve, distance};
