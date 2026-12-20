const {chromium}=require('playwright');const path=require('path');
const base='--lw:500px;--logo:96px;--cwid:0;';
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pt:52px;--g1:30px;--g1b:16px;--h1:230px;--sub:58px;--bodyf:22px;--g2:24px;--g3:22px;--age:52px;--aw:560px;--fh:130px;--rx:640px;--wmt:120px;--wms:760px;--pb:130px;--gb:195px;--gh:755px;--gl:540px;--bh:820px;--bl:718px'},
'post-3x4':{h:1440,vars:'--h:1440px;--pt:58px;--g1:34px;--g1b:18px;--h1:240px;--sub:60px;--bodyf:23px;--g2:28px;--g3:26px;--age:54px;--aw:560px;--fh:140px;--rx:640px;--wmt:140px;--wms:800px;--pb:140px;--gb:210px;--gh:800px;--gl:535px;--bh:870px;--bl:696px'},
'story':{h:1920,vars:'--h:1920px;--pt:170px;--g1:40px;--g1b:22px;--h1:300px;--sub:76px;--bodyf:28px;--g2:40px;--g3:44px;--age:66px;--aw:470px;--bk:none;--fh:170px;--rx:600px;--wmt:260px;--wms:900px;--pb:170px;--gb:245px;--gh:865px;--gl:530px;--bh:940px;--bl:665px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-brand.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),base+o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-proud-${k}.png`});}
await b.close();})();
