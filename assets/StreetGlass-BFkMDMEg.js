import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{n as t}from"./vanilla-DWazTVni.js";import{Lt as n,j as r,ta as i}from"./three.core-BF58tRDi.js";import{i as a}from"./SceneAtmosphere-Izoo4pbD.js";import{t as o}from"./jsx-runtime-LKYXHABd.js";var s=e(t(),1),c=o();function l(e){let t=[],i=[];for(let[n,r,a,o,s]of e)for(let[e,c]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])t.push(n+(e-.5)*o,r+(c-.5)*s,a),i.push(e,c);let a=new r;return a.setAttribute(`position`,new n(t,3)),a.setAttribute(`uv`,new n(i,2)),a}var u=new i({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:a(),vertexShader:`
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
    }`});function d({panes:e}){let t=(0,s.useMemo)(()=>l(e),[e]);return(0,s.useEffect)(()=>()=>t.dispose(),[t]),(0,c.jsx)(`mesh`,{geometry:t,material:u})}export{d as t};