'use strict';
// Pack one offline playtest file from this checkout and a local three@0.160.0 installation.
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm"), assert=require("node:assert/strict");
const [three,out,mode]=process.argv.slice(2);
if(!out||!three)throw Error("Pass the Three.js package directory followed by a new destination HTML filename.");
const read=file=>fs.readFileSync(file,"utf8");
assert.equal(JSON.parse(read(path.join(three,"package.json"))).version,"0.160.0");
let html=read("index.html").replace(/^<link [^>]*fonts\.googleapis\.com[^>]*>\s*/gm,"");
if(mode==="--study"){
  assert(html.includes('<html lang="en">'));
  html=html.replace('<html lang="en">','<html lang="en" data-study>');
}
const entries=new Set();
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,url)=>{
  let file;
  if(url==="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js")file=path.join(three,"build","three.min.js");
  else {assert(/^scans\/[a-z0-9]+\.js$/.test(url));file=url}
  entries.add(url);
  const source=read(file);
  assert(!/<\/script/i.test(source),file);
  new vm.Script(source,{filename:file});
  return "<script>\n"+source+"\n</script>";
});
assert.equal(entries.size,18);
assert(!/<script src|<link .*fonts\.google/i.test(html));
const credits=[read('LICENSE'),read(path.join(three,'LICENSE')),read("README.md").split("## Credits and licences")[1]].join("\n\n");
assert(credits.includes("CC BY-NC-SA"));
html+="\n<!--\n"+credits.replaceAll("--","–")+"\n-->\n";
fs.writeFileSync(out,html,{flag:'wx'});
console.log("Packed all 15 scans, The Stargazer, occlusion, renderer and licence notices.",fs.statSync(out).size,"bytes");
