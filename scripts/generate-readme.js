#!/usr/bin/env node
'use strict';
const {generateReadme}=require('./utils/catalog');
if(require.main===module){
  try{const count=generateReadme();console.log('Generated README.md with '+count+' entries across 5 categories');}
  catch{console.error('Generation failed; previous output retained');process.exitCode=1;}
}
module.exports={generateReadme};
