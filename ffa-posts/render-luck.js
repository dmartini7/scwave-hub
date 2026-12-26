const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--ht:44px;--logo:84px;--g1:20px;--rd:row;--ra:center;--h1:232px;--sw:440px;--sub:42px;--bodyf:18px;--st:430px;--sh:790px;--pt:140px;--pgw:470px;--gh:950px;--gx:90px;--gy:40px;--bh:1030px;--bx:462px;--by:30px;--shh:260px;--lb:22px;--lt:54px;--la:40px;--lgx:80px;--lbx:560px;--fh:130px;--nt:190px;--ns:520px;--ngx:230px;--nbx:800px;--g2:26px;--bar:60px'},
'post-3x4':{h:1440,vars:'--h:1440px;--ht:48px;--logo:88px;--g1:24px;--rd:row;--ra:center;--h1:240px;--sw:440px;--sub:44px;--bodyf:19px;--st:460px;--sh:840px;--pt:150px;--pgw:470px;--gh:1000px;--gx:88px;--gy:40px;--bh:1080px;--bx:460px;--by:30px;--shh:280px;--lb:24px;--lt:56px;--la:42px;--lgx:80px;--lbx:560px;--fh:140px;--nt:200px;--ns:560px;--ngx:230px;--nbx:800px;--g2:28px;--bar:62px'},
'story':{h:1920,vars:'--h:1920px;--ht:150px;--logo:100px;--g1:40px;--rd:column;--ra:flex-start;--h1:272px;--sw:760px;--sub:58px;--bodyf:26px;--st:840px;--sh:910px;--pt:170px;--pgw:470px;--gh:1060px;--gx:82px;--gy:40px;--bh:1150px;--bx:455px;--by:30px;--shh:290px;--lb:26px;--lt:58px;--la:44px;--lgx:80px;--lbx:560px;--fh:170px;--nt:210px;--ns:600px;--ngx:230px;--nbx:790px;--g2:36px;--bar:80px'}};
function clip(vars){const g=k=>parseFloat(vars.match(new RegExp('--'+k+':([\\d.]+)px'))[1]);
const sh=g('sh'),pt=g('pt'),W=g('pgw');const poly=(L,w)=>{const d=0.09*w*sh/(sh-pt);return `polygon(${L+d}px 0,${L+0.91*w+d}px 0,${L+0.91*w}px ${sh}px,${L}px ${sh}px)`;};
const bw=1080-40-(W+10);return vars+`;--cg:${poly(40,W)};--cb:${poly(W+10,bw)}`;}
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-luck.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),clip(o.vars));
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-goodluck-${k}.png`});}
await b.close();})();
