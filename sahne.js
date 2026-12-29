/* Açılış ve pizza seçici: kaydırma ile 3D pizzayı yönetir. */
const $=i=>document.getElementById(i),kok=document.documentElement;
const P=MENU.find(k=>k.id==='pizza').urunler;
// her pizzanın kendi zemini; yeni pizza eklenirse sıradaki renk kullanılır
// bayrağın kırmızısı ve yeşili arasında döner, beyaz yazılarda kalır
const BEYAZ='#f7f0dc',ZEMIN=['#9c1d20','#0f5a2b','#7a1518','#1c3516','#b9202d','#14693a','#6b1517'],KOYU='#16250f';
const AD={G:'gluten',S:'süt',Y:'yumurta',A:'sert kabuklu yemiş',B:'balık',Soya:'soya',Kereviz:'kereviz',Susam:'susam',Hardal:'hardal'};
let dolgun=false,sec=0,g=0,gec=false,p3=null,hazir=false;
const yapis=$('yapis'),kanvas=$('pizza');

$('adlar').innerHTML=P.map((u,i)=>`<button type="button" data-i="${i}">${u[0]}</button>`).join('');
let fiyat=P[0][1],fz=0;
function yaz(i,anim){const u=P[i];sec=i;$('pad').textContent=u[0];$('pic').textContent=u[2].split(' · ').join(', ');$('pal').textContent=[u[4]?'Alerjen: '+u[4].split(' ').map(k=>AD[k]||k).join(', ')+'.':'',u[3]].join(' ').trim();
 [...$('adlar').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const b=$('adlar').children[i];$('adlar').scrollTo({left:b.offsetLeft-$('adlar').clientWidth/2+b.offsetWidth/2,behavior:anim&&!AZHAR?'smooth':'auto'});
 const goster=v=>{$('pfi').innerHTML=`${v}<small>TL</small>`};cancelAnimationFrame(fz);
 if(!anim||AZHAR){fiyat=u[1];goster(u[1])}else{const a=fiyat,t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/550);fiyat=Math.round((a+(u[1]-a)*(1-Math.pow(1-k,3)))/5)*5;if(k===1)fiyat=u[1];goster(fiyat);if(k<1)fz=requestAnimationFrame(f)};fz=requestAnimationFrame(f);
  const s=$('secici');s.classList.remove('don');void s.offsetWidth;s.classList.add('don')}
 zemin()}
const zemin=()=>{const c=gec?ZEMIN[sec%ZEMIN.length]:KOYU;yapis.style.backgroundColor=c;yapis.classList.toggle('beyaz',c===BEYAZ);ustTon()}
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
 if(y<sBit){ac.opacity=Math.max(0,1-g*2.2).toFixed(3);ac.transform=`translateY(${(g*-90).toFixed(1)}px)`;se.opacity=Math.min(1,Math.max(0,(g-.5)*3.4)).toFixed(3);
  const s=g>.52;if(s!==gec){gec=s;yapis.classList.toggle('gec',s);zemin()}yer()}
 const f=1-(fT-y)/V;if(f>0&&f<2)fo.setProperty('--f',AZHAR?1:yum(.25,.95,f).toFixed(3))}
addEventListener('scroll',()=>{if(!bek){bek=true;requestAnimationFrame(kay)}},{passive:true});

/* hazır görseller: 3D gecikirse, açılamazsa, veri tasarrufu ya da azaltılmış hareket açıksa */
let yedekte=false,yA,yB,yAd='';
const slug=a=>a.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>'cgiosu'['çğıöşü'.indexOf(c)]).replace(/[^a-z0-9]+/g,'-');
function yedekAc(){if(yedekte)return;yedekte=true;yA=new Image();yB=new Image();yA.alt='Bir dilimi çekilen margherita pizza';yA.src='gorsel/pizza.webp';yB.alt='';yB.style.opacity=0;yB.onerror=()=>yB.style.visibility='hidden';$('yedek').append(yA,yB);$('yedek').hidden=false;yer()}
function yedekYer(A,B){const k=(e,o,r,w,h)=>{const m=o.R/r;Object.assign(e.style,{width:w*m+'px',left:o.x*W-w*m/2+'px',top:o.y*H-h*m/2+'px'})};k(yA,A,520,1200,900);k(yB,B,430,900,900);
 if(g>.02&&yAd!==P[sec][0]){yAd=P[sec][0];yB.style.visibility='';yB.src=`gorsel/pizza-${slug(yAd)}.webp`;yB.alt=yAd}yA.style.opacity=g>.45?0:1;yB.style.opacity=g>.45?1:0}

yaz(0,false);olc();kay();
new ResizeObserver(()=>{olc();kay();p3?.boyut(W,TH)}).observe(yapis);new ResizeObserver(()=>{olc()}).observe(document.body);
document.fonts?.ready.then(()=>{olc();kay()});

async function ucBoyut(){
 const gecikti=setTimeout(yedekAc,2600);
 try{
  // iki dosya aynı anda iner
  const [{pizzaKur}]=await Promise.all([import('./pizza3d.js?v=9'),import('./kutuphane/three.parca.js?v=9')]);
  const k=await pizzaKur(kanvas,{hafif:Math.min(innerWidth,innerHeight)<700||matchMedia('(pointer:coarse)').matches});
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
