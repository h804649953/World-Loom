import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url))
const runtime=process.argv.includes('--runtime')
const output=path.resolve(process.argv[2]||'world-loom-dsh')
fs.mkdirSync(output)
function copy(from,to=from){
 const out=path.join(output,to)
 fs.mkdirSync(path.dirname(out),{recursive:true})
 fs.copyFileSync(path.join(root,from),out,fs.constants.COPYFILE_EXCL)
}
for(const f of ['index.js','package.json','cordis.patch.yml','icon.svg','client.js','locale/en.json','locale/zh.json','src/west.png','scripts/build-client.mjs','scripts/package-dsh.mjs','docs/DSH.md','tests/installed-paper.mjs'])if(!runtime||! /^(scripts|tests)\//.test(f))copy(f)
const dev=fs.existsSync(path.join(root,'docs/PROJECT.md'))
copy(dev?'docs/THIRD_PARTY_NOTICES.md':'THIRD_PARTY_NOTICES.md','THIRD_PARTY_NOTICES.md')
if(runtime)copy('docs/DSH.md','README.md')
else{
 for(const name of ['stage','library','anchor','locate','workshop'])copy('docs/'+name+'.png')
 copy(dev?'docs/PROJECT.md':'README.md','README.md')
 fs.writeFileSync(path.join(output,'.gitattributes'),'* text=auto eol=lf\n*.png binary\n')
}
if(fs.existsSync(path.join(root,'LICENSE')))copy('LICENSE')
for(const dir of runtime?['src']:['client-src','src','tests']){
 for(const file of fs.readdirSync(path.join(root,dir))){
  if(dir==='tests'?!file.endsWith('.test.mjs'):!file.endsWith('.js'))continue
  if(['06a-terrain-placement.js','06b-scenes.js'].includes(file))continue
  copy(path.join(dir,file))
 }
}
const icons='assets/icons/'
for(const f of ['manifest.json','auto-rules.json','LICENSE-UPSTREAM'])copy(icons+f)
for(const item of JSON.parse(fs.readFileSync(path.join(root,icons,'manifest.json'))).icons){
 const file=item.file||item.id+'.svg'
 if(!/^[a-zA-Z0-9._-]+\.svg$/.test(file))throw Error('Unexpected icon name '+file)
 copy(icons+file)
}
if(!runtime)fs.writeFileSync(path.join(output,'.gitignore'),'node_modules/\n.env*\n*.log\n*.gguf\nmodel-connections.json\nworlds.json*\nhistory.json\n.dsh*/\n')
console.log(output)
