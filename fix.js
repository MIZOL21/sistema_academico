const fs = require('fs');
const path = require('path');

function fix(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        const p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) {
            fix(p);
        } else if (p.endsWith('.component.ts')) {
            let c = fs.readFileSync(p, 'utf8');
            c = c.replace(/templateUrl: '\.\/\$\{path\.basename\(filePath\)\.replace\('\.ts', '\.html'\)\}'/g, "templateUrl: './" + f.replace('.ts', '.html') + "'");
            c = c.replace(/styleUrl: '\.\/\$\{path\.basename\(filePath\)\.replace\('\.ts', '\.css'\)\}'/g, "styleUrl: './" + f.replace('.ts', '.css') + "'");
            fs.writeFileSync(p, c);
            console.log('Fixed ' + p);
        }
    }
}
fix(path.join(__dirname, 'src/app'));
