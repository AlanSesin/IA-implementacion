const { execSync } = require('child_process');
const depcheck = require('depcheck');

const options = {
  ignoreBinPackage: false, // ignore the packages with bin entry
  skipMissing: false, // skip calculation of missing dependencies
};

depcheck(process.cwd(), options, (unused) => {
  console.log('Unused dependencies:');
  console.log(unused.dependencies);
  console.log('Unused devDependencies:');
  console.log(unused.devDependencies);

  if (unused.dependencies.length > 0) {
    execSync(`npm uninstall ${unused.dependencies.join(' ')}`, { stdio: 'inherit' });
  }

  if (unused.devDependencies.length > 0) {
    execSync(`npm uninstall --save-dev ${unused.devDependencies.join(' ')}`, { stdio: 'inherit' });
  }
});
