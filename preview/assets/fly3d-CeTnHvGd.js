import{o as e,r as t}from"./gl-BpC_IWG6.js";import{A as n,C as r,D as i,E as a,M as o,N as s,O as c,P as l,S as u,_ as d,j as f,k as p,v as m}from"./main-_v56whJ4.js";t();function h(){let e=window.Capacitor;if(!e?.isNativePlatform?.())return null;let t=e.Plugins?.ARMap;return t&&typeof t.startARSession==`function`?t:null}async function g(){let e=h();if(e)try{if((await e.isSupported())?.supported)return`native-ios`}catch{}let t=navigator.xr;if(t&&typeof t.isSessionSupported==`function`)try{if(await t.isSessionSupported(`immersive-ar`))return`webxr`}catch{}return`unsupported`}async function _(e){let t=h();if(!t)return{ok:!1,reason:`native-unavailable`};try{let n=await t.startARSession(e);return{ok:!!n?.started,reason:n?.reason}}catch(e){return{ok:!1,reason:String(e?.message||e)}}}async function v(e,t,n,r){let i=navigator.xr;if(!i)throw Error(`WebXR unavailable`);await e.makeXRCompatible?.();let a=await i.requestSession(`immersive-ar`,{requiredFeatures:[`hit-test`],optionalFeatures:[`dom-overlay`],domOverlay:{root:t}}),o=window.XRWebGLLayer;a.updateRenderState({baseLayer:new o(a,e)});let s=await a.requestReferenceSpace(`local`),c=await a.requestReferenceSpace(`viewer`),l=await a.requestHitTestSource({space:c}),u=null,d=null;a.addEventListener(`select`,()=>{d&&(u=new Float32Array(d))}),a.addEventListener(`end`,()=>r());let f=(t,r)=>{a.requestAnimationFrame(f);let i=r.getViewerPose(s);if(!i)return;if(!u&&l){let e=r.getHitTestResults(l);if(e.length>0){let t=e[0].getPose(s);t&&(d=new Float32Array(t.transform.matrix))}}let o=a.renderState.baseLayer;e.bindFramebuffer(e.FRAMEBUFFER,o.framebuffer),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);for(let t of i.views){let r=o.getViewport(t);e.viewport(r.x,r.y,r.width,r.height),n(new Float32Array(t.transform.inverse.matrix),new Float32Array(t.projectionMatrix),u||d,!!u)}};return a.requestAnimationFrame(f),{async stop(){try{await a.end()}catch{}}}}var y=Math.PI/180,b=21.4225,x=39.8262,S=1.85,C=`'Readex Pro','Noto Sans Arabic',system-ui,sans-serif`,ee=e=>((280.46061837+360.98564736629*(e.getTime()/864e5-10957.5))%360+360)%360,w=[{ar:`مكة المكرمة`,en:`Makkah`,lat:21.4225,lon:39.8262,major:!0},{ar:`المدينة المنورة`,en:`Madinah`,lat:24.4672,lon:39.6111,major:!0},{ar:`الرياض`,en:`Riyadh`,lat:24.7136,lon:46.6753,major:!0},{ar:`القدس`,en:`Jerusalem`,lat:31.7683,lon:35.2137,major:!0},{ar:`جدة`,en:`Jeddah`,lat:21.4858,lon:39.1925},{ar:`الخبر`,en:`Khobar`,lat:26.2172,lon:50.1971},{ar:`دبي`,en:`Dubai`,lat:25.2048,lon:55.2708},{ar:`الدوحة`,en:`Doha`,lat:25.2854,lon:51.531},{ar:`القاهرة`,en:`Cairo`,lat:30.0444,lon:31.2357,major:!0},{ar:`إسطنبول`,en:`Istanbul`,lat:41.0082,lon:28.9784,major:!0},{ar:`بغداد`,en:`Baghdad`,lat:33.3152,lon:44.3661},{ar:`دمشق`,en:`Damascus`,lat:33.5138,lon:36.2765},{ar:`لندن`,en:`London`,lat:51.5074,lon:-.1278,major:!0},{ar:`باريس`,en:`Paris`,lat:48.8566,lon:2.3522},{ar:`نيويورك`,en:`New York`,lat:40.7128,lon:-74.006,major:!0},{ar:`طوكيو`,en:`Tokyo`,lat:35.6762,lon:139.6503,major:!0},{ar:`الهيمالايا`,en:`Himalayas`,lat:28,lon:86.9,major:!0},{ar:`كوالالمبور`,en:`Kuala Lumpur`,lat:3.139,lon:101.6869},{ar:`جاكرتا`,en:`Jakarta`,lat:-6.2088,lon:106.8456}];function T(e,t,n,r){let i=1/Math.tan(e/2),a=1/(n-r),o=new Float32Array(16);return o[0]=i/t,o[5]=i,o[10]=(r+n)*a,o[11]=-1,o[14]=2*r*n*a,o}function E(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=Math.hypot(l,u,d)||1;l/=f,u/=f,d/=f;let p=s*d-c*u,m=c*l-o*d,h=o*u-s*l,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=u*h-d*m,v=d*p-l*h,y=l*m-u*p,b=new Float32Array(16);return b[0]=p,b[1]=_,b[2]=l,b[4]=m,b[5]=v,b[6]=u,b[8]=h,b[9]=y,b[10]=d,b[12]=-(p*e+m*t+h*n),b[13]=-(_*e+v*t+y*n),b[14]=-(l*e+u*t+d*n),b[15]=1,b}function D(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n}function O(e,t,n,r,i,a){let o=e[0]*t+e[4]*n+e[8]*r+e[12],s=e[1]*t+e[5]*n+e[9]*r+e[13],c=e[2]*t+e[6]*n+e[10]*r+e[14],l=e[3]*t+e[7]*n+e[11]*r+e[15];if(l<=5e-4)return{sx:-9999,sy:-9999,depth:99,visible:!1};let u=o/l,d=s/l,f=c/l;return{sx:(u*.5+.5)*i,sy:(.5-d*.5)*a,depth:f,visible:f>=-1&&f<=1&&u>=-1.25&&u<=1.25&&d>=-1.25&&d<=1.25}}function k(e,t,n){let r=(90-e)/180,i=(t-n)*y;return[r*Math.sin(i),r*Math.cos(i)]}function A(e,t,n){return[Math.max(-85,Math.min(89.5,90-Math.hypot(e,t)*180)),(Math.atan2(e,t)/y+n+540)%360-180]}function j(e,t,n){let[r,i]=k(e,t,n),[a,o]=k(b,x,n),s=-r,c=-i,l=Math.hypot(s,c)||1,u=s/l,d=c/l,f=-d,p=u;return(Math.atan2((a-r)*f+(o-i)*p,(a-r)*u+(o-i)*d)/y%360+360)%360}function M(e){return e<-.1?`#9ec5ff`:e<.15?`#dbeafe`:e<.45?`#f8fafc`:e<.85?`#fef3c7`:e<1.3?`#fdba74`:`#fb923c`}var N=2,P=!1;function F(){P||(P=!0,fetch(`https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json`).then(e=>e.ok?e.json():null).then(e=>{if(Array.isArray(e)&&e.length>1){let t=parseFloat(e[e.length-1]?.[1]);isFinite(t)&&(N=t)}}).catch(()=>{}))}var I=`
precision highp float;
attribute vec2 aPos;
attribute float aElev;
uniform mat4 uVP;
uniform float uLon0Rad;
uniform float uRelief;
varying vec2 vPos;
varying vec2 vTexUV;
varying float vElevM;
void main() {
  float c = cos(uLon0Rad), s = sin(uLon0Rad);
  vec2 w = vec2(aPos.x * c - aPos.y * s, aPos.x * s + aPos.y * c);
  vPos = w;
  vTexUV = vec2(0.5 + aPos.x * 0.5, 0.5 + aPos.y * 0.5);
  vElevM = aElev;
  float r = length(w);
  float elevMask = 1.0 - smoothstep(0.92, 1.0, r);
  float z = max(aElev, 0.0) * uRelief * elevMask;
  gl_Position = uVP * vec4(w.x, -w.y, z, 1.0);
}
`,L=`
precision highp float;
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform sampler2D uHeight;
uniform sampler2D uWx;
uniform sampler2D uDetail;
uniform vec4 uDetailMerc;
uniform vec2 uDetailCenter;
uniform vec2 uDetailScale;
uniform float uDetailUseLinY;
uniform float uDetailAlpha;
uniform float uLon0Rad;
uniform float uRelief;
uniform vec3 uSunDir3D;
uniform vec3 uSunWorld;
uniform vec3 uMoonWorld;
uniform float uMoonFrac;
uniform vec3 uCamPos;
uniform float uFocusDist;
uniform vec3 uSkyCol;
uniform vec3 uWxFlags;
uniform float uTime;
varying vec2 vPos;
varying vec2 vTexUV;
varying float vElevM;
const float TEX = 2048.0;

float texelM(vec2 ij) {
  vec2 uv = (clamp(ij, 0.0, TEX - 1.0) + 0.5) / TEX;
  vec4 t = texture2D(uHeight, uv);
  float q = floor(t.r * 255.0 + 0.5) * 256.0 + floor(t.g * 255.0 + 0.5);
  return -11000.0 + q / 65535.0 * 20000.0;
}
float heightM(vec2 uv) {
  vec2 p = uv * TEX - 0.5; vec2 i = floor(p), f = fract(p);
  return mix(mix(texelM(i), texelM(i + vec2(1.0, 0.0)), f.x), mix(texelM(i + vec2(0.0, 1.0)), texelM(i + vec2(1.0, 1.0)), f.x), f.y);
}
float landMask(vec2 uv) {
  vec2 p = uv * TEX - 0.5; vec2 i = floor(p), f = fract(p);
  float a = texture2D(uHeight, (i + 0.5) / TEX).b, b = texture2D(uHeight, (i + vec2(1.5, 0.5)) / TEX).b;
  float c = texture2D(uHeight, (i + vec2(0.5, 1.5)) / TEX).b, d = texture2D(uHeight, (i + vec2(1.5, 1.5)) / TEX).b;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  float r = length(vPos);
  vec2 safeUV = clamp(vTexUV, vec2(0.001), vec2(0.999));
  float zW = max(vElevM, 0.0) * uRelief * (1.0 - smoothstep(0.92, 1.0, r));
  vec3 worldPos = vec3(vPos.x, -vPos.y, zW);
  vec3 viewVec = uCamPos - worldPos;
  float camDist = length(viewVec);
  vec3 V = viewVec / max(0.0001, camDist);

  float dof = smoothstep(uFocusDist * 1.45, uFocusDist * 3.8, camDist) * (1.0 - smoothstep(0.55, 1.2, uFocusDist));
  vec3 dayCol = texture2D(uDay, safeUV).rgb;
  if (dof > 0.02) {
    float bOff = 0.0012 * dof;
    vec3 blurC = (dayCol
      + texture2D(uDay, clamp(safeUV + vec2(bOff, 0.0), 0.001, 0.999)).rgb
      + texture2D(uDay, clamp(safeUV - vec2(bOff, 0.0), 0.001, 0.999)).rgb
      + texture2D(uDay, clamp(safeUV + vec2(0.0, bOff), 0.001, 0.999)).rgb
      + texture2D(uDay, clamp(safeUV - vec2(0.0, bOff), 0.001, 0.999)).rgb) * 0.2;
    dayCol = mix(dayCol, blurC, dof * 0.85);
  }
  vec3 nightCol = texture2D(uNight, safeUV).rgb;

  float land = smoothstep(0.35, 0.65, landMask(safeUV)) * (1.0 - smoothstep(0.96, 1.02, r));
  float latRad = (0.5 - min(r, 1.0)) * 3.14159265;
  float lonRad = atan(vPos.x, vPos.y) + uLon0Rad;
  vec3 ptSphere = vec3(cos(latRad) * cos(lonRad), cos(latRad) * sin(lonRad), sin(latRad));
  float sunCos = dot(ptSphere, uSunDir3D);

  if (uDetailAlpha > 0.01 && r < 1.0) {
    float latDegDet = clamp(latRad * 57.2957795, -84.0, 84.0);
    float lonDegDet = mod(lonRad * 57.2957795 + 540.0, 360.0) - 180.0;
    float dLon = mod(lonDegDet - uDetailCenter.x + 540.0, 360.0) - 180.0;
    float duvX = 0.5 + dLon * uDetailScale.x;
    float duvY;
    if (uDetailUseLinY > 0.5) {
      duvY = 0.5 - (latDegDet - uDetailCenter.y) * uDetailScale.y;
    } else {
      float lrD = latDegDet * 0.0174532925;
      float mY = ((1.0 - log(tan(lrD) + 1.0 / cos(lrD)) / 3.14159265) * 0.5) * uDetailMerc.w;
      duvY = (mY - uDetailMerc.y) / uDetailMerc.z;
    }
    if (duvX > 0.0 && duvX < 1.0 && duvY > 0.0 && duvY < 1.0) {
      float edge = min(min(duvX, 1.0 - duvX), min(duvY, 1.0 - duvY));
      float feather = smoothstep(0.0, 0.12, edge) * uDetailAlpha;
      vec4 det = texture2D(uDetail, vec2(duvX, duvY));
      dayCol = mix(dayCol, det.rgb, feather * det.a);
      // At close city zoom on night side, blend crisp photographed buildings under moonlight so night zoom is never blurry!
      nightCol = mix(nightCol, det.rgb * vec3(0.45, 0.52, 0.68), feather * det.a * (1.0 - smoothstep(0.04, 0.16, uFocusDist)));
    }
  }

  float e = 1.0 / TEX;
  float hL = heightM(safeUV - vec2(e, 0.0)), hR = heightM(safeUV + vec2(e, 0.0));
  float hD = heightM(safeUV - vec2(0.0, e)), hU = heightM(safeUV + vec2(0.0, e));
  float hc = heightM(safeUV);
  vec2 gTex = vec2(hR - hL, hU - hD) * (1.0 / (2.0 * e) * 0.5) * uRelief * 0.85;
  float cs = cos(uLon0Rad), sn = sin(uLon0Rad);
  vec2 gWorld = vec2(gTex.x * cs - gTex.y * sn, gTex.x * sn + gTex.y * cs) * land;
  vec3 normal = normalize(vec3(-gWorld.x, gWorld.y, 1.0));

  vec3 Lsun = normalize(uSunWorld - worldPos);
  vec3 Lmoon = normalize(uMoonWorld - worldPos);
  float hs = clamp(dot(normal, Lsun) * 0.5 + 0.5, 0.0, 1.0);
  float dayMix = smoothstep(-0.10, 0.14, sunCos);
  float twi = smoothstep(-0.14, 0.0, sunCos) * (1.0 - smoothstep(0.0, 0.16, sunCos));

  float shade = 0.84 + 0.26 * hs;
  vec3 litBase = dayCol;
  float depth = clamp(-hc / 6000.0, 0.0, 1.0);
  litBase *= 1.0 - (1.0 - land) * depth * 0.26;
  nightCol *= 1.0 - (1.0 - land) * depth * 0.22;

  vec3 dayLit = litBase * shade + vec3(0.24, 0.11, 0.04) * twi * 0.55;
  vec3 nightLit = nightCol * 1.15 + litBase * vec3(0.07, 0.10, 0.19) * (0.65 + 0.35 * normal.z);
  vec3 col = mix(nightLit, dayLit, dayMix);

  float water = (1.0 - land) * (1.0 - smoothstep(0.92, 0.99, r));
  if (water > 0.02) {
    vec2 wp1 = vPos * 140.0 + vec2(uTime * 0.35, -uTime * 0.22);
    vec2 wp2 = vPos * 290.0 + vec2(-uTime * 0.28, uTime * 0.41);
    float w1 = noise2(wp1), w2 = noise2(wp2);
    float wxN = (noise2(wp1 + vec2(0.08, 0.0)) - w1) * 0.55 + (noise2(wp2 + vec2(0.08, 0.0)) - w2) * 0.35;
    float wyN = (noise2(wp1 + vec2(0.0, 0.08)) - w1) * 0.55 + (noise2(wp2 + vec2(0.0, 0.08)) - w2) * 0.35;
    vec3 wNorm = normalize(vec3(wxN * 0.45, wyN * 0.45, 1.0));
    float fresnel = pow(1.0 - clamp(dot(wNorm, V), 0.0, 1.0), 3.6);
    vec3 skyRefl = mix(vec3(0.06, 0.12, 0.24), vec3(0.42, 0.66, 0.92), dayMix) + vec3(0.48, 0.24, 0.10) * twi;
    col = mix(col, skyRefl, fresnel * 0.55 * water);
    vec3 Hsun = normalize(Lsun + V);
    float specSun = pow(max(dot(wNorm, Hsun), 0.0), 72.0) * (0.45 + 0.55 * dayMix) + pow(max(dot(wNorm, Hsun), 0.0), 18.0) * 0.22 * dayMix;
    col += mix(vec3(1.0, 0.64, 0.32), vec3(1.0, 0.96, 0.84), dayMix) * specSun * 0.85 * water * smoothstep(-0.08, 0.12, sunCos);
    vec3 Hmoon = normalize(Lmoon + V);
    col += vec3(0.70, 0.84, 1.0) * pow(max(dot(wNorm, Hmoon), 0.0), 48.0) * uMoonFrac * (1.0 - dayMix * 0.85) * 0.55 * water;
  }

  if (r < 1.02 && (uWxFlags.x + uWxFlags.y + uWxFlags.z > 0.01)) {
    float lonDeg = mod(lonRad * 57.2957795 + 540.0, 360.0) - 180.0;
    float latDeg = latRad * 57.2957795;
    float wu = (lonDeg + 180.0) / 360.0;
    float wvTop = clamp((90.0 - latDeg) / 180.0, 0.002, 0.998) * 0.5;
    vec4 wx = texture2D(uWx, vec2(wu, wvTop));
    if (uWxFlags.x > 0.01) {
      // Soft ground cloud shadow cast strictly onto terrain opposite the real Sun (actual volumetric clouds render on the elevated 3D WebGL cloud deck!)
      vec2 shOff = -Lsun.xy * 0.006;
      float shCov = texture2D(uWx, vec2(fract(wu + shOff.x * 0.24), clamp(wvTop + shOff.y * 0.24, 0.002, 0.498))).r;
      col *= 1.0 - smoothstep(0.18, 0.92, shCov) * 0.24 * dayMix * uWxFlags.x * (1.0 - smoothstep(0.94, 1.02, r));
    }
    if (uWxFlags.y > 0.01 && wx.g > 0.08) {
      float pr = smoothstep(0.08, 0.85, wx.g);
      col = mix(col, mix(vec3(0.14, 0.58, 0.96), vec3(0.78, 0.88, 1.0), wx.b), pr * 0.45 * uWxFlags.y * (1.0 - smoothstep(0.94, 1.02, r)));
    }
  }

  float iceN = noise2(vPos * 14.0) * 0.55 + noise2(vPos * 36.0) * 0.30 + noise2(vPos * 80.0) * 0.15;
  vec3 outerIce = mix(vec3(0.12, 0.17, 0.26), vec3(0.26, 0.34, 0.46), iceN) * (0.45 + 0.55 * dayMix);
  col = mix(col, outerIce, smoothstep(0.93, 1.05, r));

  float grazing = 1.0 - clamp(V.z, 0.0, 1.0);
  float aerial = clamp(smoothstep(uFocusDist * 1.35, uFocusDist * 3.8 + 0.9, camDist) * 0.58 + pow(grazing, 3.2) * 0.46, 0.0, 0.85);
  col = mix(col, uSkyCol, aerial);

  float toEdge = smoothstep(0.98, 1.66, r);
  col = mix(col, uSkyCol, toEdge * toEdge * (3.0 - 2.0 * toEdge));

  gl_FragColor = vec4(col, 1.0);
}
`,R=`
precision highp float;
attribute vec2 aPos;
attribute float aElev;
uniform mat4 uVP;
uniform float uLon0Rad;
uniform float uRelief;
uniform float uCloudZ;
varying vec2 vPos;
void main() {
  float c = cos(uLon0Rad), s = sin(uLon0Rad);
  vec2 w = vec2(aPos.x * c - aPos.y * s, aPos.x * s + aPos.y * c);
  vPos = w;
  float r = length(w);
  float elevMask = 1.0 - smoothstep(0.92, 1.0, r);
  float z = max(aElev, 0.0) * uRelief * elevMask + uCloudZ * elevMask;
  gl_Position = uVP * vec4(w.x, -w.y, z, 1.0);
}
`,z=`
precision highp float;
uniform sampler2D uWx;
uniform float uLon0Rad;
uniform vec3 uSunDir3D;
uniform vec3 uSunWorld;
uniform float uTime;
uniform vec3 uCamPos;
uniform float uFocusDist;
varying vec2 vPos;

float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm5(vec2 p) {
  float v = 0.0, a = 0.50;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * noise2(p);
    p = rot * p * 2.07 + vec2(11.3, 7.9);
    a *= 0.50;
  }
  return v;
}

void main() {
  float r = length(vPos);
  if (r > 0.99) discard;
  float latRad = (0.5 - min(r, 1.0)) * 3.14159265;
  float lonRad = atan(vPos.x, vPos.y) + uLon0Rad;
  float lonDeg = mod(lonRad * 57.2957795 + 540.0, 360.0) - 180.0;
  float latDeg = latRad * 57.2957795;
  float wu = (lonDeg + 180.0) / 360.0;
  float wvTop = clamp((90.0 - latDeg) / 180.0, 0.002, 0.998) * 0.5;
  vec4 wx = texture2D(uWx, vec2(wu, wvTop));
  float cov = wx.r;
  float rain = wx.g;
  if (cov < 0.09 && rain < 0.08) discard;

  // Domain-warped continuous world-space cloud turbulence (ZERO repetitive ovals, 100% locked to ground!)
  vec2 drift = vec2(uTime * 0.004, -uTime * 0.002);
  vec2 p = vPos * 26.0;
  vec2 warp = vec2(fbm5(p * 0.55 + drift), fbm5(p * 0.55 - drift * 0.7 + vec2(5.2, 1.7)));
  float nBase = fbm5(p * 0.95 + warp * 1.15 + drift * 1.1);
  float nDetail = fbm5(p * 2.45 + warp * 0.65 - drift * 0.5 + vec2(9.4, 3.1));
  float raw = nBase * 0.68 + nDetail * 0.32;

  // Threshold smoothly against REAL live cloud cover (clear deserts stay 100% clear, overcast stays rich & full!)
  float effCov = max(cov, smoothstep(0.05, 0.55, rain) * 0.92);
  float thresh = mix(0.76, 0.24, clamp(effCov, 0.0, 1.0));
  float dens = smoothstep(thresh, thresh + 0.26, raw) * smoothstep(0.08, 0.28, effCov);
  if (dens < 0.01) discard;

  // Directional 3D sunlight self-shadowing (sampling turbulence one step toward the real Sun)
  vec3 ptSphere = vec3(cos(latRad) * cos(lonRad), cos(latRad) * sin(lonRad), sin(latRad));
  float sunCos = dot(ptSphere, uSunDir3D);
  float dayF = smoothstep(-0.10, 0.16, sunCos);
  float twiF = smoothstep(-0.14, 0.0, sunCos) * (1.0 - smoothstep(0.0, 0.18, sunCos));
  vec2 lStep = normalize(uSunWorld.xy - vPos + vec2(1e-4)) * 0.22;
  float nLit = fbm5((p + lStep) * 0.95 + warp * 1.15 + drift * 1.1);
  float selfLit = clamp(0.58 + (nBase - nLit) * 3.1, 0.0, 1.0);

  // Storm darkening where real radar precipitation > 0
  float storm = smoothstep(0.08, 0.65, rain);
  vec3 dayTop = mix(vec3(0.99, 0.99, 1.0), vec3(0.68, 0.74, 0.82), storm);
  vec3 dayBot = mix(vec3(0.64, 0.71, 0.81), vec3(0.26, 0.32, 0.42), storm);
  vec3 twiTop = vec3(1.0, 0.68, 0.46);
  vec3 twiBot = vec3(0.26, 0.22, 0.36);
  vec3 nightTop = mix(vec3(0.24, 0.31, 0.46), vec3(0.16, 0.20, 0.30), storm);
  vec3 nightBot = vec3(0.07, 0.10, 0.18);

  vec3 cTop = mix(mix(nightTop, twiTop, twiF), dayTop, dayF);
  vec3 cBot = mix(mix(nightBot, twiBot, twiF), dayBot, dayF);
  vec3 col = mix(cBot, cTop, selfLit);

  float edgeFade = 1.0 - smoothstep(0.91, 0.99, r);
  float alpha = clamp(dens * (0.64 + storm * 0.24) * edgeFade, 0.0, 0.88);
  gl_FragColor = vec4(col, alpha);
}
`,B=`
precision highp float;
attribute vec2 aRing; // (angle in radians 0..2PI, height fraction 0..1)
uniform mat4 uVP;
uniform float uRadius;
uniform float uBaseZ;
uniform float uHeight;
uniform float uTime;
uniform float uSeed;
varying float vAng;
varying float vV;
void main() {
  float ang = aRing.x;
  float v = aRing.y;
  vAng = ang;
  vV = v;
  // Gentle continuous ribbon folding along the magnetic auroral oval (100% periodic around 2PI)
  float fold = sin(ang * 3.0 + uTime * 0.22 + uSeed) * 0.016
             + sin(ang * 5.0 - uTime * 0.16 + uSeed * 1.7) * 0.009
             + cos(ang * 7.0 + uTime * 0.12 - uSeed * 0.8) * 0.004;
  // Slight poleward/outward magnetic tilt with altitude
  float r = uRadius + fold + v * 0.014;
  float z = uBaseZ + v * uHeight * (0.86 + 0.14 * sin(ang * 4.0 + uTime * 0.19 + uSeed));
  gl_Position = uVP * vec4(cos(ang) * r, sin(ang) * r, z, 1.0);
}
`,V=`
precision highp float;
uniform float uTime;
uniform float uSeed;
uniform float uIntensity;
varying float vAng;
varying float vV;

float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm4(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p = p * 2.03 + vec2(3.1, 1.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  // Periodic circle coordinates guarantee zero seam anywhere along the oval!
  vec2 ringP = vec2(cos(vAng), sin(vAng));
  float drift = uTime * 0.11;
  float waveA = fbm4(ringP * 2.6 + vec2(drift, uSeed));
  float waveB = fbm4(ringP * 4.4 - vec2(drift * 0.7, uSeed * 1.4) + vec2(0.0, vV * 0.35));
  float shimmer = fbm4(ringP * 7.2 + vec2(drift * 1.35, -drift * 0.45));

  // Broad, silky soft density veil (NO sharp lines or vertical bar stripes!)
  float horiz = smoothstep(0.16, 0.84, waveA * 0.52 + waveB * 0.34 + shimmer * 0.14);
  float raySoft = 0.76 + 0.24 * smoothstep(0.25, 0.78, fbm4(ringP * 9.5 + vec2(uTime * 0.06, vV * 0.18 + uSeed)));

  // Smooth Gaussian-like vertical envelope fading completely to 0 at bottom and top
  float vFade = smoothstep(0.0, 0.18, vV) * pow(max(0.0, 1.0 - vV), 1.55);

  // Authentic emission spectrum: oxygen green (557.7nm) -> aqua cyan -> nitrogen violet/rose (630nm)
  vec3 cLow = vec3(0.09, 0.96, 0.62);
  vec3 cMid = vec3(0.16, 0.78, 0.94);
  vec3 cHigh = vec3(0.56, 0.32, 0.96);
  vec3 cTop = vec3(0.82, 0.30, 0.66);

  vec3 col = mix(cLow, cMid, smoothstep(0.06, 0.42, vV));
  col = mix(col, cHigh, smoothstep(0.38, 0.72, vV));
  col = mix(col, cTop, smoothstep(0.68, 0.98, vV));

  // Bright delicate lower luminous fringe characteristic of real northern lights
  float lowerGlow = exp(-pow((vV - 0.17) / 0.085, 2.0)) * 0.45;
  col += vec3(0.14, 0.95, 0.68) * lowerGlow;

  float alpha = clamp(horiz * raySoft * vFade * uIntensity * 0.78, 0.0, 0.80);
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`,H=[`clear`,`night`,`partly`,`cloudy`,`rain`,`storm`,`snow`,`dust`],U=`
precision highp float;
attribute vec3 aPos;   // world (gx, -gy, z)
attribute float aKind; // 0 = rain, 1 = snow
uniform mat4 uVP;
uniform float uDpr;
uniform float uDist;
varying float vKind;
void main() {
  vKind = aKind;
  gl_Position = uVP * vec4(aPos, 1.0);
  float baseSz = aKind > 0.5 ? 5.2 : 12.5;
  float distScale = clamp(0.45 / max(0.08, uDist), 0.72, 1.85);
  gl_PointSize = baseSz * uDpr * distScale;
}
`,W=`
precision highp float;
varying float vKind;
void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  if (vKind > 0.5) {
    // Soft luminous radial snow flake
    float d = length(uv);
    float a = smoothstep(0.48, 0.08, d) * 0.86;
    if (a < 0.02) discard;
    gl_FragColor = vec4(0.95, 0.98, 1.0, a);
  } else {
    // Delicate ultra-fine glistening rain streak tilted slightly by wind
    vec2 r = vec2(uv.x * 0.96 - uv.y * 0.28, uv.x * 0.28 + uv.y * 0.96);
    float streakX = exp(-pow(r.x * 26.0, 2.0));
    float streakY = smoothstep(0.48, 0.05, abs(r.y)) * smoothstep(-0.48, 0.35, r.y);
    float a = streakX * streakY * 0.68;
    if (a < 0.02) discard;
    gl_FragColor = vec4(0.80, 0.92, 1.0, a);
  }
}
`,G=`background:radial-gradient(125% 95% at 24% 16%,rgba(255,255,255,0.32) 0%,rgba(255,255,255,0.06) 44%,rgba(255,255,255,0) 74%),rgba(14,20,36,0.48);-webkit-backdrop-filter:blur(12px) saturate(2.1) contrast(1.06) brightness(1.06);backdrop-filter:url(#lgRefract) blur(8px) saturate(2.1) contrast(1.06) brightness(1.06);border:1px solid rgba(255,255,255,0.36);box-shadow:inset 0 1.3px 1.3px rgba(255,255,255,0.62),inset 0 -1px 1.6px rgba(255,255,255,0.18),0 8px 24px rgba(0,0,0,0.34);`,K=[[1,`1×`,`1×`],[60,`60×`,`60×`],[600,`600×`,`600×`],[3600,`3600×`,`3600×`],[86400,`يوم/ث`,`1d/s`]],q=class{deps;root;glCv;hudCv;hudCtx;gl=null;prog=null;cloudProg=null;auroraProg=null;precipProg=null;precipVbo=null;precipBuf=new Float32Array(2800);precipCount=0;vbo=null;ibo=null;idxCount=0;idxType=0;auroraVbo=null;auroraIbo=null;auroraIdxCount=0;wxImgs={};texDay=null;texNight=null;texHeight=null;texWx=null;texDetail=null;detailMerc=[0,0,5,32];detailCenter=[0,0];detailScale=[1,1];detailUseLinY=0;detailAlpha=0;detailKey=``;detailBusy=!1;heightRequested=!1;dem=null;exag=1;moonImg;moonCv;moonKey=-1;showStars=!0;showPlanets=!0;showSkyLabels=!0;showCities=!0;showQibla=!0;showClouds=!0;showPrecip=!1;showWind=!0;showAurora=!1;forceStorm=!1;wxUploadedAt=0;curFields=null;curDFields=null;wetCells=[];windPs=[];dropPs=[];offsetMin=0;playing=!1;speedIdx=2;lastFrameMs=0;tx=0;ty=0;pitch=52;yaw=0;dist=.72;vx=0;vy=0;flyAnim=null;pointers=new Map;lastPinchDist=0;lastPinchAng=0;lastPinchMid=null;dragBtn=0;raf=0;active=!1;xrHandle=null;searchInput;searchList;infoPill;pitchSlider;exSlider;timeSlider;playBtn;speedBtn;arModal;pillBtns={};constructor(e){this.deps=e,this.moonImg=new Image,this.moonImg.crossOrigin=`anonymous`,this.moonImg.src=e.baseUrl+`moon.webp`,this.moonImg.onload=()=>{this.moonKey=-1},this.moonCv=document.createElement(`canvas`),this.moonCv.width=this.moonCv.height=128;for(let t of H){let n=new Image;n.crossOrigin=`anonymous`,n.src=`${e.baseUrl}wx/icons/${t}.webp?v=2`,this.wxImgs[t]=n}this.root=document.createElement(`div`),this.root.id=`fly3dOverlay`,this.root.style.cssText=`position:fixed;inset:0;z-index:120;background:#02040a;display:none;touch-action:none;overflow:hidden;font-family:`+C,this.glCv=document.createElement(`canvas`),this.glCv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`,this.hudCv=document.createElement(`canvas`),this.hudCv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`,this.hudCtx=this.hudCv.getContext(`2d`),this.root.append(this.glCv,this.hudCv),this.buildUI(),document.body.appendChild(this.root),this.initWebGL(),this.bindInput(),window.addEventListener(`resize`,()=>{this.active&&this.resize()})}stylePill(e,t){e.style.background=t?`radial-gradient(125% 95% at 24% 16%,rgba(186,230,253,0.42) 0%,rgba(56,189,248,0.20) 48%,rgba(14,165,233,0.14) 100%),rgba(14,34,62,0.52)`:`radial-gradient(125% 95% at 24% 16%,rgba(255,255,255,0.28) 0%,rgba(255,255,255,0.05) 45%,rgba(255,255,255,0) 74%),rgba(14,20,36,0.46)`,e.style.borderColor=t?`rgba(125,211,252,0.82)`:`rgba(255,255,255,0.34)`,e.style.color=t?`#e0f2fe`:`#e2e8f0`}buildUI(){let t=c(),n=document.createElement(`div`);n.style.cssText=`position:absolute;top:12px;left:12px;right:12px;display:flex;gap:8px;align-items:center;z-index:5;pointer-events:auto`;let r=document.createElement(`button`);r.id=`fly3dClose`,r.type=`button`,r.textContent=t?`✕ Exit 3D`:`✕ خروج`,r.style.cssText=`padding:8px 14px;border-radius:999px;color:#fff;font:700 13px `+C+`;cursor:pointer;white-space:nowrap;`+G,r.onclick=()=>this.close();let i=document.createElement(`div`);i.style.cssText=`position:relative;flex:1;max-width:300px`,this.searchInput=document.createElement(`input`),this.searchInput.id=`fly3dSearch`,this.searchInput.type=`search`,this.searchInput.placeholder=t?`Fly to city...`:`حلّق إلى مدينة...`,this.searchInput.style.cssText=`width:100%;box-sizing:border-box;padding:8px 13px;border-radius:999px;color:#fff;font:500 13px `+C+`;outline:none;`+G,this.searchList=document.createElement(`div`),this.searchList.style.cssText=`position:absolute;top:40px;left:0;right:0;border-radius:18px;overflow:hidden;display:none;max-height:220px;overflow-y:auto;`+G,i.append(this.searchInput,this.searchList),this.infoPill=document.createElement(`div`),this.infoPill.style.cssText=`padding:7px 11px;border-radius:999px;color:#f1f5f9;font:600 12px `+C+`;white-space:nowrap;`+G,n.append(r,i,this.infoPill);let a=document.createElement(`div`);a.dataset.fly=`tours`,a.style.cssText=`position:absolute;top:58px;left:12px;right:12px;display:flex;gap:5px;justify-content:center;flex-wrap:wrap;z-index:5;pointer-events:none`;let o=(e,n,r)=>{let i=document.createElement(`button`);i.type=`button`,i.textContent=t?n:e,i.style.cssText=`pointer-events:auto;padding:4px 10px;border-radius:999px;color:#fef3c7;font:600 10.5px `+C+`;cursor:pointer;white-space:nowrap;`+G,i.onclick=r,a.appendChild(i)};o(`🕋 مكة والمدينة`,`🕋 Haramain`,()=>{this.yaw=0,this.flyTo(22.9,39.7,.14,48)}),o(`🏔 الهيمالايا`,`🏔 Himalayas`,()=>{this.exag=2.2,this.exSlider.value=`2.2`,this.yaw=12,this.flyTo(28,86.9,.12,34)}),o(`🌌 الشفق القطبي`,`🌌 Aurora`,()=>{this.showAurora=!0,this.syncPills(),this.yaw=0,this.flyTo(68.5,18,.56,36)}),o(`☀ متابعة الشمس`,`☀ Follow Sun`,()=>{let t=e(new Date(this.deps.now().getTime()+this.offsetMin*6e4));this.yaw=0,this.flyTo(t.sun.dec,t.sun.lon,.72,52)});let s=document.createElement(`div`);s.dataset.fly=`bot`,s.style.cssText=`position:absolute;bottom:10px;left:6px;right:6px;display:flex;flex-direction:column;gap:5px;align-items:center;z-index:5;pointer-events:none`;let l=document.createElement(`div`);l.style.cssText=`display:flex;gap:4px;flex-wrap:wrap;justify-content:center;max-width:min(760px,100%);width:100%;padding:2px 2px;pointer-events:auto;box-sizing:border-box`;let u=(e,n,r,i)=>{let a=document.createElement(`button`);return a.type=`button`,a.dataset.fly=e,a.textContent=t?r:n,a.style.cssText=`padding:4px 9px;border-radius:999px;font:600 11px `+C+`;cursor:pointer;white-space:nowrap;flex-shrink:0;`+G,a.onclick=i,this.pillBtns[e]=a,l.appendChild(a),a};u(`qibla`,`🧭 القبلة`,`🧭 Qibla`,()=>{this.showQibla=!this.showQibla,this.syncPills()}),u(`stars`,`✦ النجوم`,`✦ Stars`,()=>{this.showStars=!this.showStars,this.syncPills()}),u(`planets`,`🪐 الكواكب`,`🪐 Planets`,()=>{this.showPlanets=!this.showPlanets,this.syncPills()}),u(`skyLabels`,`🏷 الأسماء`,`🏷 Labels`,()=>{this.showSkyLabels=!this.showSkyLabels,this.syncPills()}),u(`cities`,`🏙 المدن`,`🏙 Cities`,()=>{this.showCities=!this.showCities,this.syncPills()}),u(`clouds`,`☁ الغيوم`,`☁ Clouds`,()=>{this.showClouds=!this.showClouds,this.syncPills()}),u(`precip`,`🌧❄ محاكاة الهطول`,`🌧❄ Precip`,()=>{this.showPrecip=!this.showPrecip,this.showPrecip||(this.dropPs=[],this.precipCount=0),this.syncPills()}),u(`wind`,`〰 الرياح`,`〰 Wind`,()=>{this.showWind=!this.showWind,this.syncPills()}),u(`aurora`,`🌌 الشفق`,`🌌 Aurora`,()=>{this.showAurora=!this.showAurora,this.syncPills()});let f=u(`ar`,`AR`,`AR`,()=>{this.launchAR()});f.style.display=`none`;let p=window.Capacitor;p?.isNativePlatform?.()&&p?.getPlatform?.()===`ios`||g().then(e=>{e===`webxr`&&(f.style.display=``)}),f.style.background=`linear-gradient(135deg,rgba(245,158,11,0.34),rgba(56,189,248,0.28))`,f.style.borderColor=`rgba(251,191,36,0.65)`,f.style.color=`#fef3c7`;let m=document.createElement(`div`);m.dataset.fly=`timebar`,m.style.cssText=`display:flex;gap:7px;align-items:center;padding:5px 11px;border-radius:999px;color:#f1f5f9;font:600 11px `+C+`;pointer-events:auto;max-width:370px;width:96%;box-sizing:border-box;`+G,this.playBtn=document.createElement(`button`),this.playBtn.type=`button`,this.playBtn.textContent=`▶`,this.playBtn.style.cssText=`width:26px;height:26px;border-radius:999px;color:#fff;font-size:11px;cursor:pointer;flex-shrink:0;`+G,this.playBtn.onclick=()=>{this.playing=!this.playing,this.playBtn.textContent=this.playing?`❚❚`:`▶`},this.speedBtn=document.createElement(`button`),this.speedBtn.type=`button`,this.speedBtn.textContent=t?K[this.speedIdx][2]:K[this.speedIdx][1],this.speedBtn.style.cssText=`padding:3px 8px;border-radius:999px;color:#fde68a;font:700 11px `+C+`;cursor:pointer;flex-shrink:0;`+G,this.speedBtn.onclick=()=>{this.speedIdx=(this.speedIdx+1)%K.length,this.speedBtn.textContent=t?K[this.speedIdx][2]:K[this.speedIdx][1]},this.timeSlider=document.createElement(`input`),this.timeSlider.type=`range`,this.timeSlider.min=`-720`,this.timeSlider.max=`720`,this.timeSlider.step=`5`,this.timeSlider.value=`0`,this.timeSlider.style.cssText=`flex:1;min-width:80px;accent-color:#fbbf24`,this.timeSlider.oninput=()=>{this.offsetMin=+this.timeSlider.value};let h=document.createElement(`button`);h.type=`button`,h.textContent=t?`Now`:`الآن`,h.style.cssText=`padding:3px 8px;border-radius:999px;color:#e2e8f0;font:600 11px `+C+`;cursor:pointer;flex-shrink:0;`+G,h.onclick=()=>{this.offsetMin=0,this.playing=!1,this.playBtn.textContent=`▶`,this.timeSlider.value=`0`},m.append(this.playBtn,this.speedBtn,this.timeSlider,h);let _=document.createElement(`div`);_.style.cssText=`display:flex;gap:7px;align-items:center;padding:5px 11px;border-radius:999px;color:#e2e8f0;font:600 11px `+C+`;pointer-events:auto;`+G;let v=document.createElement(`span`);v.textContent=t?`Tilt`:`الميل`,this.pitchSlider=document.createElement(`input`),this.pitchSlider.type=`range`,this.pitchSlider.min=`12`,this.pitchSlider.max=`84`,this.pitchSlider.value=String(this.pitch),this.pitchSlider.style.cssText=`width:76px;accent-color:#38bdf8`,this.pitchSlider.oninput=()=>{this.pitch=+this.pitchSlider.value};let y=document.createElement(`span`);y.textContent=t?`Relief`:`التضاريس`,this.exSlider=document.createElement(`input`),this.exSlider.id=`fly3dExag`,this.exSlider.type=`range`,this.exSlider.min=`0`,this.exSlider.max=`3`,this.exSlider.step=`0.1`,this.exSlider.value=String(this.exag),this.exSlider.style.cssText=`width:66px;accent-color:#fbbf24`,this.exSlider.oninput=()=>{this.exag=+this.exSlider.value};let b=document.createElement(`button`);b.type=`button`,b.textContent=t?`World`:`العالم`,b.style.cssText=`padding:3px 9px;border-radius:999px;color:#e0f2fe;font:600 11px `+C+`;cursor:pointer;`+G,b.onclick=()=>{this.yaw=0,this.flyTo(24.7,46.7,1.35,58)},_.append(v,this.pitchSlider,y,this.exSlider,b),s.append(l,m,_),this.arModal=document.createElement(`div`),this.arModal.id=`fly3dArModal`,this.arModal.style.cssText=`position:absolute;inset:0;z-index:20;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.72);backdrop-filter:blur(8px);padding:20px`,this.root.append(n,a,s,this.arModal),this.searchInput.addEventListener(`input`,()=>{let e=this.searchInput.value.trim().toLowerCase();if(this.searchList.innerHTML=``,!e){this.searchList.style.display=`none`;return}let n=[];for(let r of w)(r.ar.includes(e)||r.en.toLowerCase().includes(e))&&n.push({label:t?r.en:r.ar,lat:r.lat,lon:r.lon});for(let r of d()||[]){if(n.length>=8)break;(r.a.includes(e)||r.e.toLowerCase().includes(e))&&n.push({label:t?r.e:r.a,lat:r.l[1],lon:r.l[0]})}if(!n.length)this.searchList.style.display=`none`;else{for(let e of n.slice(0,7)){let t=document.createElement(`div`);t.textContent=e.label,t.style.cssText=`padding:9px 14px;color:#fff;font:600 13px `+C+`;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.08)`,t.onclick=()=>{this.searchInput.value=e.label,this.searchList.style.display=`none`,this.flyTo(e.lat,e.lon,.04,42)},this.searchList.appendChild(t)}this.searchList.style.display=`block`}}),this.searchInput.addEventListener(`keydown`,e=>{e.key===`Enter`&&this.searchList.firstElementChild&&this.searchList.firstElementChild.click()}),this.syncPills()}syncPills(){this.pillBtns.qibla&&this.stylePill(this.pillBtns.qibla,this.showQibla),this.pillBtns.stars&&this.stylePill(this.pillBtns.stars,this.showStars),this.pillBtns.planets&&this.stylePill(this.pillBtns.planets,this.showPlanets),this.pillBtns.skyLabels&&this.stylePill(this.pillBtns.skyLabels,this.showSkyLabels),this.pillBtns.cities&&this.stylePill(this.pillBtns.cities,this.showCities),this.pillBtns.clouds&&this.stylePill(this.pillBtns.clouds,this.showClouds),this.pillBtns.precip&&this.stylePill(this.pillBtns.precip,this.showPrecip),this.pillBtns.wind&&this.stylePill(this.pillBtns.wind,this.showWind),this.pillBtns.aurora&&this.stylePill(this.pillBtns.aurora,this.showAurora)}showARModal(e,t,n){let r=c();this.arModal.innerHTML=`<div style="max-width:340px;width:100%;border-radius:24px;padding:20px;color:#f8fafc;text-align:center;${G}"><div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(251,191,36,0.16);border:1px solid rgba(251,191,36,0.45);color:#fde68a;font-size:11px;font-weight:700;margin-bottom:10px">${n}</div><h3 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#fff">${e}</h3><p style="margin:0 0 16px;font-size:13px;line-height:1.65;color:#cbd5e1">${t}</p><button id="fly3dArClose" type="button" style="padding:9px 22px;border-radius:999px;border:none;background:#fbbf24;color:#0f172a;font:700 13px ${C};cursor:pointer">${r?`Got it`:`حسناً`}</button></div>`,this.arModal.style.display=`flex`,this.arModal.querySelector(`#fly3dArClose`)?.addEventListener(`click`,()=>{this.arModal.style.display=`none`})}async launchAR(){let e=c(),t=await g();if(t===`native-ios`){let t=this.deps.loc();(await _({lat:t.lat,lon:t.lon,lon0:this.deps.lon0(),relief:this.exag})).ok||this.showARModal(e?`iOS ARKit Ready`:`الواقع المعزز على iOS`,e?`Native ARKit plugin scaffolded in ARMapPlugin.swift.`:`إضافة ARKit الأصلية جاهزة في ARMapPlugin.swift لنسخة TestFlight القادمة.`,`ARKit · RealityKit`)}else{if(t===`webxr`&&this.gl)try{this.xrHandle=await v(this.gl,this.root,(e,t,n)=>{if(!n)return;let r=new Float32Array([.21,0,0,0,0,.21,0,0,0,0,.21,0,0,0,0,1]);this.renderDiscWithVP(D(t,D(e,D(n,r))),[0,0,1.5],[.008,.014,.028])},()=>{this.xrHandle=null});return}catch{}this.showARModal(e?`Tabletop AR Mode`:`وضع الواقع المعزز على الطاولة (AR)`,e?`Place the 3D flat Earth map live on your table via WebXR on Android Chrome, or native ARKit in the Malakoot iOS app.`:`اعرض خريطة الأرض المسطحة ثلاثية الأبعاد مباشرة على طاولتك عبر WebXR في متصفح Chrome على أندرويد، أو عبر ARKit الأصلي في تطبيق ملكوت لـ iOS.`,`WebXR + ARKit`)}}initWebGL(){let e=this.glCv.getContext(`webgl`,{antialias:!0,alpha:!0,powerPreference:`high-performance`});if(!e)return;this.gl=e;let t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:null},n=t(e.VERTEX_SHADER,I),r=t(e.FRAGMENT_SHADER,L);if(!n||!r)return;let i=e.createProgram();if(e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return;this.prog=i;let s=t(e.VERTEX_SHADER,R),c=t(e.FRAGMENT_SHADER,z);if(s&&c){let t=e.createProgram();e.attachShader(t,s),e.attachShader(t,c),e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)&&(this.cloudProg=t)}let l=t(e.VERTEX_SHADER,B),u=t(e.FRAGMENT_SHADER,V);if(l&&u){let t=e.createProgram();e.attachShader(t,l),e.attachShader(t,u),e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)&&(this.auroraProg=t)}let d=t(e.VERTEX_SHADER,U),p=t(e.FRAGMENT_SHADER,W);if(d&&p){let t=e.createProgram();e.attachShader(t,d),e.attachShader(t,p),e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)&&(this.precipProg=t,this.precipVbo=e.createBuffer())}let h=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`),g=h?Math.min(8,e.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)||4):0;this.buildMesh(null),this.buildAuroraMesh();let _=t=>{let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(t)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),n};this.texWx=_([0,0,0,255]),this.texDetail=_([20,30,50,0]);let v=(t,n,r)=>{let i=_([18,28,48,255]),a=new Image;a.crossOrigin=`anonymous`,a.onload=()=>{e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),!(a.naturalWidth&a.naturalWidth-1)&&!(a.naturalHeight&a.naturalHeight-1)?(e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),h&&g>1&&e.texParameterf(e.TEXTURE_2D,h.TEXTURE_MAX_ANISOTROPY_EXT,g)):e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR)},a.onerror=()=>{a.src!==n&&(a.src=n)},a.src=t,r===`day`?this.texDay=i:this.texNight=i},y=this.deps.baseUrl;v(y+`earth-ae-4096.webp`,y+`earth-ae.webp`,`day`),v(y+`night-ae-4096.webp`,y+`night-ae.webp`,`night`),m(y),a(y),F(),f()||o()}sampleDem(e,t){if(!this.dem||Math.hypot(e,t)>=1)return 0;let n=2048,r=Math.max(0,Math.min(2046.999,(.5+e*.5)*n-.5)),i=Math.max(0,Math.min(2046.999,(.5+t*.5)*n-.5)),a=r|0,o=i|0,s=r-a,c=i-o,l=o*n+a,u=l+n,d=this.dem;return(d[l]*(1-s)+d[l+1]*s)*(1-c)+(d[u]*(1-s)+d[u+1]*s)*c}sampleWorldElevM(e,t,n){if(!this.dem)return 0;let r=Math.cos(-n*y),i=Math.sin(-n*y);return this.sampleDem(e*r-t*i,e*i+t*r)}buildMesh(e){let t=this.gl;if(!t)return;let n=!!t.getExtension(`OES_element_index_uint`),r=n?384:240,i=new Float32Array((r+1)*(r+1)*3),a=0;for(let t=0;t<=r;t++){let n=t/r*2-1;for(let t=0;t<=r;t++){let o=t/r*2-1,s=o*Math.sqrt(Math.max(0,1-n*n*.5))*S,c=n*Math.sqrt(Math.max(0,1-o*o*.5))*S;i[a++]=s,i[a++]=c,i[a++]=e?this.sampleDem(s,c):0}}let o=n?new Uint32Array(r*r*6):new Uint16Array(r*r*6),s=0;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+(r+1),c=a+1;o[s++]=n,o[s++]=a,o[s++]=i,o[s++]=i,o[s++]=a,o[s++]=c}this.vbo||=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.vbo),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),this.ibo||=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.ibo),t.bufferData(t.ELEMENT_ARRAY_BUFFER,o,t.STATIC_DRAW),this.idxCount=o.length,this.idxType=n?t.UNSIGNED_INT:t.UNSIGNED_SHORT}buildAuroraMesh(){let e=this.gl;if(!e)return;let t=new Float32Array(4186),n=0;for(let e=0;e<=12;e++){let r=e/12;for(let e=0;e<=160;e++)t[n++]=e/160*Math.PI*2,t[n++]=r}let r=new Uint16Array(11520),i=0;for(let e=0;e<12;e++)for(let t=0;t<160;t++){let n=e*161+t,a=n+1,o=n+161,s=o+1;r[i++]=n,r[i++]=o,r[i++]=a,r[i++]=a,r[i++]=o,r[i++]=s}this.auroraVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.auroraVbo),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),this.auroraIbo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.auroraIbo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),this.auroraIdxCount=r.length}loadHeight(){if(this.heightRequested||!this.gl)return;this.heightRequested=!0;let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([140,204,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.texHeight=t;let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{e.bindTexture(e.TEXTURE_2D,t),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);let r=document.createElement(`canvas`);r.width=n.naturalWidth,r.height=n.naturalHeight;let i=r.getContext(`2d`,{willReadFrequently:!0});i.drawImage(n,0,0);let a=i.getImageData(0,0,r.width,r.height).data,o=new Float32Array(r.width*r.height);for(let e=0,t=0;e<o.length;e++,t+=4)o[e]=-11e3+(a[t]*256+a[t+1])/65535*2e4;this.dem=o,this.buildMesh(o)},n.src=this.deps.baseUrl+`height-ae.webp`}maybeLoadDetailPatch(e){if(this.dist>.55){this.detailAlpha=Math.max(0,this.detailAlpha-.08);return}let t=Math.max(32e-5,Math.min(.16,this.dist*.42)),n=Math.max(.004,t*360),i=Math.max(5,Math.min(r.maxZoom,Math.floor(Math.log2(1728/n)))),[a,o]=A(this.tx,this.ty,e),s=1<<i,c=Math.floor((o+180)/360*s),l=Math.max(-84,Math.min(84,a))*y,u=Math.floor((1-Math.log(Math.tan(l)+1/Math.cos(l))/Math.PI)/2*s),d=`${i}/${c}/${u}`;if(d===this.detailKey||this.detailBusy)return;this.detailBusy=!0;let f=1024,p=f/5,m=document.createElement(`canvas`);m.width=m.height=f;let h=m.getContext(`2d`);h.clearRect(0,0,f,f);let g=0,_=0,v=()=>{if(this.detailBusy=!1,!this.gl||!this.texDetail||g===0)return;let e=this.gl,t=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);e.bindTexture(e.TEXTURE_2D,this.texDetail),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,m),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)||4));let n=(c+.5)/s*360-180,r=(e=>Math.atan(Math.sinh(Math.PI*(1-2*e/s)))/y)(u+.5),a=s/1800,o=1/Math.max(.1,Math.cos(r*y))*(y/(2*Math.PI))*(s/5);this.detailMerc=[c-2,u-2,5,s],this.detailCenter=[n,r],this.detailScale=[a,o],this.detailUseLinY=+(i>=11),this.detailAlpha=1,this.detailKey=d};for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=u+e;if(n<0||n>=s){++_===25&&v();continue}let a=((c+t)%s+s)%s,o=new Image;o.crossOrigin=`anonymous`;let l=(t+2)*p,d=(e+2)*p;o.onload=()=>{h.drawImage(o,l,d,205.3,205.3),g++,++_===25&&v()},o.onerror=()=>{++_===25&&v()},o.src=r.url(i,a,n)}}bindInput(){let e=this.glCv;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`mousedown`,e=>{e.button===1&&e.preventDefault()}),e.addEventListener(`pointerdown`,t=>{if(t.button===1&&t.preventDefault(),e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.dragBtn=t.button,this.flyAnim=null,this.vx=this.vy=0,this.pointers.size===2){let e=[...this.pointers.values()];this.lastPinchDist=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),this.lastPinchAng=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x),this.lastPinchMid={x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2}}}),e.addEventListener(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1){if(this.dragBtn===1||this.dragBtn===2||e.shiftKey)this.yaw=(this.yaw-n*.35+360)%360,this.pitch=Math.max(12,Math.min(84,this.pitch+r*.25)),this.pitchSlider.value=String(Math.round(this.pitch));else{let e=this.dist*1.45/Math.min(innerWidth,innerHeight),t=this.yaw*y,i=Math.cos(t),a=Math.sin(t),o=(-n*i-r*a)*e,s=(-r*i+n*a)*e;this.tx=Math.max(-.92,Math.min(.92,this.tx+o)),this.ty=Math.max(-.92,Math.min(.92,this.ty+s)),this.vx=o*.65,this.vy=s*.65}}else if(this.pointers.size===2){let e=[...this.pointers.values()],t=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),n=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x),r={x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2};this.lastPinchDist>10&&(this.dist=Math.max(.002,Math.min(2.4,this.dist*(this.lastPinchDist/Math.max(10,t)))));let i=(n-this.lastPinchAng)/y;i>180&&(i-=360),i<-180&&(i+=360),this.yaw=(this.yaw+i+360)%360,this.lastPinchMid&&(this.pitch=Math.max(12,Math.min(84,this.pitch+(r.y-this.lastPinchMid.y)*.28)),this.pitchSlider.value=String(Math.round(this.pitch))),this.lastPinchDist=t,this.lastPinchAng=n,this.lastPinchMid=r}});let t=e=>{this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.lastPinchDist=0,this.lastPinchMid=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.flyAnim=null,e.shiftKey?(this.pitch=Math.max(12,Math.min(84,this.pitch+e.deltaY*.08)),this.pitchSlider.value=String(Math.round(this.pitch))):this.dist=Math.max(.002,Math.min(2.4,this.dist*1.0014**e.deltaY))},{passive:!1})}resize(){let e=Math.min(devicePixelRatio||1,3),t=Math.max(1,Math.round(innerWidth*e)),n=Math.max(1,Math.round(innerHeight*e));(this.glCv.width!==t||this.glCv.height!==n)&&(this.glCv.width=t,this.glCv.height=n,this.hudCv.width=t,this.hudCv.height=n),this.gl?.viewport(0,0,t,n)}flyTo(e,t,n=.42,r=56,i=950){let[a,o]=k(e,t,this.deps.lon0());i<=0?(this.tx=a,this.ty=o,this.dist=n,this.pitch=r,this.pitchSlider.value=String(Math.round(r)),this.flyAnim=null):this.flyAnim={t0:performance.now(),dur:i,x0:this.tx,y0:this.ty,d0:this.dist,p0:this.pitch,x1:a,y1:o,d1:n,p1:r}}open(e){this.active=!0,this.root.style.display=`block`,this.arModal.style.display=`none`,this.resize(),this.offsetMin=e?.offsetMin??0,this.timeSlider.value=String(Math.max(-720,Math.min(720,Math.round(this.offsetMin)))),this.playing=!1,this.playBtn.textContent=`▶`,this.lastFrameMs=performance.now(),e?.exag!==void 0&&isFinite(e.exag)&&(this.exag=Math.max(0,Math.min(3,e.exag)),this.exSlider.value=String(this.exag));let t=this.deps.layers?.();if(this.showStars=e?.stars??t?.stars??!0,this.showPlanets=e?.planets??!0,this.showSkyLabels=e?.skyLabels??!0,this.showCities=e?.cities??!0,this.showQibla=e?.qibla??!0,this.showClouds=e?.clouds??(!t||t.weather&&t.clouds),this.showPrecip=e?.precip??e?.snow??(t?t.weather&&t.precip:!1),this.dropPs=[],this.showWind=e?.wind??(!t||t.weather&&t.wind),this.showAurora=!!e?.aurora||N>=4,this.forceStorm=!!e?.storm,this.syncPills(),this.loadHeight(),e?.yaw!==void 0&&(this.yaw=e.yaw),e?.pitch!==void 0&&(this.pitch=Math.max(12,Math.min(84,e.pitch)),this.pitchSlider.value=String(Math.round(this.pitch))),e?.dist!==void 0&&(this.dist=Math.max(.002,Math.min(2.4,e.dist))),e?.lat!==void 0&&e?.lon!==void 0)this.flyTo(e.lat,e.lon,this.dist,this.pitch,0);else if(e?.dist===void 0){let e=this.deps.loc();this.flyTo(e.lat,e.lon,.52,54,650)}e?.ar&&setTimeout(()=>{this.launchAR()},250);let n=()=>{this.active&&(this.renderFrame(),this.raf=requestAnimationFrame(n))};cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(n)}close(){this.active=!1,this.playing=!1,cancelAnimationFrame(this.raf),this.xrHandle&&=(this.xrHandle.stop(),null),this.arModal.style.display=`none`,this.root.style.display=`none`,u(`fly3d`,this.root,!1)}buildVP(e){let t=this.pitch*y,n=this.yaw*y,r=Math.cos(t)*this.dist,i=-this.ty,a=this.tx+Math.sin(n)*r,o=i-Math.cos(n)*r,s=Math.sin(t)*this.dist,c=Math.max(4e-4,this.dist*.02);return{vp:D(T(42*y,e,c,18),E(a,o,s,this.tx,i,0,0,0,1)),eye:[a,o,s]}}rebuildWetCells(e,t){let n=[];for(let r=-72;r<=80;r+=4)for(let i=-180;i<180;i+=4){let a=s(e,t,`prec`,r,i),o=s(e,t,`snow`,r,i),c=s(e,t,`temp`,r,i);o>=.05||a>=.14&&c<=1.2?n.push({lat:r,lon:i,kind:`snow`,intensity:Math.max(o*5,a)}):a>=.18&&c>1.2&&n.push({lat:r,lon:i,kind:`rain`,intensity:a})}this.wetCells=n}refreshWeatherTex(e){let t=f();if(!t||!this.gl||!this.texWx||this.curFields&&Math.abs(e-this.wxUploadedAt)<12e4)return;this.wxUploadedAt=e;let r=p(t,e),i=n(),a=i?p(i,e):null;this.curFields=r,this.curDFields=a,this.rebuildWetCells(r,a);let o=l(r,a),s=this.gl;s.bindTexture(s.TEXTURE_2D,this.texWx),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR)}moonSprite(e){let t=Math.round(e*300);if(t===this.moonKey||!this.moonImg.complete||!this.moonImg.naturalWidth)return this.moonCv;this.moonKey=t;let n=this.moonCv.getContext(`2d`,{willReadFrequently:!0});n.clearRect(0,0,128,128),n.drawImage(this.moonImg,0,0,128,128);let r=n.getImageData(0,0,128,128),i=r.data,a=2*e-1,o=Math.sqrt(Math.max(0,1-a*a));for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=(n+.5)/128*2-1,s=(t+.5)/128*2-1,c=r*r+s*s;if(c>1)continue;let l=Math.sqrt(1-c),u=r*o+l*a,d=(t*128+n)*4,f=Math.min(1.2,2*Math.max(0,u)/(Math.max(0,u)+l+.001)),p=Math.max(0,Math.min(1,(u+.03)/.06)),m=f*p+(.06+.05*(1-e))*(1-p);i[d]*=m,i[d+1]*=m,i[d+2]*=m*(p<.5?1.15:1)}return n.putImageData(r,0,0),this.moonCv}camSkyState(e,t){let[n,r]=A(this.tx,this.ty,t),i=n*y,a=r*y,o=e.sun.dec*y,s=e.sun.lon*y,c=Math.sin(i)*Math.sin(o)+Math.cos(i)*Math.cos(o)*Math.cos(a-s),l=Math.asin(Math.max(-1,Math.min(1,c)))/y,u=1-Math.max(0,Math.min(1,(this.dist-.55)/.75)),d=Math.max(0,Math.min(1,(l+4)/14))*u,f=Math.max(0,Math.min(1,(l+10)/8))*(1-Math.max(0,Math.min(1,(l-2)/10)))*u,p=[.008,.014,.028],m=[.34,.19,.24],h=[.22,.5,.82],g=Math.max(0,1-d-f),_=Math.max(1e-5,g+f+d);return{skyRgb:[Math.min(1,Math.max(0,(p[0]*g+m[0]*f+h[0]*d)/_)),Math.min(1,Math.max(0,(p[1]*g+m[1]*f+h[1]*d)/_)),Math.min(1,Math.max(0,(p[2]*g+m[2]*f+h[2]*d)/_))],dayF:d,twiF:f}}renderDiscWithVP(t,n,r){let i=this.gl;if(!i||!this.prog||!this.vbo||!this.ibo)return;let a=new Date(this.deps.now().getTime()+this.offsetMin*6e4),o=e(a),s=this.deps.lon0();i.enable(i.DEPTH_TEST),i.useProgram(this.prog),i.bindBuffer(i.ARRAY_BUFFER,this.vbo);let c=i.getAttribLocation(this.prog,`aPos`);i.enableVertexAttribArray(c),i.vertexAttribPointer(c,2,i.FLOAT,!1,12,0);let l=i.getAttribLocation(this.prog,`aElev`);l>=0&&(i.enableVertexAttribArray(l),i.vertexAttribPointer(l,1,i.FLOAT,!1,12,8)),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,this.ibo),i.uniformMatrix4fv(i.getUniformLocation(this.prog,`uVP`),!1,t),i.uniform1f(i.getUniformLocation(this.prog,`uLon0Rad`),s*y),i.uniform1f(i.getUniformLocation(this.prog,`uRelief`),14*this.exag/20015e3);let u=o.sun.dec*y,d=o.sun.lon*y;i.uniform3f(i.getUniformLocation(this.prog,`uSunDir3D`),Math.cos(u)*Math.cos(d),Math.cos(u)*Math.sin(d),Math.sin(u));let[f,p]=k(o.sun.dec,o.sun.lon,s),[m,h]=k(o.moon.dec,o.moon.lon,s);if(i.uniform3f(i.getUniformLocation(this.prog,`uSunWorld`),f,-p,.24),i.uniform3f(i.getUniformLocation(this.prog,`uMoonWorld`),m,-h,.21),i.uniform1f(i.getUniformLocation(this.prog,`uMoonFrac`),o.moonFrac),i.uniform3f(i.getUniformLocation(this.prog,`uCamPos`),n[0],n[1],n[2]),i.uniform1f(i.getUniformLocation(this.prog,`uFocusDist`),this.dist),i.uniform3f(i.getUniformLocation(this.prog,`uSkyCol`),r[0],r[1],r[2]),i.uniform3f(i.getUniformLocation(this.prog,`uWxFlags`),+!!this.showClouds,+!!this.showPrecip,0),i.uniform1f(i.getUniformLocation(this.prog,`uTime`),performance.now()/1e3%1e4),i.uniform4f(i.getUniformLocation(this.prog,`uDetailMerc`),this.detailMerc[0],this.detailMerc[1],this.detailMerc[2],this.detailMerc[3]),i.uniform2f(i.getUniformLocation(this.prog,`uDetailCenter`),this.detailCenter[0],this.detailCenter[1]),i.uniform2f(i.getUniformLocation(this.prog,`uDetailScale`),this.detailScale[0],this.detailScale[1]),i.uniform1f(i.getUniformLocation(this.prog,`uDetailUseLinY`),this.detailUseLinY),i.uniform1f(i.getUniformLocation(this.prog,`uDetailAlpha`),this.detailAlpha),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texDay),i.uniform1i(i.getUniformLocation(this.prog,`uDay`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,this.texNight),i.uniform1i(i.getUniformLocation(this.prog,`uNight`),1),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this.texHeight),i.uniform1i(i.getUniformLocation(this.prog,`uHeight`),2),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.texWx),i.uniform1i(i.getUniformLocation(this.prog,`uWx`),3),i.activeTexture(i.TEXTURE4),i.bindTexture(i.TEXTURE_2D,this.texDetail),i.uniform1i(i.getUniformLocation(this.prog,`uDetail`),4),i.drawElements(i.TRIANGLES,this.idxCount,this.idxType||i.UNSIGNED_SHORT,0),this.showClouds&&this.cloudProg){i.useProgram(this.cloudProg),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),i.bindBuffer(i.ARRAY_BUFFER,this.vbo);let e=i.getAttribLocation(this.cloudProg,`aPos`);i.enableVertexAttribArray(e),i.vertexAttribPointer(e,2,i.FLOAT,!1,12,0);let r=i.getAttribLocation(this.cloudProg,`aElev`);r>=0&&(i.enableVertexAttribArray(r),i.vertexAttribPointer(r,1,i.FLOAT,!1,12,8)),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,this.ibo),i.uniformMatrix4fv(i.getUniformLocation(this.cloudProg,`uVP`),!1,t),i.uniform1f(i.getUniformLocation(this.cloudProg,`uLon0Rad`),s*y),i.uniform1f(i.getUniformLocation(this.cloudProg,`uRelief`),14*this.exag/20015e3),i.uniform1f(i.getUniformLocation(this.cloudProg,`uCloudZ`),.0115),i.uniform3f(i.getUniformLocation(this.cloudProg,`uSunDir3D`),Math.cos(u)*Math.cos(d),Math.cos(u)*Math.sin(d),Math.sin(u)),i.uniform3f(i.getUniformLocation(this.cloudProg,`uSunWorld`),f,-p,.24),i.uniform1f(i.getUniformLocation(this.cloudProg,`uTime`),performance.now()/1e3%1e4),i.uniform3f(i.getUniformLocation(this.cloudProg,`uCamPos`),n[0],n[1],n[2]),i.uniform1f(i.getUniformLocation(this.cloudProg,`uFocusDist`),this.dist),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texWx),i.uniform1i(i.getUniformLocation(this.cloudProg,`uWx`),0),i.drawElements(i.TRIANGLES,this.idxCount,this.idxType||i.UNSIGNED_SHORT,0),i.depthMask(!0),i.disable(i.BLEND)}if(this.showAurora&&this.auroraProg&&this.auroraVbo&&this.auroraIbo){i.useProgram(this.auroraProg),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE),i.depthMask(!1),i.bindBuffer(i.ARRAY_BUFFER,this.auroraVbo);let e=i.getAttribLocation(this.auroraProg,`aRing`);i.enableVertexAttribArray(e),i.vertexAttribPointer(e,2,i.FLOAT,!1,8,0),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,this.auroraIbo),i.uniformMatrix4fv(i.getUniformLocation(this.auroraProg,`uVP`),!1,t),i.uniform1f(i.getUniformLocation(this.auroraProg,`uTime`),performance.now()/1e3%1e4);let n=Math.max(.95,Math.min(1.25,N/4));i.uniform1f(i.getUniformLocation(this.auroraProg,`uIntensity`),n);for(let[e,t,n,r]of[[.116,.022,.115,0],[.146,.026,.095,3.7]])i.uniform1f(i.getUniformLocation(this.auroraProg,`uRadius`),e),i.uniform1f(i.getUniformLocation(this.auroraProg,`uBaseZ`),t),i.uniform1f(i.getUniformLocation(this.auroraProg,`uHeight`),n),i.uniform1f(i.getUniformLocation(this.auroraProg,`uSeed`),r),i.drawElements(i.TRIANGLES,this.auroraIdxCount,i.UNSIGNED_SHORT,0);i.depthMask(!0),i.disable(i.BLEND)}if(this.showPrecip&&this.precipProg&&this.precipVbo&&this.precipCount>0){i.useProgram(this.precipProg),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),i.bindBuffer(i.ARRAY_BUFFER,this.precipVbo),i.bufferData(i.ARRAY_BUFFER,this.precipBuf.subarray(0,this.precipCount*4),i.DYNAMIC_DRAW);let e=i.getAttribLocation(this.precipProg,`aPos`);i.enableVertexAttribArray(e),i.vertexAttribPointer(e,3,i.FLOAT,!1,16,0);let n=i.getAttribLocation(this.precipProg,`aKind`);n>=0&&(i.enableVertexAttribArray(n),i.vertexAttribPointer(n,1,i.FLOAT,!1,16,12)),i.uniformMatrix4fv(i.getUniformLocation(this.precipProg,`uVP`),!1,t),i.uniform1f(i.getUniformLocation(this.precipProg,`uDpr`),Math.min(devicePixelRatio||1,2)),i.uniform1f(i.getUniformLocation(this.precipProg,`uDist`),this.dist),i.drawArrays(i.POINTS,0,this.precipCount),i.depthMask(!0),i.disable(i.BLEND)}}renderFrame(){if(this.xrHandle)return;let t=performance.now(),n=Math.min(.1,Math.max(0,(t-this.lastFrameMs)/1e3));if(this.lastFrameMs=t,this.playing&&(this.offsetMin+=K[this.speedIdx][0]*n/60,this.offsetMin>720&&(this.offsetMin-=1440),this.timeSlider.value=String(Math.round(this.offsetMin))),this.flyAnim){let e=this.flyAnim,n=Math.min(1,(t-e.t0)/e.dur),r=1-(1-n)**3;this.tx=e.x0+(e.x1-e.x0)*r,this.ty=e.y0+(e.y1-e.y0)*r,this.dist=e.d0+(e.d1-e.d0)*r,this.pitch=e.p0+(e.p1-e.p0)*r,this.pitchSlider.value=String(Math.round(this.pitch)),n>=1&&(this.flyAnim=null)}else this.pointers.size===0&&(Math.abs(this.vx)>1e-5||Math.abs(this.vy)>1e-5)&&(this.tx=Math.max(-.92,Math.min(.92,this.tx+this.vx)),this.ty=Math.max(-.92,Math.min(.92,this.ty+this.vy)),this.vx*=.88,this.vy*=.88);let r=new Date(this.deps.now().getTime()+this.offsetMin*6e4),i=e(r),a=this.deps.lon0(),o=this.glCv.width/Math.max(1,this.glCv.height),{vp:s,eye:c}=this.buildVP(o),{skyRgb:l,dayF:d,twiF:f}=this.camSkyState(i,a);this.refreshWeatherTex(r.getTime()),this.maybeLoadDetailPatch(a),u(`fly3d`,this.root,this.detailAlpha>.05);let p=String(r.getHours()).padStart(2,`0`),m=String(r.getMinutes()).padStart(2,`0`);this.infoPill.textContent=`3D · ${p}:${m}`;let h=this.gl;h&&(h.clearColor(l[0],l[1],l[2],1),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),this.renderDiscWithVP(s,c,l)),this.drawOverlay(s,a,r,i,d,f)}drawOverlay(e,t,n,r,a,o){let l=this.hudCtx,u=this.hudCv.width,f=this.hudCv.height,p=Math.min(devicePixelRatio||1,3);l.clearRect(0,0,u,f);let m=c(),h=(t,n,r)=>O(e,t,-n,r,u,f),g=performance.now()/1e3,_=14*this.exag/20015e3,[v,S]=A(this.tx,this.ty,t),T=this.curFields,E=this.curDFields,D=r.sun.dec*y,N=r.sun.lon*y,P=Math.cos(D)*Math.cos(N),F=Math.cos(D)*Math.sin(N),I=Math.sin(D),L=(e,t)=>{let n=e*y,r=t*y;return Math.cos(n)*Math.cos(r)*P+Math.cos(n)*Math.sin(r)*F+Math.sin(n)*I};if(this.showAurora&&o>.08){let e=l.createLinearGradient(0,0,0,f*.48);e.addColorStop(0,`rgba(255,112,67,${(.16*o).toFixed(3)})`),e.addColorStop(.45,`rgba(251,191,36,${(.1*o).toFixed(3)})`),e.addColorStop(1,`rgba(30,27,75,0)`),l.fillStyle=e,l.fillRect(0,0,u,f*.48)}let R=.0108;if(this.showPrecip&&T){let e=Math.min(72,Math.max(1.2,this.dist*74)),n=Math.min(170,e*1.45/Math.max(.28,Math.cos(v*y))),r=innerWidth<700?150:220,i=(e,t)=>Math.abs((e-t+540)%360-180),a=this.wetCells.filter(t=>Math.abs(t.lat-v)<=e*1.15&&i(t.lon,S)<=n*1.15);if(!a.length&&!this.forceStorm)this.dropPs.length&&(this.dropPs=[]),this.precipCount=0;else{let o=()=>{if(a.length){for(let e=0;e<12;e++){let e=a[Math.floor(Math.random()*a.length)],t=Math.max(-75,Math.min(82,e.lat+(Math.random()-.5)*4.2)),n=(e.lon+(Math.random()-.5)*4.2+540)%360-180,r=s(T,E,`prec`,t,n),i=s(T,E,`snow`,t,n),o=s(T,E,`temp`,t,n),c=i>=.05||r>=.14&&o<=1.2;if(c||r>=.18&&o>1.2)return{lat:t,lon:n,z:Math.random()*R,vz:R*(c?.02+Math.random()*.014:.092+Math.random()*.055),splash:0,kind:c?`snow`:`rain`}}return null}return{lat:Math.max(-75,Math.min(82,v+(Math.random()-.5)*e*.8)),lon:(S+(Math.random()-.5)*n*.8+540)%360-180,z:Math.random()*R,vz:R*.095,splash:0,kind:`rain`}},c=this.forceStorm?r:Math.min(r,Math.max(24,a.length*10));for(;this.dropPs.length<c;){let e=o();if(!e)break;this.dropPs.push(e)}this.dropPs.length>c&&(this.dropPs.length=c);let u=!!(this.precipProg&&this.precipVbo),d=0;u||(l.save(),l.lineCap=`round`);for(let r=0;r<this.dropPs.length;r++){let a=this.dropPs[r],c=a.kind===`snow`,f=s(T,E,`prec`,a.lat,a.lon),m=s(T,E,`snow`,a.lat,a.lon),y=s(T,E,`temp`,a.lat,a.lon);if(!(this.forceStorm||(c?m>=.04||f>=.12&&y<=1.5:f>=.16&&y>1))||Math.abs(a.lat-v)>e*1.15||i(a.lon,S)>n*1.15){let e=o();e?Object.assign(a,e):a.z=-1;continue}let[b,x]=k(a.lat,a.lon,t),C=Math.max(0,this.sampleWorldElevM(b,x,t))*_;if(a.z-=a.vz,c&&(a.lon+=Math.sin(g*2.1+a.lat*11)*.006),a.z<=4e-4){let e=o();e&&Object.assign(a,e,{z:R*(.85+Math.random()*.15)})}else if(u)d<699&&(this.precipBuf[d*4]=b,this.precipBuf[d*4+1]=-x,this.precipBuf[d*4+2]=C+a.z,this.precipBuf[d*4+3]=+!!c,d++);else{let e=s(T,E,`u`,a.lat,a.lon),n=s(T,E,`v`,a.lat,a.lon),r=c?0:R*.14,[i,o]=k(a.lat+n*.0025,a.lon+e*.0025,t),u=h(i,o,C+a.z+r),d=h(b,x,C+a.z);if(!u.visible||!d.visible)continue;if(c)l.fillStyle=`rgba(244,249,255,0.82)`,l.beginPath(),l.arc(d.sx,d.sy,Math.max(.85,1.15*p),0,Math.PI*2),l.fill();else{let e=l.createLinearGradient(u.sx,u.sy,d.sx,d.sy);e.addColorStop(0,`rgba(186,226,255,0.04)`),e.addColorStop(1,`rgba(218,242,255,0.62)`),l.strokeStyle=e,l.lineWidth=Math.max(.55,.72*p),l.beginPath(),l.moveTo(u.sx,u.sy),l.lineTo(d.sx,d.sy),l.stroke()}}}u?this.precipCount=d:l.restore()}}else this.precipCount=0;if(this.showWind&&T){let e=innerWidth<700?115:175,n=Math.min(72,Math.max(1.2,this.dist*74)),r=Math.min(170,n*1.4/Math.max(.28,Math.cos(v*y))),i=()=>{let e=Math.max(-72,Math.min(82,v+(Math.random()-.5)*n*1.7)),t=(S+(Math.random()-.5)*r*1.7+540)%360-180;return{lat:e,lon:t,age:Math.floor(Math.random()*40),maxAge:62+Math.floor(Math.random()*34),trail:[[e,t]]}};for(;this.windPs.length<e;)this.windPs.push(i());let a=e=>e>18?`#fb7185`:e>13?`#fb923c`:e>8?`#fde047`:e>4?`#34d399`:`#7dd3fc`;l.save(),l.lineCap=`round`,l.lineJoin=`round`;for(let e of this.windPs){if(++e.age>e.maxAge||Math.abs(e.lat-v)>n*1.15){Object.assign(e,i(),{age:0});continue}let r=s(T,E,`u`,e.lat,e.lon),o=s(T,E,`v`,e.lat,e.lon),c=Math.hypot(r,o);if(!isFinite(c)||c<.25){Object.assign(e,i(),{age:0});continue}let u=Math.max(.008,this.dist*.095),d=Math.max(-80,Math.min(84,e.lat+o*u*.85)),f=(e.lon+r*u*.85/Math.max(.24,Math.cos(e.lat*y))+540)%360-180;if(e.lat=d,e.lon=f,e.trail.push([d,f]),e.trail.length>18&&e.trail.shift(),e.trail.length<3)continue;let m=Math.sin(e.age/e.maxAge*Math.PI),g=a(c),_=.0045;for(let n=1;n<e.trail.length;n++){let[r,i]=e.trail[n-1],[a,o]=e.trail[n];if(Math.abs(o-i)>120)continue;let[s,u]=k(r,i,t),[d,f]=k(a,o,t),v=h(s,u,_),y=h(d,f,_);if(!v.visible||!y.visible||Math.hypot(y.sx-v.sx,y.sy-v.sy)>95*p)continue;let b=n/(e.trail.length-1);l.globalAlpha=m*b*.86,l.strokeStyle=g,l.lineWidth=(.7+b*(1.25+Math.min(.85,c*.045)))*p,l.beginPath(),l.moveTo(v.sx,v.sy),l.lineTo(y.sx,y.sy),l.stroke()}}l.restore()}let z=null;if(this.showQibla){let e=this.deps.loc(),[n,r]=k(e.lat,e.lon,t),[i,a]=k(b,x,t),o=new Float32Array(121);for(let e=0;e<=120;e++){let s=e/120;o[e]=Math.max(0,this.sampleWorldElevM(n+(i-n)*s,r+(a-r)*s,t))*_}l.save(),l.lineJoin=`round`,l.lineCap=`round`,l.beginPath();let s=!1;for(let e=0;e<=120;e++){let t=e/120,c=(o[Math.max(0,e-1)]+o[e]*2+o[Math.min(120,e+1)])*.25+.001,u=h(n+(i-n)*t,r+(a-r)*t,c);u.visible?s?l.lineTo(u.sx,u.sy):(l.moveTo(u.sx,u.sy),s=!0):s=!1}l.strokeStyle=`rgba(16,185,129,0.34)`,l.lineWidth=5.5*p,l.stroke(),l.strokeStyle=`#34d399`,l.lineWidth=2*p,l.stroke();let c=h((n+i)*.5,(r+a)*.5,o[60]+.006);if(c.visible&&c.sx>30&&c.sx<u-30&&c.sy>50&&c.sy<f-155){let n=j(e.lat,e.lon,t),r=(m?`Qibla `:`القبلة `)+this.deps.num(n.toFixed(1))+`°`;l.font=`700 ${10.5*p}px ${C}`;let i=l.measureText(r).width+14*p,a=20*p;l.fillStyle=`rgba(6,78,59,0.88)`,l.strokeStyle=`#34d399`,l.lineWidth=1.2*p,l.beginPath(),l.roundRect(c.sx-i/2,c.sy-a/2,i,a,999),l.fill(),l.stroke(),l.fillStyle=`#ecfdf5`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(r,c.sx,c.sy+.5*p),z={x:c.sx-i/2-4*p,y:c.sy-a/2-4*p,w:i+8*p,h:a+8*p}}l.restore()}let B=(e,t,n,r)=>{let i=(90-e)/180;l.save(),l.beginPath();let a=!1;for(let e=0;e<=96;e++){let n=e/96*Math.PI*2,r=h(i*Math.sin(n),i*Math.cos(n),t);r.visible?a?l.lineTo(r.sx,r.sy):(l.moveTo(r.sx,r.sy),a=!0):a=!1}l.strokeStyle=n,l.lineWidth=1.3*p,l.setLineDash(r.map(e=>e*p)),l.stroke(),l.restore()};B(r.sun.dec,.24,`rgba(253,224,71,0.48)`,[6,5]),B(r.moon.dec,.21,`rgba(186,230,253,0.42)`,[4,4]);let V=Math.max(0,1-a*1.15);if(this.showStars&&V>.05){let e=i(n);if(e){let r=ee(n);l.save();for(let n=0;n<e.stars.length;n++){let[i,a,o,s]=e.stars[n];if(o>4.8)continue;let[c,d]=k(a,(i-r+540)%360-180,t),m=Math.hypot(c,d);if(m>1)continue;let _=h(c,d,.28+.34*Math.sqrt(Math.max(.02,1-m*m)));if(!_.visible||_.sx<0||_.sx>u||_.sy<0||_.sy>f)continue;let v=10**(-.36*(o-.5)),y=.72+.28*Math.sin(g*(2.6+n%9*.45)+n*1.7),b=Math.min(.96,Math.max(.22,v*.85))*y*V,x=Math.max(.55,Math.min(1.55,1.38-o*.18))*p,S=M(s);if(l.globalAlpha=b,o<1.5){let e=l.createRadialGradient(_.sx,_.sy,0,_.sx,_.sy,x*4.2);e.addColorStop(0,`#ffffff`),e.addColorStop(.35,S),e.addColorStop(1,`rgba(0,0,0,0)`),l.fillStyle=e,l.beginPath(),l.arc(_.sx,_.sy,x*4.2,0,Math.PI*2),l.fill(),l.strokeStyle=`#ffffff`,l.lineWidth=.65*p;let t=x*(2.8+1.2*y);l.beginPath(),l.moveTo(_.sx-t,_.sy),l.lineTo(_.sx+t,_.sy),l.moveTo(_.sx,_.sy-t),l.lineTo(_.sx,_.sy+t),l.stroke()}l.fillStyle=S,l.beginPath(),l.arc(_.sx,_.sy,x,0,Math.PI*2),l.fill()}if(this.showSkyLabels&&e.starNames?.length){let n=[],i=e=>e===`Polaris`?0:e===`Canopus`?1:e===`Sirius`?2:3,a=[...e.starNames].sort((e,t)=>i(e[3])-i(t[3]));l.globalAlpha=Math.min(.95,.35+V*.65),l.font=`600 ${9.2*p}px ${C}`,l.textAlign=`center`,l.textBaseline=`bottom`;for(let[e,i,o,s]of a){let[a,c]=k(i,(e-r+540)%360-180,t),d=Math.hypot(a,c);if(d>1)continue;let g=h(a,c,.28+.34*Math.sqrt(Math.max(.02,1-d*d)));if(!g.visible||g.sx<26||g.sx>u-26||g.sy<54||g.sy>f-150)continue;let _=m?s===`Polaris`?`Polaris (North)`:s===`Canopus`?`Canopus (South)`:s:s===`Polaris`?`القطبي (بولاريس)`:s===`Canopus`?`سهيل (الجنوبي)`:o,v=l.measureText(_).width+8*p,y=14*p,b=g.sx-v/2,x=g.sy-y-5*p;if(n.some(e=>b<e.x+e.w&&b+v>e.x&&x<e.y+e.h&&x+y>e.y))continue;n.push({x:b,y:x,w:v,h:y});let S=s===`Polaris`||s===`Canopus`;l.lineWidth=2.6*p,l.strokeStyle=`rgba(2,6,23,0.88)`,l.strokeText(_,g.sx,g.sy-6*p),l.fillStyle=S?`#fde68a`:`#dbeafe`,l.fillText(_,g.sx,g.sy-6*p)}}l.restore()}}let H={mercury:[`عطارد`,`Mercury`],venus:[`الزهرة`,`Venus`],mars:[`المريخ`,`Mars`],jupiter:[`المشتري`,`Jupiter`],saturn:[`زحل`,`Saturn`],uranus:[`أورانوس`,`Uranus`],neptune:[`نبتون`,`Neptune`]};if(this.showPlanets){let e=[];for(let n of r.planets){let r=n.id.toLowerCase(),[i,a]=k(n.lat,n.lon,t),o=h(i,a,.25);if(!o.visible||o.sx<16||o.sx>u-16||o.sy<45||o.sy>f-150)continue;l.save();let s=o.sx,c=o.sy;if(r===`saturn`){let e=5.4*p;l.strokeStyle=`rgba(243,218,162,0.88)`,l.lineWidth=2*p,l.beginPath(),l.ellipse(s,c,e*2.2,e*.62,-.35,0,Math.PI*2),l.stroke(),l.fillStyle=`#e7c67e`,l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(s,c,e*2.2,e*.62,-.35,0,Math.PI),l.stroke()}else if(r===`jupiter`){let e=6.8*p;l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fillStyle=`#e8d2a6`,l.fill(),l.save(),l.clip(),l.fillStyle=`#b96f43`,l.fillRect(s-e,c-e*.45,e*2,e*.28),l.fillStyle=`#c88b5a`,l.fillRect(s-e,c+e*.12,e*2,e*.3),l.restore()}else if(r===`mars`){let e=4.8*p;l.fillStyle=`#dc5a38`,l.shadowColor=`rgba(220,90,56,0.65)`,l.shadowBlur=6*p,l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fill(),l.shadowBlur=0}else if(r===`venus`){let e=5.4*p,t=l.createRadialGradient(s,c,0,s,c,e*2.5);t.addColorStop(0,`#fffef5`),t.addColorStop(.45,`rgba(254,243,199,0.88)`),t.addColorStop(1,`rgba(254,243,199,0)`),l.fillStyle=t,l.beginPath(),l.arc(s,c,e*2.5,0,Math.PI*2),l.fill(),l.fillStyle=`#fffbeb`,l.beginPath(),l.arc(s,c,e*.85,0,Math.PI*2),l.fill()}else if(r===`uranus`){let e=4.4*p;l.fillStyle=`#7dd3fc`,l.shadowColor=`rgba(125,211,252,0.55)`,l.shadowBlur=5*p,l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fill(),l.shadowBlur=0}else if(r===`neptune`){let e=4.4*p;l.fillStyle=`#60a5fa`,l.shadowColor=`rgba(96,165,250,0.55)`,l.shadowBlur=5*p,l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fill(),l.shadowBlur=0}else{let e=3.8*p;l.fillStyle=`#9ca3af`,l.beginPath(),l.arc(s,c,e,0,Math.PI*2),l.fill()}if(this.showSkyLabels){let t=H[r]||[n.id,n.id],i=m?t[1]:t[0];l.font=`700 ${9.5*p}px ${C}`,l.textAlign=`center`;let a=l.measureText(i).width+6*p,o=13*p,u=c-9.5*p;for(let t=0;t<3;t++){let n=s-a/2,r=u-o;if(!e.some(e=>n<e.x+e.w&&n+a>e.x&&r<e.y+e.h&&r+o>e.y))break;u=t===0?c+17*p:c-24*p}e.push({x:s-a/2,y:u-o,w:a,h:o}),l.lineWidth=2.6*p,l.strokeStyle=`rgba(2,6,23,0.88)`,l.strokeText(i,s,u),l.fillStyle=`#f8fafc`,l.fillText(i,s,u)}l.restore()}}let[U,W]=k(r.sun.dec,r.sun.lon,t),[G,K]=k(r.moon.dec,r.moon.lon,t),q=h(U,W,.24),J=h(U,W,.004),Y=h(G,K,.21),X=h(G,K,.004);if(q.visible){l.save(),J.visible&&(l.beginPath(),l.setLineDash([4*p,4*p]),l.moveTo(J.sx,J.sy),l.lineTo(q.sx,q.sy),l.strokeStyle=`rgba(253,224,71,0.42)`,l.lineWidth=1.1*p,l.stroke(),l.setLineDash([]));let e=12*p;l.globalCompositeOperation=`lighter`;let t=l.createRadialGradient(q.sx,q.sy,0,q.sx,q.sy,e*3.2);t.addColorStop(0,`rgba(255,250,225,0.96)`),t.addColorStop(.2,`rgba(255,225,140,0.78)`),t.addColorStop(.5,`rgba(255,190,80,0.24)`),t.addColorStop(1,`rgba(255,170,60,0)`),l.fillStyle=t,l.beginPath(),l.arc(q.sx,q.sy,e*3.2,0,Math.PI*2),l.fill();for(let t=0;t<12;t++){let n=t*Math.PI/6+.26,r=e*(t%3==0?3.4:t%2?1.9:2.5),i=e*.16,a=l.createLinearGradient(q.sx,q.sy,q.sx+Math.cos(n)*r,q.sy+Math.sin(n)*r);a.addColorStop(0,`rgba(255,245,210,0.92)`),a.addColorStop(1,`rgba(255,220,150,0)`),l.fillStyle=a,l.beginPath(),l.moveTo(q.sx+Math.cos(n+Math.PI/2)*i,q.sy+Math.sin(n+Math.PI/2)*i),l.lineTo(q.sx+Math.cos(n)*r,q.sy+Math.sin(n)*r),l.lineTo(q.sx+Math.cos(n-Math.PI/2)*i,q.sy+Math.sin(n-Math.PI/2)*i),l.fill()}if(t=l.createRadialGradient(q.sx,q.sy,0,q.sx,q.sy,e),t.addColorStop(0,`#fffef6`),t.addColorStop(.6,`#fff4c8`),t.addColorStop(1,`rgba(255,230,150,0)`),l.fillStyle=t,l.beginPath(),l.arc(q.sx,q.sy,e,0,Math.PI*2),l.fill(),this.showSkyLabels){l.globalCompositeOperation=`source-over`,l.font=`700 ${9.8*p}px ${C}`,l.textAlign=`center`,l.lineWidth=2.8*p,l.strokeStyle=`rgba(2,6,23,0.88)`;let t=m?`Sun`:`الشمس`;l.strokeText(t,q.sx,q.sy-e*1.45),l.fillStyle=`#fef08a`,l.fillText(t,q.sx,q.sy-e*1.45)}l.restore()}if(Y.visible){l.save(),X.visible&&(l.beginPath(),l.setLineDash([4*p,4*p]),l.moveTo(X.sx,X.sy),l.lineTo(Y.sx,Y.sy),l.strokeStyle=`rgba(186,230,253,0.40)`,l.lineWidth=1.1*p,l.stroke(),l.setLineDash([]));let e=13*p,t=r.moonFrac,n=q.visible?Math.atan2(q.sy-Y.sy,q.sx-Y.sx):0,i=l.createRadialGradient(Y.sx,Y.sy,e*.85,Y.sx,Y.sy,e*2.5);if(i.addColorStop(0,`rgba(220,230,255,${(.32*Math.max(.2,t)).toFixed(3)})`),i.addColorStop(1,`rgba(220,230,255,0)`),l.fillStyle=i,l.beginPath(),l.arc(Y.sx,Y.sy,e*2.5,0,Math.PI*2),l.fill(),l.save(),l.translate(Y.sx,Y.sy),l.rotate(n),l.drawImage(this.moonSprite(t),-e,-e,2*e,2*e),l.restore(),this.showSkyLabels){l.font=`700 ${9.5*p}px ${C}`,l.textAlign=`center`,l.lineWidth=2.6*p,l.strokeStyle=`rgba(2,6,23,0.88)`;let t=m?`Moon`:`القمر`;l.strokeText(t,Y.sx,Y.sy-e-6*p),l.fillStyle=`#e0f2fe`,l.fillText(t,Y.sx,Y.sy-e-6*p)}l.restore()}let Z=[];z&&Z.push(z);let te=(e,t,n,r,i,a)=>n>=.04||t>=.08&&r<=1.2?`snow`:t>=.9?`storm`:t>=.12?`rain`:i>=14&&e<.55?`dust`:e>=.72?`cloudy`:e>=.28?a?`partly`:`cloudy`:a?`clear`:`night`,ne=e=>e>18?`#fb7185`:e>13?`#fb923c`:e>8?`#fde047`:e>4?`#34d399`:`#7dd3fc`,Q=(e,n,r,i,a,o,c=!1)=>{let[d,m]=k(n,r,t),g=Math.max(0,this.sampleWorldElevM(d,m,t))*_+.0018,v=h(d,m,g);if(!v.visible||v.sx<28||v.sx>u-28||v.sy<54||v.sy>f-155)return;let b=!!T,x=b?s(T,E,`temp`,n,r):0,S=b?s(T,E,`cloud`,n,r):0,ee=b?s(T,E,`prec`,n,r):0,w=b?s(T,E,`snow`,n,r):0,D=b?s(T,E,`u`,n,r):0,O=b?s(T,E,`v`,n,r):0,A=Math.hypot(D,O),j=L(n,r)>-.04,M=te(S,ee,w,x,A,j),N=b?this.wxImgs[M]:null,P=!!(N&&N.complete&&N.naturalWidth>0),F=b&&isFinite(x)?`\u200E${Math.round(x)}°`:``;l.font=`700 ${i}px ${C}`;let I=l.measureText(e).width,R=Math.max(8.5*p,i*.86);l.font=`700 ${R}px ${C}`;let z=F?l.measureText(F).width:0,B=P?Math.round(i*1.45):0,V=b&&A>=.4?Math.round(i*.95):0,H=b?6*p:5*p,U=3.5*p,W=H*2+(B?B+U:0)+I+(z?U+z:0)+(V?U+V:0),G=Math.max(i+7*p,B+3*p),K=v.sx-W/2,q=v.sy-G-3.5*p;if(!(K<6||K+W>u-6||q<44)){for(let e of Z)if(K<e.x+e.w&&K+W>e.x&&q<e.y+e.h&&q+G>e.y)return;if(Z.push({x:K-2*p,y:q-2*p,w:W+4*p,h:G+4*p}),l.save(),o&&(l.fillStyle=o,l.beginPath(),l.arc(v.sx,v.sy,2.7*p,0,Math.PI*2),l.fill()),b){l.fillStyle=c?`rgba(8,15,32,0.74)`:`rgba(8,15,32,0.58)`,l.strokeStyle=c?`rgba(148,197,255,0.34)`:`rgba(255,255,255,0.16)`,l.lineWidth=.9*p,l.beginPath(),l.roundRect(K,q,W,G,999),l.fill(),l.stroke();let o=q+G/2,s=K+H;if(P&&N&&(l.drawImage(N,s,o-B/2,B,B),s+=B+U),l.font=`700 ${i}px ${C}`,l.textAlign=`left`,l.textBaseline=`middle`,l.fillStyle=a,l.fillText(e,s,o+.5*p),s+=I,z&&(s+=U,l.font=`700 ${R}px ${C}`,l.fillStyle=x>=30?`#fdba74`:x<=2?`#93c5fd`:`#fde68a`,l.fillText(F,s,o+.5*p),s+=z),V){s+=U+V*.5;let e=.4,[i,a]=k(n,r,t),[c,u]=k(Math.max(-84,Math.min(84,n+O/Math.max(.1,A)*e)),r+D/Math.max(.1,A)*e/Math.max(.25,Math.cos(n*y)),t),d=h(i,a,g),f=h(c,u,g),m=d.visible&&f.visible?Math.atan2(f.sy-d.sy,f.sx-d.sx):Math.atan2(-O,D),_=V*.44;l.save(),l.translate(s,o),l.rotate(m),l.strokeStyle=ne(A),l.fillStyle=ne(A),l.lineWidth=Math.max(1,1.3*p),l.lineCap=`round`,l.beginPath(),l.moveTo(-_,0),l.lineTo(_*.75,0),l.stroke(),l.beginPath(),l.moveTo(_,0),l.lineTo(_*.15,-_*.52),l.lineTo(_*.15,_*.52),l.closePath(),l.fill(),l.restore()}}else l.font=`700 ${i}px ${C}`,l.textAlign=`center`,l.textBaseline=`bottom`,l.lineWidth=3*p,l.strokeStyle=`rgba(2,6,23,0.88)`,l.strokeText(e,v.sx,v.sy-3*p),l.fillStyle=a,l.fillText(e,v.sx,v.sy-3*p);l.restore()}},$=this.showCities?d():null;if($&&this.dist<=.65)for(let e of $)e.i===`PSE`?Q(m?e.e:e.a,32.05,35.35,11*p,`#fde68a`,void 0,!0):e.i===`ISR`&&Q(m?e.e:e.a,30.8,34.75,10*p,`#fca5a5`);if(this.showCities)for(let e of w)!e.major&&this.dist>.85||Q(m?e.en:e.ar,e.lat,e.lon,10.5*p,`#ffffff`,`#38bdf8`,!!e.major);if($){let e=this.dist>1.1?140:this.dist>.55?35:4;for(let t of $)t.i===`PSE`||t.i===`ISR`||t.s<e||Q(m?t.e:t.a,t.l[1],t.l[0],9.5*p,`#e2e8f0`)}}},J=null;function Y(e,t){J||=new q(e),J.open(t)}export{Y as openFly3D};