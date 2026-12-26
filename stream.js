(() => {
  "use strict";
  const KEY="__RA_WIN_LOADED__";
  if(window[KEY]) return;
  window[KEY]=true;

  const doc=document, host=doc.documentElement||doc.body;
  if(!host) return;
  const state={busy:false,timers:[],pointer:null,moved:false};
  const root=doc.createElement("div");
  root.id="ra-win-root";
  root.style.cssText="position:fixed;inset:0;z-index:2147483647;pointer-events:none;isolation:isolate";
  host.appendChild(root);

  const style=doc.createElement("style");
  style.textContent=`
    #ra-win-root,#ra-win-root *{box-sizing:border-box}
    .rawin-frame{position:fixed;inset:5px;z-index:1;pointer-events:none;border:3px solid #ff1744;border-radius:4px;
      box-shadow:0 0 12px #ff1744,0 0 26px rgba(255,23,68,.9),0 0 48px rgba(255,23,68,.55),inset 0 0 18px rgba(255,23,68,.25);
      animation:rawin-rgb-border 5s linear infinite,rawin-rgb-glow 2.4s ease-in-out infinite alternate}
    @keyframes rawin-rgb-border{0%{border-color:#ff1744}16%{border-color:#ff9100}33%{border-color:#ffee00}50%{border-color:#00e676}66%{border-color:#00b0ff}83%{border-color:#d500f9}100%{border-color:#ff1744}}
    @keyframes rawin-rgb-glow{from{filter:brightness(1);box-shadow:0 0 10px currentColor,0 0 22px rgba(255,255,255,.4),inset 0 0 10px rgba(255,255,255,.15)}to{filter:brightness(1.4);box-shadow:0 0 20px currentColor,0 0 42px rgba(255,255,255,.65),inset 0 0 22px rgba(255,255,255,.25)}}
    .rawin-launcher{position:fixed;left:68vw;top:52vh;width:76px;height:82px;z-index:20;pointer-events:auto;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transform:translateZ(0);filter:drop-shadow(0 0 10px rgba(255,25,65,.45))}
    .rawin-launcher:active{cursor:grabbing}
    .rawin-logo-wrap{position:relative;width:58px;height:58px;display:grid;place-items:center;clip-path:polygon(50% 0,94% 24%,94% 76%,50% 100%,6% 76%,6% 24%);background:conic-gradient(#ff1744,#fff,#00d9ff,#d500f9,#ff1744);padding:2px;filter:drop-shadow(0 0 9px rgba(255,23,68,.8))}
    .rawin-logo{width:100%;height:100%;object-fit:cover;object-position:center;clip-path:polygon(50% 0,94% 24%,94% 76%,50% 100%,6% 76%,6% 24%);pointer-events:none}
    .rawin-name{color:#fff;font:900 10px/1 Arial,sans-serif;letter-spacing:2px;text-shadow:0 0 8px #ff1744,0 0 14px #ff1744;pointer-events:none}
    .rawin-overlay{position:fixed;inset:0;z-index:10;overflow:hidden;pointer-events:auto;background:radial-gradient(ellipse at center,rgba(0,18,24,.20),rgba(0,0,0,.34))}
    .rawin-hud-top{position:absolute;top:max(28px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(360px,calc(100vw - 90px));display:flex;align-items:center;justify-content:center;gap:12px}
    .rawin-title{color:#e9fcff;font:900 12px/1.2 Arial,sans-serif;letter-spacing:3px;text-shadow:0 0 12px #00d9ff;white-space:nowrap}
    .rawin-cancel{position:absolute;right:0;top:50%;transform:translateY(-50%);border:1px solid rgba(255,95,115,.9);border-radius:5px;background:rgba(30,5,12,.88);color:#fff;padding:7px 10px;font:800 10px Arial,sans-serif;letter-spacing:1px;pointer-events:auto;cursor:pointer;box-shadow:0 0 12px rgba(255,23,68,.35)}
    .rawin-scan-candles{position:absolute;left:50%;top:calc(47% - min(30vw,190px) - 48px);transform:translateX(-50%);display:flex;align-items:center;gap:18px;z-index:2}
    .rawin-mini-candle{position:relative;width:13px;height:34px;display:grid;place-items:center;filter:drop-shadow(0 0 7px var(--c));animation:rawin-candle-pulse .85s ease-in-out infinite alternate}
    .rawin-mini-candle:nth-child(2){animation-delay:.18s}
    .rawin-mini-candle:nth-child(3){animation-delay:.36s}
    .rawin-mini-candle:before{content:"";position:absolute;width:2px;height:100%;background:var(--c)}
    .rawin-mini-candle:after{content:"";position:relative;width:12px;height:19px;background:var(--c);border:1px solid rgba(255,255,255,.85);border-radius:1px}
    @keyframes rawin-candle-pulse{from{opacity:.55;transform:translateY(3px)}to{opacity:1;transform:translateY(-3px)}}
    .rawin-radar{position:absolute;width:min(58vw,360px);aspect-ratio:1;left:50%;top:47%;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(0,229,255,.65);background:repeating-radial-gradient(circle,transparent 0 24px,rgba(0,229,255,.23) 25px 26px);box-shadow:0 0 30px rgba(0,229,255,.2),inset 0 0 30px rgba(0,229,255,.12)}
    .rawin-radar:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 70%,rgba(0,229,255,.04) 80%,rgba(0,229,255,.62) 100%);animation:rawin-spin 1.7s linear infinite}
    .rawin-radar:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(0,229,255,.45);box-shadow:0 0 8px #00e5ff;transform:translateX(-50%)}
    .rawin-cross{position:absolute;left:50%;top:50%;width:72%;height:1px;background:rgba(0,229,255,.2);transform:translate(-50%,-50%)}
    @keyframes rawin-spin{to{transform:rotate(360deg)}}
    .rawin-scanline{position:absolute;left:0;top:-12px;width:100%;height:7px;opacity:0;background:#00e5ff;box-shadow:0 0 12px #00e5ff,0 0 30px #00e5ff,0 0 55px rgba(0,229,255,.75);animation:rawin-scan 1.5s ease-in-out infinite}
    .rawin-scanline.rev{background:#ff3157;box-shadow:0 0 12px #ff3157,0 0 28px #ff3157;animation:rawin-scan-rev 1.5s ease-in-out 1.5s infinite}
    @keyframes rawin-scan{0%{top:-12px;opacity:0}8%{opacity:1}92%{opacity:1}100%{top:100%;opacity:0}}
    @keyframes rawin-scan-rev{0%{top:100%;opacity:0}8%{opacity:1}92%{opacity:1}100%{top:-12px;opacity:0}}
    .rawin-status{position:absolute;left:50%;top:calc(47% + min(30vw,190px));transform:translateX(-50%);color:#dffaff;background:rgba(2,12,20,.88);border:1px solid rgba(0,229,255,.55);padding:8px 12px;font:800 10px/1.3 Arial,sans-serif;letter-spacing:2px;white-space:nowrap;text-shadow:0 0 8px #00e5ff}
    .rawin-progress{position:absolute;left:50%;top:calc(47% + min(30vw,190px) + 31px);transform:translateX(-50%);width:min(230px,58vw);height:3px;background:rgba(255,255,255,.18);overflow:hidden}
    .rawin-progress:after{content:"";display:block;height:100%;width:100%;background:#00e5ff;transform:scaleX(0);transform-origin:left;animation:rawin-fill 6s linear forwards;box-shadow:0 0 10px #00e5ff}
    @keyframes rawin-fill{to{transform:scaleX(1)}}
    .rawin-result{position:fixed;left:50%;top:68%;transform:translate(-50%,-50%);z-index:12;display:flex;align-items:center;gap:14px;pointer-events:none;animation:rawin-in .35s ease-out both}
    .rawin-candle{position:relative;width:30px;height:76px;display:grid;place-items:center;--c:#00d9ff;filter:drop-shadow(0 0 10px var(--c))}
    .rawin-wick{position:absolute;width:3px;height:100%;background:var(--c)}
    .rawin-body{position:relative;width:25px;height:43px;background:var(--c);border:2px solid rgba(255,255,255,.85);border-radius:2px}
    .rawin-result-label{color:#eafcff;background:rgba(3,12,20,.9);border:1px solid rgba(0,217,255,.55);padding:9px 12px;font:900 10px/1.3 Arial,sans-serif;letter-spacing:1.4px;white-space:nowrap;text-shadow:0 0 7px #00d9ff}
    @keyframes rawin-in{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
    @media(prefers-reduced-motion:reduce){.rawin-frame,.rawin-radar:before,.rawin-scanline,.rawin-scanline.rev{animation:none!important}}
  `;
  host.appendChild(style);

  const frame=doc.createElement("div");frame.className="rawin-frame";root.appendChild(frame);
  const launcher=doc.createElement("div");launcher.className="rawin-launcher";
  launcher.setAttribute("role","button");launcher.setAttribute("aria-label","RA WIN launcher");
  launcher.innerHTML='<div class="rawin-logo-wrap"><img class="rawin-logo" alt="RA WIN"></div><div class="rawin-name">RA WIN</div>';
  const scriptSrc=doc.currentScript&&doc.currentScript.src?doc.currentScript.src:"";
  launcher.querySelector("img").src=scriptSrc?new URL("./ra-win-logo.jpg",scriptSrc).href:"";
  root.appendChild(launcher);

  function later(fn,ms){const id=setTimeout(fn,ms);state.timers.push(id);return id}
  function clearAll(){state.timers.forEach(clearTimeout);state.timers=[]}
  function removeOverlay(){if(state.overlay){state.overlay.remove();state.overlay=null}}
  function cancelScan(){if(!state.busy)return;clearAll();removeOverlay();state.busy=false}
  function runScan(){
    if(state.busy)return;
    state.busy=true;
    const overlay=doc.createElement("div");overlay.className="rawin-overlay";
    overlay.innerHTML='<div class="rawin-hud-top"><div class="rawin-title">CANDLE SCANNING</div><button class="rawin-cancel" type="button">CANCEL</button></div><div class="rawin-scan-candles"><span class="rawin-mini-candle" style="--c:#ff3157"></span><span class="rawin-mini-candle" style="--c:#00e676"></span><span class="rawin-mini-candle" style="--c:#ff3157"></span></div><div class="rawin-radar"><div class="rawin-cross"></div></div><div class="rawin-scanline"></div><div class="rawin-scanline rev"></div><div class="rawin-status">ANALYZING VISUAL PATTERN</div><div class="rawin-progress"></div>';
    root.appendChild(overlay);state.overlay=overlay;
    overlay.querySelector(".rawin-cancel").addEventListener("click",cancelScan);
    later(()=>{
      removeOverlay();
      // Decorative visual completion only; no CALL/PUT recommendation or market prediction.
      const result=doc.createElement("div");result.className="rawin-result";
      result.innerHTML='<div class="rawin-candle"><div class="rawin-wick"></div><div class="rawin-body"></div></div><div class="rawin-result-label">VISUAL SCAN COMPLETE</div>';
      root.appendChild(result);
      later(()=>{result.remove();state.busy=false;state.timers=[]},4000);
    },6000);
  }

  doc.addEventListener("click",event=>{
    if(state.busy)return;
    const x=event.clientX,y=event.clientY,w=innerWidth,h=innerHeight;
    if(x<=17||y<=17||x>=w-17||y>=h-17)runScan();
  },true);

  let start=null;
  launcher.addEventListener("pointerdown",event=>{
    if(event.button!==undefined&&event.button!==0)return;
    const r=launcher.getBoundingClientRect();
    start={id:event.pointerId,x:event.clientX,y:event.clientY,left:r.left,top:r.top,dragging:false};
    state.moved=false;try{launcher.setPointerCapture(event.pointerId)}catch(_){}
  });
  launcher.addEventListener("pointermove",event=>{
    if(!start||start.id!==event.pointerId)return;
    const dx=event.clientX-start.x,dy=event.clientY-start.y;
    if(!start.dragging&&Math.hypot(dx,dy)<5)return;
    start.dragging=true;state.moved=true;
    launcher.style.left=Math.max(8,Math.min(innerWidth-launcher.offsetWidth-8,start.left+dx))+"px";
    launcher.style.top=Math.max(8,Math.min(innerHeight-launcher.offsetHeight-8,start.top+dy))+"px";
  });
  const finish=()=>{start=null};
  launcher.addEventListener("pointerup",finish);launcher.addEventListener("pointercancel",finish);
  launcher.addEventListener("click",event=>{
    event.preventDefault();event.stopPropagation();
    if(state.moved){state.moved=false;return}
    runScan();
  });
})();