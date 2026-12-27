import{B as e,G as t,H as n,I as r,K as i,L as a,R as o,U as s,V as c,W as l,z as u}from"./index-vXZoqlaJ.js";var d=16,f=3,p=.0025,m=.0055,h={passo:`Passo`,casco:`Casco do cavalo`,corte:`Machado`,arvore:`Árvore caindo`,picareta:`Picareta`,pedra:`Rocha quebrando`,cristal:`Pegar pedra da alma`,sopro:`Golpe no ar`,pesado:`Golpe pesado`,lamina:`Adaga`,acerto:`Golpe no inimigo`,dano:`Herói ferido`,morte:`Monstro morrendo`,polvora:`Garrucha`,explosao:`Explosão`,arco:`Flecha`,raio:`Raio`,magia:`Magia`,runa:`Runa`,obra:`Obra pronta`,acende:`Fogueira acendendo`,almas:`Alma no sacrifício`,fogo:`Fogueira`,coracao:`Coração`,queda:`Herói caindo`,horda:`Horda chegando`,madeira:`Batida na madeira`,carro:`Carroça quebrando`,urso:`Urso`,rosnado:`Monstro rosnando`,pulso:`Pulso da fogueira`,guarda:`Guardar item`,trovao:`Trovão`,sino:`Sino da aranha`,teia:`Teia da aranha`},g=Math.PI/2-.01,_=10,v=1,y=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`ShiftLeft`,`ShiftRight`]),b=!1;function x(e){return b||!r()?b:(b=!0,S=new O(e),S.start(),!0)}var S=null;function C(){S?.stop(),S=null,b=!1}function w(e,t,n){return Math.min(Math.max(e,t),n)}function T(e){return(e%c+c)%c}function E(e){return e instanceof HTMLElement?e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.isContentEditable:!1}var D=`
.explorar-hud {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: min(340px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  padding: 8px 10px;
  border: 1px solid #2c3852;
  border-radius: 10px;
  background: rgb(16 16 24 / 85%);
  color: #cdd6ea;
  font: 13px/1.35 system-ui, sans-serif;
  pointer-events: none;
  backdrop-filter: blur(6px);
}

/* Minimizar (pedido do Daniel, 15/12): fica só a barrinha do título com o botão +. */
.explorar-hud__head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.explorar-hud__min {
  pointer-events: auto; width: 26px; height: 22px; padding: 0; border: 1px solid #3a4666; border-radius: 6px;
  background: #1a2233; color: #cdd6ea; font: 700 14px/1 system-ui, sans-serif; cursor: pointer; touch-action: manipulation;
}
.explorar-hud.is-min > :not(.explorar-hud__head) { display: none; }
.explorar-hud.is-min { padding: 4px 6px 4px 10px; }
/* No celular o painel sai de cima das barras: fica à direita, abaixo da engrenagem, e rola se for alto. */
@media (pointer: coarse) {
  .explorar-hud { left: auto; right: 10px; top: 124px; max-width: min(74vw, 440px);
    max-height: calc(100vh - 116px); overflow-y: auto; pointer-events: auto; font-size: 12px; touch-action: pan-y; }
  html:root body .explorar-hud.is-aberto { top: 46px; right: 116px; max-height: calc(100vh - 60px); z-index: 40; }
  .explorar-hud .explorar-hud__exit { min-height: 38px; padding: 6px 12px; margin-top: 0; }
  .explorar-hud__min { width: 40px; height: 31px; }
  body:has(.build-bar.is-open) .explorar-hud { right: 10px; }
}

/* Com o menu de construir aberto (lateral esquerda), o painel vai para a direita. */
body:has(.build-bar.is-open) .explorar-hud { left: auto; right: 72px; }
.explorar-hud__lab {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  white-space: pre-line;
  font-size: 11px;
  color: #ffe9b0;
}
.explorar-hud__grupo { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.explorar-hud__grupo > b { flex: 1 0 100%; color: #8fb4ff; font-size: 11px; font-weight: 600; }
.explorar-hud__grupo .explorar-hud__exit { margin-top: 0; }
.explorar-voo { position: fixed; right: 16px; bottom: 18px; z-index: 21; display: none; flex-direction: column; gap: 10px; }
.explorar-voo button { min-width: 118px; min-height: 54px; border: 1px solid rgba(235, 209, 151, .6); border-radius: 12px; background: rgba(12, 16, 24, .72);
  color: #f3e2c4; font: 700 15px var(--font-title, Georgia, serif); touch-action: none; user-select: none; }
body.is-voando .explorar-voo { display: flex; }
body.is-voando .touch-controls__buttons { display: none !important; }
.explorar-hud__title {
  color: #8fb4ff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.explorar-hud__hint {
  margin-top: 2px;
  color: #8a99b8;
  font-size: 11px;
}

.explorar-hud__exit {
  pointer-events: auto;
  align-self: flex-start;
  max-width: 100%;
  margin-top: 6px;
  padding: 4px 8px;
  border: 1px solid #3a4666;
  border-radius: 6px;
  background: #1a2233;
  color: #cdd6ea;
  font: inherit;
  cursor: pointer;
}

.explorar-hud__exit:hover {
  background: #232c44;
  border-color: #4c5a80;
}

.explorar-map {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  background: rgb(5 8 14 / 82%);
}

.explorar-map[hidden] {
  display: none;
}

.explorar-map__panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 24px);
  padding: 12px;
  border: 1px solid #2c3852;
  border-radius: 12px;
  background: rgb(16 16 24 / 96%);
  color: #cdd6ea;
  font: 13px/1.3 system-ui, sans-serif;
}

.explorar-map__canvas {
  display: block;
  width: min(80vw, 160vh, calc((100vh - 130px) * 2));
  aspect-ratio: 2 / 1;
  height: auto;
  border: 1px solid #3a4666;
  border-radius: 8px;
  cursor: crosshair;
}

.explorar-map__hint {
  color: #8a99b8;
  font-size: 11px;
  text-align: center;
}
`,O=class{options;region;paint;terrainHeightAt;hud;positionValue;heightValue;fpsValue;clockValue;labValue;dummyHealth=new Map;dummyHits=[];labDrawn=0;cameraValue;mapRoot;mapCanvas;mapContext;mapBackground=null;flyKeys=new Set;flying=!1;mapOpen=!1;pose=null;lastFrameMs=performance.now();fps=0;hudAccumulator=0;constructor(e){this.options=e,this.region=e.region,this.paint=e.paint,this.terrainHeightAt=e.terrainHeightAt,this.hud=document.createElement(`div`),this.hud.className=`explorar-hud`,this.positionValue=document.createElement(`span`),this.heightValue=document.createElement(`span`),this.fpsValue=document.createElement(`span`),this.clockValue=document.createElement(`span`),this.cameraValue=document.createElement(`span`),this.labValue=document.createElement(`div`),this.labValue.className=`explorar-hud__lab`,this.mapRoot=document.createElement(`div`),this.mapRoot.className=`explorar-map`,this.mapRoot.hidden=!0,this.mapCanvas=document.createElement(`canvas`),this.mapCanvas.className=`explorar-map__canvas`,this.mapCanvas.width=Math.round(this.region.width*v),this.mapCanvas.height=Math.round(this.region.depth*v);let t=this.mapCanvas.getContext(`2d`);if(!t)throw Error(`Modo explorar: canvas 2D indisponível para o mapa.`);this.mapContext=t,this.buildMapBackground()}buildMapBackground(){let e=this.mapCanvas.width,t=this.mapCanvas.height,n=this.mapContext.createImageData(e,t),r=n.data,{colors:i,cols:a,rows:o}=this.paint;for(let n=0;n<t;n+=1){let s=Math.min(o-1,Math.round(n/(t-1)*(o-1)));for(let t=0;t<e;t+=1){let o=Math.min(a-1,Math.round(t/(e-1)*(a-1))),c=(s*a+o)*3,l=(n*e+t)*4;r[l]=i[c],r[l+1]=i[c+1],r[l+2]=i[c+2],r[l+3]=255}}this.mapBackground=n}start(){let e=this.options.getState();e.mode=`explorar`,navigator.webdriver||u(e,!0),this.installStyle(),this.buildHud(),this.buildMap(),window.addEventListener(`keydown`,this.handleKeyDown,!0),window.addEventListener(`keyup`,this.handleKeyUp,!0),window.addEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.addEventListener(`click`,this.handleMapClick),this.updateHud(this.options.getState()),requestAnimationFrame(this.frame)}stop(){this.stopped=!0,window.removeEventListener(`keydown`,this.handleKeyDown,!0),window.removeEventListener(`keyup`,this.handleKeyUp,!0),window.removeEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.removeEventListener(`click`,this.handleMapClick),this.hud.remove(),this.voo.remove(),this.options.congela(!1),document.body.classList.remove(`is-voando`),this.mapRoot.remove(),this.styleElement?.remove(),this.styleElement=null,this.flying=!1,this.flyKeys.clear(),this.pose=null,this.options.world.setFreeCameraPose(null),this.options.input.clear(),this.options.getState().mode=`normal`}stopped=!1;voo=document.createElement(`div`);voar=null;styleElement=null;installStyle(){let e=document.createElement(`style`);this.styleElement=e,e.dataset.modulo=`explorar`,e.textContent=D,document.head.appendChild(e)}buildHud(){let n=document.createElement(`div`);n.className=`explorar-hud__title`,n.textContent=`Comandos de teste`;let r=document.createElement(`button`);r.type=`button`,r.className=`explorar-hud__min`,r.dataset.action=`minimizar-explorar`;let s=e=>{this.hud.classList.toggle(`is-min`,e),this.hud.classList.toggle(`is-aberto`,!e),r.textContent=e?`+`:`–`,r.title=e?`Mostrar o painel`:`Minimizar`,r.setAttribute(`aria-label`,r.title)},c=window.matchMedia?.(`(pointer: coarse)`).matches??!1;s(c);let u=document.createElement(`div`);u.className=`explorar-hud__head`,u.append(n,r),u.style.pointerEvents=`auto`,u.style.cursor=`pointer`,u.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),s(!this.hud.classList.contains(`is-min`))});let d=document.createElement(`div`);d.append(`Posição: `,this.positionValue);let f=document.createElement(`div`);f.append(`Altura do terreno: `,this.heightValue);let p=document.createElement(`div`);p.append(`FPS: `,this.fpsValue);let m=document.createElement(`div`);m.append(`Relógio: `,this.clockValue);let g=document.createElement(`div`);g.append(`Câmera: `,this.cameraValue),this.cameraValue.textContent=`acompanhando`;let v=document.createElement(`div`);v.className=`explorar-hud__hint`,v.textContent=`Roda: zoom, até bem perto · Shift correr · L voar · M mapa · [ ] relógio · F10 sair`;let y=document.createElement(`button`);y.type=`button`,y.className=`explorar-hud__exit`,y.dataset.action=`sair-explorar`,y.textContent=a()?`Sair do Explorar (tire o ?explorar/#explorar do link)`:`Sair do Explorar`,y.addEventListener(`click`,()=>o(!1));let b=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`explorar-hud__exit`,r.dataset.action=t,r.textContent=e,r.addEventListener(`click`,n),r},x=(e,...t)=>{let n=document.createElement(`div`);n.className=`explorar-hud__grupo`;let r=document.createElement(`b`);return r.textContent=e,n.append(r,...t),n};this.voar=b(`Câmera livre (voar)`,`voar`,()=>{this.toggleFlight(),this.flying&&c&&s(!0)});let S=x(`Câmera, mapa e hora`,this.voar,b(`Mapa (teleportar)`,`mapa-explorar`,()=>{c&&s(!0),this.toggleMap()}),b(`Hora −`,`hora-menos`,()=>this.moveClock(-10)),b(`Hora +`,`hora-mais`,()=>this.moveClock(_))),{gravados:C,faltam:w,toca:T}=this.options.sons,E=x(w?`Sons (faltam ${w})`:`Sons (toque para ouvir)`,...C.map(e=>b(h[e]??e,`som-${e}`,()=>T(e))));this.buildFlyButtons();let D=x(`Classes`),O=()=>this.options.getState().players[this.options.localPlayerId]?.classe,k=l.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`explorar-hud__exit`,t.dataset.action=`classe-${e}`,t.addEventListener(`click`,()=>{this.options.commands.push({type:`SetClass`,playerId:this.options.localPlayerId,classe:O()===e?null:e}),window.setTimeout(A,200)}),D.appendChild(t),{id:e,b:t}}),A=()=>{for(let{id:e,b:n}of k)n.textContent=O()===e?`Classe: ${t[e]} (toque para tirar)`:`Testar a classe ${t[e]}`};A();let j=document.createElement(`button`);j.type=`button`,j.className=`explorar-hud__exit`,j.dataset.action=`mochila`;let M=document.createElement(`button`);M.type=`button`,M.className=`explorar-hud__exit`,M.dataset.action=`mapa-subida`,M.textContent=`Soltar o mapa da subida`,M.addEventListener(`click`,()=>this.options.commands.push({type:`TestTrip`,playerId:this.options.localPlayerId}));let N=()=>{j.textContent=this.options.getState().bags?`Sistemas novos ligados (toque para tirar)`:`Testar mochila, cavalos e corpo`,M.hidden=!this.options.getState().bags};N(),j.addEventListener(`click`,()=>{this.options.commands.push({type:`SetBags`,playerId:this.options.localPlayerId,on:!this.options.getState().bags}),window.setTimeout(N,200)});let P=document.createElement(`button`);P.type=`button`,P.className=`explorar-hud__exit`,P.dataset.action=`dia-noite`;let F=()=>{P.textContent=e(this.options.getState().timeOfDay)?`Passar para o dia`:`Passar para a noite`};F(),P.addEventListener(`click`,()=>{let t=this.options.getState();t.timeOfDay=e(t.timeOfDay)?i.cycle.daySeconds*.4:i.cycle.daySeconds+i.cycle.nightSeconds*.3,F()});let I=[`sacrificio`,`pacto`].map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`explorar-hud__exit`,t.dataset.action=e,t.textContent=e===`pacto`?`Ver o pacto`:`Ver o sacrifício`,t.addEventListener(`click`,()=>this.options.world.mostraRito(e)),t}),L=()=>{c&&s(!0)},R=x(`Cenas`,P,...I,b(`Ver o Arauto da Deusa`,`arauto`,()=>{L(),this.options.world.mostraArauto()}),b(`Testar o guia (partida nova)`,`guia`,()=>this.options.testaGuia()));for(let e of I)e.addEventListener(`click`,L);this.hud.append(u,R,S,E,D,x(`Sistemas`,j,M),d,f,p,m,g,this.labValue,v,y),document.body.appendChild(this.hud)}buildMap(){let e=document.createElement(`div`);e.className=`explorar-map__panel`;let t=document.createElement(`div`);t.textContent=`Mapa da região: toque para ir até lá`;let n=document.createElement(`div`);n.className=`explorar-map__hint`,n.textContent=`M fecha o mapa`;let r=document.createElement(`button`);r.type=`button`,r.className=`explorar-hud__exit`,r.style.alignSelf=`center`,r.textContent=`Fechar o mapa`,r.addEventListener(`click`,()=>this.toggleMap()),e.append(t,this.mapCanvas,n,r),this.mapRoot.append(e),document.body.appendChild(this.mapRoot)}handleKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey||E(e.target))return;let t=e.code;this.flying&&y.has(t)?(e.stopImmediatePropagation(),this.flyKeys.add(t)):t===`KeyL`?e.repeat||(e.preventDefault(),this.toggleFlight()):t===`KeyM`?e.repeat||(e.preventDefault(),this.toggleMap()):t===`BracketLeft`?(e.preventDefault(),this.moveClock(-10)):t===`BracketRight`&&(e.preventDefault(),this.moveClock(_))};handleKeyUp=e=>{this.flying&&y.has(e.code)&&e.stopImmediatePropagation(),this.flyKeys.delete(e.code)};handleMouseMove=e=>{this.flying&&!this.mapOpen&&this.pose&&(e.movementX!==0||e.movementY!==0)&&(this.pose.yaw-=e.movementX*p,this.pose.pitch=w(this.pose.pitch-e.movementY*p,-g,g),this.options.world.setFreeCameraPose(this.pose))};handleMapClick=e=>{let t=this.mapCanvas.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=this.region.width/2,r=this.region.depth/2,i=(e.clientX-t.left)/t.width,a=(e.clientY-t.top)/t.height,o=w(i*this.region.width-n,-n,n),s=w(a*this.region.depth-r,-r,r);this.options.commands.push({type:`Teleport`,playerId:this.options.localPlayerId,x:o,z:s})};buildFlyButtons(){this.voo.className=`explorar-voo`;for(let[e,t]of[[`Subir`,`KeyQ`],[`Descer`,`KeyE`],[`Parar o voo`,``]]){let n=document.createElement(`button`);n.type=`button`,n.textContent=e;let r=()=>{this.flyKeys.delete(t)};n.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),t?this.flyKeys.add(t):this.toggleFlight()});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])n.addEventListener(e,r);this.voo.append(n)}document.body.append(this.voo)}toggleFlight(){if(this.flying=!this.flying,this.options.congela(this.flying),document.body.classList.toggle(`is-voando`,this.flying),this.voar&&(this.voar.textContent=this.flying?`Voltar para o herói`:`Câmera livre (voar)`),this.flyKeys.clear(),this.options.input.clear(),this.flying){let e=this.options.world.getCameraPose();e.pitch=w(e.pitch,-g,g),this.pose=e,this.options.world.setFreeCameraPose(e)}else this.pose=null,this.options.world.setFreeCameraPose(null);this.cameraValue.textContent=this.flying?`livre`:`acompanhando`}toggleMap(){this.mapOpen=!this.mapOpen,this.mapRoot.hidden=!this.mapOpen,this.mapOpen&&this.drawMap(this.options.getState())}moveClock(e){let t=this.options.getState();t.timeOfDay=T(t.timeOfDay+e)}updateFlight(e){if(!this.pose)return;let t=this.options.touch.moveVector(),n=this.options.touch.consumeLook();(n.dx||n.dy)&&(this.pose.yaw-=n.dx*m,this.pose.pitch=w(this.pose.pitch-n.dy*m,-g,g),this.options.world.setFreeCameraPose(this.pose));let r=+!!this.flyKeys.has(`KeyW`)-!!this.flyKeys.has(`KeyS`)-t.z,i=+!!this.flyKeys.has(`KeyD`)-!!this.flyKeys.has(`KeyA`)+t.x,a=+!!this.flyKeys.has(`KeyQ`)-!!this.flyKeys.has(`KeyE`);if(r===0&&i===0&&a===0)return;let o=d*(this.flyKeys.has(`ShiftLeft`)||this.flyKeys.has(`ShiftRight`)?f:1),s=Math.sin(this.pose.yaw),c=Math.cos(this.pose.yaw);this.pose.x+=(-s*r+c*i)*o*e,this.pose.z+=(-c*r-s*i)*o*e,this.pose.y+=a*o*e,this.options.world.setFreeCameraPose(this.pose)}updateHud(e){let t=e.players[this.options.localPlayerId];if(t){if(this.positionValue.textContent=`x ${t.x.toFixed(1)} · z ${t.z.toFixed(1)}`,this.region.id===`montanha`){let e=s(t.x,t.z);this.positionValue.textContent+=` · ${n(e)}`}this.heightValue.textContent=this.terrainHeightAt(t.x,t.z).toFixed(2)}else this.positionValue.textContent=`—`,this.heightValue.textContent=`—`;this.fpsValue.textContent=this.fps.toFixed(0),this.clockValue.textContent=`${e.timeOfDay.toFixed(1)} s`,this.updateLab(e)}updateLab(e){let t=performance.now();for(let n of e.entities){if(n.kind!==`boneco`)continue;let e=n.health??0,r=this.dummyHealth.get(n.id);r!==void 0&&e<r&&this.dummyHits.push({t,dmg:r-e}),this.dummyHealth.set(n.id,e)}if(this.dummyHits=this.dummyHits.filter(e=>t-e.t<=5e3),t-this.labDrawn<250)return;this.labDrawn=t;let n=this.dummyHits.reduce((e,t)=>e+t.dmg,0),r=t=>e.structures.filter(e=>e.kind===t&&e.progress>=1).length,a=e.entities.filter(e=>e.kind===`fantasma`&&(e.health??0)>0).length,o=e.entities.filter(e=>e.kind===`boneco`).length,s=[`Muralha: nível ${e.wallLevel??0} · anel ${e.baseRing??0} · fogueira nível ${e.campfireLevel}`,`Torres: balesta ${r(`torre-arco`)} · arcana ${r(`arcana`)} · canhão ${r(`canhao`)} · raios ${r(`torre-raios`)} · vigia ${r(`vigia`)}`,`Alcance: balesta ${i.tower.range} m · arcana ${i.arcana.range} m · canhão ${i.cannon.range} m`,`Dano: balesta ${i.tower.autoDamage}/tiro a cada ${i.tower.autoCooldown} s · arcana ${i.arcana.dps}/s`,`Corrompidos vivos: ${a} · velocidade ×${i.waves.speedMultiplier}`,`Bonecos: ${o} · dano nos últimos 5 s: ${Math.round(n)} (${(n/5).toFixed(1)}/s)`,`Pedras: ${Math.round(e.soulStones)} · obras: ${e.structures.length}`].join(`
`);this.labValue.textContent!==s&&(this.labValue.textContent=s)}drawMap(e){let t=this.mapContext,n=this.mapCanvas.width,r=this.mapCanvas.height;this.mapBackground?t.putImageData(this.mapBackground,0,0):(t.fillStyle=`#0b1018`,t.fillRect(0,0,n,r)),t.strokeStyle=`rgba(20, 30, 52, 0.65)`,t.lineWidth=1;for(let e=80;e<n;e+=80)t.beginPath(),t.moveTo(e,0),t.lineTo(e,r),t.stroke();for(let e=80;e<r;e+=80)t.beginPath(),t.moveTo(0,e),t.lineTo(n,e),t.stroke();t.strokeStyle=`#3a4666`,t.strokeRect(.5,.5,n-1,r-1);let i=e.players[this.options.localPlayerId];if(i){let e=(i.x+this.region.width/2)/this.region.width*n,a=(i.z+this.region.depth/2)/this.region.depth*r;t.beginPath(),t.arc(e,a,7,0,Math.PI*2),t.fillStyle=`#6ea8ff`,t.fill(),t.lineWidth=2,t.strokeStyle=`#ffffff`,t.stroke()}}frame=e=>{if(this.stopped)return;let t=w((e-this.lastFrameMs)/1e3,0,.1);this.lastFrameMs=e;let n=this.options.getState();if(n.mode=`explorar`,t>0){let e=1/t;this.fps=this.fps===0?e:this.fps*.9+e*.1}this.flying&&this.updateFlight(t),this.hudAccumulator+=t,this.hudAccumulator>=.2&&(this.hudAccumulator=0,this.updateHud(n)),this.mapOpen&&this.drawMap(n),requestAnimationFrame(this.frame)}};export{x as startExplorar,C as stopExplorar};