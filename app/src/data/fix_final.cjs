const fs = require('fs');
let data = fs.readFileSync('src/data/universities.ts', 'utf8');

// The issue: The file contains instances of \\' (two backslashes followed by a single quote) inside single-quoted strings.
// Two backslashes mean "escape the backslash", which leaves the single quote UNESCAPED, causing syntax errors.
// We should replace \\' with \' inside the strings.
data = data.replace(/\\\\'/g, "\\'");

fs.writeFileSync('src/data/universities.ts', data);
console.log('Fixed double backslashes.');
