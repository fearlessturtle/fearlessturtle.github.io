import{t as e}from"./chunk-JWPE2WC7-D5wOsEYA-ByQIYc0j.js";import{D as t,E as n,O as r,X as i,Y as a,a as o,a0 as s,a1 as c,aE as l,aQ as u,b4 as d,b5 as f,b6 as p,b8 as m,bk as h,f as g,s as _,t as v}from"./mermaid.core-Ny-dtRtT-BwfO0m-p.js";import{n as y}from"./cynefin-EF2NZ3EQ-DtARj4aR-xKB6f3zi.js";import"./transform-ZRNXt5CV-B-ivhEkI.js";import{t as b}from"./arc-CfRl5qFh-BobKgTR1.js";import{n as x}from"./ordinal-DkyryJlW-CNVI6f-k.js";function S(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function C(e){return e}function w(){var e=C,t=S,r=null,i=n(0),a=n(h),o=n(0);function s(n){var s,c=(n=g(n)).length,l,u,d=0,f=Array(c),p=Array(c),m=+i.apply(this,arguments),_=Math.min(h,Math.max(-h,a.apply(this,arguments)-m)),v,y=Math.min(Math.abs(_)/c,o.apply(this,arguments)),b=y*(_<0?-1:1),x;for(s=0;s<c;++s)(x=p[f[s]=s]=+e(n[s],s,n))>0&&(d+=x);for(t==null?r!=null&&f.sort(function(e,t){return r(n[e],n[t])}):f.sort(function(e,n){return t(p[e],p[n])}),s=0,u=d?(_-c*b)/d:0;s<c;++s,m=v)l=f[s],x=p[l],v=m+(x>0?x*u:0)+b,p[l]={data:n[l],index:s,value:x,startAngle:m,endAngle:v,padAngle:y};return p}return s.value=function(t){return arguments.length?(e=typeof t==`function`?t:n(+t),s):e},s.sortValues=function(e){return arguments.length?(t=e,r=null,s):t},s.sort=function(e){return arguments.length?(r=e,t=null,s):r},s.startAngle=function(e){return arguments.length?(i=typeof e==`function`?e:n(+e),s):i},s.endAngle=function(e){return arguments.length?(a=typeof e==`function`?e:n(+e),s):a},s.padAngle=function(e){return arguments.length?(o=typeof e==`function`?e:n(+e),s):o},s}var T=r.pie,E={sections:new Map,showData:!1},D=E.sections,O=E.showData,k=structuredClone(T),A={getConfig:o(()=>structuredClone(k),`getConfig`),clear:o(()=>{D=new Map,O=E.showData,v()},`clear`),setDiagramTitle:m,getDiagramTitle:c,setAccTitle:p,getAccTitle:a,setAccDescription:f,getAccDescription:i,addSection:o(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);D.has(e)||(D.set(e,t),l.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:o(()=>D,`getSections`),setShowData:o(e=>{O=e},`setShowData`),getShowData:o(()=>O,`getShowData`)},j=o((t,n)=>{e(t,n),n.setShowData(t.showData),t.sections.map(n.addSection)},`populateDb`),M={parse:o(async e=>{let t=await y(`pie`,e);l.debug(t),j(t,A)},`parse`)},N=o(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),P=o(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return w().value(e=>e.value).sort(null)(n)},`createPieArcs`),F={parser:M,db:A,renderer:{draw:o((e,n,r,i)=>{l.debug(`rendering pie chart
`+e);let a=i.db,o=s(),c=_(a.getConfig(),o.pie),f=d(n),p=f.append(`g`);p.attr(`transform`,`translate(225,225)`);let{themeVariables:m}=o,[h]=u(m.pieOuterStrokeWidth);h??=2;let g=c.legendPosition,v=c.textPosition,y=c.donutHole>0&&c.donutHole<=.9?c.donutHole:0,S=b().innerRadius(y*185).outerRadius(185),C=b().innerRadius(185*v).outerRadius(185*v),w=p.append(`g`);w.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+h/2).attr(`class`,`pieOuterCircle`);let T=a.getSections(),E=P(T),D=[m.pie1,m.pie2,m.pie3,m.pie4,m.pie5,m.pie6,m.pie7,m.pie8,m.pie9,m.pie10,m.pie11,m.pie12],O=0;T.forEach(e=>{O+=e});let k=E.filter(e=>(e.data.value/O*100).toFixed(0)!==`0`),A=x(D).domain([...T.keys()]);w.selectAll(`mySlices`).data(k).enter().append(`path`).attr(`d`,S).attr(`fill`,e=>A(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return c.highlightSlice===`hover`?t+=` highlightedOnHover`:c.highlightSlice===e.data.label&&(t+=` highlighted`),t}),w.selectAll(`mySlices`).data(k).enter().append(`text`).text(e=>(e.data.value/O*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+C.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let j=p.append(`text`).text(a.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),M=[...T.entries()].map(([e,t])=>({label:e,value:t})),N=p.selectAll(`.legend`).data(M).enter().append(`g`).attr(`class`,`legend`);N.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>A(e.label)).style(`stroke`,e=>A(e.label)),N.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>a.getShowData()?`${e.label} [${e.value}]`:e.label);let F=Math.max(...N.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),I=450,L=490,R=M.length*22;switch(g){case`center`:N.attr(`transform`,(e,t)=>{let n=22*M.length/2,r=-F/2-22,i=t*22-n;return`translate(`+r+`,`+i+`)`});break;case`top`:I+=R,N.attr(`transform`,(e,t)=>`translate(${-F/2-22}, ${t*22-185})`),w.attr(`transform`,()=>`translate(0, ${R+22})`);break;case`bottom`:I+=R,N.attr(`transform`,(e,t)=>{let n=-F/2-22,r=t*22- -207;return`translate(`+n+`,`+r+`)`});break;case`left`:L+=22+F,N.attr(`transform`,(e,t)=>{let n=22*M.length/2;return`translate(-207,`+(t*22-n)+`)`}),w.attr(`transform`,()=>`translate(${F+18+4}, 0)`);break;default:L+=22+F,N.attr(`transform`,(e,t)=>{let n=22*M.length/2;return`translate(216,`+(t*22-n)+`)`})}let z=j.node()?.getBoundingClientRect().width??0,B=225-z/2,V=225+z/2,H=Math.min(0,B),U=Math.max(L,V)-H;f.attr(`viewBox`,`${H} 0 ${U} ${I}`),t(f,I,U,c.useMaxWidth)},`draw`)},styles:N};export{F as diagram};
//# sourceMappingURL=pieDiagram-36ENHN4W-Dyd1pi2k-Cy_ceJwT.js.map