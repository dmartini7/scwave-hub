const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--pad:44px;--logo:80px;--g1:22px;--h1:132px;--g2:16px;--bar:36px;--sp:32px;--g3:28px;--phw:440px;--pht:120px;--phr:52px;--phc:26px;--fd:row;--cd:block;--sd:row;--c2t:46px;--sp2:16px;--sb:60px;--ss:22px;--cg:22px;--dh:30px;--rp:11px;--aww:110px;--awf:22px;--nm:32px;--num:12px;--stn:44px;--fh:100px;--go:44px'},
'story':{h:1920,vars:'--h:1920px;--pad:64px;--logo:86px;--g1:22px;--h1:146px;--phw:440px;--pht:170px;--sumd:none;--phr:50px;--phc:28px;--g2:24px;--bar:52px;--sp:44px;--g3:56px;--fd:column;--gg:14px;--cd:contents;--mb:0px;--sp2:14px;--sb:64px;--ss:24px;--cg:14px;--dh:30px;--rp:7px;--aww:150px;--awf:26px;--nm:38px;--num:13px;--stn:52px;--fh:120px;--go:50px'}};
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-awards.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),o.vars);
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-awards-s1-${k}.png`});}
await b.close();})();
