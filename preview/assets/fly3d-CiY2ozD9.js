import{o as e,r as t}from"./gl-CQ1VO_Pu.js";import{i as n,r,w as i}from"./main-CbabWivI.js";t();var a=Math.PI/180,o=21.4225,s=39.8262,c=`"Readex Pro", "Segoe UI", "Noto Sans Arabic", Tahoma, sans-serif`,l=[{ar:`مكة المكرمة`,en:`Makkah`,lat:21.4225,lon:39.8262,major:!0},{ar:`المدينة المنورة`,en:`Madinah`,lat:24.4672,lon:39.6111,major:!0},{ar:`الرياض`,en:`Riyadh`,lat:24.7136,lon:46.6753,major:!0},{ar:`القدس`,en:`Jerusalem`,lat:31.7683,lon:35.2137,major:!0},{ar:`الخبر`,en:`Khobar`,lat:26.2172,lon:50.1971},{ar:`جدة`,en:`Jeddah`,lat:21.5433,lon:39.1728},{ar:`أبها`,en:`Abha`,lat:18.2164,lon:42.5053},{ar:`دبي`,en:`Dubai`,lat:25.2048,lon:55.2708,major:!0},{ar:`القاهرة`,en:`Cairo`,lat:30.0444,lon:31.2357,major:!0},{ar:`إسطنبول`,en:`Istanbul`,lat:41.0082,lon:28.9784,major:!0},{ar:`بغداد`,en:`Baghdad`,lat:33.3152,lon:44.3661},{ar:`دمشق`,en:`Damascus`,lat:33.5138,lon:36.2765},{ar:`صنعاء`,en:`Sanaa`,lat:15.3694,lon:44.191},{ar:`لندن`,en:`London`,lat:51.5074,lon:-.1278,major:!0},{ar:`طوكيو`,en:`Tokyo`,lat:35.6762,lon:139.6503,major:!0},{ar:`نيويورك`,en:`New York`,lat:40.7128,lon:-74.006,major:!0},{ar:`الهيمالايا`,en:`Himalayas`,lat:27.9881,lon:86.925,major:!0},{ar:`الألب`,en:`Alps`,lat:46.5197,lon:7.9821}];function u(e,t,n,r){let i=1/Math.tan(e/2),a=1/(n-r),o=new Float32Array(16);return o[0]=i/t,o[5]=i,o[10]=(r+n)*a,o[11]=-1,o[14]=2*r*n*a,o}function d(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=Math.hypot(l,u,d)||1;l/=f,u/=f,d/=f;let p=s*d-c*u,m=c*l-o*d,h=o*u-s*l,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=u*h-d*m,v=d*p-l*h,y=l*m-u*p,b=new Float32Array(16);return b[0]=p,b[1]=_,b[2]=l,b[3]=0,b[4]=m,b[5]=v,b[6]=u,b[7]=0,b[8]=h,b[9]=y,b[10]=d,b[11]=0,b[12]=-(p*e+m*t+h*n),b[13]=-(_*e+v*t+y*n),b[14]=-(l*e+u*t+d*n),b[15]=1,b}function f(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[0+i]*t[r*4+0]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n}function p(e,t,n,r,i,a){let o=e[0]*t+e[4]*n+e[8]*r+e[12],s=e[1]*t+e[5]*n+e[9]*r+e[13],c=e[2]*t+e[6]*n+e[10]*r+e[14],l=e[3]*t+e[7]*n+e[11]*r+e[15];if(l<=.001)return{sx:-9999,sy:-9999,depth:99,visible:!1};let u=o/l,d=s/l,f=c/l;return{sx:(u*.5+.5)*i,sy:(.5-d*.5)*a,depth:f,visible:f>=-1&&f<=1&&u>=-1.25&&u<=1.25&&d>=-1.25&&d<=1.25}}function m(e,t,n){let r=(90-e)/180,i=(t-n)*a;return[r*Math.sin(i),r*Math.cos(i)]}function h(e,t,n){let[r,i]=m(e,t,n),[c,l]=m(o,s,n),u=-r,d=-i,f=Math.hypot(u,d)||1,p=u/f,h=d/f,g=-h,_=p,v=c-r,y=l-i;return(Math.atan2(v*g+y*_,v*p+y*h)/a%360+360)%360}var g=`
precision highp float;
attribute vec2 aPos; // unit disc (x, y) in [-1, 1]
uniform mat4 uVP;
uniform float uLon0Rad;
uniform float uRelief;
uniform sampler2D uTerrain;
varying vec2 vPos;
varying vec2 vTexUV;
varying float vElev;

// Map rotated disc pos (x, y) to unrotated AE texture UV (0..1)
vec2 discToTexUV(vec2 p, float lon0) {
  float c = cos(lon0), s = sin(lon0);
  // Exact inverse rotation: sin((lon-lon0)+lon0) = p.x*c + p.y*s, cos((lon-lon0)+lon0) = -p.x*s + p.y*c
  vec2 u = vec2(p.x * c + p.y * s, -p.x * s + p.y * c);
  return vec2(0.5 + u.x * 0.5, 0.5 + u.y * 0.5);
}

// Derive elevation [0..1] from terrain-ae.webp (oceans dark blue -> 0, mountains warm/bright -> high)
float sampleElev(vec2 uv) {
  vec3 c = texture2D(uTerrain, uv).rgb;
  // Ocean mask: blue-dominant pixels stay flat at 0
  float ocean = smoothstep(0.02, 0.14, c.b - max(c.r, c.g) * 0.92);
  float lum = dot(c, vec3(0.38, 0.48, 0.14));
  // High mountains/plateaus have higher luminance & warm brown/tan/white tint
  float landH = clamp((lum - 0.18) * 1.65, 0.0, 1.0);
  return landH * (1.0 - ocean);
}

void main() {
  vPos = aPos;
  vTexUV = discToTexUV(aPos, uLon0Rad);
  float r = length(aPos);
  float edgeFade = 1.0 - smoothstep(0.94, 1.0, r);
  float elev = sampleElev(vTexUV) * edgeFade;
  vElev = elev;
  float z = elev * uRelief;
  gl_Position = uVP * vec4(aPos.x, aPos.y, z, 1.0);
}
`,_=`
precision highp float;
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform sampler2D uTerrain;
uniform float uLon0Rad;
uniform float uRelief;
uniform vec3 uSunDir3D;   // unit vector on sphere (lat, lon) for exact terminator
uniform vec3 uSunWorld;   // 3D position of Sun above flat Gleason disc for hillshade/shadows
uniform vec3 uCamPos;
varying vec2 vPos;
varying vec2 vTexUV;
varying float vElev;

float sampleElevF(vec2 uv) {
  vec3 c = texture2D(uTerrain, uv).rgb;
  float ocean = smoothstep(0.02, 0.14, c.b - max(c.r, c.g) * 0.92);
  float lum = dot(c, vec3(0.38, 0.48, 0.14));
  return clamp((lum - 0.18) * 1.65, 0.0, 1.0) * (1.0 - ocean);
}

void main() {
  float r = length(vPos);
  if (r > 1.0) discard;

  vec3 dayCol = texture2D(uDay, vTexUV).rgb;
  vec3 nightCol = texture2D(uNight, vTexUV).rgb;
  vec3 terrCol = texture2D(uTerrain, vTexUV).rgb;

  // Blend subtle topographic crispness into day satellite texture so mountain relief pops
  vec3 litBase = mix(dayCol, terrCol, 0.22);

  // Exact spherical lat/lon for day/night terminator on the flat Gleason map
  float latRad = (0.5 - r) * 3.14159265;
  float lonRad = atan(vPos.x, vPos.y) + uLon0Rad;
  vec3 ptSphere = vec3(cos(latRad) * cos(lonRad), cos(latRad) * sin(lonRad), sin(latRad));
  float sunCos = dot(ptSphere, uSunDir3D);

  // Sobel gradient on terrain-ae for 3D normal + directional hillshade + cast shadow
  float eps = 1.0 / 768.0;
  float hL = sampleElevF(vTexUV - vec2(eps, 0.0));
  float hR = sampleElevF(vTexUV + vec2(eps, 0.0));
  float hD = sampleElevF(vTexUV - vec2(0.0, eps));
  float hU = sampleElevF(vTexUV + vec2(0.0, eps));
  // Rotate gradient from texture space into world disc space
  float cs = cos(uLon0Rad), sn = sin(uLon0Rad);
  vec2 gTex = vec2(hR - hL, hU - hD) * (uRelief * 34.0);
  vec2 gWorld = vec2(gTex.x * cs - gTex.y * sn, gTex.x * sn + gTex.y * cs);
  vec3 normal = normalize(vec3(-gWorld.x, -gWorld.y, 1.0));

  // Directional sun vector in flat-disc 3D space
  vec3 worldPos = vec3(vPos.x, vPos.y, vElev * uRelief);
  vec3 L = normalize(uSunWorld - worldPos);
  float ndl = max(dot(normal, L), 0.0);

  // Soft cast-shadow march (3 fast steps toward the sun on the heightmap!)
  float shadow = 1.0;
  if (sunCos > -0.05 && vElev > 0.01) {
    vec2 stepDir = normalize(uSunWorld.xy - vPos) * 0.0055;
    vec2 stepUV = vec2(stepDir.x * cs + stepDir.y * sn, -stepDir.x * sn + stepDir.y * cs) * 0.5;
    float s1 = sampleElevF(vTexUV + stepUV);
    float s2 = sampleElevF(vTexUV + stepUV * 2.2);
    float occ = max(s1 - (vElev + 0.06), s2 - (vElev + 0.14));
    shadow = 1.0 - clamp(occ * 3.8, 0.0, 0.52);
  }

  // Day/twilight/night blend
  float dayMix = smoothstep(-0.10, 0.14, sunCos);
  float twi = smoothstep(-0.14, 0.0, sunCos) * (1.0 - smoothstep(0.0, 0.16, sunCos));

  float shade = (0.48 + 0.72 * ndl) * shadow;
  vec3 dayLit = litBase * shade + vec3(0.24, 0.11, 0.04) * twi * 0.85;
  vec3 nightLit = nightCol * 1.15 + litBase * vec3(0.06, 0.09, 0.18) * (0.65 + 0.35 * normal.z);
  vec3 col = mix(nightLit, dayLit, dayMix);

  // Subtle icy rim & atmospheric perspective haze near horizon
  float rim = smoothstep(0.955, 1.0, r);
  col = mix(col, vec3(0.76, 0.84, 0.94), rim * 0.55);
  float camDist = length(uCamPos - worldPos);
  float haze = smoothstep(1.35, 3.2, camDist);
  col = mix(col, vec3(0.07, 0.11, 0.18), haze * 0.42);

  gl_FragColor = vec4(col, 1.0);
}
`,v=class{deps;root;glCv;hudCv;hudCtx;gl=null;prog=null;vbo=null;ibo=null;idxCount=0;texDay=null;texNight=null;texTerr=null;readyCount=0;tx=0;ty=0;pitch=52;yaw=0;dist=.72;relief=.046;offsetMin=0;vx=0;vy=0;flyAnim=null;pointers=new Map;lastPinchDist=0;lastPinchAng=0;lastPinchMid=null;dragBtn=0;raf=0;active=!1;searchInput;searchList;infoPill;pitchSlider;constructor(e){this.deps=e,this.root=document.createElement(`div`),this.root.id=`fly3dOverlay`,this.root.style.cssText=`position:fixed;inset:0;z-index:120;background:radial-gradient(ellipse at 50% 25%,#132038 0%,#060a14 70%,#02040a 100%);display:none;touch-action:none;overflow:hidden;font-family:`+c,this.glCv=document.createElement(`canvas`),this.glCv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`,this.hudCv=document.createElement(`canvas`),this.hudCv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`,this.hudCtx=this.hudCv.getContext(`2d`),this.root.append(this.glCv,this.hudCv),this.buildUI(),document.body.appendChild(this.root),this.initWebGL(),this.bindInput(),window.addEventListener(`resize`,()=>{this.active&&this.resize()})}buildUI(){let e=i(),t=document.createElement(`div`);t.style.cssText=`position:absolute;top:12px;left:12px;right:12px;display:flex;gap:8px;align-items:center;z-index:5;pointer-events:auto`;let n=document.createElement(`button`);n.id=`fly3dClose`,n.type=`button`,n.textContent=e?`✕ Exit 3D`:`✕ خروج`,n.style.cssText=`padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:rgba(10,16,30,0.78);color:#fff;font:700 13px `+c+`;cursor:pointer;backdrop-filter:blur(10px);white-space:nowrap`,n.onclick=()=>this.close();let a=document.createElement(`div`);a.style.cssText=`position:relative;flex:1;max-width:340px`,this.searchInput=document.createElement(`input`),this.searchInput.id=`fly3dSearch`,this.searchInput.type=`search`,this.searchInput.placeholder=e?`Fly to city (Riyadh, Makkah, Jerusalem...)`:`حلّق إلى مدينة (الرياض، مكة، القدس...)`,this.searchInput.style.cssText=`width:100%;box-sizing:border-box;padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:rgba(10,16,30,0.76);color:#fff;font:500 13px `+c+`;outline:none;backdrop-filter:blur(10px)`,this.searchList=document.createElement(`div`),this.searchList.style.cssText=`position:absolute;top:42px;left:0;right:0;background:rgba(10,16,30,0.94);border:1px solid rgba(255,255,255,0.18);border-radius:14px;overflow:hidden;display:none;max-height:220px;overflow-y:auto;backdrop-filter:blur(12px)`,a.append(this.searchInput,this.searchList),this.infoPill=document.createElement(`div`),this.infoPill.style.cssText=`padding:7px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(10,16,30,0.72);color:#e2e8f0;font:600 12px `+c+`;white-space:nowrap;backdrop-filter:blur(8px)`,t.append(n,a,this.infoPill);let o=document.createElement(`div`);o.style.cssText=`position:absolute;bottom:14px;left:12px;right:12px;display:flex;flex-direction:column;gap:8px;align-items:center;z-index:5;pointer-events:none`;let s=document.createElement(`div`);s.style.cssText=`display:flex;gap:6px;flex-wrap:wrap;justify-content:center;pointer-events:auto`;let u=[l[2],l[0],l[3],l[8],l[16]];for(let t of u){let n=document.createElement(`button`);n.type=`button`,n.textContent=e?t.en:t.ar,n.style.cssText=`padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(12,20,38,0.76);color:#f1f5f9;font:600 12px `+c+`;cursor:pointer;backdrop-filter:blur(8px)`,n.onclick=()=>this.flyTo(t.lat,t.lon,.36,46),s.appendChild(n)}let d=document.createElement(`div`);d.style.cssText=`display:flex;gap:10px;align-items:center;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:rgba(10,16,30,0.8);color:#e2e8f0;font:600 12px `+c+`;pointer-events:auto;backdrop-filter:blur(10px)`;let f=document.createElement(`span`);f.textContent=e?`Tilt`:`الميل`,this.pitchSlider=document.createElement(`input`),this.pitchSlider.type=`range`,this.pitchSlider.min=`16`,this.pitchSlider.max=`84`,this.pitchSlider.value=String(this.pitch),this.pitchSlider.style.cssText=`width:110px;accent-color:#38bdf8`,this.pitchSlider.oninput=()=>{this.pitch=+this.pitchSlider.value};let p=document.createElement(`button`);p.type=`button`,p.textContent=e?`World`:`العالم`,p.style.cssText=`padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(56,189,248,0.22);color:#e0f2fe;font:600 12px `+c+`;cursor:pointer`,p.onclick=()=>{this.yaw=0,this.flyTo(24.7,46.7,1.35,58)},d.append(f,this.pitchSlider,p),o.append(s,d),this.root.append(t,o),this.searchInput.addEventListener(`input`,()=>{let t=this.searchInput.value.trim().toLowerCase();if(this.searchList.innerHTML=``,!t){this.searchList.style.display=`none`;return}let n=[];for(let r of l)(r.ar.includes(t)||r.en.toLowerCase().includes(t))&&n.push({label:e?r.en:r.ar,lat:r.lat,lon:r.lon});let i=r()||[];for(let r of i){if(n.length>=8)break;(r.a.includes(t)||r.e.toLowerCase().includes(t))&&n.push({label:e?r.e:r.a,lat:r.l[1],lon:r.l[0]})}if(!n.length)this.searchList.style.display=`none`;else{for(let e of n.slice(0,7)){let t=document.createElement(`div`);t.textContent=e.label,t.style.cssText=`padding:9px 14px;color:#fff;font:600 13px `+c+`;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.08)`,t.onclick=()=>{this.searchInput.value=e.label,this.searchList.style.display=`none`,this.flyTo(e.lat,e.lon,.34,44)},this.searchList.appendChild(t)}this.searchList.style.display=`block`}}),this.searchInput.addEventListener(`keydown`,e=>{e.key===`Enter`&&this.searchList.firstElementChild&&this.searchList.firstElementChild.click()})}initWebGL(){let e=this.glCv.getContext(`webgl`,{antialias:!0,alpha:!1,powerPreference:`high-performance`});if(!e)return;this.gl=e;let t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`fly3d shader error:`,e.getShaderInfoLog(r)),null)},r=t(e.VERTEX_SHADER,g),i=t(e.FRAGMENT_SHADER,_);if(!r||!i)return;let a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){console.error(`fly3d link error:`,e.getProgramInfoLog(a));return}this.prog=a;let o=[];for(let e=0;e<=140;e++)for(let t=0;t<=140;t++){let n=t/140*2-1,r=e/140*2-1,i=n*Math.sqrt(Math.max(0,1-.5*r*r)),a=r*Math.sqrt(Math.max(0,1-.5*n*n));o.push(i,a)}let s=[];for(let e=0;e<140;e++)for(let t=0;t<140;t++){let n=e*141+t,r=n+1,i=n+141,a=i+1;s.push(n,r,a,n,a,i)}this.vbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.bufferData(e.ARRAY_BUFFER,new Float32Array(o),e.STATIC_DRAW),this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(s),e.STATIC_DRAW),this.idxCount=s.length;let c=(t,n)=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([18,28,48,255]));let i=new Image;i.crossOrigin=`anonymous`,i.onload=()=>{e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),this.readyCount++},i.src=t,n===`day`?this.texDay=r:n===`night`?this.texNight=r:this.texTerr=r},l=this.deps.baseUrl;c(l+`earth-ae.webp`,`day`),c(l+`night-ae.webp`,`night`),c(l+`terrain-ae.webp`,`terr`),n(l)}bindInput(){let e=this.glCv;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{if(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.dragBtn=t.button,this.flyAnim=null,this.vx=this.vy=0,this.pointers.size===2){let e=[...this.pointers.values()];this.lastPinchDist=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),this.lastPinchAng=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x),this.lastPinchMid={x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2}}}),e.addEventListener(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1){if(this.dragBtn===2||e.shiftKey)this.yaw=(this.yaw+n*.35+360)%360,this.pitch=Math.max(16,Math.min(84,this.pitch+r*.25)),this.pitchSlider.value=String(Math.round(this.pitch));else{let e=this.dist*1.45/Math.min(innerWidth,innerHeight),t=this.yaw*a,i=Math.cos(t),o=Math.sin(t),s=-(n*i+r*o)*e,c=-(-n*o+r*i)*e;this.tx=Math.max(-.92,Math.min(.92,this.tx+s)),this.ty=Math.max(-.92,Math.min(.92,this.ty+c)),this.vx=s*.65,this.vy=c*.65}}else if(this.pointers.size===2){let e=[...this.pointers.values()],t=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),n=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x),r={x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2};this.lastPinchDist>10&&(this.dist=Math.max(.16,Math.min(2.4,this.dist*(this.lastPinchDist/Math.max(10,t)))));let i=(n-this.lastPinchAng)/a;i>180&&(i-=360),i<-180&&(i+=360),this.yaw=(this.yaw-i+360)%360,this.lastPinchMid&&(this.pitch=Math.max(16,Math.min(84,this.pitch+(r.y-this.lastPinchMid.y)*.28)),this.pitchSlider.value=String(Math.round(this.pitch))),this.lastPinchDist=t,this.lastPinchAng=n,this.lastPinchMid=r}});let t=e=>{this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.lastPinchDist=0,this.lastPinchMid=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{if(e.preventDefault(),this.flyAnim=null,e.shiftKey)this.pitch=Math.max(16,Math.min(84,this.pitch+e.deltaY*.08)),this.pitchSlider.value=String(Math.round(this.pitch));else{let t=1.0014**e.deltaY;this.dist=Math.max(.16,Math.min(2.4,this.dist*t))}},{passive:!1})}resize(){let e=Math.min(devicePixelRatio||1,2),t=Math.max(1,Math.round(innerWidth*e)),n=Math.max(1,Math.round(innerHeight*e));(this.glCv.width!==t||this.glCv.height!==n)&&(this.glCv.width=t,this.glCv.height=n,this.hudCv.width=t,this.hudCv.height=n),this.gl?.viewport(0,0,t,n)}flyTo(e,t,n=.42,r=56,i=950){let[a,o]=m(e,t,this.deps.lon0());i<=0?(this.tx=a,this.ty=o,this.dist=n,this.pitch=r,this.pitchSlider.value=String(Math.round(r)),this.flyAnim=null):this.flyAnim={t0:performance.now(),dur:i,x0:this.tx,y0:this.ty,d0:this.dist,p0:this.pitch,x1:a,y1:o,d1:n,p1:r}}open(e){if(this.active=!0,this.root.style.display=`block`,this.resize(),this.offsetMin=e?.offsetMin??0,e?.yaw!==void 0&&(this.yaw=e.yaw),e?.pitch!==void 0&&(this.pitch=Math.max(16,Math.min(84,e.pitch)),this.pitchSlider.value=String(Math.round(this.pitch))),e?.dist!==void 0&&(this.dist=Math.max(.16,Math.min(2.4,e.dist))),e?.lat!==void 0&&e?.lon!==void 0)this.flyTo(e.lat,e.lon,this.dist,this.pitch,0);else if(e?.dist===void 0){let e=this.deps.loc();this.flyTo(e.lat,e.lon,.52,54,650)}let t=()=>{this.active&&(this.renderFrame(),this.raf=requestAnimationFrame(t))};cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(t)}close(){this.active=!1,cancelAnimationFrame(this.raf),this.root.style.display=`none`}buildVP(e){let t=this.pitch*a,n=this.yaw*a,r=Math.cos(t)*this.dist,i=this.tx+Math.sin(n)*r,o=this.ty+Math.cos(n)*r,s=Math.sin(t)*this.dist;return f(u(42*a,e,.015,12),d(i,o,s,this.tx,this.ty,0,0,0,1))}renderFrame(){let t=performance.now();if(this.flyAnim){let e=this.flyAnim,n=Math.min(1,(t-e.t0)/e.dur),r=1-(1-n)**3;this.tx=e.x0+(e.x1-e.x0)*r,this.ty=e.y0+(e.y1-e.y0)*r,this.dist=e.d0+(e.d1-e.d0)*r,this.pitch=e.p0+(e.p1-e.p0)*r,this.pitchSlider.value=String(Math.round(this.pitch)),n>=1&&(this.flyAnim=null)}else this.pointers.size===0&&(Math.abs(this.vx)>1e-5||Math.abs(this.vy)>1e-5)&&(this.tx=Math.max(-.92,Math.min(.92,this.tx+this.vx)),this.ty=Math.max(-.92,Math.min(.92,this.ty+this.vy)),this.vx*=.88,this.vy*=.88);let n=new Date(this.deps.now().getTime()+this.offsetMin*6e4),{sun:r,moon:i}=e(n),o=this.deps.lon0(),s=this.glCv.width/Math.max(1,this.glCv.height),c=this.buildVP(s),l=this.pitch*a,u=this.yaw*a,d=Math.cos(l)*this.dist,f=this.tx+Math.sin(u)*d,p=this.ty+Math.cos(u)*d,h=Math.sin(l)*this.dist,g=String(n.getHours()).padStart(2,`0`),_=String(n.getMinutes()).padStart(2,`0`);this.infoPill.textContent=`3D · ${g}:${_}`;let v=this.gl;if(v&&this.prog&&this.vbo&&this.ibo){v.clearColor(.02,.04,.09,1),v.clear(v.COLOR_BUFFER_BIT|v.DEPTH_BUFFER_BIT),v.enable(v.DEPTH_TEST),v.useProgram(this.prog);let e=v.getAttribLocation(this.prog,`aPos`);v.bindBuffer(v.ARRAY_BUFFER,this.vbo),v.enableVertexAttribArray(e),v.vertexAttribPointer(e,2,v.FLOAT,!1,0,0),v.bindBuffer(v.ELEMENT_ARRAY_BUFFER,this.ibo),v.uniformMatrix4fv(v.getUniformLocation(this.prog,`uVP`),!1,c),v.uniform1f(v.getUniformLocation(this.prog,`uLon0Rad`),o*a);let t=Math.min(.034,.018+(1.3-Math.min(1.3,this.dist))*.014);v.uniform1f(v.getUniformLocation(this.prog,`uRelief`),t);let n=r.dec*a,i=r.lon*a;v.uniform3f(v.getUniformLocation(this.prog,`uSunDir3D`),Math.cos(n)*Math.cos(i),Math.cos(n)*Math.sin(i),Math.sin(n));let[s,l]=m(r.dec,r.lon,o);v.uniform3f(v.getUniformLocation(this.prog,`uSunWorld`),s,l,.28),v.uniform3f(v.getUniformLocation(this.prog,`uCamPos`),f,p,h),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.texDay),v.uniform1i(v.getUniformLocation(this.prog,`uDay`),0),v.activeTexture(v.TEXTURE1),v.bindTexture(v.TEXTURE_2D,this.texNight),v.uniform1i(v.getUniformLocation(this.prog,`uNight`),1),v.activeTexture(v.TEXTURE2),v.bindTexture(v.TEXTURE_2D,this.texTerr),v.uniform1i(v.getUniformLocation(this.prog,`uTerrain`),2),v.drawElements(v.TRIANGLES,this.idxCount,v.UNSIGNED_SHORT,0)}this.drawOverlay(c,o,{lat:r.dec,lon:r.lon},{lat:i.dec,lon:i.lon})}drawOverlay(e,t,n,a){let u=this.hudCtx,d=this.hudCv.width,f=this.hudCv.height,g=Math.min(devicePixelRatio||1,2);u.clearRect(0,0,d,f);let _=i(),v=this.deps.loc(),[y,b]=m(v.lat,v.lon,t),[x,S]=m(o,s,t);u.save(),u.beginPath();let C=!1;for(let t=0;t<=28;t++){let n=t/28,r=p(e,y+(x-y)*n,b+(S-b)*n,.014+Math.sin(n*Math.PI)*.022,d,f);r.visible&&(C?u.lineTo(r.sx,r.sy):(u.moveTo(r.sx,r.sy),C=!0))}u.strokeStyle=`#34d399`,u.lineWidth=2.4*g,u.shadowColor=`rgba(16,185,129,0.75)`,u.shadowBlur=8*g,u.stroke();let w=p(e,(y+x)*.5,(b+S)*.5,.038,d,f);if(w.visible&&w.sx>30&&w.sx<d-30&&w.sy>50&&w.sy<f-80){let e=h(v.lat,v.lon,t),n=(_?`Qibla `:`القبلة `)+this.deps.num(e.toFixed(1))+`°`;u.shadowBlur=0,u.font=`700 ${11*g}px ${c}`;let r=u.measureText(n).width+16*g,i=22*g;u.fillStyle=`rgba(6,78,59,0.88)`,u.strokeStyle=`#34d399`,u.lineWidth=1.2*g,u.beginPath(),u.roundRect(w.sx-r/2,w.sy-i/2,r,i,999),u.fill(),u.stroke(),u.fillStyle=`#ecfdf5`,u.textAlign=`center`,u.textBaseline=`middle`,u.fillText(n,w.sx,w.sy+.5*g)}u.restore();let T=(n,r,i,a,o)=>{let[s,c]=m(n,r,t),l=p(e,s,c,.008,d,f),h=p(e,s,c,i,d,f);if(!h.visible)return;u.save(),l.visible&&(u.beginPath(),u.setLineDash([4*g,4*g]),u.moveTo(l.sx,l.sy),u.lineTo(h.sx,h.sy),u.strokeStyle=o,u.lineWidth=1.2*g,u.stroke(),u.setLineDash([]));let _=8.5*g,v=u.createRadialGradient(h.sx,h.sy,1,h.sx,h.sy,_*2.5);v.addColorStop(0,a),v.addColorStop(.38,o),v.addColorStop(1,`rgba(0,0,0,0)`),u.fillStyle=v,u.beginPath(),u.arc(h.sx,h.sy,_*2.5,0,Math.PI*2),u.fill(),u.fillStyle=a,u.beginPath(),u.arc(h.sx,h.sy,_*.85,0,Math.PI*2),u.fill(),u.restore()};T(n.lat,n.lon,.24,`#fef08a`,`rgba(250,204,21,0.55)`),T(a.lat,a.lon,.19,`#f8fafc`,`rgba(186,230,253,0.45)`);let E=[],D=(n,r,i,a,o,s,l)=>{let[h,_]=m(r,i,t),v=p(e,h,_,a,d,f);if(!v.visible||v.sx<24||v.sx>d-24||v.sy<54||v.sy>f-94)return;u.font=`700 ${o}px ${c}`;let y=u.measureText(n).width+10*g,b=o+6*g,x=v.sx-y/2,S=v.sy-b-4*g;for(let e of E)if(x<e.x+e.w&&x+y>e.x&&S<e.y+e.h&&S+b>e.y)return;E.push({x,y:S,w:y,h:b}),u.save(),l&&(u.fillStyle=l,u.beginPath(),u.arc(v.sx,v.sy,3.2*g,0,Math.PI*2),u.fill()),u.textAlign=`center`,u.textBaseline=`bottom`,u.lineWidth=3.2*g,u.strokeStyle=`rgba(2,6,23,0.88)`,u.strokeText(n,v.sx,v.sy-4*g),u.fillStyle=s,u.fillText(n,v.sx,v.sy-4*g),u.restore()},O=r();if(O&&this.dist<=.65)for(let e of O)e.i===`PSE`?D(_?e.e:e.a,32.05,35.35,.024,11.5*g,`#fde68a`):e.i===`ISR`&&D(_?e.e:e.a,30.8,34.75,.022,10.5*g,`#fca5a5`);for(let e of l)!e.major&&this.dist>.85||D(_?e.en:e.ar,e.lat,e.lon,.025,11.5*g,`#ffffff`,`#38bdf8`);if(O){let e=this.dist>1.1?140:this.dist>.55?35:4;for(let t of O)t.i!==`PSE`&&t.i!==`ISR`&&(t.s<e||D(_?t.e:t.a,t.l[1],t.l[0],.02,10*g,`#cbd5e1`))}}},y=null;function b(e,t){y||=new v(e),y.open(t)}export{b as openFly3D};