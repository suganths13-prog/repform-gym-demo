// Original parametric garment models. Axes: right, down, towards the viewer.
const ZensoStudio=(()=>{
 const {sin,cos,abs,exp,PI,sqrt,max,min}=Math, tau=PI*2;
 const clamp=t=>min(1,max(0,t)),soft=t=>clamp(t)**2*(3-2*clamp(t));
 const pulse=x=>exp(-x*x), step=(t,a,b)=>soft((t-a)/(b-a));
 function curve(t,k){
   let a=min(k.length-2,Math.floor(t*(k.length-1))),u=t*(k.length-1)-a;
   let x=k[a],y=k[a+1],m=(y-k[max(a-1,0)])*.5,n=(k[min(k.length-1,a+2)]-x)*.5;
   return x+u*(m+u*(3*(y-x)-2*m-n+u*(2*(x-y)+m+n)));
 }
 function cloth(kind){
   const canvas=document.createElement('canvas'); canvas.width=2048; canvas.height=1024;
   const g=canvas.getContext('2d'),red=kind===0,tee=kind===1;
   function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
   function line(x1,y1,x2,y2,w,c){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
   function ellipse(x,y,r,s,c){g.beginPath();g.ellipse(x,y,r,s,0,0,tau);g.fillStyle=c;g.fill()}
   function word(s,x,y,size,c){g.font='italic 900 '+size+'px Arial,sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(s,x,y)}
   rect(0,0,2048,1024,red?'#bd1429':tee?'#28282a':'#edf1f5');
   if(red){
     // Piped yoke, panel seams and pocket tape.
     for(const x of [512,1536])for(const side of [-1,1]){
       g.save();g.translate(x,0);g.scale(side,1);
       for(const [dx,w,c] of [[1,10,'#880c18'],[0,7,'#fff8e9']]){
        g.beginPath();g.moveTo(283+dx,0);g.bezierCurveTo(454+dx,180,355+dx,354,283+dx,516);g.bezierCurveTo(236+dx,624,233+dx,726,228+dx,966);g.lineWidth=w;g.strokeStyle=c;g.stroke()
       }
       if(x===512){
        line(200,660,154,880,17,'#730b18');line(201,662,155,881,9,'#a71320');line(197,662,151,881,2,'#ed5862');
        line(202,660,195,690,6,'#332326');
       }
       g.restore()
     }
     rect(497,0,30,1024,'#890c1b');rect(503,0,18,1024,'#3a151c');
     for(let y=0;y<1024;y+=6){rect(508,y,5,3,'#999295');rect(512,y+3,5,3,'#685960')}
     rect(498,0,2,1024,'#ee4441');rect(524,0,2,1024,'#f04d47');
     g.save();g.translate(664,326);g.scale(.83,1);word('Z',0,0,79,'#fff8eb');line(-47,-22,-9,-22,6,'#fff8eb');line(-32,-10,-14,-10,3,'#fff8eb');g.restore();
     g.save();g.translate(1536,362);g.scale(.91,1);word('ZENSO',0,0,120,'#fff9ed');word('M O T O R S P O R T',5,46,26,'#ffe7ce');g.restore();
   } else if(tee){
     word('ZENSO',660,336,32,'#f1dbc1');
     const ink='#f0dbb7';ellipse(1630,350,124,142,'#d64538');
     g.save();g.translate(1536,432);g.scale(.84,1);
     for(let l=0;l<38;l++){
       g.beginPath();
       for(let x=-308;x<=308;x+=3){
         const k=l/38, y=67+l*7.1+sin(x*.020+l*.12)*27+sin(x*.034+l*.16)*7-225*pulse((x+90-118*k)/(105-18*k))*(1-k)+13*cos(x*.007-l*.36);
         g.lineTo(x,y)
       }
       g.strokeStyle=ink;g.lineWidth=l%6===0?6:2.3;g.stroke()
     }
     for(let j=0;j<55;j++){let a=j*.16;ellipse(-153+sin(j*492)*85+65*cos(a),-99+sin(13*j)*45+cos(a)*38,2+j%4,2+j%4,ink)}
     word('Z E N S O',0,421,37,ink);g.restore()
   } else{
     for(let x=0;x<2048;x+=32){rect(x,0,13,1024,'#91b3d1');rect(x+16,0,2,1024,'#adc7dc')}
     rect(486,0,52,1024,'#d8e4ed');rect(491,0,41,1024,'#f3f4ef');rect(503,0,12,1024,'#a2bfd7');
     for(let y=126;y<1020;y+=135){ellipse(515,y+3,10,12,'#557799');ellipse(512,y,9,10,'white');ellipse(511,y-2,2,2,'#667788');ellipse(513,y+2,2,2,'#667788')}
   }
   return canvas
 }
 function make(kind){
   const red=kind===0,tee=kind===1,shirt=kind===2;
   const verts=[],indices=[],base=red?[.74,.079,.16]:tee?[.156,.156,.167]:[.88,.93,.96];
   // Each grid carries analytic UVs, local occlusion and smoothly varying normals.
   function grid(n,m,fn,flip=1,loop=false){
     const start=verts.length/11,rows=[];
     for(let j=0;j<=m;j++){const row=[];for(let i=0;i<=n;i++)row.push(fn(i/n,j/m));rows.push(row)}
     for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
       const p=rows[j][i],a=rows[j][i===0?(loop?n-1:0):i-1],b=rows[j][i===n?(loop?1:n):i+1],c=rows[max(0,j-1)][i],d=rows[min(m,j+1)][i];
       const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=d[0]-c[0],v=d[1]-c[1],w=d[2]-c[2];
       let nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,L=flip/(sqrt(nx*nx+ny*ny+nz*nz)||1);
       let rgb=p[3]||base,ao=p[4]??1;
       verts.push(p[0],p[1]-1,p[2],nx*L,ny*L,nz*L,rgb[0]*ao,rgb[1]*ao,rgb[2]*ao,p[5]??-1,p[6]??0);
       if(i<n&&j<m){let k=start+j*(n+1)+i;indices.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}
     }
   }
   const white=[.99,.96,.89],dark=red?[.2,.024,.039]:tee?[.07,.07,.075]:[.36,.48,.62],unit=[1,1,1];
   function body(a,t){
     const s=sin(a),c=cos(a),side=abs(s),front=max(0,c),q=min(1,t/.117),y=1.96*t;
     const neck=.128*(tee?1.3:1)*front**3;
     let width=(tee?.81:.736)-.441*(1-q)**2-(tee?.06:0)*(1-q);
     let depth=.245+.124*step(t,.02,.26)-.046*step(t,.39,.76);
     const under=pulse((t-.32)/.15)*side**4;
     width+=.046*pulse((t-.29)/.18)-.042*pulse((t-.65)/.21)+.021*pulse((t-.92)/.1);
     if(red)width-=.075*step(t,.91,.961);
     let f=(.015*sin(a*11+t*3)+.009*cos(a*19-t*4)+.017*sin(7*a-t*3.5)+.006*sin(26*a+6*t))*(.55+.48*t);
     f+=.023*sin(19*t+6*s+sin(4*a))*pulse((t-.71)/.27);
     for(let i=0;i<3;i++){
       const l=(t-.53-.19*i+.105*side+sin(a*4+i*5)*.025);
       f+=(.021*pulse(l/.044)-.014*pulse((l-.042)/.022))*(.23+.77*side);
     }
     f+=under*.025*sin(34*t+7*c);
     if(red)f+=pulse((t-.91)/.068)*(.021*sin(31*a+8*t)+.013*cos(45*a-t*8))-.041*step(t,.91,.96);
     f*=step(t,0,.17)*(red?1-.82*step(t,.93,.97):1)*(tee?1:.38+.62*step(side,0,.43));
     let z=(depth+f)*c;
     if(red)z+=.012*pulse(s/.047)*front;
     let py=y+neck*(1-step(t,0,.24))+.032*side**2+.013*sin(4*a+.5)*t;
     if(shirt)py+=.096*c*c*step(t,.86,1);
     return [(width+f)*s,py,z,unit,(1-.49*under)*(1-.25*pulse((t-.955)/.009))*(1-.26*pulse((t-.06)/.05)),(a+PI*.5)/tau,t]
   }
   grid(144,92,(u,t)=>body(u*tau-PI*.5,t),1,true);
   // Hollow neckline and a ribbed collar with a second inner face.
   const neckR=tee?.309:.295;
   if(!shirt){
     function neck(a,t,inset=0){
       const s=sin(a),c=cos(a),d=max(0,c)**3,r=neckR+.012+.01*cos(t*PI)+.002*sin(88*a)-inset;
       const h=tee?.046:.19;
       return [s*r,.132*(tee?1.24:1)*d-h*(1-t)+.037*t+.017*s*s,(.25+.009*cos(t*PI)-inset)*c,red&&abs(s)<.062&&c>0?dark:base,(.9+.075*sin(a*87))*(1-.32*pulse((t-.9)/.049))]
     }
     grid(180,12,(u,t)=>neck(tau*u,t),1,true);
     grid(96,6,(u,t)=>{let p=neck(u*tau,t,.015);p[3]=dark;return p},-1,true);
     grid(96,2,(u,t)=>neck(u*tau,0,t*.016),1,true)
   } else {
     grid(86,8,(u,t)=>{let a=(u-.5)*5.85+PI;return [.31*sin(a),-.116+.23*t+.1*cos(a),.257*cos(a),unit,1,u,.1+t*.08]});
     for(const side of [-1,1])grid(20,16,(u,t)=>{let x=.038+u*(.288+.084*t)+t*.137*(1-u);return [side*x,.025+.024*u+t*(.38-.286*u),.292+.129*t-.14*u*u,unit,1-.18*u,u*.121,t*.15]},side)
   }
   // Sleeve caps sweep naturally down towards the cuff and bend at the elbow.
   function sleeve(side,a,t){
     let c=cos(a),s=sin(a),end=tee?.825:shirt?1.53:1.926;
     const cap=sqrt(max(0,1-(max(0,1-t/.147))**2));
     let r=curve(t,tee?[.265,.265,.27,.264]:[.238,.225,.213,.199,.203,.187,.174,.172,.132])*max(.006,cap);
     let elbow=tee?0:pulse((t-.605)/.13);
     let folds=.012*sin(7*a+5*t)+.009*sin(11*a-7*t)+.006*sin(16*a+4*t);
     folds+=(.023*elbow+.017*step(t,.67,.91))*sin(50*t+sin(a*3+6*t)*1.2+2*cos(a)+1.6*sin(19*t+a))+.009*sin(34*t+3*c+sin(2*a))*step(t,.23,.52);
     if(!tee)folds*=1-.91*step(t,.9,.96);
     r+=folds*(tee?.46:shirt?.57:.76)*step(t,.045,.21);
     let center=tee?.689+.35*t:.633+.391*t+.081*sin(t*PI);
     const off=.07+.052*sin(a*2+side);
     let x=side*(center+r*s),y=.115+(tee?.131:.083)*(1-step(t,0,.33))+end*t-(tee?.49:.17)*r*s,z=-.011+off*t+.17*step(t,.49,1)+r*c*(tee?1:1.15);
     let ao=(1-.58*max(0,-s)**2)*(1-.26*pulse((t-(tee?.945:.92))/.009));
     if(shirt)return [x,y,z,unit,ao,.04+a/tau*.37,t];
     return [x,y,z,base,ao]
   }
   for(const side of [-1,1]){
     grid(72,tee?38:88,(u,t)=>sleeve(side,tau*u,t),side,true);
     if(red){
       grid(5,88,(u,v)=>{let a=.81+.078*(u-.5)+.041*sin(v*6.2),p=sleeve(side,a,.036+.874*v);p[0]+=side*.0017;p[2]+=.002;p[3]=white;return p},side);
     }
     grid(72,5,(u,v)=>{let p=sleeve(side,tau*u,1),q=sleeve(side,tau*u+.5*PI*2,1);for(let i=0;i<3;i++)p[i]+=.5*(q[i]-p[i])*v;p[3]=dark;p[4]=1-v*.8;return p},side,true)
   }
   // Inside hem and opening.
   grid(100,4,(u,v)=>{let p=body(tau*u,1);p[0]*=1-.965*v;p[2]*=1-.965*v;p[3]=dark;p[4]=1-v*.81;return p},1,true);
   if(red){
     grid(8,14,(u,t)=>[(u-.5)*.045,-.028+t*.147,.277+.046*t,[.46,.415,.385],u<.2||u>.8?1.7:.6]);
     grid(18,12,(u,v)=>[.036*sin(u*tau)*sin(v*PI),-.03-.036*cos(v*PI),.281+.027*cos(u*tau)*sin(v*PI),[.32,.315,.32]],1,true);
   }
   return {v:new Float32Array(verts),i:new Uint16Array(indices),texture:cloth(kind)}
 }
 const vertex=`
 attribute vec3 p,n,clr;
 attribute vec2 uv;
 uniform mat3 turn;
 uniform vec2 frame;
 varying vec3 normal,base;
 varying vec2 tex;
 void main(){
   vec3 q=turn*p;normal=turn*n;base=clr;tex=uv;
   gl_Position=vec4(q.xy*frame,-q.z*.22,1.-q.z*.093);
 }`;
 const fragment=`
 precision highp float;
 varying vec3 normal,base;
 varying vec2 tex;
 uniform sampler2D fabric;
 void main(){
   vec3 N=normalize(normal);
   vec3 col=base*(tex.x<-.5?vec3(1.):texture2D(fabric,tex).rgb);
   float diff=max(0.,dot(N,vec3(-.55,-.62,.56)));
   float rim=max(0.,dot(N,vec3(.84,-.18,-.52)));
   float satin=pow(max(0.,dot(N,vec3(-.32,-.32,.89))),18.);
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec3 rgb=col*(.58+.62*diff+.23*rim+.10*N.z)+vec3(.12*satin+.32*rim*rim+(grain-.5)*.039);
   gl_FragColor=vec4(rgb,1.);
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
   for(const [key,size,start] of [['p',3,0],['n',3,3],['clr',3,6],['uv',2,9]]){
     const k=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,size,gl.FLOAT,false,44,start*4)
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
   const pts=new Float32Array(V.length/11*8);
   let zbuf,img;
   return {quality:1.24,draw(M,sc){
    const w=canvas.width,h=canvas.height;
    if(!img||img.width!==w||img.height!==h){img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h)}
    const dst=img.data;dst.fill(0);zbuf.fill(-10);
    for(let j=0,k=0;j<V.length;j+=11,k+=8){
      const x=V[j],y=V[j+1],z=V[j+2],a=V[j+3],b=V[j+4],c=V[j+5];
      const depth=x*M[2]+y*M[5]+z*M[8],scale=sc/(1-depth*.093);
      pts[k]=w*.5+scale*(x*M[0]+y*M[3]+z*M[6]);pts[k+1]=h*.5+scale*(x*M[1]+y*M[4]+z*M[7]);pts[k+2]=depth;
      const nx=a*M[0]+b*M[3]+c*M[6],ny=a*M[1]+b*M[4]+c*M[7],nz=a*M[2]+b*M[5]+c*M[8];
      const rim=max(0,.84*nx-.18*ny-.52*nz),lum=.58+.62*max(0,-.55*nx-.62*ny+.56*nz)+.23*rim+.1*nz;
      const spec=.12*max(0,-.32*nx-.32*ny+.89*nz)**18+.32*rim*rim;
      for(let d=0;d<3;d++)pts[k+3+d]=V[j+6+d]*lum;
      pts[k+6]=V[j+9];pts[k+7]=V[j+10];
      // Gloss is added to light and dark cloth alike.
      for(let d=0;d<3;d++)pts[k+3+d]+=spec*(V[j+9]<-.5?1:.55)
    }
    for(let j=0;j<I.length;j+=3){
      const a=I[j]*8,b=I[j+1]*8,c=I[j+2]*8,x=pts[a],y=pts[a+1],u=pts[b]-x,v=pts[b+1]-y,r=pts[c]-x,s=pts[c+1]-y,det=u*s-v*r;
      if(abs(det)<.00001)continue;
      const l=max(0,Math.ceil(x+min(0,u,r))),right=min(w-1,Math.floor(x+max(0,u,r))),top=max(0,Math.ceil(y+min(0,v,s))),end=min(h-1,Math.floor(y+max(0,v,s)));
      for(let Y=top;Y<=end;Y++)for(let X=l;X<=right;X++){
        const B=((X-x)*s-(Y-y)*r)/det,C=(u*(Y-y)-v*(X-x))/det,A=1-B-C;
        if(B<-.0001||C<-.0001||A<-.0001)continue;
        const index=Y*w+X,z=A*pts[a+2]+B*pts[b+2]+C*pts[c+2];
        if(z<=zbuf[index])continue;zbuf[index]=z;
        const t=pts[a+6]<-.5?-1:4*((2047*(A*pts[a+6]+B*pts[b+6]+C*pts[c+6])|0)+2048*(1023*(A*pts[a+7]+B*pts[b+7]+C*pts[c+7])|0));
        for(let d=0;d<3;d++)dst[index*4+d]=(t<0?255:T[t+d])*(A*pts[a+3+d]+B*pts[b+3+d]+C*pts[c+3+d]);
        dst[index*4+3]=255
      }
    }
    ctx.putImageData(img,0,0)
   },destroy(){}}
 }
 const cache=new Map();
 let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function mount(stage,kind){
   if(!cache.has(kind))cache.set(kind,make(kind));
   const mesh=cache.get(kind);
   let canvas=stage.querySelector('canvas'),renderer;
   try{renderer=web(canvas,mesh)}catch{const fresh=canvas.cloneNode();canvas.replaceWith(fresh);canvas=fresh}
   if(!renderer)renderer=software(canvas,mesh);
   let yaw=(kind===1?PI:0)-.43,tilt=.1,start=0,drag=false,visible=true,raf=0,then=0,hold=0;
   const pause=stage.querySelector('.motion');
   function sync(){
    pause.setAttribute('aria-label',stopped?'Play rotation':'Pause rotation');pause.title=pause.getAttribute('aria-label');
    pause.innerHTML=stopped?'<svg viewBox="0 0 24 24"><path d="M6 4L19 12 6 20Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 4V20M16 4V20"/></svg>'
   }
   function paint(){
     const ca=cos(yaw),sa=sin(yaw),cb=cos(tilt),sb=sin(tilt);
     const matrix=[ca,-sa*sb,-sa*cb,0,cb,-sb,sa,ca*sb,ca*cb];
     stage.querySelector('.ground').style.transform='scaleX('+(.41+.59*abs(ca))+')';
     renderer.draw(matrix,min(canvas.width/2.93,canvas.height/2.73)*(kind===1?1.025:1));
   }
   function run(now){
     raf=0;
     if(!visible||document.hidden||!stage.isConnected)return;
     if(!then)then=now;
     if(now-then>(renderer.quality>1.4?22:39)){
       const dt=min(65,now-then);then=now;
       if(!drag&&!stopped&&now>=hold){
         start+=dt;const t=start/1000;
         yaw+=dt*(.00021+.00051*step(t,1,3))*(.34+.93*sin(yaw)**2);
         tilt+=.045*(.11+.04*sin(t*.8)-tilt);
         paint()
       }
     }
     if(!stopped&&!drag)wake()
   }
   function wake(){if(!raf&&visible&&!document.hidden&&!drag&&!stopped)raf=requestAnimationFrame(run)}
   function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    if(!width||!height)return;
    let ratio=min(window.devicePixelRatio||1,renderer.quality,(renderer.quality>1.4?1280:900)/max(width,height));
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);paint();wake()
   }
   const ro=new ResizeObserver(resize),obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
   ro.observe(canvas);obs.observe(stage);sync();resize();
   const visibility=()=>{then=0;wake()};document.addEventListener('visibilitychange',visibility);
   pause.onclick=()=>{stopped=!stopped;hold=0;sync();wake()};
   let ox=0,oy=0;
   canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=true;ox=e.clientX;oy=e.clientY;canvas.classList.add('grabbing')};
   canvas.onpointermove=e=>{if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
     yaw+=(e.clientX-ox)*6/canvas.clientWidth;tilt=max(-.28,min(.45,tilt+(e.clientY-oy)*.003));
     ox=e.clientX;oy=e.clientY;paint();
   };
   canvas.onlostpointercapture=()=>{drag=false;hold=performance.now()+2100;canvas.classList.remove('grabbing');wake()};
   canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();yaw+=(e.key==='ArrowLeft'?-.32:.32);hold=performance.now()+2800;paint()}else if(e.key===' '){e.preventDefault();pause.click()}};
   return ()=>{cancelAnimationFrame(raf);obs.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',visibility);renderer.destroy()}
 }
 return {mount}
})();
