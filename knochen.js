/* Knochen-Lernen: Gesamtes Skelett (skelett.glb, Z-Anatomy) mit wählbaren Einzelknochen.
   index.json: [{id,name,e,region,parts:[{n,e,t:[x,y,z]}],c:[x,y,z],z}] – c/z = Mittelpunkt/Größe des Knochens im Skelettmodell, t = Punkt auf dem Knochen (Knochenkoordinaten). */
const RG=["Obere Extremität","Untere Extremität","Wirbelsäule","Thorax","Kopf","Sonstige"];
/* Reihenfolge nach Bekanntheit; Hand-, Fuß- und Schädelknochen weiter hinten */
const RK=["humerus","scapula","clavicle","radius","ulna","scaphoid-bone","hamate-bone","trapezium-bone","third-metacarpal-bone","proximal-phalanx-of-third-finger-of-hand","distal-phalanx-of-third-finger-of-hand","femur","hip-bone","tibia","fibula","calcaneus","talus","navicular-bone","cuboid-bone","third-metatarsal-bone","proximal-phalanx-of-third-finger-of-foot","distal-phalanx-of-third-finger-of-foot","atlas-c1","axis-c2","sacrum","coccyx","vertebra-l3","vertebra-t8","vertebra-c4","vertebra-t1","body-of-sternum","manubrium-of-sternum","sixth-rib","mandible","frontal-bone","occipital-bone","parietal-bone","temporal-bone","sphenoid-bone","maxilla","hyoid-bone","thyroid-cartilage","cricoid-cartilage","arytenoid-cartilage","lower-first-molar-tooth","sinus-of-frontal-bone","sinus-of-sphenoid-bone","malleus","incus","stapes"],rk=id=>{const i=RK.indexOf(id);return i<0?999:i};
function bonesInit(){
if(window.BI)return;window.BI=1;
const root=document.getElementById("a3"),$=i=>document.getElementById(i);
root.innerHTML='<h1>Knochen-Lernen</h1><p class="sub">Das ganze Skelett ist zu sehen. Knochen in der Liste wählen: Es wird auf ihn gezoomt und der Rest ausgeblendet. Erneut anklicken: zurück zum ganzen Skelett. Dann eine Struktur antippen, sie wird rot eingefärbt. Drehen mit Maus oder Finger, Zoom mit Mausrad oder den Knöpfen + und −, verschieben mit Rechtsklick oder Umschalt + Ziehen (Touchscreen: zwei Finger). Lateinische Bezeichnungen, der englische Name erscheint beim Überfahren.</p><div class="qz"><div><input id="bs" placeholder="Knochen suchen" style="width:100%;box-sizing:border-box;margin-bottom:8px"><div id="bl" class="ql" style="max-height:540px;overflow:auto"></div></div><div><div id="bv" style="position:relative;height:440px;touch-action:none;border:1px solid var(--bd);border-radius:10px;background:var(--card);cursor:grab"></div><p class="cap" id="bt"></p><div class="chips" id="bp"></div></div></div>';
const v=$("bv"),T=window.THREE;
if(!T||!T.GLTFLoader){v.innerHTML='<p class="cap" style="padding:12px">Die 3D-Ansicht braucht eine Internetverbindung (three.js).</p>';return}
let IDX=[],cur=null,tg=0,tx=0,drag=false,sel=null,BM=[],SZ=1,zt=6.5,BS=1,m=null,C0=null,S0=1,SO={};
const OP=new Set(),V3=()=>new THREE.Vector3(),BCt=V3(),BCc=V3(),OFF=V3(),OFFT=V3(),zc=z=>zt=Math.max(.8,Math.min(14,z));
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(devicePixelRatio);v.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,50);C.position.set(0,0,6.5);
S.add(new THREE.AmbientLight(0xffffff,.22));S.add(new THREE.HemisphereLight(0xffffff,0x3a3530,.25));const L=new THREE.DirectionalLight(0xfff4e6,1.0);L.position.set(-3,3,2.5);S.add(L);const L2=new THREE.DirectionalLight(0xb8c8ff,.25);L2.position.set(4,-1,2);S.add(L2);
const G=new THREE.Group(),BG=new THREE.Group();G.add(BG);S.add(G);
const B0=[.8,.74,.62],RD=[.86,.15,.15],M1=new THREE.MeshStandardMaterial({color:new THREE.Color(B0[0],B0[1],B0[2]),roughness:.7,metalness:0}),MT=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:0});
const rs=()=>{const w=v.clientWidth||600;R.setSize(w,440);C.aspect=w/440;C.updateProjectionMatrix()};rs();addEventListener("resize",rs);
const ptr=new Map();let mode="rot",pm=null;
const mid=()=>{const a=[...ptr.values()];return a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])]:null};
const panBy=(dx,dy)=>{const k=2*C.position.z*Math.tan(Math.PI/9)/440;OFF.add(new THREE.Vector3(dx*k,-dy*k,0).applyQuaternion(G.quaternion.clone().invert()));if(OFF.length()>3)OFF.setLength(3);OFFT.copy(OFF)};
v.oncontextmenu=e=>e.preventDefault();
v.onpointerdown=e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);v.setPointerCapture(e.pointerId);drag=true;if(ptr.size>1)pm=mid();else mode=(e.button===2||e.button===1||e.shiftKey||e.ctrlKey)?"pan":"rot"};
v.onpointermove=e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
if(ptr.size>1){const q=mid();if(pm){panBy(q[0]-pm[0],q[1]-pm[1]);if(q[2]>0&&pm[2]>0)zc(zt*pm[2]/q[2])}pm=q}
else if(mode==="pan")panBy(dx,dy);
else{G.rotation.y+=dx*.01;G.rotation.x=Math.max(-1.7,Math.min(1.7,G.rotation.x+dy*.01));tg=G.rotation.y;tx=G.rotation.x}};
v.onpointerup=v.onpointercancel=e=>{ptr.delete(e.pointerId);pm=ptr.size>1?mid():null;if(!ptr.size)drag=false};
v.addEventListener("wheel",e=>{e.preventDefault();zc(zt*(e.deltaY>0?1.1:.9))},{passive:false});
const zb=document.createElement("div");zb.style.cssText="position:absolute;top:8px;right:8px;display:flex;flex-direction:column;gap:6px";
zb.innerHTML=[["+",.8,"Heranzoomen"],["\u2212",1.25,"Wegzoomen"]].map(([t,f,a])=>`<button data-f="${f}" aria-label="${a}" title="${a}" style="width:38px;height:38px;font-size:22px;line-height:1;cursor:pointer;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--fg)">${t}</button>`).join("");
zb.onpointerdown=e=>e.stopPropagation();zb.onclick=e=>{const b=e.target.closest("button");if(b)zc(zt*+b.dataset.f)};v.appendChild(zb);
(function loop(){requestAnimationFrame(loop);if(root.hidden)return;if(!drag){const d=((tg-G.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;G.rotation.y+=d*.12;G.rotation.x+=(tx-G.rotation.x)*.12}
const f=BG.scale.x*Math.pow(BS/BG.scale.x,.12);BG.scale.setScalar(f);BCc.lerp(BCt,.12);OFF.lerp(OFFT,.15);BG.position.copy(BCc).multiplyScalar(-f).add(OFF);C.position.z+=(zt-C.position.z)*.15;R.render(S,C)})();
function paint(t,r){BM.forEach(o=>{const p=o.geometry.attributes.position,c=o.geometry.attributes.color;for(let i=0;i<p.count;i++){const d=t?Math.hypot(p.getX(i)-t[0],p.getY(i)-t[1],p.getZ(i)-t[2]):1e9,w=d>=r?0:d<=r*.65?1:1-(d-r*.65)/(r*.35);c.setXYZ(i,B0[0]+(RD[0]-B0[0])*w,B0[1]+(RD[1]-B0[1])*w,B0[2]+(RD[2]-B0[2])*w)}c.needsUpdate=true})}
const rf=n=>/body|shaft/i.test(n)?.16:/surface/i.test(n)?.13:/border|margin|line|crest|ridge|lip|groove|sulcus|notch/i.test(n)?.08:/fossa|facet|condyle|head|process/i.test(n)?.09:.06;
function list(){const q=$("bs").value.toLowerCase();$("bl").innerHTML=RG.map(r=>{const l=IDX.filter(b=>b.region===r&&(b.name+" "+b.e).toLowerCase().includes(q));if(!l.length)return"";const o=q||OP.has(r);return`<button class="qi" data-r="${r}"><b>${o?"\u25BE":"\u25B8"} ${r}</b><small>${l.length} Knochen</small></button>`+(o?l.map(b=>`<button class="qi${cur&&cur.id===b.id?" on":""}" data-i="${b.id}" title="${b.e}" style="margin-left:16px"><b>${b.name}</b><small>${b.parts.length} Strukturen</small></button>`).join(""):"")}).join("")}
function pts(){$("bp").innerHTML=cur?cur.parts.map((p,i)=>`<button class="${i===sel?"on":""}" data-k="${i}" title="${p.e}">${p.n}</button>`).join(""):""}
function choose(b){cur=b;sel=null;if(b)OP.add(b.region);list();pts();
$("bt").textContent=!m?"Lade Skelett …":b?b.name+" ("+b.e+") \u00b7 "+b.parts.length+" benannte Strukturen":"Gesamtes Skelett \u00b7 Knochen in der Liste w\u00e4hlen";
if(!m)return;
BM.forEach(o=>{o.material=M1});BM=[];zt=6.5;tg=0;tx=0;OFF.set(0,0,0);OFFT.set(0,0,0);
m.children.forEach(o=>o.visible=!b);
if(!b){BS=1;BCt.set(0,0,0);return}
const o=SO[b.id];o.visible=true;o.traverse(x=>{if(x.isMesh)BM.push(x)});const bb=new THREE.Box3();
BM.forEach(x=>{const g=x.geometry;if(!g.attributes.color){const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(B0,i*3);g.setAttribute("color",new THREE.BufferAttribute(a,3))}g.computeBoundingBox();bb.union(g.boundingBox);x.material=MT});
paint(null,0);SZ=Math.max(...bb.getSize(V3()).toArray());
BCt.set(...b.c).sub(C0).multiplyScalar(S0);BS=3.2/(b.z*S0)}
function pick(k){const p=cur.parts[k];if(!BM.length)return;sel=k;pts();paint(p.t,rf(p.e)*SZ);
G.updateMatrixWorld(true);const rel=BG.worldToLocal(BM[0].localToWorld(new THREE.Vector3(...p.t))).sub(BCt);OFFT.copy(rel).negate().multiplyScalar(BS);tx=0;tg=Math.hypot(rel.x,rel.z)<.1*Math.max(rel.length(),1e-6)?0:Math.atan2(-rel.x,rel.z)}
$("bl").onclick=e=>{const b=e.target.closest(".qi");if(!b)return;if(b.dataset.r){OP.has(b.dataset.r)?OP.delete(b.dataset.r):OP.add(b.dataset.r);list()}else{const n=IDX.find(x=>x.id===b.dataset.i);choose(cur&&cur.id===n.id?null:n)}};
$("bp").onclick=e=>{const b=e.target.closest("button");if(b)pick(+b.dataset.k)};
$("bs").oninput=list;
fetch("index.json").then(r=>r.json()).then(d=>{IDX=d.sort((a,b)=>rk(a.id)-rk(b.id));list();$("bt").textContent="Lade Skelett …";
new THREE.GLTFLoader().load("skelett.glb",g=>{m=g.scene;m.traverse(o=>{if(o.isMesh)o.material=M1;if(o.userData&&o.userData.k)SO[o.userData.k]=o});
const bx=new THREE.Box3().setFromObject(m),sz=bx.getSize(V3());C0=bx.getCenter(V3());S0=3.8/sz.y;m.scale.setScalar(S0);m.position.copy(C0).multiplyScalar(-S0);BG.add(m);choose(cur)},
e=>{if(e.total)$("bt").textContent="Lade Skelett … "+Math.round(100*e.loaded/e.total)+" %"},()=>{$("bt").textContent="skelett.glb nicht gefunden. Datei skelett.glb ins Hauptverzeichnis legen und die Seite \u00fcber einen lokalen Server \u00f6ffnen."})
}).catch(()=>{$("bt").textContent="index.json nicht gefunden. Dateien index.json und skelett.glb ins Hauptverzeichnis legen und die Seite \u00fcber einen lokalen Server \u00f6ffnen."});
}
