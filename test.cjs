const fs=require('fs'),vm=require('vm');let source=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0].replace(/nav\('home'\);\s*$/,'');
const ctx={document:{querySelector:()=>({}),querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem:()=>{}},console,Math,Date};vm.createContext(ctx);
vm.runInContext(source+`
let failures=[];
for(let i=0;i<21;i++)for(let j=0;j<100;j++){
 q=makeQuestion(i);selected=new Set(q.answer);
 if(!q.answer.length||!isCorrect())failures.push([i,'answer']);
 for(let k of [...q.anchor,...q.answer.filter(x=>typeof x==='string')]){let [s,f]=k.split(':').map(Number);if(f<q.lo||f>q.hi||!q.strings.includes(s))failures.push([i,k,q.lo,q.hi]);}
 if(q.kind==='roots'&&q.answer.some(k=>pc(...k.split(':').map(Number))!==q.root))failures.push([i,'root']);
 if(q.kind==='interval'&&Math.abs(pitch(...q.anchor[0].split(':').map(Number))-pitch(...q.anchor[1].split(':').map(Number)))!==q.answer[0])failures.push([i,'interval']);
}
console.log('2100 задач, ошибок:',failures.length,failures.slice(0,20));if(failures.length)throw Error('Test failure');
`,ctx)
