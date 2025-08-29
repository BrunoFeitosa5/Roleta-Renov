const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    
    // Skip node_modules, dist, .git and other unnecessary folders
    if (file === 'node_modules' || file === 'dist' || file === '.git' || 
        file.startsWith('.') || file.endsWith('.log')) {
      return;
    }

    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

function exportProject() {
  const files = getAllFiles('.');
  let output = '# RENOV Roulette Project Export\n\n';
  
  files.forEach(filePath => {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const relativePath = path.relative('.', filePath);
      
      output += `## File: ${relativePath}\n\n`;
      output += '```\n';
      output += content;
      output += '\n```\n\n';
    } catch (error) {
      console.log(`Skipping binary file: ${filePath}`);
    }
  });

  fs.writeFileSync('project-export.md', output);
  console.log('Project exported to project-export.md');
  console.log('\nFiles included:');
  files.forEach(file => console.log(`- ${path.relative('.', file)}`));
}

exportProject();