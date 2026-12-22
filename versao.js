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
  const FAIXA='display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:10px 14px;background:#17803f;color:#fff;font-weight:700';
  function mostrar(){
    const est=document.createElement('style');est.textContent='@media print{#dgVersao{display:none!important}}';document.head.append(est);
    botao=document.createElement('div');botao.id='dgVersao';botao.setAttribute('role','dialog');botao.setAttribute('aria-label','Tem versão nova');
    /* no meio da tela; quem toca em Depois fica com a faixa no alto */
    botao.style.cssText='position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:24px;background:#000b';
    botao.innerHTML='<div style="background:#17803f;color:#fff;border-radius:22px;padding:26px 22px;width:100%;max-width:360px;text-align:center;box-shadow:0 12px 40px #0008"><div style="font-size:26px;font-weight:800">Tem versão nova</div><div style="font-size:17px;margin:8px 0 20px">Seu pedido em andamento continua aqui.</div><button id="dgAtualizar" style="display:block;width:100%;background:#ffc21a;border:0;color:#16110d;font-weight:800;font-size:21px;min-height:64px;padding:8px 18px;border-radius:14px">Atualizar o app</button><button id="dgDepois" style="display:block;width:100%;margin-top:10px;background:transparent;border:0;color:#fff;font-size:17px;font-weight:600;min-height:48px">Depois</button></div>';
    document.body.prepend(botao);
    ligar();
    botao.querySelector('#dgDepois').addEventListener('click',()=>{
      botao.setAttribute('role','status');botao.style.cssText=FAIXA;
      botao.innerHTML='<span>Tem versão nova</span><button id="dgAtualizar" style="background:#ffc21a;border:0;color:#16110d;font-weight:800;min-height:44px;padding:8px 18px;border-radius:12px">Atualizar o app</button>';
      ligar();
    });
  }
  function ligar(){
    botao.querySelector('#dgAtualizar').addEventListener('click',async e=>{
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
