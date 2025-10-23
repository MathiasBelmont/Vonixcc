const handler = (ctx) => {

  ctx.callerid = ctx.origem.match(/(?<=<sip:)\d+/)[0];
  const hash = ['numero a ser bloqueado'];
  const numberSet = new Set(hash);
  ctx.bloqueado = numberSet.has(ctx.callerid) ? 'true' : 'false'
} 
