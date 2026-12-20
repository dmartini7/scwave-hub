const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const html=fs.readFileSync(__dirname+'/post.html','utf8');
const v={"post-4x5":{h:1350,vars:'--h:1350px;--s1:1110px;--pt:70px;--gap1:40px;--h1:190px;--gap2:44px;--chip:52px;--cw:176px'},
"post-3x4":{h:1440,vars:'--h:1440px;--s1:1200px;--pt:90px;--gap1:46px;--h1:190px;--gap2:54px;--chip:54px;--cw:176px'},
story:{h:1920,vars:'--h:1920px;--s1:1640px;--pt:200px;--gap1:70px;--h1:220px;--gap2:70px;--chip:60px;--cw:176px'}};
for(const [k,o] of Object.entries(v)){const p=await b.newPage({viewport:{width:1080,height:o.h},deviceScaleFactor:1});
await p.setContent(html.replace('<body>',`<body style="${o.vars}">`),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:`${__dirname}/ilffa-playoffs-${k}.png`});}
await b.close();})();
