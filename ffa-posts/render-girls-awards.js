const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pad:44px;--logo:80px;--tt:150px;--h1:150px;--bar:40px;--pc:24px;--p1x:30px;--p1y:400px;--p1w:400px;--p2x:300px;--p2y:285px;--p2w:490px;--p3x:720px;--p3y:390px;--p3w:330px;--ct:820px;--rp:16px;--nm:34px;--stn:46px;--fh:100px;--go:44px'},
'story':{h:1920,vars:'--h:1920px;--pad:110px;--logo:90px;--tt:240px;--h1:170px;--bar:44px;--pc:28px;--p2x:150px;--p2y:420px;--p2w:780px;--p1x:50px;--p1y:985px;--p1w:480px;--p3x:600px;--p3y:1015px;--p3w:410px;--ct:1480px;--rp:10px;--nm:34px;--stn:46px;--fh:120px;--go:50px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-girls-awards.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-awards-s1-u13girls-${k}.png`});}
await b.close();})();
