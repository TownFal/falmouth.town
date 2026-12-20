import{mr as e}from"./three.core-BF58tRDi.js";function t(t){let n=new e({color:t,roughness:.39,metalness:.025});return n.onBeforeCompile=e=>{e.vertexShader=`varying vec2 slab;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 slab = (modelMatrix * vec4(position,1.)).xz / 1.2;`),e.fragmentShader=`varying vec2 slab;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 cell=floor(slab);
      vec2 edge=abs(fract(slab-.5)-.5);
      vec2 px=max(fwidth(slab),vec2(.001));
      vec2 seam=(1.-smoothstep(vec2(.0),px+.003,edge))*min(vec2(1.),.009/px);
      float shade=fract(52.982*fract(dot(cell,vec2(.0671,.00583))));
      float vein=sin(slab.x*4.+slab.y*7.+sin(slab.x*3.));
      diffuseColor.rgb *= .966+.068*shade+.009*vein-.28*max(seam.x,seam.y);
    `)},n}export{t};