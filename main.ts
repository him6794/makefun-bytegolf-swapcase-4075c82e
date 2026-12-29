import{readFileSync,writeFileSync,readdirSync}from'node:fs'
writeFileSync('/output/'+readdirSync('/input')[0].slice(0,-2)+'out',readFileSync('/input/'+readdirSync('/input')[0]).map(c=>c^32*((c|32)-97>>>0<26)))
