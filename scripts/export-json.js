#!/usr/bin/env node
'use strict';
const {exportRegistry}=require('./utils/catalog');
function options(args){
  const result={pretty:false,outputPath:null};
  for(let i=0;i<args.length;i++){
    if(args[i]==='--pretty'&&!result.pretty)result.pretty=true;
    else if(args[i]==='--output'&&!result.outputPath&&args[i+1]&&!args[i+1].startsWith('--'))result.outputPath=args[++i];
    else throw new Error('Invalid export option');
  }
  return result;
}
if(require.main===module){
  try{
    const opt=options(process.argv.slice(2)),{text,count}=exportRegistry(opt);
    if(opt.outputPath)console.log('Saved '+count+' entries to '+opt.outputPath);
    else process.stdout.write(text);
  }catch{console.error('Export failed; previous output retained');process.exitCode=1;}
}
module.exports={exportRegistry};
