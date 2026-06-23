const fs = require('fs');
const lines = fs.readFileSync('e:/download1/Kimi_Agent_UXPilot Style Website Design/app/src/data/universities.ts', 'utf8').split('\n');
lines.forEach((line, i) => {
  if(line.includes("country: 'USA'")) {
    console.log((i+1) + ': ' + line.trim());
  }
});
