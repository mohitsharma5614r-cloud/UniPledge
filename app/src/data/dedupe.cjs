const fs = require('fs');
const path = require('path');
const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts";

let content = fs.readFileSync(absPath, 'utf8');

// Find all occurrences of "Purdue University"
const matches = [...content.matchAll(/name:\s*'Purdue University'/g)];
console.log(`Found ${matches.length} occurrences of Purdue University`);

if (matches.length > 1) {
    // The last one is the one we just injected (with id 'purdue')
    // The first one is the original one.
    // Let's find the object bounds for the first one and remove it, keeping our heavily researched one.
    
    // We will keep the LAST occurrence, and remove the FIRST one.
    // Actually, it's safer to remove the first occurrence.
    // Let's find the start of the first occurrence: `{ id: 'something', name: 'Purdue University'`
    
    // Quick regex to remove the first Purdue object completely.
    // Note: The objects start with `{` and end with `}`. We can find the index of the first "Purdue University".
    const firstIndex = matches[0].index;
    
    // Find the `{` before this index.
    let startObj = content.lastIndexOf('{', firstIndex);
    
    // Find the matching `}`. Because it has nested objects (programs), we need a bracket counter.
    let bracketCount = 0;
    let endObj = -1;
    for (let i = startObj; i < content.length; i++) {
        if (content[i] === '{') bracketCount++;
        else if (content[i] === '}') {
            bracketCount--;
            if (bracketCount === 0) {
                endObj = i;
                break;
            }
        }
    }
    
    if (endObj !== -1) {
        // Also remove trailing comma if present
        let removeEnd = endObj + 1;
        while(content[removeEnd] === ' ' || content[removeEnd] === '\n' || content[removeEnd] === '\r') {
            removeEnd++;
        }
        if (content[removeEnd] === ',') {
            removeEnd++;
        }
        
        content = content.slice(0, startObj) + content.slice(removeEnd);
        fs.writeFileSync(absPath, content, 'utf8');
        console.log("Successfully removed the older duplicated Purdue University entry!");
    } else {
        console.log("Could not find matching brackets to remove the object.");
    }
} else {
    console.log("No duplicates found.");
}
