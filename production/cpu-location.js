/* Município explícito, sem inferir bairros ou reescrever endereços antigos. */
(()=>{'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function enhance(root=document){
 const candidates=root.matches?.('tr')?[root]:[...root.querySelectorAll('#ativBody tr,#animalBody tr')];
 candidates.forEach(row=>{const cell=row.closest('#ativBody')?row.cells[1]:row.closest('#animalBody')?row.cells[3]:null;
  if(cell&&!cell.querySelector('.cpu-municipio')){const label=document.createElement('label');label.textContent='Município';const select=document.createElement('select');select.className='cpu-municipio';select.setAttribute('aria-label','Município');select.innerHTML='<option value="">Não informado</option>';label.append(select);cell.append(label);}
 });
 root.querySelectorAll('.cpu-municipio').forEach(s=>{
 if(s.dataset.ready52)return;const current=s.value;
 s.innerHTML='<option value="">Não informado</option>'+(window.BPMA_MUNICIPIOS_PB||[]).map(n=>`<option>${esc(n)}</option>`).join('');
 if(current&&![...s.options].some(o=>o.value===current))s.add(new Option(current,current));s.value=current;s.dataset.ready52='1';
});}
function municipio(row){return row.querySelector('.cpu-municipio')?.value||'';}
function activities(){return [...document.querySelectorAll('#ativBody tr')].map(row=>({registro:row.dataset.row37||(row.dataset.row37=crypto.randomUUID()),tipo:row.querySelector('.atividade-tipo')?.value||'',municipio:municipio(row),local:row.cells[1]?.querySelector('textarea')?.value||'',descricao:row.cells[2]?.querySelector('textarea')?.value||'',ordem:row.cells[3]?.querySelector('input')?.value||'',quantidade:1})).filter(x=>x.tipo||x.local||x.descricao||x.ordem||x.municipio);}
window.BPMA_LOCATION={enhance,municipio,activities};enhance();
})();
