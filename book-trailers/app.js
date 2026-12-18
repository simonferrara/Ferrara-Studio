const dialog=document.querySelector('dialog'),film=document.querySelector('video'),form=document.querySelector('#quote'),msg=document.querySelector('#feedback'),es=document.documentElement.lang==='es';
document.querySelector('#watch').onclick=()=>{dialog.showModal();film.play().catch(()=>{});};
dialog.onclose=()=>{film.pause();film.currentTime=0};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.querySelectorAll('[data-plan]').forEach(a=>a.onclick=()=>{form.elements.package.selectedIndex=+a.dataset.plan;msg.textContent=''});
const params=new URLSearchParams(location.search);
form.elements.source.value+=' / '+(params.get('utm_source')||'direct').replace(/[^a-z0-9_-]/gi,'').slice(0,40);
form.onsubmit=async e=>{
 e.preventDefault();
 const b=form.querySelector('button');if(b.disabled)return;
 b.disabled=true;
 msg.textContent=es?'Enviando…':'Sending…';
 const data=new FormData(form);
 try{
 const r=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)});
 if(!r.ok||!(await r.json()).ok)throw Error();
 msg.textContent=es?'Solicitud recibida. Te responderemos por correo.':'Request received. We’ll reply by email.';form.reset();
 }catch{
 msg.textContent=es?'No pudimos confirmar el envío. Escríbenos a ':'We couldn’t confirm delivery. Email us at ';
 const a=document.createElement('a');a.textContent='simon@ferrarastudio.net';
 a.href='mailto:'+a.textContent+'?subject='+encodeURIComponent(data.get('package'))+'&body='+encodeURIComponent(data.get('name')+'\n'+data.get('message'));msg.append(a);
 }finally{b.disabled=false}
};
