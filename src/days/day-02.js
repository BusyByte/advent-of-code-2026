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
  const program = rawProgram.trim();
  const pogramLength = program.length;
  var currentPos = 0;
  for(let i = 0; i < pogramLength; i++) {
    const targetWaypoint = program[i];
    const currentIndex = currentPos % waypointsLength;
    const stepDistance = distance(waypoints[currentIndex], targetWaypoint);
    currentPos += stepDistance;
  }


  return currentPos;
}

export {solve, distance};
