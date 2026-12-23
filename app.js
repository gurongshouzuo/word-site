(()=>{const site="word",sites={"main":"大学生成长实验室","sim":"虚拟实验室","lab":"高中实验台","net":"协议实验室","edu":"课堂工具箱","onebox":"工具箱","shijuan":"试卷库","word":"单词实验室","media":"快闪","chatgpt":"图文登录教程"};
const valid=["","primary","middle","cet4","cet6","kaoyan","ielts","toefl","gre","high","wrong"];
const home='https://dxsczsys.com';
const frame=document.createElement('iframe');
frame.hidden=true;frame.title='学习记录';frame.style.cssText='display:none!important';frame.referrerPolicy='no-referrer';
let ready=false,latest={},seen='';
function send(data){
 Object.assign(latest,data);
 if(!ready)return;
 frame.contentWindow.postMessage({site,...latest},home);
 latest={};
}
if(site==="shijuan")window.dxPaper=id=>send({key:"p"+id});
window.dxVisit=key=>{if(valid.includes(key))send({key})};
window.dxStats=counts=>{if(String(counts)!==seen){seen=String(counts);send({counts})}};
if(location.hostname===site+'.dxsczsys.com'){
 frame.onload=()=>{ready=true;send({})};
 frame.src=home+'/bridge.html';document.body.append(frame);
}
const jump=document.createElement('a');jump.textContent='个人中心';jump.href=home+'/#me';jump.className='dxJump';
document.querySelector('#site-policy')?.prepend(jump);
const key=new URLSearchParams(location.search).get('item')||'';
const click=selector=>document.querySelector(selector)?.click();
if(site==='shijuan'&&/^p[0-9]+$/.test(key)&&window.dxHasPaper?.(Number(key.slice(1)))){
 window.openPaper(Number(key.slice(1)))
}else if(key&&valid.includes(key)){
 if(site==='sim'||site==='lab')window.openExp(key);
 if(site==='net')click('[data-proto="'+key+'"]');
 if(site==='word')click(key==='wrong'?'#modes [data-mode="wrong"]':'#cats [data-cat="'+key+'"]');
 if(site==='shijuan'){
  if(key==='wrong')click('#btnWrong');
  else {click('#shortcuts [data-stage="'+key+'"]');document.querySelector('#grid')?.scrollIntoView()}
 }
 window.dxVisit(key);
}else window.dxVisit('');
if(window.dxSummary)window.dxStats(window.dxSummary());
if(site==='shijuan')window.dxDownload=id=>send({download:'p'+id});

})();
if('serviceWorker'in navigator&&isSecureContext&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});