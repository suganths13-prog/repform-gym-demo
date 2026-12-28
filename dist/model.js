// Garment patterns measured on the paired studio views, in 400-unit panels.
// Body rows: height, half-width, half-depth. Sleeves: height, inner and
// outer edges, half-depth. Both halves meet at the actual side seams.
const ZensoStudio=(()=>{
 const {sin,cos,abs,PI,max,min}=Math;
 const clamp=t=>min(1,max(0,t)),step=t=>clamp(t)**2*(3-2*clamp(t));
 const patterns=[
  {
   file:'jacket',height:533.33,
   body:[[19,36,34],[25,41,37],[54,49,42],[62,55,44],[78,91,50],[94,124,56],[108,143,60],[125,146,63],[176,129,66],[220,117,65],[272,113,62],[340,115,60],[377,117,60],[398,117,59],[410,114,56],[421,107,53],[448,107,53],[458,106,52]],
   arm:[[97,117,121,3],[106,111,139,25],[120,106,151,39],[142,105,160,46],[172,107,168,48],[224,111,180,46],[266,110,186,45],[309,111,189,44],[342,119,191,43],[367,121,192,42],[405,122,193,41],[443,123,192,40],[465,125,188,37],[476,130,183,31],[481,133,178,25],[503,133,178,25],[512,133,177,24]]
  },{
   file:'wave',height:400,
   body:[[6,42,31],[12,53,34],[30,91,41],[43,117,49],[57,129,52],[77,125,53],[110,112,54],[165,103,53],[208,101,52],[239,102,51],[284,105,51],[332,108,51],[378,110,52],[393,110,52]],
   arm:[[45,102,111,9],[55,94,126,26],[72,89,140,39],[100,88,154,47],[143,90,173,49],[177,94,186,50],[198,98,192,51],[215,101,192,51]]
  },{
   file:'stripe',height:533.33,
   body:[[9,36,32],[14,43,34],[41,56,39],[66,104,47],[85,141,52],[98,145,54],[141,123,56],[180,113,57],[225,108,56],[257,104,54],[295,102,52],[322,102,52],[363,107,54],[402,114,57],[440,121,58],[458,125,60],[478,125,60],[523,125,61]],
   arm:[[80,123,127,4],[92,109,144,24],[108,102,155,36],[132,99,165,43],[165,101,177,47],[209,106,182,46],[230,108,182,44],[245,111,185,43],[263,117,184,41],[279,115,186,41],[290,118,188,40],[310,119,188,39],[323,120,187,38]]
  }
 ];
 function make(kind,image){
   const pattern=patterns[kind],V=[],I=[];
   const texture=document.createElement('canvas');
   texture.width=2048;texture.height=1024;
   const g=texture.getContext('2d');
   g.drawImage(image,0,0,2048,1024);
   // Extend the edge colour a few texels under the stitched edges to
   // keep background pixels out of the mipmaps on oblique views.
   const data=g.getImageData(0,0,2048,1024),pixels=new Uint32Array(data.data.buffer);
   for(let row=0;row<1024;row++){
     let start=row*2048,end=start+2048;
     for(let i=start;i<end;i++){
       if(data.data[i*4+3]>145)continue;
       let l=i-1;
       while(i<end&&data.data[i*4+3]<=145)i++;
       if(i===end&&l<start)break;
       for(let j=l+1;j<i;j++)pixels[j]=pixels[l<start?i:i===end||j-l<i-j?l:i];
     }
   }
   g.putImageData(data,0,0);
   const top=pattern.body[0][0],bottom=kind===0?512:pattern.body.at(-1)[0],mid=(top+bottom)/2;
   const scale=2.36/(bottom-top);
   function panel(profile,side,face){
    const cols=side?30:56,rows=Math.ceil((profile.at(-1)[0]-profile[0][0])/4);
    const origin=V.length/8;
    let seg=0;
    for(let j=0;j<=rows;j++){
     const y=profile[0][0]+(profile.at(-1)[0]-profile[0][0])*j/rows;
     while(seg<profile.length-2&&y>profile[seg+1][0])seg++;
     const p=profile[seg],q=profile[seg+1],t=(y-p[0])/(q[0]-p[0]);
     const at=i=>p[i]+(q[i]-p[i])*t;
     const radius=side?(at(2)-at(1))/2:at(1),cx=side*(at(1)+radius),depth=at(side?3:2);
     for(let i=0;i<=cols;i++){
       const u=i/cols*2-1,a=PI*.5*u,s=sin(a),c=cos(a);
       const x=cx+radius*s;
       let h=y;
       if(!side){
         // Raised side seams at the shirttail and a slightly curved hem.
         const turn=kind===2?65*abs(s)**5:kind===0?6*s*s:5*abs(s)**6;
         h-=turn*step((y-bottom+150)/150);
         h+=(kind===1?1.5*c*c:6*s*s)*(1-step((y-top)/25));
       }else if(kind===1){
         h+=(9-7*side*s-18*s*s)*step((y-127)/88);
       }else{
         h-=(kind===0?2:4)*s*s*step(j/rows);
       }
       const fold=(1.6*sin(x*.13+y*.017)+.85*sin(x*.27-y*.042))*step(j/rows*4);
       const z=face*c*(depth+fold)+(side?step(j/rows)*12:0);
       // Preserve the print through the centre. Share some of the edge
       // colour along the curved sides instead of stretching a single pixel.
       const arc=(side && kind===1) ? .35 : .13;
       const texX=cx+radius*(s*(1-arc)+u*arc);
       const tx=((face===1?200:600)+face*texX)/800;
       const ty=h/pattern.height;
       const ao=side?1-.22*max(0,-side*s)**3:1-.17*abs(s)**5;
       V.push(x*scale,(h-mid)*scale,z*scale,tx,ty,s,face*c,ao);
       if(i&&j){
         const b=V.length/8-1;
         I.push(b-cols-2,b-cols-1,b,b,b-1,b-cols-2);
       }
     }
    }
    // Close the sleeve and waist openings with a recessed dark lining.
    for(const r of [0,rows]){
      const edge=origin+r*(cols+1),cap=V.length/8;
      const m=(edge+cols/2)*8;
      V.push((V[edge*8]+V[(edge+cols)*8])*.5,V[m+1]+(r?-.05:.025),V[edge*8+2],V[m+3],V[m+4],0,0,.32);
      for(let i=0;i<cols;i++)I.push(edge+i,edge+i+1,cap);
    }
   }
   for(const face of [1,-1]){
     panel(pattern.body,0,face);
     for(const side of [-1,1])panel(pattern.arm,side,face);
   }
   return {v:new Float32Array(V),i:new Uint16Array(I),texture,scale};
 }

 const vertex=`
 attribute vec3 p;
 attribute vec2 uv;
 attribute vec3 surface;
 uniform mat3 turn;
 uniform vec2 frame;
 varying vec2 tex;
 varying float light;
 void main(){
   vec3 q=turn*p;
   vec3 n=turn*vec3(surface.x,0.,surface.y);
   light=surface.z*(.84+.16*max(n.z,0.)-.09*n.x);
   tex=uv;
   gl_Position=vec4(q.xy*frame,-q.z*.22,1.-q.z*.043);
 }`;
 const fragment=`
 precision mediump float;
 varying float light;
 varying vec2 tex;
 uniform sampler2D fabric;
 void main(){
   gl_FragColor=vec4(texture2D(fabric,tex).rgb*light,1.);
 }`;
 function web(canvas,model){
   const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
   if(!gl)return null;
   const program=gl.createProgram(),bufs=[],shaders=[];
   for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
     const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);gl.attachShader(program,sh);shaders.push(sh)
   }
   gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);
   for(const [type,arr] of [[gl.ARRAY_BUFFER,model.v],[gl.ELEMENT_ARRAY_BUFFER,model.i]]){
     const buf=gl.createBuffer();bufs.push(buf);gl.bindBuffer(type,buf);gl.bufferData(type,arr,gl.STATIC_DRAW)
   }
   for(const [key,size,start] of [['p',3,0],['uv',2,3],['surface',3,5]]){
     const k=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,size,gl.FLOAT,false,32,start*4)
   }
   const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,model.texture);gl.generateMipmap(gl.TEXTURE_2D);
   gl.enable(gl.DEPTH_TEST);const mat=gl.getUniformLocation(program,'turn'),frame=gl.getUniformLocation(program,'frame');
   return {quality:1.65,draw(m,scale){
    gl.viewport(0,0,canvas.width,canvas.height);gl.uniformMatrix3fv(mat,false,m);
    gl.uniform2f(frame,2*scale/canvas.width,-2*scale/canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,model.i.length,gl.UNSIGNED_SHORT,0);
   },destroy(){bufs.forEach(b=>gl.deleteBuffer(b));gl.deleteTexture(tex);shaders.forEach(s=>gl.deleteShader(s));gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()}}
 }
 // CPU depth buffer for devices where hardware rendering is unavailable.
 function software(canvas,model){
   const ctx=canvas.getContext('2d'),V=model.v,I=model.i,T=model.texture.getContext('2d').getImageData(0,0,2048,1024).data;
   const pts=new Float32Array(V.length/8*6);
   let zbuf,img;
   return {quality:1.35,draw(M,sc){
    const w=canvas.width,h=canvas.height;
    if(!img||img.width!==w||img.height!==h){img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h)}
    const dst=img.data;dst.fill(0);zbuf.fill(-10);
    for(let j=0,k=0;j<V.length;j+=8,k+=6){
      const x=V[j],y=V[j+1],z=V[j+2],a=V[j+5],c=V[j+6];
      const depth=x*M[2]+y*M[5]+z*M[8],scale=sc/(1-depth*.043);
      pts[k]=w*.5+scale*(x*M[0]+y*M[3]+z*M[6]);pts[k+1]=h*.5+scale*(x*M[1]+y*M[4]+z*M[7]);pts[k+2]=depth;
      const nx=a*M[0]+c*M[6],nz=a*M[2]+c*M[8];
      pts[k+3]=V[j+7]*(.84+.16*max(nz,0)-.09*nx);
      pts[k+4]=V[j+3]*2047;pts[k+5]=V[j+4]*1023
    }
    for(let j=0;j<I.length;j+=3){
      const a=I[j]*6,b=I[j+1]*6,c=I[j+2]*6,x=pts[a],y=pts[a+1],u=pts[b]-x,v=pts[b+1]-y,r=pts[c]-x,s=pts[c+1]-y,det=u*s-v*r;
      if(abs(det)<.00001)continue;
      const l=max(0,Math.ceil(x+min(0,u,r))),right=min(w-1,Math.floor(x+max(0,u,r))),top=max(0,Math.ceil(y+min(0,v,s))),end=min(h-1,Math.floor(y+max(0,v,s)));
      for(let Y=top;Y<=end;Y++)for(let X=l;X<=right;X++){
        const B=((X-x)*s-(Y-y)*r)/det,C=(u*(Y-y)-v*(X-x))/det,A=1-B-C;
        if(B<-.0001||C<-.0001||A<-.0001)continue;
        const index=Y*w+X,z=A*pts[a+2]+B*pts[b+2]+C*pts[c+2];
        if(z<=zbuf[index])continue;zbuf[index]=z;
        const tx=A*pts[a+4]+B*pts[b+4]+C*pts[c+4],ty=A*pts[a+5]+B*pts[b+5]+C*pts[c+5];
        const t=4*((tx|0)+2048*(ty|0)),fx=tx-(tx|0),fy=ty-(ty|0);
        const light=A*pts[a+3]+B*pts[b+3]+C*pts[c+3];
        for(let d=0;d<3;d++){
          const k=t+d;
          const upper=T[k]+fx*(T[k+4]-T[k]);
          const lower=T[k+8192]+fx*(T[k+8196]-T[k+8192]);
          dst[index*4+d]=(upper+(lower-upper)*fy)*light;
        }
        dst[index*4+3]=255
      }
    }
    ctx.putImageData(img,0,0)
   },destroy(){}}
 }

 const cache=new Map();
 let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function mount(stage,kind){
   let closed=false,stop;
   const image=new Image();
   image.src='media/'+patterns[kind].file+'-studio.webp';
   image.onload=()=>{
     if(closed)return;
     if(!cache.has(kind))cache.set(kind,make(kind,image));
     stop=display(stage,kind,cache.get(kind))
   };
   image.onerror=()=>{
     if(!closed){
       image.onerror=null;
       image.onload=null;
       image.src='media/'+['a2','a7','c0'][kind]+'.webp';
       image.alt=stage.querySelector('canvas').ariaLabel.split('.')[0];
       stage.replaceChildren(image);
     }
   };
   return ()=>{closed=true;stop?.()}
 }
 function display(stage,kind,mesh){
   let canvas=stage.querySelector('canvas'),renderer;
   try{renderer=web(canvas,mesh)}catch{const fresh=canvas.cloneNode();canvas.replaceWith(fresh);canvas=fresh}
   if(!renderer)renderer=software(canvas,mesh);
   let yaw=(kind===1?PI:0)-(stopped?0:.31),tilt=.01,anim=null,drag=false,visible=true,raf=0,then=0,hold=0;
   const pause=stage.querySelector('.motion');
   const flip=stage.querySelector('.flip');
   function sync(){
    pause.setAttribute('aria-label',stopped?'Play rotation':'Pause rotation');pause.title=pause.getAttribute('aria-label');
    pause.innerHTML=stopped?'<svg viewBox="0 0 24 24"><path d="M6 4L19 12 6 20Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 4V20M16 4V20"/></svg>'
   }
   function paint(){
     const ca=cos(yaw),sa=sin(yaw),cb=cos(tilt),sb=sin(tilt);
     const matrix=[ca,-sa*sb,-sa*cb,0,cb,-sb,sa,ca*sb,ca*cb];
     stage.querySelector('.ground').style.transform='scaleX('+(.41+.59*abs(ca))+')';
     renderer.draw(matrix,min(canvas.width/(mesh.scale*420),canvas.height/2.71));
   }
   function run(now){
     raf=0;
     if(!visible||document.hidden||!stage.isConnected)return;
     if(!then)then=now;
     if(now-then>(renderer.quality>1.4?22:39)){
       const dt=min(64,now-then);then=now;
       if(anim){
         let f=clamp((now-anim.time)/anim.duration);
         yaw=anim.from+(anim.to-anim.from)*step(f);
         if(f===1)anim=null;
         paint()
       }else if(!drag&&!stopped&&now>=hold){
         // Linger over the print on each side, pass the profile more quickly.
         yaw+=dt*(.00016+.00088*sin(yaw)**2);
         tilt+=(.018-tilt)*.075;
         paint()
       }
     }
     wake()
   }
   function wake(){if(!raf&&visible&&!document.hidden&&!drag&&(!stopped||anim))raf=requestAnimationFrame(run)}
   function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    if(!width||!height)return;
    let ratio=min(window.devicePixelRatio||1,renderer.quality,(renderer.quality>1.4?1280:900)/max(width,height));
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);paint();wake()
   }
   const ro=new ResizeObserver(resize),obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
   ro.observe(canvas);obs.observe(stage);sync();resize();stage.classList.add("ready");
   const visibility=()=>{then=0;wake()};document.addEventListener('visibilitychange',visibility);
   pause.onclick=()=>{stopped=!stopped;hold=0;anim=null;sync();wake()};
   flip.onclick=()=>{
     const target=(Math.round(yaw/PI)+1)*PI;
     if(matchMedia('(prefers-reduced-motion: reduce)').matches){yaw=target;paint();return}
     anim={time:performance.now(),from:yaw,to:target,duration:920};
     hold=anim.time+3000;wake()
   };
   let ox=0,oy=0;
   canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=true;anim=null;ox=e.clientX;oy=e.clientY;canvas.classList.add('grabbing')};
   canvas.onpointermove=e=>{if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
     yaw+=(e.clientX-ox)*6/canvas.clientWidth;tilt=max(-.11,min(.15,tilt+(e.clientY-oy)*.003));
     ox=e.clientX;oy=e.clientY;paint();
   };
   canvas.onlostpointercapture=()=>{drag=false;hold=performance.now()+2100;canvas.classList.remove('grabbing');wake()};
   canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();anim=null;yaw+=(e.key==='ArrowLeft'?-.32:.32);hold=performance.now()+2800;paint()}else if(e.key===' '){e.preventDefault();pause.click()}};
   return ()=>{cancelAnimationFrame(raf);obs.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',visibility);renderer.destroy()}
 }
 return {mount}
})();
