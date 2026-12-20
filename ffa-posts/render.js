const {chromium}=require('playwright');const path=require('path');
const common='--cg:12px;--cw:88px;';
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pt:52px;--logo:180px;--g1:20px;--h1:200px;--g2:18px;--g3:66px;--chip:56px;--pp:34px;--floor:420px;--sl:735px'},
'post-3x4':{h:1440,vars:'--h:1440px;--pt:56px;--logo:185px;--g1:22px;--h1:214px;--g2:24px;--g3:72px;--chip:58px;--pp:38px;--floor:460px;--sl:800px'},
'story':{h:1920,vars:'--h:1920px;--pt:200px;--logo:200px;--g1:34px;--h1:250px;--g2:34px;--g3:90px;--chip:62px;--pp:48px;--floor:620px;--sl:1010px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h},deviceScaleFactor:1});
await p.goto('file://'+path.join(__dirname,'post.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),common+o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`${__dirname}/ilffa-playoffs-${k}.png`});}
await b.close();})();
