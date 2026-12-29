/* 3D pizza ayrı bir işlemci kolunda çizilir: kaydırma ve yazılar pizzayı, pizza da sayfayı bekletmez. */
import {pizzaKur} from './pizza3d.js?v=11';
self.requestAnimationFrame??=f=>setTimeout(()=>f(performance.now()),16);
let p=null;
onmessage=async({data:{no,ad,v}})=>{try{let r;
 if(ad==='kur'){p=await pizzaKur(v[0],v[1]);p.hazir(()=>postMessage({olay:1}))}
 else r=await p[ad](...v);
 if(no)postMessage({no,r:ad==='bilgi'?{calls:r.calls,triangles:r.triangles}:undefined})}catch(e){postMessage({no,hata:String(e)})}};
