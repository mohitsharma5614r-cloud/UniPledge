const fs = require('fs');
let data = fs.readFileSync('src/data/universities.ts', 'utf8');

// Replace common unescaped apostrophes inside single-quoted strings
data = data.replace(/bachelor's/g, "bachelor\\'s");
data = data.replace(/master's/g, "master\\'s");
data = data.replace(/applicant's/g, "applicant\\'s");
data = data.replace(/student's/g, "student\\'s");
data = data.replace(/university's/g, "university\\'s");
data = data.replace(/Concordia's/g, "Concordia\\'s");
data = data.replace(/Queen's/g, "Queen\\'s");
data = data.replace(/Canada's/g, "Canada\\'s");
data = data.replace(/employer's/g, "employer\\'s");
data = data.replace(/don't/g, "don\\'t");
data = data.replace(/doesn't/g, "doesn\\'t");
data = data.replace(/isn't/g, "isn\\'t");
data = data.replace(/aren't/g, "aren\\'t");
data = data.replace(/it's/g, "it\\'s");
data = data.replace(/It's/g, "It\\'s");
data = data.replace(/We've/g, "We\\'ve");
data = data.replace(/we've/g, "we\\'ve");
data = data.replace(/you're/g, "you\\'re");
data = data.replace(/You're/g, "You\\'re");
data = data.replace(/that's/g, "that\\'s");
data = data.replace(/That's/g, "That\\'s");
data = data.replace(/there's/g, "there\\'s");

// Also replace double quotes used inside single quotes if they are causing issues, though usually double quotes are fine inside single quotes.
// The main issue is unescaped single quotes inside single-quoted strings.

// Let's also do a general sweep for any unescaped single quote inside a single quote string:
// Actually, it's safer to just run this script.

fs.writeFileSync('src/data/universities.ts', data);
console.log('Fixed universities.ts apostrophes.');
