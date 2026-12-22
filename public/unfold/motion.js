// Small toolkit: decoding, damping, adaptive resolution, soft contact-hardening shadows.
window.KIT=(()=>{
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const f32=(A,s,q)=>{const a=new A(u8(s).buffer),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]/q;return f};
// keyframes travel as small differences: between one pose and the next, then between neighbouring points
const frames=async(z,F,n,c,q)=>{const b=new Uint8Array(await new Response(new Blob([u8(z)]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),N=F*n*c,o=new Int16Array(N);for(let f=0,i=0;f<F;f++)for(let k=0;k<c;k++)for(let v=0,a=0;v<n;v++,i++){const w=b[i]|b[i+N]<<8;a+=(w>>>1)^-(w&1);const t=(f*n+v)*c+k;o[t]=a+(f?o[t-n*c]:0)}for(let i=0;i<N;i++)o[i]*=q;return o};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// The loop. The canvas is measured once from its own CSS size (100lvh), so a phone's sliding toolbar never resizes it.
// Resolution drops only when frames are steadily slow, comes back if dropping didn't help, and is always full once things stop moving.
function run(renderer,camera,frame,{onsize,flow,live}={}){const cvs=renderer.domElement,touch=matchMedia("(pointer:coarse)").matches,cap=innerWidth<700?3:2;
 let W=0,H=0,D=0,q=1,cur=0,last=0,vis=true,snap=1,abs=false,act=0,rest=false,ly=-1,ms=[],born=0,was=0,lock=false;
 const base=()=>Math.min(devicePixelRatio||1,cap),low=()=>Math.min(1,1.5/base()),apply=s=>{const d=base()*s;if(d===cur)return;cur=d;renderer.setPixelRatio(d);renderer.setSize(W,H,false)};
 const size=()=>{const w=cvs.clientWidth,h=cvs.clientHeight;if(w===W&&(h===H||touch&&Math.abs(h-H)<140)&&D===base())return;W=w;H=h;D=base();cur=0;apply(q);camera.aspect=W/H;onsize&&onsize(W,H);camera.updateProjectionMatrix();wake()};
 const wake=()=>{act=performance.now();rest=false};addEventListener("resize",size);for(const e of["pointermove","pointerdown","keydown","focusin","click"])addEventListener(e,wake,{passive:true});
 document.addEventListener("visibilitychange",()=>{vis=!document.hidden;last=0;wake()});window.__jump=()=>{snap=1;wake()};
 const pace=dt=>{if(dt>100||performance.now()-born<2500)return;ms.push(dt);if(ms.length<48)return;const m=ms.sort((a,b)=>a-b)[24];ms=[];
  if(was){if(m>was*.88){q=1;lock=true}was=0;apply(q);return}if(m>23&&q>low()&&!lock){was=m;q=Math.max(low(),q*.8);apply(q)}else if(m<13&&q<1){q=Math.min(1,q*1.12);apply(q)}};
 const tick=t=>{requestAnimationFrame(tick);if(!vis||(window.__hold&&!snap))return;born=born||performance.now();const dt=last?Math.min(.05,(t-last)/1000):.016;
  if(scrollY!==ly){ly=scrollY;wake()}const f=flow?flow():false;if(f!==abs){abs=f;cvs.style.position=f?"absolute":"fixed";if(!f)cvs.style.transform="none"}if(f)cvs.style.transform=`translate3d(0,${scrollY}px,0)`;
  if(!snap&&performance.now()-act>1300&&!(live&&live(q))){last=t;if(!rest){rest=true;ms=[];apply(1);frame(t/1000,.016,0,W,H)}return}
  if(last&&!snap)pace(t-last);last=t;if(!rest)apply(q);frame(t/1000,dt,snap,W,H);snap=0};
 size();return{start:()=>requestAnimationFrame(tick),wake}}
const damp=(cur,to,k,dt,snap)=>snap?to:cur+(to-cur)*(1-Math.exp(-k*dt));
const pcss=(T,{search=.02,size=.1,taps=[12,20]}={})=>{const C=T.ShaderChunk;C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace("float getShadow(",`
float ignoise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float pcss(sampler2D m,vec2 uv,float z){float a=ignoise(gl_FragCoord.xy)*6.2831,s=0.,n=0.;
 for(int i=0;i<${taps[0]};i++){float r=sqrt((float(i)+.5)/${taps[0]}.),t=float(i)*2.39996+a;float d=unpackRGBAToDepth(texture2D(m,uv+vec2(cos(t),sin(t))*r*${search.toFixed(4)}));if(d<z){s+=d;n+=1.;}}
 if(n<.5)return 1.;float w=clamp((z-s/n)*${size.toFixed(4)},.0005,${search.toFixed(4)}),o=0.;
 for(int i=0;i<${taps[1]};i++){float r=sqrt((float(i)+.5)/${taps[1]}.),t=float(i)*2.39996+a;o+=step(z,unpackRGBAToDepth(texture2D(m,uv+vec2(cos(t),sin(t))*r*w)));}
 return o/${taps[1]}.;}
float getShadow(`).replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );","shadow = pcss( shadowMap, shadowCoord.xy, shadowCoord.z );")};
return{u8,frames,f32,cl,mix,ss,calm,run,damp,pcss}})();
