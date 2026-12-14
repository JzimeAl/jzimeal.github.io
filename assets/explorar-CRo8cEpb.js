import{i as e,n as t,r as n,t as r}from"./index-D5dnVbnD.js";var i=16,a=3,o=.0025,s=Math.PI/2-.01,c=10,l=1,u=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`ShiftLeft`,`ShiftRight`]),d=!1;function f(e){return d||!t()?d:(d=!0,p=new y(e),p.start(),!0)}var p=null;function m(){p?.stop(),p=null,d=!1}function h(e,t,n){return Math.min(Math.max(e,t),n)}function g(e){return(e%r+r)%r}function _(e){return e instanceof HTMLElement?e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.isContentEditable:!1}var v=`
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
`,y=class{options;region;paint;terrainHeightAt;hud;positionValue;heightValue;fpsValue;clockValue;cameraValue;mapRoot;mapCanvas;mapContext;mapBackground=null;flyKeys=new Set;flying=!1;mapOpen=!1;pose=null;lastFrameMs=performance.now();fps=0;hudAccumulator=0;constructor(e){this.options=e,this.region=e.region,this.paint=e.paint,this.terrainHeightAt=e.terrainHeightAt,this.hud=document.createElement(`div`),this.hud.className=`explorar-hud`,this.positionValue=document.createElement(`span`),this.heightValue=document.createElement(`span`),this.fpsValue=document.createElement(`span`),this.clockValue=document.createElement(`span`),this.cameraValue=document.createElement(`span`),this.mapRoot=document.createElement(`div`),this.mapRoot.className=`explorar-map`,this.mapRoot.hidden=!0,this.mapCanvas=document.createElement(`canvas`),this.mapCanvas.className=`explorar-map__canvas`,this.mapCanvas.width=Math.round(this.region.width*l),this.mapCanvas.height=Math.round(this.region.depth*l);let t=this.mapCanvas.getContext(`2d`);if(!t)throw Error(`Modo explorar: canvas 2D indisponível para o mapa.`);this.mapContext=t,this.buildMapBackground()}buildMapBackground(){let e=this.mapCanvas.width,t=this.mapCanvas.height,n=this.mapContext.createImageData(e,t),r=n.data,{colors:i,cols:a,rows:o}=this.paint;for(let n=0;n<t;n+=1){let s=Math.min(o-1,Math.round(n/(t-1)*(o-1)));for(let t=0;t<e;t+=1){let o=Math.min(a-1,Math.round(t/(e-1)*(a-1))),c=(s*a+o)*3,l=(n*e+t)*4;r[l]=i[c],r[l+1]=i[c+1],r[l+2]=i[c+2],r[l+3]=255}}this.mapBackground=n}start(){this.installStyle(),this.buildHud(),this.buildMap(),this.options.getState().mode=`explorar`,window.addEventListener(`keydown`,this.handleKeyDown,!0),window.addEventListener(`keyup`,this.handleKeyUp,!0),window.addEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.addEventListener(`click`,this.handleMapClick),this.updateHud(this.options.getState()),requestAnimationFrame(this.frame)}stop(){this.stopped=!0,window.removeEventListener(`keydown`,this.handleKeyDown,!0),window.removeEventListener(`keyup`,this.handleKeyUp,!0),window.removeEventListener(`mousemove`,this.handleMouseMove),this.mapCanvas.removeEventListener(`click`,this.handleMapClick),this.hud.remove(),this.mapRoot.remove(),this.styleElement?.remove(),this.styleElement=null,this.flying=!1,this.flyKeys.clear(),this.pose=null,this.options.world.setFreeCameraPose(null),this.options.input.clear(),this.options.getState().mode=`normal`}stopped=!1;styleElement=null;installStyle(){let e=document.createElement(`style`);this.styleElement=e,e.dataset.modulo=`explorar`,e.textContent=v,document.head.appendChild(e)}buildHud(){let t=document.createElement(`div`);t.className=`explorar-hud__title`,t.textContent=`Modo explorar`;let r=document.createElement(`div`);r.append(`Posição: `,this.positionValue);let i=document.createElement(`div`);i.append(`Altura do terreno: `,this.heightValue);let a=document.createElement(`div`);a.append(`FPS: `,this.fpsValue);let o=document.createElement(`div`);o.append(`Relógio: `,this.clockValue);let s=document.createElement(`div`);s.append(`Câmera: `,this.cameraValue),this.cameraValue.textContent=`acompanhando`;let c=document.createElement(`div`);c.className=`explorar-hud__hint`,c.textContent=`Shift correr · F voar · M mapa · [ ] relógio · F10 sair`;let l=document.createElement(`button`);l.type=`button`,l.className=`explorar-hud__exit`,l.dataset.action=`sair-explorar`,l.textContent=n()?`Sair do Explorar (tire o ?explorar/#explorar do link)`:`Sair do Explorar`,l.addEventListener(`click`,()=>e(!1)),this.hud.append(t,r,i,a,o,s,c,l),document.body.appendChild(this.hud)}buildMap(){let e=document.createElement(`div`);e.className=`explorar-map__panel`;let t=document.createElement(`div`);t.textContent=`Mapa da região — clique para teleportar`;let n=document.createElement(`div`);n.className=`explorar-map__hint`,n.textContent=`M fecha o mapa`,e.append(t,this.mapCanvas,n),this.mapRoot.append(e),document.body.appendChild(this.mapRoot)}handleKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey||_(e.target))return;let t=e.code;this.flying&&u.has(t)?(e.stopImmediatePropagation(),this.flyKeys.add(t)):t===`KeyF`?e.repeat||(e.preventDefault(),this.toggleFlight()):t===`KeyM`?e.repeat||(e.preventDefault(),this.toggleMap()):t===`BracketLeft`?(e.preventDefault(),this.moveClock(-10)):t===`BracketRight`&&(e.preventDefault(),this.moveClock(c))};handleKeyUp=e=>{this.flying&&u.has(e.code)&&e.stopImmediatePropagation(),this.flyKeys.delete(e.code)};handleMouseMove=e=>{this.flying&&!this.mapOpen&&this.pose&&(e.movementX!==0||e.movementY!==0)&&(this.pose.yaw-=e.movementX*o,this.pose.pitch=h(this.pose.pitch-e.movementY*o,-s,s),this.options.world.setFreeCameraPose(this.pose))};handleMapClick=e=>{let t=this.mapCanvas.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=this.region.width/2,r=this.region.depth/2,i=(e.clientX-t.left)/t.width,a=(e.clientY-t.top)/t.height,o=h(i*this.region.width-n,-n,n),s=h(a*this.region.depth-r,-r,r);this.options.commands.push({type:`Teleport`,playerId:this.options.localPlayerId,x:o,z:s})};toggleFlight(){if(this.flying=!this.flying,this.flyKeys.clear(),this.options.input.clear(),this.flying){let e=this.options.world.getCameraPose();e.pitch=h(e.pitch,-s,s),this.pose=e,this.options.world.setFreeCameraPose(e)}else this.pose=null,this.options.world.setFreeCameraPose(null);this.cameraValue.textContent=this.flying?`livre`:`acompanhando`}toggleMap(){this.mapOpen=!this.mapOpen,this.mapRoot.hidden=!this.mapOpen,this.mapOpen&&this.drawMap(this.options.getState())}moveClock(e){let t=this.options.getState();t.timeOfDay=g(t.timeOfDay+e)}updateFlight(e){if(!this.pose)return;let t=+!!this.flyKeys.has(`KeyW`)-!!this.flyKeys.has(`KeyS`),n=+!!this.flyKeys.has(`KeyD`)-!!this.flyKeys.has(`KeyA`),r=+!!this.flyKeys.has(`KeyQ`)-!!this.flyKeys.has(`KeyE`);if(t===0&&n===0&&r===0)return;let o=i*(this.flyKeys.has(`ShiftLeft`)||this.flyKeys.has(`ShiftRight`)?a:1),s=Math.sin(this.pose.yaw),c=Math.cos(this.pose.yaw);this.pose.x+=(-s*t+c*n)*o*e,this.pose.z+=(-c*t-s*n)*o*e,this.pose.y+=r*o*e,this.options.world.setFreeCameraPose(this.pose)}updateHud(e){let t=e.players[this.options.localPlayerId];t?(this.positionValue.textContent=`x ${t.x.toFixed(1)} · z ${t.z.toFixed(1)}`,this.heightValue.textContent=this.terrainHeightAt(t.x,t.z).toFixed(2)):(this.positionValue.textContent=`—`,this.heightValue.textContent=`—`),this.fpsValue.textContent=this.fps.toFixed(0),this.clockValue.textContent=`${e.timeOfDay.toFixed(1)} s`}drawMap(e){let t=this.mapContext,n=this.mapCanvas.width,r=this.mapCanvas.height;this.mapBackground?t.putImageData(this.mapBackground,0,0):(t.fillStyle=`#0b1018`,t.fillRect(0,0,n,r)),t.strokeStyle=`rgba(20, 30, 52, 0.65)`,t.lineWidth=1;for(let e=80;e<n;e+=80)t.beginPath(),t.moveTo(e,0),t.lineTo(e,r),t.stroke();for(let e=80;e<r;e+=80)t.beginPath(),t.moveTo(0,e),t.lineTo(n,e),t.stroke();t.strokeStyle=`#3a4666`,t.strokeRect(.5,.5,n-1,r-1);let i=e.players[this.options.localPlayerId];if(i){let e=(i.x+this.region.width/2)/this.region.width*n,a=(i.z+this.region.depth/2)/this.region.depth*r;t.beginPath(),t.arc(e,a,7,0,Math.PI*2),t.fillStyle=`#6ea8ff`,t.fill(),t.lineWidth=2,t.strokeStyle=`#ffffff`,t.stroke()}}frame=e=>{if(this.stopped)return;let t=h((e-this.lastFrameMs)/1e3,0,.1);this.lastFrameMs=e;let n=this.options.getState();if(n.mode=`explorar`,t>0){let e=1/t;this.fps=this.fps===0?e:this.fps*.9+e*.1}this.flying&&(this.updateFlight(t),this.options.input.clear()),this.hudAccumulator+=t,this.hudAccumulator>=.2&&(this.hudAccumulator=0,this.updateHud(n)),this.mapOpen&&this.drawMap(n),requestAnimationFrame(this.frame)}};export{f as startExplorar,m as stopExplorar};