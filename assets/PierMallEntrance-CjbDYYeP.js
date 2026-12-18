import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{n as t}from"./vanilla-DWazTVni.js";import{L as n,Lt as r,Qi as i,j as a,ta as o}from"./three.core-BF58tRDi.js";import{i as s}from"./SceneAtmosphere-C3gUCuSB.js";import{t as c}from"./jsx-runtime-LKYXHABd.js";import{B as l,O as u,ls as d}from"./index-BGLs06Kh.js";import{s as f}from"./react-three-fiber.esm-gMqt66JG.js";import{t as p}from"./worldStore-BmlrqDaB.js";import{t as m}from"./Joinery-BjdSQSy-.js";import"./MoorShelters-C64gewHQ.js";var h=e(t(),1),g=c();function _(e){let t=[],n=[];for(let[r,i,a,o,s]of e)for(let[e,c]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])t.push(r+(e-.5)*o,i+(c-.5)*s,a),n.push(e,c);let i=new a;return i.setAttribute(`position`,new r(t,3)),i.setAttribute(`uv`,new r(n,2)),i}var v=new o({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:s(),vertexShader:`
    varying vec3 surface, outward;
    varying vec2 pane;
    void main(){
      pane=uv;
      surface=(modelMatrix*vec4(position,1.)).xyz;
      outward=normalize(mat3(modelMatrix)*vec3(0.,0.,1.));
      gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
    }`,fragmentShader:`
    varying vec3 surface, outward;
    varying vec2 pane;
    uniform vec3 sunDirection,sunTint;
    void main(){
      vec3 view=normalize(cameraPosition-surface);
      vec3 bounce=reflect(-view,outward);
      float edge=1.-clamp(abs(dot(view,outward)),0.,1.);
      float fresnel=.055+.39*pow(edge,3.);
      // Reflection moves with the observer. Limit the virtual sightline
      // at grazing angles and let the displays show through at eye level.
      float travel=8./max(.28,abs(dot(bounce,outward)));
      vec3 opposite=surface+travel*bounce;
      vec2 projected=vec2(dot(opposite.xz,vec2(outward.z,-outward.x)),opposite.y);
      float cloud=.5+.5*sin(projected.x*.43+sin(projected.y*.92));
      float sky=smoothstep(.02,.47,bounce.y);
      vec3 tint=mix(vec3(.125,.185,.2),vec3(.58,.76,.88),sky);
      tint=mix(tint,vec3(.85,.87,.88),sky*.29*cloud);
      float band=1.-smoothstep(.015,.12,abs(bounce.y+.035));
      tint+=vec3(.22,.19,.14)*band;
      float haze=pow(max(0.,dot(bounce,sunDirection)),18.);
      float shine=pow(max(0.,dot(bounce,sunDirection)),380.);
      vec2 margin=min(pane,1.-pane);
      float rim=1.-smoothstep(0.,.013,min(margin.x,margin.y));
      float alpha=fresnel+.11*sky+.12*haze+.28*shine+.16*rim;
      gl_FragColor=vec4(tint+sunTint*(.42*haze+2.*shine),gl_FrontFacing?min(.56,alpha):.055);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function y({panes:e}){let t=(0,h.useMemo)(()=>_(e),[e]);return(0,h.useEffect)(()=>()=>t.dispose(),[t]),(0,g.jsx)(`mesh`,{geometry:t,material:v})}function b(){let e=document.createElement(`canvas`);e.width=384,e.height=640;let t=e.getContext(`2d`);if(!t)return null;let r=t.createLinearGradient(0,0,0,640);for(let[e,t]of[[0,`#10333b`],[.38,`#28616a`],[.68,`#80aaa4`],[.69,`#175059`],[1,`#0f3037`]])r.addColorStop(e,t);t.fillStyle=r,t.fillRect(0,0,384,640);let a=t.createLinearGradient(0,0,384,280);a.addColorStop(0,`#b7803c`),a.addColorStop(.46,`#ffe9ad`),a.addColorStop(1,`#c69957`),t.strokeStyle=a,t.lineWidth=4,t.strokeRect(14,14,356,612),t.save(),t.beginPath(),t.rect(21,21,342,598),t.clip();let o=(e,n,r,i)=>{t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke()};t.lineWidth=2;for(let e=1;e<16;e++){let t=e*Math.PI/32;o(103*Math.sin(t),443-103*Math.cos(t),610*Math.sin(t),443-610*Math.cos(t))}for(let e of[98,105,334,342,403])t.beginPath(),t.arc(0,443,e,-Math.PI/2,0),t.stroke();t.fillStyle=a,t.beginPath(),t.arc(0,443,86,-Math.PI/2,0),t.lineTo(0,443),t.fill(),t.lineWidth=3,t.fillStyle=`#0d363b`;for(let e of[[[112,405],[224,197],[224,405]],[[236,221],[315,405],[236,405]],[[92,418],[337,418],[301,458],[132,458]]]){t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.closePath(),t.fill(),t.stroke()}o(230,181,230,418);for(let e=0;e<7;e++){let n=463+e*22;t.beginPath(),t.moveTo(0,n);for(let e=0;e<4;e++)t.bezierCurveTo(e*96+24,n-17,e*96+72,n+17,e*96+96,n);t.strokeStyle=e%3==0?a:`#79a6a3`,t.stroke()}t.restore();let s=new n(e);return s.colorSpace=i,s.anisotropy=4,s}function x(){let e=(0,h.useMemo)(b,[]);return(0,h.useEffect)(()=>()=>e?.dispose(),[e]),e}var S=[[0,0,.004,1,1]];function C({side:e,market:t=!1,map:n}){return n?(0,g.jsxs)(`group`,{position:t?[e*.702,1.325,.624]:[e*.684,1.22,.096],scale:[e*(t?1.2:1.19),t?2.06:1.88,1],children:[(0,g.jsxs)(`mesh`,{children:[(0,g.jsx)(`planeGeometry`,{}),(0,g.jsx)(`meshStandardMaterial`,{map:n,emissiveMap:n,emissive:`#fff1d3`,emissiveIntensity:.22,roughness:.29})]}),(0,g.jsx)(y,{panes:S})]}):null}var w=`#10393f`,T=`#d2a55c`,E=`#fff1cd`,D=[[0,2.86,0,3.42,.77,.36,w],[0,3.3,.28,3.58,.13,1.14,T],[0,3.23,.28,3.54,.08,1.1,w],[0,2.51,.2,3.38,.048,.06,T],[0,.023,.37,3.3,.044,1.18,T],[0,.049,.36,3.04,.015,1.08,w]],O=[[],[]];for(let e of[-1,1]){D.push([e*1.5,1.27,0,.38,2.55,.48,w],[e*1.5,1.39,.248,.049,2.04,.025,T],[e*1.5,.16,0,.46,.32,.56,T]);let t=O[e<0?0:1];t.push([e*.65,1.25,.05,1.3,2.48,.076,`#28545a`],[e*.048,1.25,.107,.09,2.5,.06,T],[e*.17,1.21,.18,.045,.86,.075,T]);for(let n of[.25,2.19,2.42])t.push([e*.65,n,.11,1.3,.045,.06,T])}for(let e=-6;e<=6;e++)D.push([e*.254,3.17,.78,.074,.05,.055,E]);function k({id:e}){let t=u[e],n=x(),r=(0,h.useRef)(null),i=(0,h.useRef)(null),a=(0,h.useRef)(0);return f((t,n)=>{let{transition:o,reducedMotion:s}=p.getState(),c=!s&&o.phase===`fadeOut`&&o.entrance===e,l=a.current=c?Math.min(1,a.current+n/.82):0,u=.99*l*l*(3-2*l);r.current&&i.current&&(r.current.position.x=-u,i.current.position.x=u)}),(0,g.jsxs)(`group`,{position:[t.x,e===`marina`?0:t.deck,t.z],rotation:[0,t.yaw,0],children:[(0,g.jsx)(d,{args:[1.71,1.6,.22],position:[0,1.6,0]}),(0,g.jsx)(m,{pieces:D}),(0,g.jsxs)(`mesh`,{position:[0,1.25,-.05],children:[(0,g.jsx)(`planeGeometry`,{args:[2.63,2.52]}),(0,g.jsx)(`meshBasicMaterial`,{color:`#ffe3ab`,toneMapped:!1})]}),(0,g.jsxs)(`group`,{ref:r,children:[(0,g.jsx)(m,{pieces:O[0]}),(0,g.jsx)(C,{map:n,side:-1})]}),(0,g.jsxs)(`group`,{ref:i,children:[(0,g.jsx)(m,{pieces:O[1]}),(0,g.jsx)(C,{map:n,side:1})]}),e===`pier`&&(0,g.jsx)(l,{position:[0,2.9,-.19],rotation:[0,Math.PI,0],fontSize:.22,color:E,children:`CENTRAL MALL`}),(0,g.jsx)(l,{position:[0,2.965,.19],fontSize:.264,letterSpacing:.09,color:E,children:`CENTRAL MALL`}),(0,g.jsx)(l,{position:[0,2.68,.19],fontSize:.12,letterSpacing:.11,color:T,children:`VASTA   /   GRAND ATRIUM`}),(0,g.jsx)(l,{position:[0,.061,.42],rotation:[-Math.PI/2,0,0],fontSize:.149,color:E,children:t.label.toUpperCase()})]})}export{y as i,C as n,x as r,k as t};