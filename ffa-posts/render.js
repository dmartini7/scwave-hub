const {chromium}=require('playwright');const path=require('path');
const base='--cw:98px;--slw:14px;--p2:none;--p2t:0;--p2h:0;';
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--ph:760px;--py:42%;--lt:34px;--logo:96px;--tt:515px;--h1:150px;--g2:14px;--tmt:850px;--g3:26px;--chip:48px;--fh:120px;--slt:-200px'},
'post-3x4':{h:1440,vars:'--h:1440px;--ph:820px;--py:42%;--lt:38px;--logo:100px;--tt:560px;--h1:156px;--g2:16px;--tmt:895px;--g3:34px;--chip:50px;--fh:124px;--slt:-200px'},
'story':{h:1920,vars:'--h:1920px;--ph:860px;--py:40%;--lt:150px;--logo:110px;--tt:640px;--h1:160px;--g2:16px;--tmt:1430px;--g3:20px;--chip:50px;--fh:140px;--p2:block;--p2t:1000px;--p2h:400px;--slt:-200px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h},deviceScaleFactor:1});
await p.goto('file://'+path.join(__dirname,'post.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),base+o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-playoffs-${k}.png`});}
await b.close();})();
