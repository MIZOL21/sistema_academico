const fs = require('fs');
const path = require('path');

function refactorComponent(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Extract template
    const templateRegex = /template:\s*`([\s\S]*?)`,\n?\s*/;
    const templateMatch = content.match(templateRegex);
    let templateContent = '';
    if (templateMatch) {
        templateContent = templateMatch[1].trim() + '\n';
        content = content.replace(templateRegex, `templateUrl: './\${path.basename(filePath).replace('.ts', '.html')}',\n  `);
    }

    // Extract styles
    // Match styles: [` ... `] or styles: [` ... `,]
    const stylesRegex = /styles:\s*\[\s*`([\s\S]*?)`\s*\]\n?\s*/;
    const stylesMatch = content.match(stylesRegex);
    let stylesContent = '';
    if (stylesMatch) {
        stylesContent = stylesMatch[1].trim() + '\n';
        content = content.replace(stylesRegex, `styleUrl: './\${path.basename(filePath).replace('.ts', '.css')}'\n`);
    }

    if (templateMatch || stylesMatch) {
        // Remove trailing commas after styleUrl if it's the last property in @Component decorator
        content = content.replace(/styleUrl:\s*'(.*?)',\n\s*\}\)/, "styleUrl: '$1'\n})");
        
        fs.writeFileSync(filePath, content);
        
        const dir = path.dirname(filePath);
        const baseName = path.basename(filePath, '.ts');
        
        if (templateMatch) {
            fs.writeFileSync(path.join(dir, `${baseName}.html`), templateContent);
        }
        if (stylesMatch) {
            fs.writeFileSync(path.join(dir, `${baseName}.css`), stylesContent);
        }
        console.log(`Refactored ${filePath}`);
    } else {
        console.log(`No inline template/styles found in ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else if (fullPath.endsWith('.component.ts')) {
            refactorComponent(fullPath);
        }
    }
}

walkDir(path.join(__dirname, 'src/app'));
