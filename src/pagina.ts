// pagina.ts — UI-objeto do ARA 891: a escrivaninha de madeira escura,
// a folha pautada no centro, a pena de ganso deitada à direita e o
// tinteiro de vidro com a tampa aberta. Tudo inline, sem CDN.

export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 891 · Caligrafia — a escrivaninha</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#3a2c1c;padding:22px;
font-family:Georgia,'Times New Roman',serif;
background:repeating-linear-gradient(90deg,#3d2a18 0 120px,#342412 120px 123px)}
.escrivaninha{max-width:1060px;margin:0 auto}
h1{color:#f3e5c8;margin:0 0 2px;font-size:27px;text-shadow:0 2px 3px #000a}
.sub{color:#d8c49c;font-style:italic;margin-bottom:18px;text-shadow:0 1px 2px #000a}
.tampo{display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start}
.folha{flex:1;min-width:520px;background:#fffdf4;border-radius:3px;
padding:18px 20px;transform:rotate(-.4deg);
box-shadow:0 20px 38px #000b, inset 0 0 40px #e8dcc455}
.folha svg{width:100%;height:auto;display:block}
.lateral{width:250px;flex:none}
.tinteiro{position:relative;height:210px;margin-bottom:14px}
.vidro{position:absolute;left:70px;bottom:0;width:110px;height:96px;
background:linear-gradient(160deg,#54402a,#241a10);
border:3px solid #17100a;border-radius:12px 12px 16px 16px;
box-shadow:0 14px 24px #000a,inset 0 8px 14px #ffffff2e}
.vidro::before{content:"";position:absolute;left:22px;top:-20px;width:62px;height:22px;
background:#2e2013;border:3px solid #17100a;border-radius:6px 6px 0 0}
.tinta{position:absolute;left:86px;bottom:58px;width:78px;height:14px;border-radius:50%;
background:radial-gradient(ellipse at 40% 40%,#3d4a7a,#141a33 70%)}
.tampa{position:absolute;left:196px;bottom:6px;width:44px;height:16px;border-radius:50%;
background:radial-gradient(ellipse at 40% 35%,#d8b25e,#96742c);box-shadow:0 6px 10px #0009}
.pena{position:absolute;left:-6px;bottom:66px;width:250px;transform:rotate(-24deg);
filter:drop-shadow(0 10px 8px #0009)}
.ficha{background:#f3e5c8;color:#5b4126;border-radius:3px;padding:14px 18px;
transform:rotate(.8deg);box-shadow:0 8px 18px #0009;font-size:14.5px;line-height:1.55;
background-image:repeating-linear-gradient(0deg,transparent 0 24px,#c9b18a55 24px 25px)}
.ficha h2{margin:0 0 6px;font-size:18px}
.ficha ul{margin:6px 0;padding-left:18px}
.controles{display:flex;gap:16px;flex-wrap:wrap;align-items:end;margin-top:20px;
background:#f7f1e3;border-radius:6px;padding:16px 18px;box-shadow:0 10px 22px #0009}
.controles label{font-size:13px;color:#8a7355;display:flex;flex-direction:column;gap:4px}
select,input{background:#fffef9;border:1px solid #d8cbb2;border-radius:4px;
padding:7px;font:inherit;color:#3a2c1c}
button{background:#3a2c1c;color:#f3e5c8;border:2px solid #17100a;border-radius:4px;
padding:10px 20px;font:inherit;font-weight:bold;cursor:pointer;box-shadow:0 4px 0 #17100a}
button:active{transform:translateY(3px);box-shadow:0 1px 0 #17100a}
.rodape{color:#d8c49c;font-size:13px;font-style:italic;margin-top:14px;text-shadow:0 1px 2px #000a}
@media print{body{background:#fff}.controles,.lateral,h1,.sub,.rodape{display:none}
.folha{box-shadow:none;transform:none}}
</style></head><body>
<div class="escrivaninha">
 <h1>Escrivaninha · ARA 891 Caligrafia</h1>
 <div class="sub">pena, tinta e pauta — devagar é o atalho · 127.0.0.1:8910</div>
 <div class="tampo">
  <div class="folha" id="folha">esticando a folha pautada…</div>
  <div class="lateral">
   <div class="tinteiro">
    <svg class="pena" viewBox="0 0 250 90" aria-label="Pena de ganso">
     <path d="M238 8 C180 2 96 22 34 66 C90 58 178 44 238 8Z" fill="#f7f1e3" stroke="#c9b18a"/>
     <path d="M238 8 C190 26 110 52 22 82" fill="none" stroke="#b39b6d" stroke-width="3"/>
     <path d="M22 82 L8 88 L26 74Z" fill="#3a2c1c"/>
     <g stroke="#d8cbb2" stroke-width="2">
      <path d="M200 18 L188 40"/><path d="M168 26 L156 48"/>
      <path d="M136 34 L124 56"/><path d="M104 44 L94 64"/>
     </g>
    </svg>
    <div class="vidro"></div><div class="tinta"></div><div class="tampa"></div>
   </div>
   <div class="ficha" id="ficha">molhando a pena…</div>
  </div>
 </div>
 <div class="controles">
  <label>estilo <select id="estilo"></select></label>
  <label>texto de prática <input id="texto" size="34" value="A pena desliza e a letra nasce"></label>
  <label>pena (mm) <input id="pena" type="number" value="1" min="0.3" max="6" step="0.1" style="width:80px"></label>
  <label>min/dia <input id="minutos" type="number" value="20" min="5" max="240" style="width:80px"></label>
  <label>dias <input id="dias" type="number" value="7" min="1" max="365" style="width:80px"></label>
  <button id="treinar">TRAÇAR A PAUTA</button>
  <button id="imprimir">IMPRIMIR A FOLHA</button>
 </div>
 <div class="rodape">folha de prática A4 completa sai pela CLI: <code>ara891 folha exemplo/treino-demo.json --svg folha.svg</code></div>
</div>
<script>
const $=id=>document.getElementById(id);
function mostrar(r){
 $("folha").innerHTML=r.pautaSvg;
 const m=r.metricas;
 $("ficha").innerHTML="<h2>"+r.nome+"</h2>"+
  "pena de "+m.larguraPenaMm+" mm · altura-x de "+m.alturaXMm+" mm<br>"+
  "linha de "+m.alturaLinhaMm+" mm · "+m.linhasPorPagina+" linhas por página<br>"+
  "plano: "+r.plano.sessoes.length+" dias, "+r.plano.totalMinutos+
  " min, ~"+r.plano.paginasEstimadas+" páginas"+
  "<ul>"+r.plano.sessoes.slice(0,7).map(s=>
   "<li>dia "+s.dia+": "+s.traco+" + "+s.grupo+"</li>").join("")+"</ul>"+
  "ductus: "+r.tracos.map(t=>t.nome).join(" · ");
}
async function treinar(){
 const r=await fetch("/api/treino",{method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({estilo:$("estilo").value,texto:$("texto").value,
   larguraPenaMm:+$("pena").value,minutosPorDia:+$("minutos").value,
   dias:+$("dias").value})});
 const dados=await r.json();
 if(dados.erro){$("ficha").innerHTML="<h2>A tinta borrou</h2>"+dados.erro;return;}
 mostrar(dados);
}
(async()=>{
 const demo=await (await fetch("/api/demo")).json();
 $("estilo").innerHTML=demo.estilos.map(e=>
  '<option value="'+e.id+'">'+e.nome+"</option>").join("");
 $("estilo").value=demo.resultado.estilo;
 mostrar(demo.resultado);
})();
$("treinar").onclick=treinar;
$("imprimir").onclick=()=>window.print();
</script></body></html>
`;
