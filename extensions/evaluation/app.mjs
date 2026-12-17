import {evaluate,sample} from './metrics.mjs';
const $=id=>document.getElementById(id),fresh=()=>sample.map(x=>({...x}));let rows=fresh();
const pct=n=>n===null?'—':(100*n).toFixed(1)+'%';
function update(){
 const m=evaluate(rows);
 $('stats').replaceChildren(...[['Accuracy',pct(m.accuracy)],['Precision',pct(m.precision)],['Recall',pct(m.recall)],['F1',pct(m.f1)],['Examples',m.total]].map(([label,value])=>{const box=document.createElement('div'),name=document.createElement('span'),v=document.createElement('strong');name.textContent=label;v.textContent=value;box.append(name,v);return box}));
 for(const key of ['tp','tn','fp','fn'])$(key).textContent=m[key];
}
function render(){
 $('rows').replaceChildren(...rows.map((r,i)=>{const tr=document.createElement('tr'),td=document.createElement('td');td.textContent=r.text;tr.append(td);
  for(const key of ['actual','predicted']){const cell=document.createElement('td'),sel=document.createElement('select');sel.setAttribute('aria-label',key+' label '+(i+1));for(const label of ['positive','negative']){const o=document.createElement('option');o.value=label;o.textContent=label;o.selected=r[key]===label;sel.append(o)}sel.addEventListener('change',()=>{r[key]=sel.value;update()});cell.append(sel);tr.append(cell)}return tr}));update();
}
$('add').addEventListener('submit',e=>{e.preventDefault();if(rows.length>=200){$('status').textContent='Maximum 200 examples.';return}const text=$('text').value.trim();if(!text)return;rows.push({text,actual:'positive',predicted:'positive'});$('text').value='';$('status').textContent='Example added; change labels as needed.';render()});$('reset').addEventListener('click',()=>{rows=fresh();$('status').textContent='Sample restored.';render()});render();
