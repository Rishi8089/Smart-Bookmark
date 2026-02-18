const { exec } = require('child_process');
const fs = require('fs');

exec('npx tsc --noEmit', (error, stdout, stderr) => {
  const output = stdout + '\n' + stderr;
  fs.writeFileSync('tsc_debug_output.txt', output);
  if (error) {
    console.log('Error:', error.message);
  }
  console.log('Done');
});
