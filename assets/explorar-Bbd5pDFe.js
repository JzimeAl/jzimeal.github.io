import{a as e,c as t,d as n,i as r,l as i,n as a,o,r as s,s as c,t as l,u}from"./index-DiiRH0Ts.js";var d=16,f=3,p=.0025,m=Math.PI/2-.01,h=10,g=1,_=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`ShiftLeft`,`ShiftRight`]),v=!1;function y(e){return v||!l()?v:(v=!0,b=new E(e),b.start(),!0)}var b=null;function x(){b?.stop(),b=null,v=!1}function S(e,t,n){return Math.min(Math.max(e,t),n)}function C(e){return(e%o+o)%o}function w(e){return e instanceof HTMLElement?e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.isContentEditable:!1}var T=`
.explorar-hud {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: calc(100vw - 24px);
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
  .explorar-hud { left: auto; right: 10px; top: 124px; max-width: min(62vw, 360px);
    max-height: calc(100vh - 230px); overflow-y: auto; pointer-events: auto; font-size: 12px; }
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
  width: min(80vw, 160vh);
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
`,E=class{options;region;paint;terrainHeightAt;hud;positionValue;heightValue;fpsValue;clockValue;labValue;dummyHealth=new Map;dummyHits=[];labDrawn=0;cameraValue;mapRoot;mapCanvas;mapContext;mapBackground=null;flyKeys=new Set;flying=!1;mapOpen=!1;pose=null;lastFrameMs=performance.now();fps=0;hudAccumulator=0;constructor(e){this.options=e,this.region=e.region,this.paint=e.paint,this.terrainHeightAt=e.terrainHeightAt,this.hud=document.createElement(`div`),this.hud.className=`explorar-hud`,this.positionValue=document.createElement(`span`),this.heightValue=document.createElement(`span`),this.fpsValue=document.createElement(`span`),this.clockValue=document.createElement(`span`),this.cameraValue=document.createElement(`span`),this.labValue=document.createElement(`div`),this.labValue.className=`explorar-hud__lab`,this.mapRoot=document.createElement(`div`),this.mapRoot.className=`explorar-map`,this.mapRoot.hidden=!0,this.mapCanvas=document.createElement(`canvas`),this.mapCanvas.className=`explorar-map__canvas`,this.mapCanvas.width=Math.round(this.region.width*g),this.mapCanvas.height=Math.round(this.region.depth*g);let t=this.mapCanvas.getContext(`2d`);if(!t)throw Error(`Modo explorar: canvas 2D indisponível para o mapa.`);this.mapContext=t,this.buildMapBackground()}buildMapBackground(){let e=this.mapCanvas.width,t=this.mapCanvas.height,n=this.mapContext.createImageData(e,t),r=n.data,{colors:i,cols:a,rows:o}=this.paint;for(let n=0;n<t;n+=1){let s=Math.min(o-1,Math.round(n/(t-1)*(o-1)));for(let t=0;t<e;t+=1){let o=Math.min(a-1,Math.round(t/(e-1)*(a-1))),c=(s*a+o)*3,l=(n*e+t)*4;r[l]=i[c],r[l+1]=i[c+1],r[l+2]=i[c+2],r[l+3]=255}}this.mapBackground=n}start(){let e=this.options.getState();e.mode=`explorar`,navigator.webdriver||r(e,!0),this.installStyle(),this.buildHud(),this.buildMap(),window.addEventListener(`keydown`,this.handleKeyDown,!0),window.addEventListener(`keyup`,this.handleKeyUp,!0),window.addEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.addEventListener(`click`,this.handleMapClick),this.updateHud(this.options.getState()),requestAnimationFrame(this.frame)}stop(){this.stopped=!0,window.removeEventListener(`keydown`,this.handleKeyDown,!0),window.removeEventListener(`keyup`,this.handleKeyUp,!0),window.removeEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.removeEventListener(`click`,this.handleMapClick),this.hud.remove(),this.mapRoot.remove(),this.styleElement?.remove(),this.styleElement=null,this.flying=!1,this.flyKeys.clear(),this.pose=null,this.options.world.setFreeCameraPose(null),this.options.input.clear(),this.options.getState().mode=`normal`}stopped=!1;styleElement=null;installStyle(){let e=document.createElement(`style`);this.styleElement=e,e.dataset.modulo=`explorar`,e.textContent=T,document.head.appendChild(e)}buildHud(){let t=document.createElement(`div`);t.className=`explorar-hud__title`,t.textContent=`Modo explorar`;let r=document.createElement(`button`);r.type=`button`,r.className=`explorar-hud__min`,r.dataset.action=`minimizar-explorar`;let o=e=>{this.hud.classList.toggle(`is-min`,e),r.textContent=e?`+`:`–`,r.title=e?`Mostrar o painel`:`Minimizar`,r.setAttribute(`aria-label`,r.title)};o(window.matchMedia?.(`(pointer: coarse)`).matches??!1),r.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),o(!this.hud.classList.contains(`is-min`))});let c=document.createElement(`div`);c.className=`explorar-hud__head`,c.append(t,r);let l=document.createElement(`div`);l.append(`Posição: `,this.positionValue);let d=document.createElement(`div`);d.append(`Altura do terreno: `,this.heightValue);let f=document.createElement(`div`);f.append(`FPS: `,this.fpsValue);let p=document.createElement(`div`);p.append(`Relógio: `,this.clockValue);let m=document.createElement(`div`);m.append(`Câmera: `,this.cameraValue),this.cameraValue.textContent=`acompanhando`;let h=document.createElement(`div`);h.className=`explorar-hud__hint`,h.textContent=`Roda: zoom, até bem perto · Shift correr · F voar · M mapa · [ ] relógio · F10 sair`;let g=document.createElement(`button`);g.type=`button`,g.className=`explorar-hud__exit`,g.dataset.action=`sair-explorar`,g.textContent=a()?`Sair do Explorar (tire o ?explorar/#explorar do link)`:`Sair do Explorar`,g.addEventListener(`click`,()=>s(!1));let _=document.createElement(`div`),v=()=>this.options.getState().players[this.options.localPlayerId]?.classe,y=i.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`explorar-hud__exit`,t.dataset.action=`classe-${e}`,t.addEventListener(`click`,()=>{this.options.commands.push({type:`SetClass`,playerId:this.options.localPlayerId,classe:v()===e?null:e}),window.setTimeout(b,200)}),_.appendChild(t),{id:e,b:t}}),b=()=>{for(let{id:e,b:t}of y)t.textContent=v()===e?`Classe: ${u[e]} (toque para tirar)`:`Testar a classe ${u[e]}`};b();let x=document.createElement(`button`);x.type=`button`,x.className=`explorar-hud__exit`,x.dataset.action=`mochila`;let S=document.createElement(`button`);S.type=`button`,S.className=`explorar-hud__exit`,S.dataset.action=`mapa-subida`,S.textContent=`Soltar o mapa da subida`,S.addEventListener(`click`,()=>this.options.commands.push({type:`TestTrip`,playerId:this.options.localPlayerId}));let C=()=>{x.textContent=this.options.getState().bags?`Sistemas novos ligados (toque para tirar)`:`Testar mochila, cavalos e corpo`,S.hidden=!this.options.getState().bags};C(),x.addEventListener(`click`,()=>{this.options.commands.push({type:`SetBags`,playerId:this.options.localPlayerId,on:!this.options.getState().bags}),window.setTimeout(C,200)});let w=document.createElement(`button`);w.type=`button`,w.className=`explorar-hud__exit`,w.dataset.action=`dia-noite`;let T=()=>{w.textContent=e(this.options.getState().timeOfDay)?`Passar para o dia`:`Passar para a noite`};T(),w.addEventListener(`click`,()=>{let t=this.options.getState();t.timeOfDay=e(t.timeOfDay)?n.cycle.daySeconds*.4:n.cycle.daySeconds+n.cycle.nightSeconds*.3,T()}),this.hud.append(c,w,_,x,S,l,d,f,p,m,this.labValue,h,g),document.body.appendChild(this.hud)}buildMap(){let e=document.createElement(`div`);e.className=`explorar-map__panel`;let t=document.createElement(`div`);t.textContent=`Mapa da região — clique para teleportar`;let n=document.createElement(`div`);n.className=`explorar-map__hint`,n.textContent=`M fecha o mapa`,e.append(t,this.mapCanvas,n),this.mapRoot.append(e),document.body.appendChild(this.mapRoot)}handleKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey||w(e.target))return;let t=e.code;this.flying&&_.has(t)?(e.stopImmediatePropagation(),this.flyKeys.add(t)):t===`KeyF`?e.repeat||(e.preventDefault(),this.toggleFlight()):t===`KeyM`?e.repeat||(e.preventDefault(),this.toggleMap()):t===`BracketLeft`?(e.preventDefault(),this.moveClock(-10)):t===`BracketRight`&&(e.preventDefault(),this.moveClock(h))};handleKeyUp=e=>{this.flying&&_.has(e.code)&&e.stopImmediatePropagation(),this.flyKeys.delete(e.code)};handleMouseMove=e=>{this.flying&&!this.mapOpen&&this.pose&&(e.movementX!==0||e.movementY!==0)&&(this.pose.yaw-=e.movementX*p,this.pose.pitch=S(this.pose.pitch-e.movementY*p,-m,m),this.options.world.setFreeCameraPose(this.pose))};handleMapClick=e=>{let t=this.mapCanvas.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=this.region.width/2,r=this.region.depth/2,i=(e.clientX-t.left)/t.width,a=(e.clientY-t.top)/t.height,o=S(i*this.region.width-n,-n,n),s=S(a*this.region.depth-r,-r,r);this.options.commands.push({type:`Teleport`,playerId:this.options.localPlayerId,x:o,z:s})};toggleFlight(){if(this.flying=!this.flying,this.flyKeys.clear(),this.options.input.clear(),this.flying){let e=this.options.world.getCameraPose();e.pitch=S(e.pitch,-m,m),this.pose=e,this.options.world.setFreeCameraPose(e)}else this.pose=null,this.options.world.setFreeCameraPose(null);this.cameraValue.textContent=this.flying?`livre`:`acompanhando`}toggleMap(){this.mapOpen=!this.mapOpen,this.mapRoot.hidden=!this.mapOpen,this.mapOpen&&this.drawMap(this.options.getState())}moveClock(e){let t=this.options.getState();t.timeOfDay=C(t.timeOfDay+e)}updateFlight(e){if(!this.pose)return;let t=+!!this.flyKeys.has(`KeyW`)-!!this.flyKeys.has(`KeyS`),n=+!!this.flyKeys.has(`KeyD`)-!!this.flyKeys.has(`KeyA`),r=+!!this.flyKeys.has(`KeyQ`)-!!this.flyKeys.has(`KeyE`);if(t===0&&n===0&&r===0)return;let i=d*(this.flyKeys.has(`ShiftLeft`)||this.flyKeys.has(`ShiftRight`)?f:1),a=Math.sin(this.pose.yaw),o=Math.cos(this.pose.yaw);this.pose.x+=(-a*t+o*n)*i*e,this.pose.z+=(-o*t-a*n)*i*e,this.pose.y+=r*i*e,this.options.world.setFreeCameraPose(this.pose)}updateHud(e){let n=e.players[this.options.localPlayerId];if(n){if(this.positionValue.textContent=`x ${n.x.toFixed(1)} · z ${n.z.toFixed(1)}`,this.region.id===`montanha`){let e=t(n.x,n.z);this.positionValue.textContent+=` · ${c(e)}`}this.heightValue.textContent=this.terrainHeightAt(n.x,n.z).toFixed(2)}else this.positionValue.textContent=`—`,this.heightValue.textContent=`—`;this.fpsValue.textContent=this.fps.toFixed(0),this.clockValue.textContent=`${e.timeOfDay.toFixed(1)} s`,this.updateLab(e)}updateLab(e){let t=performance.now();for(let n of e.entities){if(n.kind!==`boneco`)continue;let e=n.health??0,r=this.dummyHealth.get(n.id);r!==void 0&&e<r&&this.dummyHits.push({t,dmg:r-e}),this.dummyHealth.set(n.id,e)}if(this.dummyHits=this.dummyHits.filter(e=>t-e.t<=5e3),t-this.labDrawn<250)return;this.labDrawn=t;let r=this.dummyHits.reduce((e,t)=>e+t.dmg,0),i=t=>e.structures.filter(e=>e.kind===t&&e.progress>=1).length,a=e.entities.filter(e=>e.kind===`fantasma`&&(e.health??0)>0).length,o=e.entities.filter(e=>e.kind===`boneco`).length,s=[`Muralha: nível ${e.wallLevel??0} · anel ${e.baseRing??0} · fogueira nível ${e.campfireLevel}`,`Torres: balesta ${i(`torre-arco`)} · arcana ${i(`arcana`)} · canhão ${i(`canhao`)} · raios ${i(`torre-raios`)} · vigia ${i(`vigia`)}`,`Alcance: balesta ${n.tower.range} m · arcana ${n.arcana.range} m · canhão ${n.cannon.range} m`,`Dano: balesta ${n.tower.autoDamage}/tiro a cada ${n.tower.autoCooldown} s · arcana ${n.arcana.dps}/s`,`Corrompidos vivos: ${a} · velocidade ×${n.waves.speedMultiplier}`,`Bonecos: ${o} · dano nos últimos 5 s: ${Math.round(r)} (${(r/5).toFixed(1)}/s)`,`Pedras: ${Math.round(e.soulStones)} · obras: ${e.structures.length}`].join(`
`);this.labValue.textContent!==s&&(this.labValue.textContent=s)}drawMap(e){let t=this.mapContext,n=this.mapCanvas.width,r=this.mapCanvas.height;this.mapBackground?t.putImageData(this.mapBackground,0,0):(t.fillStyle=`#0b1018`,t.fillRect(0,0,n,r)),t.strokeStyle=`rgba(20, 30, 52, 0.65)`,t.lineWidth=1;for(let e=80;e<n;e+=80)t.beginPath(),t.moveTo(e,0),t.lineTo(e,r),t.stroke();for(let e=80;e<r;e+=80)t.beginPath(),t.moveTo(0,e),t.lineTo(n,e),t.stroke();t.strokeStyle=`#3a4666`,t.strokeRect(.5,.5,n-1,r-1);let i=e.players[this.options.localPlayerId];if(i){let e=(i.x+this.region.width/2)/this.region.width*n,a=(i.z+this.region.depth/2)/this.region.depth*r;t.beginPath(),t.arc(e,a,7,0,Math.PI*2),t.fillStyle=`#6ea8ff`,t.fill(),t.lineWidth=2,t.strokeStyle=`#ffffff`,t.stroke()}}frame=e=>{if(this.stopped)return;let t=S((e-this.lastFrameMs)/1e3,0,.1);this.lastFrameMs=e;let n=this.options.getState();if(n.mode=`explorar`,t>0){let e=1/t;this.fps=this.fps===0?e:this.fps*.9+e*.1}this.flying&&(this.updateFlight(t),this.options.input.clear()),this.hudAccumulator+=t,this.hudAccumulator>=.2&&(this.hudAccumulator=0,this.updateHud(n)),this.mapOpen&&this.drawMap(n),requestAnimationFrame(this.frame)}};export{y as startExplorar,x as stopExplorar};