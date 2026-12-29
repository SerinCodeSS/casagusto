/* CASA GUSTO 3D PİZZA
   Malzemeler menu.js'deki içerik satırından okunur: menüde içerik değişirse pizzanın üstü de değişir.
   Tanıdığı malzemeler aşağıdaki TANI listesindedir. */
import * as T from './kutuphane/three.parca.js?v=11';

const R=3, IC=2.42, UST=.15;
const DILIM=Math.PI/4, DA=Math.PI*.29;               // dilim genişliği ve ortası
const C=x=>new T.Color(x), PI2=Math.PI*2;
const sinir=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), yum=(a,b,x)=>{x=sinir((x-a)/(b-a));return x*x*(3-2*x)};
const zar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---- gürültü ---- */
const ham=(()=>{const r=zar(7),a=new Float32Array(65536);for(let i=0;i<65536;i++)a[i]=r();return(x,y)=>a[(x&255)+((y&255)<<8)]})();
const gur=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);
 return(ham(i,j)*(1-f)+ham(i+1,j)*f)*(1-g)+(ham(i,j+1)*(1-f)+ham(i+1,j+1)*f)*g};
const fbm=(x,y,n=4)=>{let t=0,g=.5,s=0;for(let k=0;k<n;k++){t+=g*gur(x,y);s+=g;g*=.5;x=x*2.03+17;y=y*2.03+9}return t/s};
const nefes=()=>new Promise(r=>setTimeout(r));   // uzun işleri böl, sayfa donmasın
const doku=async n=>{const d=new Uint8Array(n*n*4);let ara=performance.now();for(let y=0,k=0;y<n;y++){if(performance.now()-ara>9){await nefes();ara=performance.now()}for(let x=0;x<n;x++,k+=4){const u=x/n*20,v=y/n*20;
  d[k]=fbm(u*.35,v*.35)*255;d[k+1]=fbm(u*1.5+40,v*1.5)*255;d[k+2]=fbm(u*.95+80,v*.95+30,3)*255;d[k+3]=fbm(u*4.2+11,v*4.2+60,3)*255}}
 const t=new T.DataTexture(d,n,n);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t};
const tuval=(w,h,ciz)=>{const c=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');c.width=w;c.height=h;ciz(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};

/* ---- hamur ---- */
const yukseklik=(r,a)=>{const n=fbm(Math.cos(a)*3+20,Math.sin(a)*3+20,3),dis=R*(1+(n-.5)*.09),q=r/dis,k=sinir((q-.79)/.21);
 return UST*(1-yum(.55,1,k))+(.235+(fbm(Math.cos(a)*7+50,Math.sin(a)*7+50,2)-.5)*.3)*Math.pow(Math.max(0,Math.sin(Math.pow(k,.9)*Math.PI)),.72)};
const disR=a=>R*(1+(fbm(Math.cos(a)*3+20,Math.sin(a)*3+20,3)-.5)*.09);
function hamurGeo(a0,a1,duvar,hafif){
 const nr=hafif?40:54,na=Math.max(12,Math.round((a1-a0)/PI2*(hafif?150:220))),p=[],ix=[],kes=[];
 for(let i=0;i<=na;i++){const a=a0+(a1-a0)*i/na,D=disR(a);for(let j=0;j<=nr;j++){let q=j/nr;q=q<.4?q*1.7:.68+(q-.4)/.6*.32;const r=q*D;p.push(Math.cos(a)*r,yukseklik(r,a),Math.sin(a)*r);kes.push(0)}}
 const w=nr+1;for(let i=0;i<na;i++)for(let j=0;j<nr;j++){const k=i*w+j;ix.push(k,k+w,k+1,k+1,k+w,k+w+1)}
 if(duvar)for(const [a,yon] of [[a0,1],[a1,-1]]){const D=disR(a),b=p.length/3;for(let j=0;j<=40;j++){const r=j/40*D,h=yukseklik(r,a),x=Math.cos(a)*r,z=Math.sin(a)*r;p.push(x,h,z,x,.01,z);kes.push(1,2)}
  for(let j=0;j<40;j++){const k=b+j*2;yon>0?ix.push(k,k+2,k+1,k+1,k+2,k+3):ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('kesit',new T.Float32BufferAttribute(kes,1));g.setIndex(ix);g.computeVertexNormals();return g}

const U={uD:{value:null},uSos:{value:0},uPey:{value:0},uKap:{value:.8},uSR:{value:C('#a81d0c')},uYesil:{value:0}};
function hamurMat(){
 const m=new T.MeshStandardMaterial({roughness:.85,side:T.DoubleSide,envMapIntensity:.8});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='attribute float kesit;varying vec3 vP;varying float vK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vK=kesit;');
  s.fragmentShader=`varying vec3 vP;varying float vK;uniform sampler2D uD;uniform float uSos,uPey,uKap;uniform vec3 uSR;
vec3 katman(vec2 p,out vec4 n){n=texture2D(uD,p/6.8+.5);float r=length(p);
 float so=smoothstep(.0,.08,uSos*2.40-r-(n.g-.5)*.42-(1.-uSos)*.2)*step(.001,uSos);
 float kn=n.r*.62+n.g*.38;float es=mix(.95,mix(.62,.18,uKap),uPey);
 float pe=smoothstep(es,es+.07,kn)*smoothstep(2.40,2.28,r+(n.g-.5)*.42);
 float h=(n.a-.5)*.018*(1.-pe)+so*(.02+(n.a-.5)*.03)+pe*(.07+(n.g-.5)*.12+(n.b-.5)*.10);
 return vec3(so,pe,h);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec4 n;vec3 k=katman(vP.xz,n);float r=length(vP.xz);
float kenar=smoothstep(2.3,2.6,r);
vec3 ham=mix(vec3(.82,.60,.34),vec3(.64,.31,.09),kenar*(.25+n.g*1.05));
ham=mix(ham,vec3(.36,.15,.045),smoothstep(.47,.68,n.b)*kenar*.9*smoothstep(.14,.32,vP.y));
ham=mix(ham,vec3(.09,.035,.015),smoothstep(.66,.76,n.b*.8+n.a*.25)*kenar*smoothstep(.22,.36,vP.y));
ham=mix(ham,vec3(.92,.82,.66),smoothstep(.60,.75,n.a)*.35*(1.-smoothstep(.5,.6,n.b)));
vec3 sos=uSR*(.62+n.a*.75);
vec3 pey=mix(vec3(.93,.76,.42),vec3(.97,.89,.68),smoothstep(.3,.7,n.r*.6+n.a*.4));
pey=mix(pey,vec3(.80,.47,.13),smoothstep(.52,.70,n.b)*.75);
pey=mix(pey,vec3(.42,.17,.05),smoothstep(.70,.80,n.b*.75+n.g*.35)*.8);
pey=mix(pey,uSR*1.1,(1.-smoothstep(.35,.9,k.y))*.35*k.x);
diffuseColor.rgb=mix(mix(ham,sos,k.x),pey,k.y);
diffuseColor.rgb*=1.-vec3(.14,.27,.40)*smoothstep(1.95,2.36,r)*(1.-smoothstep(2.40,2.62,r));
if(vK>.5){float ic=vK-1.;vec3 kr=mix(vec3(1.,.88,.66),vec3(.80,.50,.20),smoothstep(.86,1.,ic));kr*=.80+n.a*.38;kr=mix(kr,vec3(.70,.47,.24),smoothstep(.60,.72,texture2D(uD,vec2(length(vP.xz)*.55,vP.y*1.1+vP.x*.05)).a)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,kr,smoothstep(.0,.16+.1*k.y,ic));}`)
 .replace('#include <emissivemap_fragment>',`if(vK>.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.26,.16);`)
 .replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(mix(.86,.34,k.x),.22+n.a*.18,k.y);if(vK>.5)roughnessFactor=.8;`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(vK<.5){vec4 q;const float e=.022;float hx=katman(vP.xz+vec2(e,0.),q).z-k.z,hy=katman(vP.xz+vec2(0.,e),q).z-k.z;
vec3 gx=normalize((viewMatrix*vec4(uDon.x,0.,uDon.y,0.)).xyz),gz=normalize((viewMatrix*vec4(-uDon.y,0.,uDon.x,0.)).xyz);
normal=normalize(normal-(gx*hx+gz*hy)/e*.9);}`);
  s.uniforms.uDon=m.userData.don={value:new T.Vector2(1,0)};s.fragmentShader='uniform vec2 uDon;\n'+s.fragmentShader};
 return m}

/* ---- malzeme geometrileri ---- */
function izgara(nu,nv,f){const p=[],c=[],ix=[],uv=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const o=f(i/nu,j/nv);p.push(o[0],o[1],o[2]);c.push(...(o[3]||[1,1,1]));uv.push(i/nu,j/nv)}
 const w=nv+1;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const k=i*w+j;ix.push(k,k+1,k+w,k+1,k+w+1,k+w)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
const topak=(sx,sy,sz,ofs,guc,sik=1.6,det=HAFIF?2:3)=>{const g=new T.IcosahedronGeometry(1,det),P=g.attributes.position,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const n=fbm(v.x*sik+ofs,v.y*sik+v.z*sik*1.3+ofs*2,3)-.5;v.multiplyScalar(1+n*guc);P.setXYZ(i,v.x*sx,Math.max(-.4,v.y)*sy,v.z*sz)}
 // yumuşak normal için köşeleri birleştir
 const h=new Map(),yeni=[],ix=[];for(let i=0;i<P.count;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(q=>q.toFixed(4)).join();if(!h.has(k)){h.set(k,yeni.length/3);yeni.push(P.getX(i),P.getY(i),P.getZ(i))}ix.push(h.get(k))}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(yeni,3));o.setIndex(ix);o.computeVertexNormals();return o};
const yaprak=(en,boy,lob)=>izgara(lob?(HAFIF?26:40):(HAFIF?16:22),HAFIF?6:8,(t0,s)=>{const t=.5-.5*Math.cos(Math.PI*t0),x=(s-.5)*2;let w=lob?(t<.34?.10:(.34+.62*Math.pow(Math.abs(Math.sin((t-.34)*Math.PI*3.1)),.7))*Math.sin(Math.PI*Math.pow(t,1.9)*.93+.12)):Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(t,.78))),.62)*(1-.18*t);
  if(t0>.999)w=0;const X=x*w*en,Z=(t-.5)*boy,Y=(Math.abs(x)*w*.34*en-Math.pow(t-.5,2)*.42*boy)+.03*Math.sin(t*19+x*2)*Math.abs(x);
  const d=Math.abs(x)<.16?1.75:(.82+.25*Math.abs(Math.sin((t*7-Math.abs(x)*1.4)*Math.PI)));return[X,Y+.1,Z,[d,d,d*.95]]});
// ince lifleri tek parçada topla
function tiftik(){const r=zar(77),P=[],Cc=[],I=[];for(let k=0;k<9;k++){const en=.026+r()*.03,boy=.34+r()*.34,ox=(r()-.5)*.24,oz=(r()-.5)*.24,y=.03+r()*.09,ac=(r()-.5)*.9,eg=(r()-.5)*1.1,ton=.62+r()*.62,
  g=izgara(HAFIF?7:14,HAFIF?4:6,(t,q)=>{const b=q*PI2,u=t-.5,w=en*Math.pow(Math.max(0,Math.sin(Math.PI*(t*.9+.05))),.4)*(1+.25*Math.sin(t*13+k)),x=u*boy,z=u*u*eg*.5+Math.cos(b)*w,c=ton*(.85+.3*gur(t*9+k*7,q*3));return[ox+x*Math.cos(ac)-z*Math.sin(ac),y+Math.sin(b)*w*.8+.05*Math.sin(t*5+k),oz+x*Math.sin(ac)+z*Math.cos(ac),[c,c*.97,c*.94]]}),n=P.length/3;
  P.push(...g.attributes.position.array);Cc.push(...g.attributes.color.array);for(const q of g.index.array)I.push(q+n)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(I);g.computeVertexNormals();return g}
const disk=(r,h,kubbe)=>{const p=[[0,h*.55],[r*.5,h*.55+kubbe*.2],[r*.82,h*.7+kubbe*.75],[r*.96,h+kubbe],[r,h*.8+kubbe],[r*1.0,h*.2+kubbe*.6],[r*.9,0]].map(a=>new T.Vector2(...a));const g=new T.LatheGeometry(p,30),P=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<P.count;i++)uv.setXY(i,.5+P.getX(i)/r*.49,.5+P.getZ(i)/r*.49);return g};
const et=(n,koyu,acik,yag,kenar,ybo,yes)=>tuval(n,n,(c)=>{const I=c.createImageData(n,n),D=I.data,q=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5),16)],K=q(koyu),A=q(acik),Y=q(yag),E=q(kenar);
 for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k+=4){const u=x/n,v=y/n,r=Math.hypot(u-.5,v-.5)*2,a=fbm(u*7+3,v*7,3),b=gur(u*ybo+31,v*ybo+7),b2=gur(u*ybo*2.3+5,v*ybo*2.3+50),t=yum(.3,.7,a),f=Math.max(yum(yes,yes+.09,b),yum(yes+.06,yes+.13,b2)*.8)*(1-yum(.8,.95,r)),e=yum(.74,1,r+(a-.5)*.3)*.85;
  for(let i=0;i<3;i++){let w=K[i]+(A[i]-K[i])*t;w+=(Y[i]-w)*f*.62;D[k+i]=w+(E[i]-w)*e}D[k+3]=255}c.putImageData(I,0,0)});
// kenarı hafif kıvrık, tam yuvarlak olmayan dilim
const kivrik=(g,m,y)=>{const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=Math.hypot(x,z),a=Math.atan2(z,x),k=1+m*(Math.sin(a*3+1)*.6+Math.sin(a*5)*.4);P.setXYZ(i,x*k,P.getY(i)+y*r*r*Math.sin(a*2+.7),z*k)}g.computeVertexNormals();return g};
// yüzeye köşe rengi ver
const renkle=(g,f)=>{const P=g.attributes.position,c=[];for(let i=0;i<P.count;i++)c.push(...f(P.getX(i),P.getY(i),P.getZ(i)));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
const kar=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sebze=(ic,cek,kab)=>tuval(192,192,(c,w)=>{const r=zar(5);c.fillStyle=kab;c.fillRect(0,0,w,w);c.fillStyle=ic;c.beginPath();c.arc(w/2,w/2,w*.435,0,7);c.fill();for(let i=0;i<34;i++){const a=i/34*PI2,q=w*(.15+r()*.13);c.fillStyle=cek;c.globalAlpha=.7;c.beginPath();c.ellipse(w/2+Math.cos(a)*q,w/2+Math.sin(a)*q,5,2,a,0,7);c.fill()}
 c.globalAlpha=.5;c.strokeStyle='#5b3514';c.lineWidth=13;for(const k of[.3,.52,.74]){c.beginPath();c.moveTo(0,w*k);c.lineTo(w,w*(k+.05));c.stroke()}});
const mantarT=()=>tuval(256,256,(c,w)=>{c.fillStyle='#cdb088';c.fillRect(0,0,w,w);c.fillStyle='#ecdcbd';c.beginPath();c.ellipse(128,150,104,92,0,0,7);c.fill();c.fillStyle='#ecdcbd';c.fillRect(100,20,56,150);c.strokeStyle='#6d482a';c.lineWidth=15;c.beginPath();c.arc(84,118,30,.2,2.7);c.stroke();c.beginPath();c.arc(172,118,30,.45,2.95);c.stroke();c.globalAlpha=.35;c.strokeStyle='#8a6238';c.lineWidth=6;c.strokeRect(3,3,250,250)});
function mantarGeo(){const s=new T.Shape();s.moveTo(-.09,-.34);s.bezierCurveTo(-.1,-.2,-.07,-.1,-.08,-.02);s.bezierCurveTo(-.2,-.1,-.36,-.08,-.37,.04);s.bezierCurveTo(-.36,.26,-.16,.34,0,.34);s.bezierCurveTo(.16,.34,.36,.26,.37,.04);s.bezierCurveTo(.36,-.08,.2,-.1,.08,-.02);s.bezierCurveTo(.07,-.1,.1,-.2,.09,-.34);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:.045,bevelSize:.018,bevelThickness:.018,bevelSegments:HAFIF?1:2,curveSegments:HAFIF?5:8});const P=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<P.count;i++)uv.setXY(i,P.getX(i)/.78+.5,P.getY(i)/.76+.5);g.rotateX(-Math.PI/2);return g}
const egri=(r,kal,ac,ren)=>new T.TorusGeometry(r,kal,HAFIF?5:7,HAFIF?16:26,ac).rotateX(Math.PI/2).translate(-r*(ac>5?0:.5),kal*.7,-r*(ac>5?0:.4));
let HAFIF=false;   // telefonda ikinci parlaklık katmanı çizilmez, yüzey biraz daha parlak yapılarak aynı etki verilir
// mat malzemeler telefonda yansıma hesabı olmadan çizilir; ortam ışığı sabit eklenir
const mat=o=>{const{roughness:_,clearcoat:_c,clearcoatRoughness:_r,...k}=o,m=new T.MeshLambertMaterial({side:T.DoubleSide,...k});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\nirradiance+=vec3(.78,.60,.44)*(.72+.28*normalize((vec4(normal,0.)*viewMatrix).xyz).y);')};return m};
const M=o=>{if(HAFIF&&(o.roughness>=.5))return mat(o);const{clearcoat:c=0,clearcoatRoughness:_,...k}=o,b={side:T.DoubleSide,roughness:.5,...k};return HAFIF?new T.MeshStandardMaterial({...b,roughness:Math.max(.12,b.roughness-c*.16)}):new T.MeshPhysicalMaterial({...o,...b,clearcoat:c})};

/* ---- fotoğraf malzemeler: gorsel/malzeme.webp içindeki 3x3 kare; her karenin kabartması aşağıda ----
   resim inmezse alttaki çizim malzemeler kullanılır */
const indir=ad=>(async()=>{const u=new URL('gorsel/'+ad+'?v=11',import.meta.url).href;if(typeof Image==='undefined')return createImageBitmap(await(await fetch(u)).blob(),{premultiplyAlpha:'none'});const i=new Image();i.src=u;await i.decode();return i})().catch(()=>null);
const RESIM=indir('malzeme.webp');   // ikinci resim (malzeme2.webp) açılış bittikten sonra iner
const KAB={"pepperoni":"000000000000000000000015897510000000006bcaaacc600000006baaaabccb4000006aaabbccbbba20002baabccccbbba80006aaadeedcaaba93007abcddedaaabba7009aabcdcbaaaabb9008abbbb9999abcda005bcbbaa999acdd8001ccbaaaa9abded40006babaa9abdedb100005abaabbdddb300000038aabcdcb40000000004789961000000000000000000000|07e01ff83ffc7ffefffeffffffffffffffffffffffff7fff7ffe3ffe1ffc07f0","sucuk":"000000000000000000000013788400000000007aaabaa8500000007aaabbbbab9000007aabbbbbccdc40002aabdcbccbbcc90005aabcccccbbbcb3008bcccdccbbbbaa7008ccccdcbbabbba7007bccccbaabbbba6007bbbbbbbbacbbb5002abbbaabccdcca10005ababbbbdecc60000089aabbccdc7000000079aacddc4000000000269b9610000000000000000000000|07e01ff83ffc7ffefffefffffffffffffffffffffffffffe7ffe3ffc1ff80fe0","mozzarella":"00000000000000000000001100132100000002577546876300000469aba9aba861000159acdddddca8400038bcdddeeddca500038cecdedccdca500016adeddcabdc95000049deedb9adda5100059deedbbbbdb720027bdddddddcdb830028cdcbdddddc9720016acdcdbbbbb840000489bba877786200002457763113210000000022100000000000000000000000000|1ef87ffc7ffefffeffffffffffffffffffffffffffffffffffff7ffe7ffc1f00","feslegen":"0000000000000000000232210000000000003888653100000000039ccca763000000004addecab74100000049cccbbdb8410000028decacdca730000027cecbcdcba610000059bbabcbbb720000048abbbaabc730000015bdecbaaa73000000379bbbba9720000000368abaa8400000000135788762000000000012332110000000000000000000000000000000000000|7e007fc07ff07ff87ffc7ffc7ffe7ffe7ffe3ffe3ffe1ffe1ffe0ffc03fe0006","roka":"00000000000000000000000000000141000000000000217700000000000016694000000000220289961000000003503974000000000005169200000000000058ba54300000003003a6232000000002318700000000000005ab721000000000005821331000000000180000000000000038600000000000000420000000000000011000000000000000000000000000000|001e007e02fc07fe07fe07f803fc1bfc1ff81fe00ff00ff03c003e0038006000","hindi":"00000000000000000000000000003000000000000001574100000000001269a85100000024777acca8400000038ccccdcbb720000028cddddcb9400000049cddddb9510000048bdddddb830000038bdddddda720000269cddddcb96100001689aabbb964000000279bdba86310000000479b8421000000000026730000000000000013000000000000000000000000000|003800fc07fe1ffe1fff1fff1fff3ffe7ffcfffcfffcfff87ff83fe01f000e00","mantar":"000000000000000000000000001100000000000135799741000000058acdeedc72000017bddddddddd700006ceddddcbbcca3002aedcddedb99ab5005ccbacdddcaaaa4006cb99cddccdda71004aa9bcccccc841000179adcdcdc9200000025568bcdd91000000000017ceda3000000000004bb9730000000000026410000000000000000000000000000000000000000|00e00ffc1ffe7ffe7ffffffffffffffffffffffefff87ff807f803f803e00300","kaburga":"0000000000000000000000000000000000000000200010000000000002100065100000015514146a940000027a9449aca610000037abbbbdc930000000237cccdba61100012327ccdcaaa60000000057cccaaba4000001335acb9bcc920001788ab989abb60000059a8723697310000014422010250000000000200000100000000000000000000000000000000000000|0060066007fc3ffc7ffc7ffd7ffffffeffff3fff7fff7ffe7ffe3ffc061c0600","domates":"000000000000000000000000001210000000000001355420000000000246787530000000025689bb9530000002568abed974000001578abceb98510000367abbcbaa8400002579bbbaaa8630000369bbbbaa9851000047abcba998620000148abaa99863000000479a9988630000000146887652000000000135643100000000000011000000000000000000000000000|00f003f807fc0ffe1fff3fff3fff7fff7ffefffefffcfffcfff87ff03fc01f00","burrata":"0000000000000000000000013310000000000001578500000000000048bb85300000000157adca864100000159bcbcb98851000038cdc9999aa7300005adedbbabcc9500017beededdddda610017bddeeeeddca610016addedddddc85000049cdedddcca730000269cccccba851000003689aaa9752000000024567654200000000001222100000000000000000000000|07c00fe01ff83ffc7ffe7ffeffffffffffffffffffff7ffe7ffe3ffc1ff80ff0","ricotta":"00000000000000000000000001310000000000124457643000000016788aba96100000027abcddcb83000000058ceecbb9520000047beedbcdb86100247adeedcdedb720027bcededcdeeb720017bdeedccded9510005acdedcccdb85000049bcdeeeec9840000258abccbb9861000001369aa97753000000003567533100000000000121000000000000000000000000|01e01ff83ffc3ffc3ffe3fffffffffffffffffffffff7ffe7ffe3ffe0ff807c0","gorgonzola":"000000000000000000000000000000000000000000054000000000000004bb400000005760029eeb30000008c9229deec8200000279aabcdddd910000005dccddcded70000005aacdddeeeb200000048ceedbdda200022105baccabba50007a8319bddaaa72005bba8458cba940000148a600168620000000144110010000000000000000000000000000000000000000|000000e001f07bf87ffc7ffc7ffe1fff1fff7fff7ffffffffffcfff83f600000","parmesan":"0000000000000000000000030000000000000009b2000350000000008d8024bb1000000003ddbccc50000037401ceeec91000008ddbadeedcb80000015bedcddccdc54000001addddcbccaa500002aeebccaa998400029decabaa98800001adb9baa9a8130000057108a98aa20000000000aa617b80000000002a90006300000000000200000000000000000000000000|06000f380ffc0ffcfff8fff8fffe7fff3fff7ffffffcfffc77f80ff80f380300","kabak":"0000000000000000000000379a9820000000006dcdebcb500000007decbdbccda100008dedccdbceee80000acddccdbcdddb0004bcccddeeddcdb5009eedddeeeddcdd900aedbcdeedddbcea007edbceeddeddde8003cddddeedddeed5000aeddcdddcbddc10005ccdddbcddbc8000006ceeeddeec700000002bddbbdc600000000016887510000000000000000000000|0ff01ff83ffc7ffe7ffeffffffffffffffffffffffff7ffe7ffe3ffc1ff807e0","patlican":"000000000000000000000004677510000000005bcdddcb700000004cbbcedbac7000004bdddbdcbbdc50000abdedbcbcdcbb1004cbdccbdcccdbc5006dcbbbdddccdcc8008dddbcdedcbccd9006cbcccdddbacdd8004cbdedcdccdcbd5000acddcbcbdebbb10004ccbbbcbdccc6000006bbbddbbcb600000005bcddccb500000000015887510000000000000000000000|07f01ff83ffc7ffe7ffeffffffffffffffffffffffff7ffe7ffe3ffc1ff80fe0","biber":"00000000000000000000000000014200000000000002688300000000000379aa7300000000027abcca72000000028abddbb83000000278bbccdc82000002799abccda4000000169aaccda5000000037aabab96100000458bcbba95100000279bcccb84100000038acbcc8400000000059abb7300000000000588510000000000001320000000000000000000000000000|007800fc01fe03ff07ff0fff1fff3ffe7ffe7ffcfff8fff0ffe0ffc07f003c00","sogan":"0000000000000000000000279a9620000000018cccccbb70000001acca646acc9000008cc5000005cc70002bc500000005cb2007ca000000000ac6009c60000000006c900ac40000000004ca009b60000000006c9006ba000000000ac6002bc500000005cb20007bb5000005cb7000019cca657acb900000018bcccccb7000000000269a9620000000000000000000000|0ff01ff83ffc7ffefc3ff81ff00ff00ff00ff00ff81ffc3f7ffe3ffc1ff80ff0","pesto":"00000000000000000000000013200000000000124676531000000025789a9875300000168bbaaabaa61000038bbabbbcba73000048aabccccaa84000269accddcbab9620038aadbcdcaab973002699bbbbbbab96200048abcaabaca84000038adc99abb9630000268999bba99620000035679a97653000000012467653100000000000232100000000000000000000000|03e01ff83ffc7ffe7ffe7ffeffffffffffffffff7fff7ffe7ffe3ffc1ff807e0"};
let ATLAS=null,ATLAS2=null;
// en: yarı genişlik, yuk: kabartma yüksekliği, kiv: kenarların kalkması, bur: boyuna kıvrım
function foto(ad,en,yuk,kiv=0,bur=0){const sira=Object.keys(KAB).indexOf(ad)%9,[h,m]=KAB[ad].split('|'),a=HAFIF?2:1,n=16/a,p=[],uv=[],ix=[],dolu=(i,j)=>{for(let y=0;y<a;y++)for(let x=0;x<a;x++)if(parseInt(m.substr((j*a+y)*4,4),16)>>(15-i*a-x)&1)return true};
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=i/n*2-1,z=j/n*2-1;p.push(x*en,parseInt(h[j*a*17+i*a],16)/15*yuk+kiv*(x*x+z*z)+bur*Math.sin((x-z)*2.2+.5)*(.3+Math.abs(x+z)*.5),z*en);uv.push((sira%3+i/n)/3,((sira/3|0)+j/n)/3)}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(dolu(i,j)){const k=j*(n+1)+i;ix.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
// kenarlar yumuşak kesilir; saydamlık sayfa zeminini göstermesin diye alfa toplanır (5: özel karışım, 100: topla, 201: bir, 200: sıfır)
const FM=(roughness,clearcoat=0,A=ATLAS)=>M({map:A,emissive:C('#ffe9d2').multiplyScalar(.17),emissiveMap:A,alphaTest:.5,alphaToCoverage:true,blending:5,blendEquation:100,blendSrc:201,blendDst:200,blendSrcAlpha:201,blendDstAlpha:201,roughness,clearcoat});
// kubbeli malzeme: biçim gerçek hacim, resim üstten giydirilir
const giydir=(g,ad,en,boy)=>{const s=Object.keys(KAB).indexOf(ad)%9,P=g.attributes.position,uv=[];for(let i=0;i<P.count;i++){const x=sinir(P.getX(i)/en,-1,1)*.43,z=sinir(P.getZ(i)/boy,-1,1)*.43;uv.push((s%3+.5+x)/3,((s/3|0)+.5+z)/3)}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g};
const KM=(roughness,clearcoat=0)=>M({map:ATLAS2,emissive:C('#fff0dc').multiplyScalar(.30),emissiveMap:ATLAS2,roughness,clearcoat});
const FOTO2={
 burrata:()=>({g:giydir(topak(.48,.34,.48,3,.10),'burrata',.5,.5),m:KM(.34,.5),n:5,b:[.88,1.12],r:['#fff8ea','#fff3e0'],ara:1.35,yat:.08,y:.07}),
 ricotta:()=>({g:giydir(topak(.29,.10,.25,14,.75,2.1,HAFIF?2:4),'ricotta',.33,.29),m:KM(.62),n:10,b:[.85,1.25],r:['#fff9ee','#fbf0dd'],ara:.72,yat:.1,y:.05}),
 gorgonzola:()=>({g:foto('gorgonzola',.31,.12),m:FM(.5,.1,ATLAS2),n:14,b:[.8,1.2],r:['#fff8e8','#f6ecd6'],ara:.62,yat:.12,y:.06}),
 parmesan:()=>{const k=KUR.parmesan();return{...k,g:giydir(k.g,'parmesan',.62,.62),m:KM(.6),n:18,b:[.75,1.3],r:['#fff1d2','#f3e0b8']}},
 kabak:()=>({g:foto('kabak',.36,.06),m:FM(.45,.1,ATLAS2),n:7,b:[.9,1.12],r:['#f4f0dc','#e6e0c4'],ara:.85,yat:.16,y:.07}),
 patlican:()=>({g:foto('patlican',.39,.07),m:FM(.42,.1,ATLAS2),n:6,b:[.88,1.1],r:['#ffffff','#efe2d2'],ara:.9,yat:.16,y:.07}),
 biber:()=>({g:foto('biber',.37,.09,.03,.02),m:FM(.3,.4,ATLAS2),n:9,b:[.75,1.1],r:['#ffeae4','#f2d2ca'],ara:.72,yat:.18,y:.08}),
 sogan:()=>({g:foto('sogan',.27,.045,0,.02),m:FM(.4,.2,ATLAS2),n:9,b:[.7,1.15],r:['#ffeef6','#f0d8e6'],ara:.65,yat:.18,y:.10}),
 pesto:()=>({g:foto('pesto',.21,.05),m:FM(.32,.3,ATLAS2),n:13,b:[.7,1.25],r:['#ffffff','#eef2dc'],ara:.6,yat:.06,y:.06})
};
const FOTO={
 feslegen:()=>({g:foto('feslegen',.47,.07,.05,.055),m:FM(.55,.1),n:9,b:[.85,1.2],r:['#dde6cf','#cddbbd','#eaf0de'],ara:.75,yat:.16,y:.07}),
 roka:()=>({g:foto('roka',.6,.05,.05,.06),m:FM(.5),n:24,b:[.7,1.05],r:['#ffffff','#e6f0d8','#f4fae8'],ara:.32,yat:.34,y:.11}),
 mozzarella:()=>({g:foto('mozzarella',.47,.09),m:FM(.3,.4),n:11,b:[.6,1.15],r:['#f6efe2','#fff6e6','#efe4d0'],ara:1,yat:.03,y:.045}),
 hindi:()=>({g:foto('hindi',.62,.17,.02),m:FM(.42,.2),n:9,b:[.85,1.1],r:['#ffffff','#fff2ee'],ara:1,yat:.08,y:.06}),
 mantar:()=>({g:foto('mantar',.40,.075),m:FM(.5),n:19,b:[.85,1.2],r:['#ffffff','#f6ead8','#ead9c2'],ara:.72,yat:.16,y:.07}),
 pepperoni:()=>({g:foto('pepperoni',.43,.045,.045,.012),m:FM(.42,.3),n:15,b:[.92,1.08],r:['#e9d2cb','#dcc0b8','#f0dcd4'],ara:.86,yat:.08,y:.06}),
 sucuk:()=>({g:foto('sucuk',.27,.05,.02,.01),m:FM(.4,.3),n:14,b:[.88,1.1],r:['#e2cfca','#d3bcb6'],ara:.6,yat:.12,y:.075}),
 kaburga:()=>({g:foto('kaburga',.47,.17),m:FM(.6),n:17,b:[.85,1.2],r:['#ffffff','#f3e3da','#ffeee4'],ara:.72,yat:.1,y:.05}),
 domates:()=>({g:foto('domates',.29,.11),m:FM(.28,.5),n:12,b:[.85,1.2],r:['#ffffff','#f4dcd6'],ara:.7,yat:.2,y:.07})
};
/* her malzeme: geometri, yüzey, adet, boy aralığı, renkler, ara (çakışma), yatıklık */
const KUR={
 feslegen:()=>({g:yaprak(.34,.86),m:M({vertexColors:true,roughness:.38,clearcoat:.35,clearcoatRoughness:.4}),n:9,b:[.85,1.25],r:['#2f7a1f','#3f8f27','#256b1c'],ara:.75,yat:.22,y:.02}),
 roka:()=>({g:yaprak(.24,1.2,true),m:M({vertexColors:true,roughness:.5}),n:26,b:[.7,1.1],r:['#3f8a26','#2f7320','#55a034'],ara:.3,yat:.5,y:.10}),
 burrata:()=>({g:renkle(topak(.5,.36,.48,3,.34),(x,y,z)=>kar([1,.93,.80],[1,1,1],yum(-.05,.16,y))),m:M({vertexColors:true,color:'#fffaf0',roughness:.22,clearcoat:.7,clearcoatRoughness:.25}),n:5,b:[.85,1.15],r:['#fffaf0','#fff6e6'],ara:1.35,yat:.08,y:.08}),
 mozzarella:()=>({g:renkle(topak(.46,.085,.40,8,.72,1.5,HAFIF?3:4),(x,y,z)=>{const r=Math.hypot(x/.46,z/.40),n=fbm(x*6+4,z*6+9,3);return kar(kar([1,1,1],[1,.90,.66],yum(.55,1.02,r)),[.80,.50,.20],yum(.56,.70,n)*.75)}),m:M({vertexColors:true,roughness:.24,clearcoat:.6,clearcoatRoughness:.3}),n:11,b:[.55,1.15],r:['#fff8e8','#fdf0d6'],ara:1,yat:.03,y:.005}),
 ricotta:()=>({g:topak(.24,.17,.23,14,.75,2.4),m:M({roughness:.6}),n:10,b:[.8,1.2],r:['#fffaf2','#fbf1e0'],ara:.7,yat:.2,y:.05}),
 gorgonzola:()=>{const g=topak(.18,.14,.17,23,.9,2.6),P=g.attributes.position,c=[];for(let i=0;i<P.count;i++){const q=fbm(P.getX(i)*16+9,P.getZ(i)*16+P.getY(i)*14,2)>.56?[.30,.42,.46]:[1,.95,.82];c.push(...q)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));return{g,m:M({vertexColors:true,roughness:.5}),n:17,b:[.75,1.3],r:['#ffffff'],ara:.55,yat:.4,y:.05}},
 parmesan:()=>({g:izgara(12,5,(t,s)=>{const w=(.13+.09*Math.sin(t*7)+.05*Math.sin(t*17+2))*Math.pow(Math.sin(Math.PI*sinir(t*.96+.02)),.35);return[(s-.5)*w*1.5+Math.sin(t*4)*.05,.04+Math.pow(t-.45,2)*.35+Math.sin(s*3)*.02,(t-.5)*.5]}),m:M({roughness:.6}),n:20,b:[.6,1.15],r:['#fbeabb','#f6dfa2','#fdf2d2'],ara:.4,yat:.4,y:.07}),
 fistik:()=>({g:topak(.062,.05,.055,31,.9,2,1),m:M({roughness:.7}),n:110,b:[.6,1.5],r:['#8fae3a','#a9bf4e','#6f8f2b','#7d5a48'],ara:.12,yat:1,y:.05}),
 hindi:()=>({g:izgara(9,46,(t,s)=>{const a=s*PI2,q=t*.56*(1+.09*Math.sin(a*3+1)),e=t>.9?[.90,.62,.45]:[1,1,1];return[Math.cos(a)*q,.05+t*t*(.13+.13*Math.sin(a*5)+.06*Math.sin(a*9+2))+Math.sin(t*9+a)*.02,Math.sin(a)*q*.82,e]}),m:M({vertexColors:true,roughness:.4,clearcoat:.25}),n:9,b:[.8,1.1],r:['#eeb1a2','#f0bbab','#e6a191'],ara:.98,yat:.12,y:.03}),
 mantar:()=>({g:mantarGeo(),m:M({map:mantarT(),roughness:.55}),n:21,b:[.85,1.3],r:['#ffffff','#efe0cc','#e2cdb0'],ara:.68,yat:.3,y:.07}),
 truf:()=>({g:topak(.09,.012,.07,41,.9,2,2),m:M({roughness:.12,clearcoat:1,transparent:true,opacity:.75}),n:26,b:[.6,1.5],r:['#c79a2e','#b5861f'],ara:.4,yat:.04,y:.075}),
 pepperoni:()=>({g:kivrik(disk(.41,.045,.075),.05,.10),m:M({map:et(HAFIF?144:224,'#7d1a0e','#c23a1c','#eda878','#4f1008',15,.76),roughness:.32,clearcoat:.4,clearcoatRoughness:.35}),n:15,b:[.9,1.08],r:['#ffffff','#f3dcd4'],ara:.86,yat:.1,y:.05}),
 sucuk:()=>({g:kivrik(disk(.25,.08,.03),.07,.12),m:M({map:et(HAFIF?112:176,'#5c170d','#94301b','#e6bd9f','#33090a',9,.71),roughness:.4,clearcoat:.3}),n:14,b:[.85,1.1],r:['#ffffff'],ara:.6,yat:.16,y:.06}),
 kabak:()=>({g:disk(.36,.06,.01),m:M({map:sebze('#dbe0a0','#b9c07c','#2f5a1e'),roughness:.45}),n:7,b:[.9,1.12],r:['#ffffff'],ara:.85,yat:.2,y:.06}),
 patlican:()=>({g:disk(.4,.07,.01),m:M({map:sebze('#d3b98a','#9a7a4a','#2d1530'),roughness:.42}),n:6,b:[.85,1.1],r:['#ffffff'],ara:.9,yat:.2,y:.06}),
 biber:()=>({g:egri(.42,.055,2.2),m:M({roughness:.25,clearcoat:.7}),n:13,b:[.75,1.15],r:['#c8200f','#d8341b'],ara:.6,yat:.3,y:.08}),
 sogan:()=>({g:egri(.33,.032,4.2),m:M({roughness:.3,clearcoat:.4}),n:10,b:[.7,1.2],r:['#8d2f66','#b66a98','#7a2458'],ara:.7,yat:.25,y:.1}),
 pesto:()=>({g:topak(.2,.022,.16,52,1.2,1.5),m:M({roughness:.25,clearcoat:.5}),n:15,b:[.6,1.3],r:['#3f6a16','#56801f'],ara:.6,yat:.1,y:.05}),
 // tiftiklenmiş et: boyuna lifli, ucu dağılan şeritler
 kaburga:()=>({g:tiftik(),m:M({vertexColors:true,roughness:.42,clearcoat:.15}),n:21,b:[1.05,1.5],r:['#a05c3e','#b56f4a','#8a4a30','#c07c54'],ara:.62,yat:.12,y:.02}),
 domates:()=>({g:topak(.23,.06,.13,71,.7,2.2,3),m:M({roughness:.3,clearcoat:.5}),n:12,b:[.8,1.25],r:['#a3200f','#8a170b','#b8331a'],ara:.7,yat:.3,y:.08})
};
const TANI=[[/sos/i,'SOS'],[/kuru domates/i,'domates'],[/fesleğen/i,'feslegen'],[/roka/i,'roka'],[/burrata/i,'burrata'],[/ricotta/i,'ricotta'],[/gorgonzola/i,'gorgonzola'],[/parmesan/i,'parmesan'],[/fıstığı/i,'fistik'],[/hindi/i,'hindi'],[/mantar/i,'mantar'],[/trüf/i,'truf'],[/pepperoni/i,'pepperoni'],[/sucuk/i,'sucuk'],[/kabak/i,'kabak'],[/patlıcan/i,'patlican'],[/biber/i,'biber'],[/soğan/i,'sogan'],[/pesto/i,'pesto'],[/kaburga/i,'kaburga']];
const oku=ic=>{const l=TANI.filter(([k])=>k.test(ic)).map(x=>x[1]);return{sos:l.includes('SOS'),ust:l.filter(x=>x!=='SOS')}};
const SIRA=['burrata','hindi','pepperoni','kabak','patlican','mantar','kaburga','mozzarella','sucuk','ricotta','feslegen','domates','gorgonzola','biber','pesto','sogan','parmesan','truf','roka','fistik'];

const listele=icerik=>{const {sos,ust}=oku(icerik);return[...ust,...(sos&&/mozzarella/i.test(icerik)&&ust.length<2?['mozzarella']:[])].sort((a,b)=>SIRA.indexOf(a)-SIRA.indexOf(b))};

/* ---- sahne ---- */
export async function pizzaKur(kanvas,{hafif=false,hareketsiz=false,dpr=0}={}){HAFIF=hafif;
 const cz=new T.WebGLRenderer({canvas:kanvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 cz.toneMapping=T.NeutralToneMapping;cz.toneMappingExposure=1.02;cz.shadowMap.enabled=true;cz.shadowMap.type=(hafif?T.PCFShadowMap:T.PCFSoftShadowMap);cz.shadowMap.autoUpdate=false;
 const sh=new T.Scene(),kam=new T.PerspectiveCamera(26,1,.5,120);
 // stüdyo ışığı: birkaç parlak panelden ortam haritası
 {const e=new T.Scene();e.background=C('#2c2620');const pn=(x,y,z,w,h,c,s)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c).multiplyScalar(s),side:T.DoubleSide}));q.position.set(x,y,z);q.lookAt(0,0,0);e.add(q)};
  pn(-5,7,-4,7,3.5,'#fff1dc',9);pn(7,5,-3,2.5,5,'#ffe2bd',6);pn(0,9,3,6,2,'#ffffff',3);pn(-7,3,5,3,3,'#ffd9b0',2.2);pn(0,-6,0,14,14,'#5a3a20',.7);
  const pm=new T.PMREMGenerator(cz);sh.environment=pm.fromScene(e,.03).texture;sh.environmentIntensity=.36;pm.dispose()}
 const gun=new T.DirectionalLight('#fff0dc',3.7);gun.position.set(-5.4,7,-4.2);gun.castShadow=true;const go=gun.shadow;go.mapSize.set(hafif?1024:2048,hafif?1024:2048);Object.assign(go.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22});go.bias=-.0009;go.normalBias=.03;go.radius=2.4;go.intensity=.94;sh.add(gun);sh.add(new T.HemisphereLight('#ffe6c4','#d98a4a',.58));
 const yan=new T.DirectionalLight('#ffc38a',.8);yan.position.set(6,3,4);if(!hafif)sh.add(yan);else gun.intensity=4;

 await nefes();U.uD.value=await doku(hafif?320:512);await nefes();
 const resimle=r=>{if(!r)return null;const t=new T.CanvasTexture(r);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;cz.initTexture(t);return t};ATLAS=resimle(await RESIM);
 let ikinci=null;const ikinciAl=()=>ikinci??=indir('malzeme2.webp').then(r=>{ATLAS2=resimle(r);if(ATLAS2)yenile()});
 const kok=new T.Group();sh.add(kok);                         // tahta + pizza
 const tahtaT=tuval(hafif?512:1024,hafif?512:1024,(c,w)=>{c.scale(w/1024,w/1024);w=1024;const r=zar(3);c.fillStyle='#8a5a33';c.fillRect(0,0,w,w);for(let y=0;y<w;y+=3){const k=fbm(3,y*.035,4);c.fillStyle=`rgba(${k>.5?'196,140,88':'70,38,18'},${Math.abs(k-.5)*1.5})`;c.fillRect(0,y,w,3)}
  c.lineWidth=1.3;for(let i=0;i<190;i++){let y=r()*w;c.strokeStyle=`rgba(58,30,14,${.08+r()*.3})`;c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=32)c.lineTo(x,y+(fbm(x*.004+i,i,2)-.5)*26);c.stroke()}
  c.fillStyle='rgba(30,14,6,.7)';for(const y of[256,512,768])c.fillRect(0,y,w,2.5)});
 const tahta=new T.Group();{const tm=hafif?mat({map:tahtaT}):new T.MeshStandardMaterial({map:tahtaT,roughness:.6});const p=[[0,0],[3.62,0],[3.7,-.05],[3.72,-.12],[3.7,-.2],[3.6,-.25],[0,-.25]].reverse().map(a=>new T.Vector2(...a));const g=new T.LatheGeometry(p,96),P=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<P.count;i++)uv.setXY(i,.5+P.getX(i)/7.6,.5+(P.getZ(i)+P.getY(i)*.6)/7.6);g.computeVertexNormals();const q=new T.Mesh(g,tm);tm.side=T.DoubleSide;q.castShadow=q.receiveShadow=true;q.renderOrder=1;tahta.add(q)}   // tahta hamurdan sonra: altta kalan kısmı hiç boyanmaz
 kok.add(tahta);
 const zem=new T.Mesh(hafif?new T.LatheGeometry([new T.Vector2(6.3,0),new T.Vector2(3.45,0)],48):new T.PlaneGeometry(60,60).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.42}));zem.position.y=-.26;zem.receiveShadow=true;sh.add(zem);

 const piz=new T.Group();kok.add(piz);
 const hm=hamurMat(),a0=DA-DILIM/2,a1=DA+DILIM/2;
 const govde=new T.Mesh(hamurGeo(a1,a0+PI2,true,hafif),hm),dilim=new T.Mesh(hamurGeo(a0,a1,true,hafif),hm);
 for(const q of[govde,dilim]){q.castShadow=q.receiveShadow=true;piz.add(q)}
 dilim.matrixAutoUpdate=false;

 /* peynir ipleri */
 const NB=16,NC=6,ip=[];{const im=M({color:'#ffe9b4',roughness:.25,clearcoat:.6});const r=zar(12);
  for(let i=0;i<13;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array((NB+1)*NC*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array((NB+1)*NC*3),3));const ix=[];for(let a=0;a<NB;a++)for(let b=0;b<NC;b++){const k=a*NC+b,k2=a*NC+(b+1)%NC;ix.push(k,k+NC,k2,k2,k+NC,k2+NC)}g.setIndex(ix);
   const q=new T.Mesh(g,im);q.frustumCulled=false;q.castShadow=true;q.visible=false;piz.add(q);ip.push({q,yan:i%2,r:.5+1.8*((i>>1)+r()*.7)/6.6,kal:.026+r()*.045,kop:1.5+r()*1.3})}}
 const DM=new T.Matrix4(),e1=new T.Vector3(),e2=new T.Vector3(),vv=new T.Vector3(),q1=new T.Quaternion(),yon=new T.Vector3(Math.cos(DA),0,Math.sin(DA)),teg=new T.Vector3(-Math.sin(DA),0,Math.cos(DA));
 function dilimYaz(d){ // d: dışarı çekilme
  q1.setFromAxisAngle(teg,-d*.13);DM.makeRotationFromQuaternion(q1);DM.setPosition(yon.x*d,d*.44,yon.z*d);dilim.matrix.copy(DM);dilim.matrixWorldNeedsUpdate=true;
  for(const s of ip){s.q.visible=d>.04&&d<s.kop&&U.uPey.value>.9;if(!s.q.visible)continue;const a=s.yan?a1:a0,dx=(s.yan?1:-1)*.03;
   e1.set(Math.cos(a+dx)*s.r,UST-.03,Math.sin(a+dx)*s.r);e2.set(Math.cos(a-dx)*s.r,UST-.05,Math.sin(a-dx)*s.r).applyMatrix4(DM);
   const P=s.q.geometry.attributes.position,Nn=s.q.geometry.attributes.normal,sark=.16*Math.sin(Math.min(1,d)*Math.PI*.5),ince=1/(1+d*1.1);
   for(let i=0,k=0;i<=NB;i++){const t=i/NB,w=s.kal*(ince*.55+Math.pow(Math.abs(t-.5)*2,3)*1.7);vv.lerpVectors(e1,e2,t);vv.y-=sark*4*t*(1-t);for(let j=0;j<NC;j++,k++){const b=j/NC*PI2,cx=Math.cos(b),cy=Math.sin(b);P.setXYZ(k,vv.x+teg.x*cx*w,vv.y+cy*w,vv.z+teg.z*cx*w);Nn.setXYZ(k,teg.x*cx,cy,teg.z*cx)}}
   P.needsUpdate=Nn.needsUpdate=true}}

 /* malzemeler: her türün birden çok takımı olabilir; eski takım savrulurken yenisi aynı anda düşer, hamur hiç boş kalmaz */
 const sablon={},havuz=[];let sahne=[];
 const kalip=ad=>sablon[ad]||(sablon[ad]=(ATLAS&&FOTO[ad]||ATLAS2&&FOTO2[ad]||KUR[ad])());
 function takim(ad){let K=havuz.find(x=>x.ad===ad&&!x.dolu&&!x.eski);
  if(!K&&havuz.filter(x=>x.ad===ad).length>2){K=havuz.find(x=>x.ad===ad&&giden.has(x));if(K)birak(K)}
  if(!K){const k=kalip(ad),q=new T.InstancedMesh(k.g,k.m,k.n),r=zar(ad.length*97+k.n);q.renderOrder=2;q.castShadow=q.receiveShadow=true;q.frustumCulled=false;q.visible=false;for(let i=0;i<k.n;i++)q.setColorAt(i,C(k.r[i%k.r.length]).offsetHSL(0,0,(r()-.5)*.05));piz.add(q);K={ad,k,q,p:[],dolu:false};havuz.push(K)}
  K.dolu=true;return K}
 const birak=K=>{giden.delete(K);K.dolu=false;K.q.visible=false;if(K.eski){piz.remove(K.q);K.q.dispose();const i=havuz.indexOf(K);if(i>=0)havuz.splice(i,1)}};
 // ikinci resim sonradan inerse çizim malzemeler fotoğraflılarla değişir; ekrandaki pizza da yenilenir
 function yenile(){let var_=false;for(const ad in FOTO2)if(sablon[ad]){delete sablon[ad];var_=true;for(const K of[...havuz])if(K.ad===ad){K.eski=true;if(!K.dolu)birak(K)}}
  if(!var_)return;yerler.clear();bekleyenYeni=true}
 let bekleyenYeni=false;
 function yenileSimdi(){bekleyenYeni=false;if(!sahne.some(K=>K.eski))return;const l=sahne.map(K=>K.ad);for(const K of sahne)birak(K);sahne=[];diz(l);for(const K of sahne)katmanYaz(K,99);cz.shadowMap.needsUpdate=true}
 const yerler=new Map();
 function yerles(liste){ // çakışmayan, kesim çizgisine binmeyen serpme; bir kez hesaplanır, sonra saklanır
  const an=liste.join();if(yerler.has(an))return yerler.get(an);const cik=[];
  const r=zar(liste.join().length*131+5),dolu=[];liste.forEach(ad=>{const k=kalip(ad),K={p:[]};cik.push(K.p);for(let i=0;i<k.n;i++){let en=null,enk=-1;for(let d=0;d<26;d++){const a=r()*PI2,ro=Math.sqrt(r())*(IC-.12-Math.min(.32,k.ara*.3)),x=Math.cos(a)*ro,z=Math.sin(a)*ro;
     let fa=Math.atan2(Math.sin(a-DA),Math.cos(a-DA));const kes=Math.min(...[-DILIM/2,DILIM/2].map(b=>Math.abs(Math.cos(fa-b)<0?ro:Math.sin(fa-b)*ro)));let u=Math.min(9,kes/(k.ara*.42)*k.ara);if(kes<k.ara*.3)u=.001;
     for(const o of dolu){const m=Math.hypot(o[0]-x,o[1]-z);u=Math.min(u,m/(o[3]===ad?1:o[2]*.5+k.ara*.5<.5?.5:.72)/(o[3]===ad?1:1))}
     if(u>enk){enk=u;en=[x,z,Math.abs(fa)<DILIM/2]}if(u>k.ara*1.02&&d>5)break}
    const bas=sinir(dolu.filter(o=>Math.hypot(o[0]-en[0],o[1]-en[1])<(o[2]+k.ara)*.33).length,0,2);
    dolu.push([en[0],en[1],k.ara,ad]);const b=k.b[0]+(k.b[1]-k.b[0])*r();
    K.p.push({x:en[0],z:en[1],y:UST+k.y+bas*.05,s:b,d:en[2],q:new T.Quaternion().setFromEuler(new T.Euler((r()-.5)*2*k.yat,r()*PI2,(r()-.5)*2*k.yat,'YXZ')),e:new T.Vector3(r()-.5,r()-.5,r()-.5).normalize(),g:r(),w:((Math.atan2(en[1],en[0])+PI2*1.25)%PI2)/PI2,h:4+r()*2.5,t:9+r()*8})}});
   yerler.set(an,cik);return cik;
 }
 const SIFIR=new T.Matrix4().makeScale(.0001,.0001,.0001);
 const m4=new T.Matrix4(),qa=new T.Quaternion(),pv=new T.Vector3(),sv=new T.Vector3();
 // dalga: parçalar pizzanın çevresini dolanan bir sırayla kalkar (w), hemen arkasından yenileri iner
 let zipla=null;const ek=new T.Vector3();
 function katmanYaz(K,z,cik){
  let bitti=true;K.p.forEach((p,i)=>{let t,x,y,zz,s,don,ez=0;   // ez: basılma (+ yassılır, - uzar)
   if(cik){t=sinir((z-p.w*.34-p.g*.04)/.36);if(t<1)bitti=false;const c=p.c;
    const h=sinir(t/.2),v=sinir((t-.14)/.86);ez=v>0?-.22*Math.sin(Math.min(1,v*2.2)*Math.PI)*(1-v):0;if(t<.2)ez+=.3*Math.sin(h*Math.PI);   // önce çöker, sonra fırlar
    const e=v*v*(1.7-.7*v),b=Math.hypot(c.x,c.z)||1,a=e*1.05,ux=c.x/b,uz=c.z/b,r=b+e*5.4;x=(ux*Math.cos(a)-uz*Math.sin(a))*r;zz=(ux*Math.sin(a)+uz*Math.cos(a))*r;y=c.y+Math.sin(Math.min(1,v*1.1)*Math.PI*.5)*2.1;don=c.d+e*p.t*.32;s=c.s*(1-v*v*v)}
   else{t=(z-.07-p.w*.34-p.g*.06)/.4;x=p.x;y=p.y;zz=p.z;s=p.s;don=0;if(t<1.7)bitti=false;
    if(t<=0)s=0;
    else if(t<1){const k=1-t,b=Math.hypot(x,zz)||1,q=k*k*1.5;   // dışarıdan kavis çizerek gelir
     x+=(x/b*.8-zz/b)*q;zz+=(zz/b*.8+p.x/b)*q;y+=p.h*(1-t*t);don=k*p.t*.42;s*=yum(0,.3,t);ez=-.24*yum(.45,.95,t)}
    else if(t<1.7){const u=(t-1)/.7,sn=Math.exp(-u*3.4);ez=.42*sn*Math.cos(u*9.5);y+=Math.max(0,Math.sin((u-.1)*5))*.13*p.s*sn;don=Math.sin(u*8)*.1*sn*(1-u)}
    else if(zipla){const m=Math.hypot(p.x-zipla.x,p.z-zipla.z),u=(zipla.t-m*.085)/.5,g=1/(1+m*.55);   // dokunulan yerden yayılan dalga
     if(u>0&&u<1){y+=Math.sin(u*Math.PI)*.95*g;don=Math.sin(u*Math.PI)*p.t*.09*g;ez=-.2*g*Math.sin(u*Math.PI*2)}else if(u>=1&&u<1.6){const n=(u-1)/.6;ez=.3*g*Math.exp(-n*3)*Math.cos(n*9)}}}
   const n=p.n;n.x=x;n.y=y;n.z=zz;n.s=s;n.d=don;
   ek.set(p.e.x*.6,1,p.e.z*.6).normalize();   // daha çok kendi ekseninde döner, sırtı görünmez
   qa.setFromAxisAngle(ek,don).multiply(p.q);pv.set(x,y,zz);const S=Math.max(s,.0001);sv.set(S*(1+ez*.45),S*(1-ez),S*(1+ez*.45));m4.compose(pv,qa,sv);if(p.d)m4.premultiply(DM);K.q.setMatrixAt(i,m4)});
  K.q.instanceMatrix.needsUpdate=true;K.q.visible=true;return bitti}
 const giden=new Map();
 const ucur=()=>{for(const K of sahne){for(const p of K.p)p.c={...p.n};giden.set(K,0)}sahne=[]};
 const diz=liste=>{const y=yerles(liste);sahne=liste.map((ad,i)=>{const K=takim(ad);K.p=y[i].map(o=>({...o,n:{x:o.x,y:o.y,z:o.z,s:0,d:0}}));return K})};

 /* duman */
 const dumanT=tuval(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}),duman=[];
 if(!hareketsiz)for(let i=0;i<(hafif?4:9);i++){const s=new T.Sprite(new T.SpriteMaterial({map:dumanT,transparent:true,opacity:0,depthWrite:false}));s.userData={f:i/(hafif?4:9),x:(ham(i,3)-.5)*3.4,z:(ham(i,9)-.5)*3};sh.add(s);duman.push(s)}

 /* hamur tahtaya inince kalkan un */
 const un=[];let unT=9;if(!hareketsiz)for(let i=0,n=hafif?7:12;i<n;i++){const q=new T.Sprite(new T.SpriteMaterial({map:dumanT,color:C('#fff3dc'),transparent:true,opacity:0,depthWrite:false}));q.visible=false;q.userData={a:i/n*PI2+ham(i,21)*.5,h:.5+ham(i,33)*.7};sh.add(q);un.push(q)}
 function unYaz(dt){if(unT>1.1)return;unT+=dt;const t=sinir(unT/1.05),e=1-Math.pow(1-t,3);for(const q of un){q.visible=t<1;const r=2.7+e*1.7*q.userData.h;q.position.set(Math.cos(q.userData.a)*r,.05+e*.55*q.userData.h,Math.sin(q.userData.a)*r);q.scale.setScalar(.7+e*2.1);q.material.opacity=.42*Math.pow(1-t,1.6)*Math.min(1,t*12)}}

 /* zaman çizelgesi */
 let ol=null,hedef={x:.5,y:.5,R:200,egim:40,dilim:0},s={...hedef},aci=DA-Math.PI*.4,on=false,ON=Math.PI*.4,hiz=0,tut=null,W=0,H=0,calis=false,son=0,kirli=true,bas=0;
 const tamam=()=>{piz.scale.setScalar(1);piz.position.y=0;piz.rotation.y=0};
 function sec(icerik,ilk,bitmis){const {sos,ust}=oku(icerik),liste=listele(icerik);
  const kap=ust.length<2&&sos?.3:sos?.80:1;
  if(hareketsiz||bitmis){ol=null;for(const K of havuz)birak(K);diz(liste);U.uSos.value=sos?1:0;U.uPey.value=1;U.uKap.value=kap;dilimYaz(s.dilim);for(const K of sahne)katmanYaz(K,99);tamam();kirli=true;cz.shadowMap.needsUpdate=true;if(hareketsiz)ciz(0);else setTimeout(()=>olay());return}
  if(ol&&ol.f===2){Object.assign(ol,{sos,kap,liste});return}
  if(ilk){ol={t:0,f:2,sos,kap,liste};setTimeout(ikinciAl,300);return}
  dus({sos,kap,liste},false)}
 // peynir yerinde kalır; sos ve peynir miktarı yeni pizzaya doğru akar, malzemeler üst üste binerek değişir
 function dus(y,acilis){ucur();ol={...y,t:0,f:3,g:acilis?.34:0,acilis,s0:U.uSos.value,k0:U.uKap.value,p0:U.uPey.value};if(acilis)U.uKap.value=y.kap;diz(y.liste)}
 function adim(dt){
  for(const [K,z] of giden){const t=z+dt;if(katmanYaz(K,t,true))birak(K);else giden.set(K,t)}
  if(!ol)return;ol.t+=dt;const t=ol.t;
  if(ol.f===2){const k=sinir(t/.6),e=1-Math.pow(1-k,3);U.uPey.value=0;U.uSos.value=ol.sos?yum(.36,.75,t)*.9:0;const o=.16+.84*e+Math.sin(k*Math.PI*2.4)*.07*(1-k);piz.scale.set(o,1+(1-e)*3.2,o);piz.position.y=Math.max(0,3.6*Math.sin((1-k)*Math.PI*.5)*(1-k*k));piz.rotation.y=(1-e)*9;if(k>.5&&unT>2)unT=0;if(k>=1){tamam();dus(ol,true)}}
  else{const h=ol.sos?1:0,m=ol.acilis?yum(0,.3,t):yum(.05,.6,t);U.uSos.value=ol.s0+(h-ol.s0)*m;if(!ol.acilis)U.uKap.value=ol.k0+(ol.kap-ol.k0)*m;U.uPey.value=ol.p0+(1-ol.p0)*yum(.04,.42,t);
   let b=true;sahne.forEach((K,i)=>{if(!katmanYaz(K,t-ol.g-i*.025))b=false});if(b){ol=null;olay()}}
 }
 let olay=()=>{};
 function kamera(){const f=Math.tan(kam.fov*Math.PI/360),d=3.72*(H/2)/(s.R*f),e=s.egim*Math.PI/180;kam.position.set(0,Math.sin(e)*d,Math.cos(e)*d);kam.lookAt(0,0,0);kam.setViewOffset(W,H,W/2-s.x*W,H/2-s.y*H,W,H);kam.near=d*.3;kam.far=d*3;kam.updateProjectionMatrix()}
 let vx=0,vz=0;kok.rotation.order='XZY';
 let eskiD=-1,golge=0,hareketli=true,sakin=0,tek=false,ort=.0166;
 function ciz(dt){if(!W)return;const k=hareketsiz?1:1-Math.exp(-dt*7);let fark=0;for(const a in s){const o=(hedef[a]-s[a])*k;s[a]+=o;fark+=Math.abs(o)}
  if(!tut&&!hareketsiz){aci+=hiz*dt;
   if(on){const h=DA-ON+Math.sin(bas*.45)*.16;let f=(h-aci)%PI2;if(f>Math.PI)f-=PI2;if(f<-Math.PI)f+=PI2;hiz+=(sinir(f*1.4,-3.4,3.4)-hiz)*(1-Math.exp(-dt*3))}   // açılışta dilim öne baksın
   else hiz+=(.11-hiz)*(1-Math.exp(-dt*2.2))}
  adim(dt);unYaz(dt);if(bekleyenYeni&&!ol&&!giden.size&&!zipla)yenileSimdi();
  {let hx=0,hz=0;if(ol&&ol.f===3&&!hareketsiz){const t=ol.t-(ol.g||0),g=Math.sin(sinir(t/1.05)*Math.PI),a=(sinir((t-.3)/.6)-.25)*PI2+aci;hx=.05*g*Math.sin(-a);hz=-.05*g*Math.cos(a)}
   if(zipla&&zipla.t<.35){hx+=zipla.vz*.028;hz-=zipla.vx*.028}
   vx+=((hx-kok.rotation.x)*150-vx*15)*dt;vz+=((hz-kok.rotation.z)*150-vz*15)*dt;kok.rotation.x+=vx*dt;kok.rotation.z+=vz*dt;
   if(zipla){zipla.t+=dt;if(!ol)for(const K of sahne)katmanYaz(K,99);if(zipla.t>1.5||ol){zipla=null;if(!ol)for(const K of sahne)katmanYaz(K,99)}}}
  if(Math.abs(s.dilim-eskiD)>.0008){eskiD=s.dilim;dilimYaz(s.dilim);if(!ol)for(const K of sahne)katmanYaz(K,99)}else if(ol)dilimYaz(s.dilim);
  kok.rotation.y=aci;hm.userData.don?.value.set(Math.cos(aci),-Math.sin(aci));
  bas+=dt;for(const d of duman){const u=(bas*.13+d.userData.f)%1,g=sahne.length?1:0;d.position.set(d.userData.x+Math.sin(u*5+d.userData.f*9)*.35,.5+u*3.4,d.userData.z);d.scale.setScalar(1.1+u*2.6);d.material.opacity=Math.sin(u*Math.PI)*.055*g}
  kamera();if((++golge&1)||!hafif)cz.shadowMap.needsUpdate=true;hareketli=!!(ol||zipla||giden.size||tut||Math.abs(hiz)>.35||fark>.004);if(hareketli)sakin=0;else sakin+=dt;cz.render(sh,kam)}
 function dongu(z){if(!calis)return;requestAnimationFrame(dongu);const ham=Math.min(.05,(z-son)/1000||.016);son=z;ort+=(ham-ort)*.25;const dt=ham>.034?Math.min(ham,.034):ort;ciz(dt);olc(ham)}
 // akıcılık: yavaş cihazda çözünürlüğü kademeli düşür
 const tavan=Math.min(dpr||self.devicePixelRatio||1,1.75);let oran=tavan,dene=0,onceOrt=0;try{const v=+localStorage.getItem('cg-oran');if(v>=1)oran=Math.min(tavan,v)}catch{}
 let sy=0,tp=0;
 function olc(dt){if(sakin>2.4||ol||giden.size||tut){sy=tp=0;return}   // animasyon sırasında çözünürlük değişmez, sıçrama olmaz
  sy++;tp+=dt;if(sy<24)return;const o=tp/sy;sy=tp=0;
  if(dene===1){dene=2;if(o>onceOrt*.9){oran=tavan;boyut(W,H);return}try{localStorage.setItem('cg-oran',oran)}catch{}}  // işe yaramadıysa (ör. pil tasarrufu 30 kareye kilitler) geri al
  else if(dene===0&&o>.0205&&oran>1){onceOrt=o;dene=1;oran=Math.max(1,oran*(o>.034?.62:.78));boyut(W,H)}}
 function boyut(w,h){W=w;H=h;cz.setPixelRatio(oran);cz.setSize(w,h,false);if(hareketsiz)ciz(0)}
 // sürükleyerek döndür
 // dokunma: sayfa yalnız parmağın yerini bildirir (x,y: tuvaldeki yer, z: zaman); hesap burada yapılır
 let bas0=null;const nk=new T.Vector3(),yn=new T.Vector3();
 function dokun(x,y){if(ol||giden.size||hareketsiz||!sahne.length)return;nk.set(x/W*2-1,1-y/H*2,.5).unproject(kam);yn.copy(nk).sub(kam.position);const k=(UST-kam.position.y)/yn.y,X=kam.position.x+yn.x*k,Z=kam.position.z+yn.z*k;if(Math.hypot(X,Z)>R*1.05)return;
  const c=Math.cos(aci),q=Math.sin(aci);zipla={x:X*c-Z*q,z:X*q+Z*c,t:0,vx:X/R,vz:Z/R}}
 function parmak(tip,x,y,z){
  if(tip==='bas'){tut={x,z};bas0={x,y,z};hiz=0}
  else if(tip==='git'){if(!tut)return;const d=(x-tut.x)*.0075;aci+=d;hiz=hiz*.5+.5*d/Math.max(.008,(z-tut.z)/1000);tut={x,z};if(hareketsiz)ciz(0)}
  else{if(tip==='kalk'&&bas0&&Math.hypot(x-bas0.x,y-bas0.y)<9&&z-bas0.z<350)dokun(x,y);bas0=null;tut=null;hiz=sinir(hiz,-7,7)}}
 /* önce gölgelendiricileri derle ki ilk karede takılmasın; kalan malzemeleri boşta hazırla */
 async function hazirla(icerik){const l=oku(icerik);if(l.ust.some(a=>FOTO2[a]))await ikinciAl();for(const a of[...l.ust,...(l.sos?['mozzarella']:[])]){takim(a);await nefes()}havuz.forEach(birak);try{await cz.compileAsync(sh,kam)}catch{}}
 // kalan malzemeleri ve yerleşimleri boş anlarda hazırla: ilk seçimde bekleme olmasın
 const bos=()=>new Promise(r=>self.requestIdleCallback?requestIdleCallback(r,{timeout:500}):setTimeout(r,70));
 async function isit(hepsi=[]){await ikinciAl();for(const a in KUR){if(havuz.some(K=>K.ad===a))continue;await bos();const K=takim(a);if(K.k.m.map)cz.initTexture(K.k.m.map);for(let i=0;i<K.k.n;i++)K.q.setMatrixAt(i,SIFIR);K.q.instanceMatrix.needsUpdate=true;K.q.visible=true;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(!sahne.includes(K)&&!giden.has(K))birak(K)}
  try{await cz.compileAsync(sh,kam)}catch{}for(const c of hepsi){await bos();yerles(listele(c))}}
 return{dokun,parmak,bilgi:()=>cz.info.render,sec,hazirla,isit,boyut,hedef:(o,an)=>{Object.assign(hedef,o);if(an)Object.assign(s,hedef);if(hareketsiz)ciz(0)},basla(){if(calis||hareketsiz)return;calis=true;son=performance.now();requestAnimationFrame(dongu)},dur(){calis=false},ittir(v){hiz=v},one(v,a){on=v;if(a!=null)ON=a;if(hareketsiz&&v)aci=DA-ON},hazir(f){olay=f},adimla(dt){ciz(dt)},aciYaz(a){aci=a}}
}
