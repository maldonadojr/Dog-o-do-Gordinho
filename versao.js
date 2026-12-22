/* Botão "Atualizar o app". Aparece sozinho quando a página publicada muda; não precisa trocar número de versão.
   A data da página aberta (Last-Modified) é comparada com a do site. Data nova com o mesmo conteúdo não conta.
   A página pode definir window.DG_GUARDAR() para devolver o que está em andamento; depois lê em window.DG_RASCUNHO. */
(()=>{
  const K='dg_rascunho'+location.pathname,url=location.href.split('#')[0];
  try{const r=sessionStorage.getItem(K);if(r){sessionStorage.removeItem(K);window.DG_RASCUNHO=JSON.parse(r)}}catch(e){}
  if(!location.protocol.startsWith('http')||window.self!==window.top)return;
  const minha=Date.parse(document.lastModified);
  let igual=null,vista=minha,ultima=0,botao=null;
  const soma=async t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))|0;return h+'/'+t.length};
  const ler=async()=>soma(await(await fetch(url,{cache:'no-store'})).text());
  async function conferir(){
    if(botao||document.hidden||Date.now()-ultima<60000)return;
    ultima=Date.now();
    try{
      const r=await fetch(url,{method:'HEAD',cache:'no-store'}),d=Date.parse(r.headers.get('last-modified'));
      if(!r.ok||!d)return;
      if(d===minha){if(!igual)igual=await ler();return}
      if(d<=vista)return;
      if(igual&&await ler()===igual){vista=d;return}
      mostrar();
    }catch(e){}
  }
  function mostrar(){
    botao=document.createElement('div');botao.setAttribute('role','status');
    botao.style.cssText='display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:10px 14px;background:#17803f;color:#fff;font-weight:700';
    botao.innerHTML='<span>Tem versão nova</span><button id="dgAtualizar" style="background:#ffc21a;border:0;color:#16110d;font-weight:800;min-height:44px;padding:8px 18px;border-radius:12px">Atualizar o app</button>';
    document.body.prepend(botao);
    botao.querySelector('button').addEventListener('click',async e=>{
      e.target.disabled=true;e.target.textContent='Atualizando...';
      try{const g=window.DG_GUARDAR?.();if(g)sessionStorage.setItem(K,JSON.stringify(g))}catch(x){}
      /* troca também o que o navegador guardou */
      const arq=[url,...[...document.querySelectorAll('script[src]')].map(s=>s.src).filter(s=>s.startsWith(location.origin))];
      await Promise.race([Promise.allSettled(arq.map(a=>fetch(a,{cache:'reload'}))),new Promise(r=>setTimeout(r,6000))]);
      location.reload();
    });
  }
  setTimeout(conferir,3000);setInterval(conferir,300000);
  document.addEventListener('visibilitychange',conferir);addEventListener('focus',conferir);
})();
