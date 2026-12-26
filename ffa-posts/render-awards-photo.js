const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--py:22%;--tgh:420px;--pad:44px;--logo:80px;--h1:150px;--bar:38px;--cb:96px;--rp:9px;--nm:34px;--stn:44px;--fh:96px;--go:40px'},
'story':{h:1920,vars:'--h:1920px;--py:50%;--tgh:620px;--pad:130px;--logo:92px;--h1:190px;--bar:46px;--cb:150px;--rp:12px;--nm:38px;--stn:52px;--fh:150px;--go:52px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-awards-photo.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-awards-s1-u14-${k}.png`});}
await b.close();})();
