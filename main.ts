let data='';
process.stdin.setEncoding('utf8');
process.stdin.on('data',c=>data+=c);
process.stdin.on('end',()=>{
  if(data.endsWith('\n'))data=data.slice(0,-1);
  const lines=data===''?[]:data.split('\n');
  const open='([{',close=')]}';
  const out=lines.map(line=>{
    const stack=[];
    for(const ch of line.replace(/\r$/,'')){
      if(open.includes(ch))stack.push(ch);
      else if(close.includes(ch)){
        if(stack.pop()!==open[close.indexOf(ch)])return 'false';
      }
    }
    return stack.length?'false':'true';
  });
  if(out.length)process.stdout.write(out.join('\n')+'\n');
});
