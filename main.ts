import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const f=readdirSync('/input')[0]
writeFileSync('/output/'+f.slice(0,-2)+'out',readFileSync('/input/'+f).map(c=>c^32*((c|32)-97>>>0<26)))
