{
const $=i=>document.getElementById(i),low=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g,c=>'cgiosuai'['çğıöşüâî'.indexOf(c)]);
const sim=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${SIMGE[k]}</svg>`;
document.querySelectorAll('svg[data-s]').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=SIMGE[s.dataset.s]});
const AL={G:['Gluten içeren tahıllar','G'],S:['Süt ve süt ürünleri','S'],Y:['Yumurta','Y'],A:['Sert kabuklu yemişler','A'],B:['Balık','B'],Soya:['Soya ve ürünleri','yaprak'],Kereviz:['Kereviz ve ürünleri','yaprak'],Susam:['Susam ve ürünleri','yaprak'],Hardal:['Hardal']};
$('calisma').textContent=CALISMA;$('fnot').textContent=FIYAT_NOTU;
$('fon').innerHTML='<span><i></i>Casa Gusto</span>'.repeat(24);
$('kis').innerHTML=[['🌾 G','Gluten içeren tahıllar'],['🥛 S','Süt ve süt ürünleri'],['🥚 Y','Yumurta'],['🥜 F','Yer fıstığı'],['🌰 A','Sert kabuklu yemişler'],['🐟 B','Balık'],['🦐 K','Kabuklular'],['🌱 Soya','Soya ve ürünleri'],['🌿 Kereviz','Kereviz ve ürünleri'],['○ Susam','Susam ve ürünleri'],['🟠 Sülfit','Kükürt dioksit/sülfitler']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
let secili='pizza';
const urun=([ad,fiyat,icerik,kcal,al,not])=>`<article><div class="ust2"><h3>${ad.replace('&','&amp;')}</h3>${fiyat!=null?`<p>${fiyat}<small>TL</small></p>`:''}</div>${icerik?`<p class="icerik">${icerik}</p>`:''}${kcal?`<p class="kcal">${sim('crispy')}${kcal}</p>`:''}${al==='-'?'<p class="yok">Alerjen içermez</p>':al!=null?`<div class="al"><p>Alerjen</p>${al?`<ul>${al.split(' ').map(k=>`<li>${AL[k][1]?`<i>${sim(AL[k][1])}</i>`:''}${AL[k][0]}</li>`).join('')}</ul>`:''}${not?`<p class="not">${not}</p>`:''}</div>`:''}</article>`;
const bolum=(k,uyar)=>{
 const u=k.urunler.filter(x=>uyar(x[0]+" "+(x[2]||"")));let n=u.length;
 const ek=(k.ekler||[]).map(e=>{
  if(e.liste){const l=e.liste.filter(uyar);n+=l.length;return l.length?`<div class="ek"><h3>${e.ad}</h3><ul class="gar">${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}
  const l=e.urunler.filter(x=>uyar(x[0]+" "+(x[2]||"")));n+=l.length;return l.length?`<div class="ek"><h3>${e.ad}</h3><ul class="alt2">${l.map(x=>`<li>${urun(x)}</li>`).join('')}</ul></div>`:''}).join('');
 return[n,`<section class="bol"><div class="bb"><div><h2>${k.ad}</h2>${u.length?`<span>${u.length} lezzet</span>`:''}<p>${k.alt}</p></div><i>${sim(k.simge)}</i></div>${k.uyari?`<p class="kuy">${sim('bilgi')}${k.uyari}</p>`:''}${u.length?`<div class="urn">${u.map(urun).join('')}</div>`:''}${ek}</section>`]};
const ciz=()=>{
 const q=low($('ara').value.trim());$('sil').hidden=!q;
 $('kat').innerHTML=MENU.map(k=>`<button type="button" data-k="${k.id}" aria-pressed="${!q&&k.id===secili}">${sim(k.simge)}<span>${k.ad}</span><small>${String(k.urunler.length).padStart(2,'0')}</small></button>`).join('');
 if(!q){$('sonuc').textContent='';$('liste').innerHTML=bolum(MENU.find(k=>k.id===secili),()=>true)[1];return}
 const b=MENU.map(k=>bolum(k,a=>low(a).includes(q))).filter(x=>x[0]);
 $('sonuc').textContent=b.reduce((t,x)=>t+x[0],0)+' sonuç bulundu';
 $('liste').innerHTML=b.map(x=>x[1]).join('')||'<p class="bos">Aramanızla eşleşen ürün bulunamadı.</p>'};
$('kat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;secili=b.dataset.k;$('ara').value='';ciz();$('kat').querySelector(`[data-k=${secili}]`).focus({preventScroll:true})});
$('ara').addEventListener('input',ciz);$('sil').addEventListener('click',()=>{$('ara').value='';ciz();$('ara').focus()});
document.querySelectorAll('[data-rehber]').forEach(b=>b.addEventListener('click',()=>$('rehber').showModal()));
$('rehber').addEventListener('click',e=>{if(e.target===$('rehber'))$('rehber').close()});
ciz();
}
