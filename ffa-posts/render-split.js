const {chromium}=require('playwright');const path=require('path');
const v={
'post-4x5':{h:1350,vars:'--h:1350px;--ht:44px;--logo:84px;--g1:26px;--rd:row;--ra:center;--h1:210px;--sw:440px;--sub:46px;--bodyf:19px;--st:370px;--sh:850px;--pt:150px;--pgw:470px;--gh:1000px;--gx:90px;--gy:40px;--bh:1080px;--bx:462px;--by:30px;--shh:260px;--lb:22px;--lt:54px;--la:40px;--lgx:80px;--lbx:560px;--fh:130px;--nt:190px;--ns:520px;--ngx:230px;--nbx:800px'},
'post-3x4':{h:1440,vars:'--h:1440px;--ht:48px;--logo:88px;--g1:30px;--rd:row;--ra:center;--h1:220px;--sw:440px;--sub:48px;--bodyf:20px;--st:395px;--sh:905px;--pt:160px;--pgw:470px;--gh:1060px;--gx:85px;--gy:40px;--bh:1150px;--bx:458px;--by:30px;--shh:280px;--lb:24px;--lt:56px;--la:42px;--lgx:80px;--lbx:560px;--fh:140px;--nt:200px;--ns:560px;--ngx:230px;--nbx:800px'},
'story':{h:1920,vars:'--h:1920px;--ht:150px;--logo:100px;--g1:40px;--rd:column;--ra:flex-start;--h1:280px;--sw:760px;--sub:60px;--bodyf:26px;--st:790px;--sh:960px;--pt:170px;--pgw:470px;--gh:1110px;--gx:80px;--gy:40px;--bh:1200px;--bx:452px;--by:30px;--shh:290px;--lb:26px;--lt:58px;--la:44px;--lgx:80px;--lbx:560px;--fh:170px;--nt:210px;--ns:600px;--ngx:230px;--nbx:790px'}};
function clip(vars){const g=k=>parseFloat(vars.match(new RegExp('--'+k+':([\\d.]+)px'))[1]);
const sh=g('sh'),pt=g('pt'),W=g('pgw');const poly=(L,w)=>{const d=0.09*w*sh/(sh-pt);return `polygon(${L+d}px 0,${L+0.91*w+d}px 0,${L+0.91*w}px ${sh}px,${L}px ${sh}px)`;};
const bw=1080-40-(W+10);return vars+`;--cg:${poly(40,W)};--cb:${poly(W+10,bw)}`;}
(async()=>{const b=await chromium.launch();
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h}});
await p.goto('file://'+path.join(__dirname,'post-split.html'));await p.evaluate((s)=>document.body.setAttribute('style',s),clip(o.vars));
await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/ilffa-split-${k}.png`});}
await b.close();})();
