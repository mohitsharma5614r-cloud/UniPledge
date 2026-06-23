const fs = require('fs');
const path = require('path');

function replaceInDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === '.git' || file === 'dist' || file === '.gemini') continue;
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            replaceInDirectory(fullPath);
        } else if (stat.isFile() && /\.(ts|tsx|js|cjs|html|css|json)$/.test(file)) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let newContent = content.replace(/UniPledge/g, 'UniPledge').replace(/unipledge/g, 'unipledge');
            if (content !== newContent) {
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Replaced in ${fullPath}`);
            }
        }
    }
}

replaceInDirectory(__dirname);
