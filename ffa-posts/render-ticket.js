const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pad:30px;--logo:96px;--h1:220px;--to:44px;--ev:84px;--dt:50px;--ag:40px;--fine:17px;--tp:22px;--go:64px'},
'post-3x4':{h:1440,vars:'--h:1440px;--pad:36px;--logo:100px;--h1:232px;--to:46px;--ev:88px;--dt:52px;--ag:42px;--fine:17px;--tp:26px;--go:68px'},
'story':{h:1920,vars:'--h:1920px;--pad:150px;--logo:116px;--h1:262px;--to:52px;--ev:96px;--dt:56px;--ag:44px;--fine:18px;--tp:30px;--go:84px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-ticket.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-goodluck-ticket-${k}.png`});}
await b.close();})();
