/* Açılış ve pizza seçici: kaydırma ile 3D pizzayı yönetir. */
const $=i=>document.getElementById(i),kok=document.documentElement;
const P=MENU.find(k=>k.id==='pizza').urunler;
// her pizzanın kendi zemini; yeni pizza eklenirse sıradaki renk kullanılır
// bayrağın kırmızısı ve yeşili arasında döner, beyaz yazılarda kalır
const BEYAZ='#f7f0dc',ZEMIN=['#9c1d20','#0f5a2b','#7a1518','#1c3516','#b9202d','#14693a','#6b1517'],KOYU='#16250f';
const AD={G:'gluten',S:'süt',Y:'yumurta',A:'sert kabuklu yemiş',B:'balık',Soya:'soya',Kereviz:'kereviz',Susam:'susam',Hardal:'hardal'};
let dolgun=false,sec=0,g=0,gec=false,p3=null,hazir=false;
const yapis=$('yapis');let kanvas=$('pizza');

$('adlar').innerHTML=P.map((u,i)=>`<button type="button" data-i="${i}">${u[0]}</button>`).join('');
let fiyat=P[0][1],fz=0;
function yaz(i,anim){const u=P[i];sec=i;$('pad').textContent=u[0];$('pic').textContent=u[2].split(' · ').join(', ');$('pal').textContent=[u[4]?'Alerjen: '+u[4].split(' ').map(k=>AD[k]||k).join(', ')+'.':'',u[3]].join(' ').trim();
 [...$('adlar').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const b=$('adlar').children[i];$('adlar').scrollTo({left:b.offsetLeft-$('adlar').clientWidth/2+b.offsetWidth/2,behavior:anim&&!AZHAR?'smooth':'auto'});
 let son=null;const goster=v=>{if(v===son)return;son=v;const k=$('pfi');if(k.childNodes.length===2)k.firstChild.data=v;else k.innerHTML=`${v}<small>TL</small>`};cancelAnimationFrame(fz);
 if(!anim||AZHAR){fiyat=u[1];goster(u[1])}else{const a=fiyat,t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/550);fiyat=Math.round((a+(u[1]-a)*(Math.floor(k*8)/8))/5)*5;if(k===1)fiyat=u[1];goster(fiyat);if(k<1)fz=requestAnimationFrame(f)};fz=requestAnimationFrame(f);
  canlan()}
 zemin()}
// yazılar ekran kartında kayar; sayfa yeniden ölçülmez
const canlan=()=>{[['pad',12,0],['pic',10,30],['pal',10,60]].forEach(([k,y,g])=>$(k).animate([{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],{duration:320,delay:g,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))};
// zemin rengi: iki katman birbirine karışır, tam ekran yeniden boyanmaz
const kat=[0,1].map(()=>{const d=document.createElement('div');d.className='zem';yapis.prepend(d);return d});let kt=0,renk='';
const boya=c=>{if(c===renk)return;renk=c;kt^=1;kat[kt].style.backgroundColor=c;kat[kt].style.zIndex=-1;kat[kt^1].style.zIndex=-2;if(!AZHAR)kat[kt].animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'});altSerit()};
/* Safari alt çubuğunun arkası: ekranın altındaki bölümün rengini alır */
const serit=document.createElement('i');serit.className='serit';serit.setAttribute('aria-hidden','true');document.body.append(serit);let altta='bas';
const altSerit=()=>{serit.style.backgroundColor=altta==='bas'?renk:altta};
const zemin=()=>{const c=gec?ZEMIN[sec%ZEMIN.length]:KOYU;boya(c);yapis.classList.toggle('beyaz',c===BEYAZ);ustTon()}
const ustTon=()=>$('ust').classList.toggle('dolgun',dolgun||gec);
function pizza(i,cark){if(i===sec||doner)return;yaz(i,true);if(!cark)p3?.ittir(1.9);
 // yazı hemen değişir; ölçüm ve malzeme değişimi sonraki kareye kalır, dokunuş hiç takılmaz
 requestAnimationFrame(()=>{olc();yer();requestAnimationFrame(()=>{if(sec===i)p3?.sec(P[i][2])})})}
$('adlar').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pizza(+b.dataset.i)});
$('adlar').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const i=(sec+d+P.length)%P.length;pizza(i);$('adlar').children[i].focus({preventScroll:true})});
/* kararsızlar için: pizza hızla döner, isimler akar, biri düşer */
let doner=false;
function cevir(){if(doner)return;const son=(sec+1+Math.floor(Math.random()*(P.length-1)))%P.length;if(AZHAR||!p3){pizza(son);return}
 doner=true;p3.ittir(22);const b=$('cevir');b.disabled=true;let i=sec,ara=60;const ad=$('pad');cancelAnimationFrame(fz);
 const tik=()=>{i=(i+1)%P.length;ad.textContent=P[i][0];ara*=1.16;if(ara<230)setTimeout(tik,ara);else{doner=false;b.disabled=false;sec=-1;pizza(son,true);serp()}};
 $('pfi').textContent='';$('pic').textContent='Bakalım ne çıkacak…';$('pal').textContent='';tik()}
$('cevir').addEventListener('click',cevir);
function serp(){const k=document.createElement('div');k.className='serpinti';k.setAttribute('aria-hidden','true');k.innerHTML=Array.from({length:30},(_,i)=>`<i style="--x:${(Math.random()*2-1).toFixed(2)};--y:${(.35+Math.random()*.65).toFixed(2)};--r:${Math.random()*900|0}deg;animation-delay:${(Math.random()*.12).toFixed(2)}s;background:${['#0c8d43','#fff','#d23340'][i%3]}"></i>`).join('');yapis.append(k);setTimeout(()=>k.remove(),1700)}
addEventListener('pizza-goster',e=>{const i=P.findIndex(u=>u[0]===e.detail);$('pizzalar').scrollIntoView({behavior:AZHAR?'auto':'smooth'});if(i>=0)setTimeout(()=>pizza(i),AZHAR?0:500)});

const ar=(a,b,t)=>a+(b-a)*t,yum=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* ölçüler yalnız boyut değişince okunur; kaydırırken sayfa yeniden ölçülmez */
let W=0,H=0,TH=0,V=0,yol=1,fT=0,altH=0,sBit=0,cub=64,dug=300;const YAN=matchMedia('(min-width:560px) and (min-aspect-ratio:1/1)');
const olc=()=>{W=yapis.clientWidth;TH=yapis.clientHeight;H=$('secici').offsetTop+$('secici').offsetHeight;V=innerHeight;const y=scrollY,s=$('bas').getBoundingClientRect();yol=s.height-TH;sBit=s.bottom+y;fT=$('foto').parentElement.getBoundingClientRect().top+y;altH=$('secici').querySelector('.bilgi').offsetHeight+$('adlar').offsetHeight+$('cevir').offsetHeight+10+(getComputedStyle($('ipucu')).display==='none'?30:$('ipucu').offsetHeight+44);cub=$('ust').offsetHeight;dug=cub+$('acilis').querySelector('.dug').offsetTop+$('acilis').querySelector('.dug').offsetHeight};
// dik ekran: pizza düğmelerin altında kalan boşluğa göre büyür, yazıya hiç binmez
function dik(){const b=H-dug,R=Math.min(W*.66,Math.max(b/1.02,120));return{x:.5,y:(b>R*1.55?dug+b*.52:dug+12+R*.68)/H,R,egim:38}}
function yer(){const gen=YAN.matches,t=yum(.12,.82,g);
 const A=gen?{x:.745,y:.57,R:Math.min(H*.66,W*.30),egim:37}:dik();
 const bosluk=Math.max(120,H-cub-altH),B=gen?{x:.275,y:(cub+(H-cub)*.5)/H,R:Math.min((H-cub)*.47,W*.235),egim:71}:{x:.5,y:(cub+bosluk*.5)/H,R:Math.min(W*.47,bosluk*.5),egim:73};
 if(yedekte)yedekYer(A,B);
 if(!p3)return;const o={};for(const k in A)o[k]=ar(A[k],B[k],t);o.y*=H/TH;
 o.dilim=hazir?ar(.62,1.5,yum(0,.3,g))*(1-yum(.36,.66,g)):0;p3.one(t<.25,gen?Math.PI*.33:Math.PI*.42);p3.hedef(o,!hazir)}
let bek=false;const ac=$('acilis').style,se=$('secici').style,fo=$('foto').style;
function kay(){bek=false;const y=scrollY;g=Math.min(1,Math.max(0,y/yol));if(AZHAR)g=g>.5?1:0;
 {const d=sBit-y<V-4;if(d!==dolgun){dolgun=d;ustTon()}}
 if(y<sBit){ac.opacity=Math.max(0,1-g*2.2).toFixed(3);ac.transform=`translateY(${(g*-90).toFixed(1)}px)`;se.opacity=Math.min(1,Math.max(0,(g-.6)*4)).toFixed(3);
  const s=g>.52;if(s!==gec){gec=s;yapis.classList.toggle('gec',s);zemin()}yer()}
 const f=1-(fT-y)/V;if(f>0&&f<2)fo.setProperty('--f',AZHAR?1:yum(.25,.95,f).toFixed(3))}
addEventListener('scroll',()=>{if(!bek){bek=true;requestAnimationFrame(kay)}},{passive:true});

/* hazır görseller: 3D gecikirse, açılamazsa, veri tasarrufu ya da azaltılmış hareket açıksa */
let yedekte=false,yA,yB,yAd='';
const slug=a=>a.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>'cgiosu'['çğıöşü'.indexOf(c)]).replace(/[^a-z0-9]+/g,'-');
function yedekAc(){if(yedekte)return;yedekte=true;yA=new Image();yB=new Image();yA.alt='Bir dilimi çekilen margherita pizza';yA.src='gorsel/pizza.webp';yB.alt='';yB.style.opacity=0;yB.onerror=()=>yB.style.visibility='hidden';$('yedek').append(yA,yB);$('yedek').hidden=false;yer()}
function yedekYer(A,B){const k=(e,o,r,w,h)=>{const m=o.R/r;Object.assign(e.style,{width:w*m+'px',left:o.x*W-w*m/2+'px',top:o.y*H-h*m/2+'px'})};k(yA,A,520,1200,900);k(yB,B,430,900,900);
 if(g>.02&&yAd!==P[sec][0]){yAd=P[sec][0];yB.style.visibility='';yB.src=`gorsel/pizza-${slug(yAd)}.webp`;yB.alt=yAd}yA.style.opacity=g>.45?0:1;yB.style.opacity=g>.45?1:0}

{const b=new Map([[$('bas'),'bas'],...[...document.querySelectorAll('main,.bowl,#iletisim,footer')].map(e=>[e,null])]);
 const ac=new Set(),g=new IntersectionObserver(l=>{for(const x of l)x.isIntersecting?ac.add(x.target):ac.delete(x.target);
  const e=[...b.keys()].find(k=>ac.has(k));if(!e)return;let r=b.get(e);if(!r){r=getComputedStyle(e).backgroundColor;if(r==='rgba(0, 0, 0, 0)')r='#f7f0dc'}altta=r;altSerit()},{rootMargin:'-98% 0px 0px 0px'});for(const e of b.keys())g.observe(e)}
yaz(0,false);olc();kay();
new ResizeObserver(()=>{olc();kay();p3?.boyut(W,TH)}).observe(yapis);new ResizeObserver(()=>{olc()}).observe(document.body);
document.fonts?.ready.then(()=>{olc();kay()});

/* pizzayı ayrı kolda kur; tarayıcı desteklemiyorsa ya da kol açılamazsa sayfanın içinde çiz */
function isciAc(ayar){return new Promise((ok,hata)=>{
 const w=new Worker(new URL('pizza-isci.js?v=10',import.meta.url),{type:'module'}),bekleyen=new Map();let no=0,olay=()=>{};
 const yolla=(ad,v,cevap,tasi=[])=>{if(!cevap){w.postMessage({ad,v},tasi);return}const n=++no;return new Promise((a,b)=>{bekleyen.set(n,[a,b]);w.postMessage({no:n,ad,v},tasi)})};
 w.onmessage=({data:d})=>{if(d.olay)return olay();const b=bekleyen.get(d.no);if(!b)return;bekleyen.delete(d.no);d.hata?b[1](new Error(d.hata)):b[0](d.r)};
 w.onerror=e=>{e.preventDefault?.();const h=new Error('işçi: '+(e.message||'açılamadı'));hata(h);for(const b of bekleyen.values())b[1](h)};
 const u=kanvas.transferControlToOffscreen(),k={hazir:f=>{olay=f},hazirla:(...v)=>yolla('hazirla',v,true),bilgi:()=>yolla('bilgi',[],true)};
 for(const a of['sec','isit','boyut','hedef','basla','dur','ittir','one','parmak'])k[a]=(...v)=>yolla(a,v);
 const sure=setTimeout(()=>{w.terminate();hata(new Error('ayrı kol yanıt vermedi'))},7000);
 yolla('kur',[u,ayar],true,[u]).then(()=>{clearTimeout(sure);ok(k)},e=>{clearTimeout(sure);w.terminate();hata(e)})})}
const isciOlur=()=>{try{if(!self.Worker||!self.OffscreenCanvas||!kanvas.transferControlToOffscreen)return false;const g=new OffscreenCanvas(2,2).getContext('webgl2');g?.getExtension('WEBGL_lose_context')?.loseContext();return!!g}catch{return false}};
async function pizzaAc(ayar){
 if(isciOlur())try{const k=await isciAc(ayar);kok.dataset.kol='ayri';return k}catch(e){console.warn('ayrı kol açılamadı, sayfada çiziliyor',e);const y=kanvas.cloneNode();kanvas.replaceWith(y);kanvas=y}
 const [{pizzaKur}]=await Promise.all([import('./pizza3d.js?v=10'),import('./kutuphane/three.parca.js?v=10')]);return pizzaKur(kanvas,ayar)}
function parmakBagla(k){let b=null;const yolla=(tip,e)=>k.parmak(tip,e.clientX-b.left,e.clientY-b.top,performance.now());
 kanvas.addEventListener('pointerdown',e=>{b=kanvas.getBoundingClientRect();try{kanvas.setPointerCapture(e.pointerId)}catch{}yolla('bas',e)});
 kanvas.addEventListener('pointermove',e=>{if(b)yolla('git',e)});
 kanvas.addEventListener('pointerup',e=>{if(b)yolla('kalk',e);b=null});kanvas.addEventListener('pointercancel',e=>{if(b)yolla('iptal',e);b=null})}

async function ucBoyut(){
 const gecikti=setTimeout(yedekAc,2600);
 try{
  const k=await pizzaAc({hafif:Math.min(innerWidth,innerHeight)<700||matchMedia('(pointer:coarse)').matches,dpr:devicePixelRatio});
  parmakBagla(k);
  k.boyut(W,TH);await k.hazirla(P[sec][2]);clearTimeout(gecikti);p3=k;yer();
  k.hazir(()=>{const ilk=!hazir;hazir=true;yer();if(ilk){if(yedekte){yedekte=false;$('yedek').hidden=true}k.isit(P.map(u=>u[2]))}});
  k.sec(P[sec][2],true,yedekte||g>.3);     // geç kaldıysa gösteriyi atla, bitmiş pizzayla başla
  kanvas.classList.add('hazir');
  new IntersectionObserver(l=>l.at(-1).isIntersecting?k.basla():k.dur()).observe(yapis);
 }catch(e){console.warn('3D açılamadı, görsel gösteriliyor',e);clearTimeout(gecikti);p3=null;kanvas.style.display='none';$('ipucu').textContent='Görsel temsilidir.';yedekAc()}
}
const ag=navigator.connection,azVeri=ag&&(ag.saveData||/2g/.test(ag.effectiveType||''));
if(azVeri||AZHAR){yedekAc();$('ipucu').textContent='Görsel temsilidir. ';if(!AZHAR){const b=document.createElement('button');b.type='button';b.textContent='3D pizzayı aç (yaklaşık 150 KB)';b.onclick=()=>{$('ipucu').textContent='Pizzaya dokunun ya da sürükleyip döndürün. Görsel temsilidir.';ucBoyut()};$('ipucu').append(b)}}
else requestAnimationFrame(()=>setTimeout(ucBoyut));   // önce yazı ve menü ekrana gelsin
