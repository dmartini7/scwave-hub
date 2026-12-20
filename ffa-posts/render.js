const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pt:54px;--lw:540px;--logo:104px;--g1:26px;--h1:196px;--g2:20px;--g3:26px;--chip:44px;--cols:3;--cwid:420px;--slab:300px;--slabh:880px;--b13:250px;--b13s:620px;--pb:100px;--gh:1040px;--gl:585px;--bh:720px;--bl:745px;--fade:300px;--fh:120px'},
'post-3x4':{h:1440,vars:'--h:1440px;--pt:60px;--lw:540px;--logo:110px;--g1:30px;--h1:206px;--g2:24px;--g3:32px;--chip:46px;--cols:3;--cwid:430px;--slab:320px;--slabh:960px;--b13:270px;--b13s:660px;--pb:100px;--gh:1110px;--gl:585px;--bh:770px;--bl:735px;--fade:320px;--fh:120px'},
'story':{h:1920,vars:'--h:1920px;--pt:180px;--lw:560px;--logo:120px;--g1:36px;--h1:230px;--g2:30px;--g3:40px;--chip:50px;--cols:3;--cwid:450px;--slab:520px;--slabh:1180px;--b13:520px;--b13s:760px;--pb:120px;--gh:1420px;--gl:560px;--bh:900px;--bl:715px;--fade:420px;--fh:140px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h},deviceScaleFactor:1});
await p.goto('file://'+path.join(__dirname,'post.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-playoffs-${k}.png`});}
await b.close();})();
