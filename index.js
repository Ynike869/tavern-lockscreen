// 酒館鎖屏 v1.0.7（SillyTavern 擴充）
if (!window.__stlkExt) {
window.__stlkExt = true;
(function stlkMain(){
'use strict';
var VER='1.0.7';
var INST=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var EXT=!!window.__stlkExt;
var P=EXT?window:(window.parent||window);
var PD=P.document;
var REVIVED=window===P;
var SID='';
try{var fm=window.frameElement&&String(window.frameElement.id).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);if(fm)SID=fm[0];}catch(e){}
if(!SID)SID=P.__stlkSid||'b7e3c2a4-5f61-4d8e-9a0c-71d2e4f8a901';
P.__stlkSid=SID;
P.__stlkSrc=stlkMain.toString();
var LS_CFG='stlk.cfg';
var LS_LOG='stlk.log';
var LOG_MAX=60;
try{if(P.__stLock&&P.__stLock.destroy)P.__stLock.destroy();}catch(e){}
var DEF={enabled:true,miniNoLock:true,onHidden:true,onStartBg:true,onStall:true,onSmall:true,onBlur:false,heavy:false,pauseIframes:true,freezeRaf:true,slowTimers:true,fpUnlock:true,music:true,island:true,corners:true,statusBar:true,eco:true,ecoSec:5,verboseLog:false,healthWarn:true,lockTheme:'ios',lockMode:'auto',wps:[],wpSel:-1,wpRandom:false,idlePill:true,idleSec:60,idleText:'正在休息中…',genText:'',genFocus:true,genVeil:false,genPill:true,openFx:'slide',noBlur:false,sbText:'',panelTheme:'auto',notify:true,notifyPreview:false,sound:true,soundLockOnly:true,soundVol:60,soundUrl:'',img:'',imgOp:45,imgBlur:0};
var cfg=load(LS_CFG,{});
for(var k in DEF)if(!(k in cfg))cfg[k]=DEF[k];
if(!Array.isArray(cfg.wps))cfg.wps=[];
if(!cfg._m26){cfg._m26=1;if(cfg.img&&!cfg.wps.length){cfg.wps=[cfg.img];cfg.wpSel=0;}save(LS_CFG,cfg);}
if(!cfg._m24){cfg._m24=1;cfg.genVeil=false;save(LS_CFG,cfg);}
var INAPP=false;try{INAPP=!!(P.TavernApp&&P.TavernApp.isNativeApp);}catch(e){}
var APPDUP={noBlur:1,sound:1,onStall:1,onSmall:1,onBlur:1};
function opt(k){return INAPP&&APPDUP[k]?false:!!cfg[k];}
var FP_HOLD=250;
var logs=load(LS_LOG,[]);
if(!Array.isArray(logs))logs=[];
function load(key,d){try{var v=P.localStorage.getItem(key);return v?JSON.parse(v):d;}catch(e){return d;}}
function save(key,v){try{P.localStorage.setItem(key,JSON.stringify(v));}catch(e){}}
function pad(n){return(n<10?'0':'')+n;}
function hms(d){return pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());}
var logTimer=null;
function flushLog(){logTimer=null;save(LS_LOG,logs);}
flushLog.__stlk=1;
var DEBUG_EV={visibilitychange:1,blur:1,focus:1,diag:1,ignore:1,resize:1,'timer-gap':1,pageshow:1,pagehide:1,
freeze:1,resume:1,panel:1,btn:1,cfg:1,'render-resume':1,thaw:1,fingerprint:1,'LOCK-again':1,music:1,veil:1,
'ntf-dismiss':1,cb:1,'lock-cost':1,notify:1,battery:1};
function log(ev,extra){
if(DEBUG_EV[ev]&&!cfg.verboseLog)return;
var d=new Date();
var line=hms(d)+' '+ev+
' | vis='+PD.visibilityState+
' focus='+(PD.hasFocus?(PD.hasFocus()?1:0):'?')+
' w='+P.innerWidth+'x'+P.innerHeight+
(extra?' | '+extra:'');
logs.push(line);
if(logs.length>LOG_MAX)logs.splice(0,logs.length-LOG_MAX);
if(!logTimer)logTimer=P.setTimeout(flushLog,500);
if(panel&&panel.style.display!=='none')renderLog();
}
var CSS=
'.stlk-cv{content-visibility:hidden!important}'+
'#stlk-veil{position:fixed;left:0;width:100vw;z-index:1000;display:flex;align-items:center;justify-content:center;'+
'background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .25s}'+
'#stlk-veil.on{opacity:1}'+
'#stlk-veil.flat{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(127,127,127,.28)}'+
'#stlk-veil .stlk-vc{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px 22px;border-radius:20px;'+
'background:var(--hp-box,rgba(255,255,255,.92));color:var(--hp-ink,#222);border:1px solid var(--hp-line,rgba(0,0,0,.08));box-shadow:0 6px 24px rgba(0,0,0,.15)}'+
'#stlk-veil .stlk-va{position:relative;width:64px;height:64px}'+
'#stlk-veil .stlk-va img{position:absolute;top:5px;left:5px;width:54px;height:54px;border-radius:50%;object-fit:cover;background:rgba(127,127,127,.2)}'+
'#stlk-veil .stlk-vr{position:absolute;top:0;left:0;width:64px;height:64px;border-radius:50%;'+
'background:conic-gradient(from 0deg,transparent 0 55%,var(--hp-btn,#4a8ad4) 100%);'+
'-webkit-mask:radial-gradient(circle,transparent 29px,#000 30px);mask:radial-gradient(circle,transparent 29px,#000 30px);animation:stlk-spin 1.1s linear infinite}'+
'@keyframes stlk-spin{to{transform:rotate(360deg)}}'+
'#stlk-veil .stlk-vn{font-size:15px;font-weight:600}'+
'#stlk-veil .stlk-vs{font-size:12px;opacity:.65}'+
'#stlk-veil.pill{left:50%;width:auto;transform:translateX(-50%);background:none;-webkit-backdrop-filter:none;backdrop-filter:none}'+
'#stlk-veil.pill .stlk-vc{flex-direction:row;gap:8px;padding:4px 14px 4px 4px;border-radius:999px;background:#000;color:#fff;border:0;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
'#stlk-veil.pill .stlk-va{width:30px;height:30px}'+
'#stlk-veil.pill .stlk-va img{top:3px;left:3px;width:24px;height:24px}'+
'#stlk-veil.pill .stlk-vr{width:30px;height:30px;-webkit-mask:radial-gradient(circle,transparent 12px,#000 13px);mask:radial-gradient(circle,transparent 12px,#000 13px)}'+
'#stlk-veil.pill .stlk-vn{font-size:13px;max-width:30vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-veil.pill .stlk-vs{font-size:13px;opacity:1;color:#ffb74a;font-variant-numeric:tabular-nums}'+
'#stlk-veil.pill.idle .stlk-vs{color:#a9bcff}'+
'#stlk-veil.pill.idle .stlk-vn{max-width:52vw}'+
'html.stlk-appon body>*:not(#stlk-app):not(#stlk-ov),html.stlk-appon>*:not(head):not(body){visibility:hidden!important}'+
'html.stlk-noblur *,html.stlk-noblur *::before,html.stlk-noblur *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'+
'.stlk-hid{opacity:0!important;transition:none!important}'+
'#stlk-ov{position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;z-index:2147483647;display:none;touch-action:none;user-select:none;-webkit-user-select:none;'+
'background:var(--lk-bg,linear-gradient(180deg,#1b2333 0%,#0e1219 100%));color:var(--lk-fg,#e8ecf3);font-family:var(--lk-font,system-ui,sans-serif);overflow:hidden}'+
'#stlk-ov.on{display:block}'+
'#stlk-ov.fx{backface-visibility:hidden;-webkit-backface-visibility:hidden;will-change:transform,opacity}'+
'.stlk-fx{position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;pointer-events:none;will-change:transform,opacity;transform-origin:0 0}'+
'.stlk-fx *{pointer-events:none!important}'+
'.stlk-fx.sd{z-index:2147483645;background:#000;opacity:0}'+
'.stlk-fx.sh{z-index:2147483646;width:60px;background:linear-gradient(90deg,rgba(0,0,0,.45),transparent)}'+
'.stlk-fx.wr,.stlk-fx.fl{overflow:hidden}'+
'.stlk-fx .hd,.stlk-fx .st{position:absolute;top:0;left:0;transform-origin:0 0;will-change:transform}'+
'.stlk-fx .st{background:linear-gradient(90deg,#cfc3b2 0,#fffdf8 26px,#efe7da 74px,#f8f3ea 190px)}'+
'#stlk-ov .stlk-gl{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:9;opacity:0;will-change:opacity}'+
'#stlk-ov .stlk-gl.book{background:linear-gradient(90deg,rgba(0,0,0,.4),rgba(255,255,255,.2) 30%,rgba(0,0,0,.35))}'+
'#stlk-ov .stlk-gl.cal{background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 40%,rgba(0,0,0,.3))}'+
'#stlk-ov .stlk-gl.card{background:linear-gradient(90deg,rgba(0,0,0,.45),rgba(255,255,255,.18) 30%,transparent 50%,rgba(255,255,255,.18) 70%,rgba(0,0,0,.45))}'+
'.stlk-fx.rg{height:22px}.stlk-fx.rg b{position:absolute;top:-3px;width:9px;height:22px;box-sizing:border-box;border:2px solid #8d99a6;border-radius:6px;background:#dfe5ea}'+
'#stlk-ov .stlk-in{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;will-change:transform}'+
'#stlk-ov .stlk-bg{position:absolute;top:-20px;left:-20px;right:-20px;bottom:-20px;background-size:cover;background-position:center;pointer-events:none}'+
'#stlk-ov .stlk-in{text-shadow:var(--lk-tsh,0 1px 8px rgba(0,0,0,.45))}'+
'#stlk-ov .stlk-lk{margin-top:8vh;width:22px;height:27px;color:var(--lk-fg2,#fff);opacity:.9}'+
'#stlk-ov .stlk-lk svg{width:100%;height:100%;overflow:visible}'+
'#stlk-ov .stlk-shk{transform-origin:17px 12px;transition:transform .25s cubic-bezier(.3,1.6,.5,1)!important}'+
'#stlk-ov .stlk-lk.open .stlk-shk{transform:translateY(-3px) rotate(28deg)}'+
'#stlk-ov .stlk-date{margin-top:10px;font-size:18px;font-weight:600;opacity:.92;letter-spacing:.5px}'+
'#stlk-ov .stlk-time{margin-top:2px;font-size:var(--lk-tsize,96px);font-weight:var(--lk-tw,700);letter-spacing:var(--lk-tls,-3px);line-height:1;font-style:var(--lk-tst,normal);'+
'font-family:var(--lk-tfont,"SF Pro Rounded",ui-rounded,"Nunito","Arial Rounded MT Bold",system-ui,sans-serif);font-variant-numeric:tabular-nums}'+
'#stlk-ov .stlk-di{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:2;display:flex;align-items:center;gap:8px;box-sizing:border-box;'+
'width:126px;height:34px;padding:0 12px 0 5px;border-radius:17px;background:#000;color:#fff;opacity:0;pointer-events:none;overflow:hidden;'+
'transition:width .38s cubic-bezier(.2,.9,.3,1.15),height .38s cubic-bezier(.2,.9,.3,1.15),border-radius .38s,opacity .2s!important}'+
'#stlk-ov .stlk-di.on{opacity:1}'+
'#stlk-ov .stlk-di img{flex:none;width:24px;height:24px;border-radius:50%;object-fit:cover;background:#333;transition:width .38s,height .38s!important}'+
'#stlk-ov .stlk-di .stlk-dt{flex:1;min-width:0;display:none}'+
'#stlk-ov .stlk-di .stlk-dt b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-ov .stlk-di .stlk-dt span{display:block;font-size:13px;color:#9ff0bd}'+
'#stlk-ov .stlk-di .stlk-dc{margin-left:auto;font-size:13px;font-weight:600;color:#ffb74a;font-variant-numeric:tabular-nums}'+
'#stlk-ov .stlk-di.big{width:min(90%,370px);height:70px;border-radius:35px;padding:0 18px 0 12px}'+
'#stlk-ov .stlk-di.big img{width:46px;height:46px}'+
'#stlk-ov .stlk-di.big .stlk-dt{display:block}'+
'#stlk-ov .stlk-di.big .stlk-dc{color:#9ff0bd;font-size:22px}'+
'#stlk-ov .stlk-ntf.snap{transition:transform .18s ease-out,opacity .18s!important}'+
'#stlk-ov .stlk-ntf.gone{transition:transform .2s ease-in,opacity .2s!important;transform:translateX(-110%)!important;opacity:0!important}'+
'#stlk-ov .stlk-src{margin-top:18px;font-size:12px;opacity:.45}'+
'#stlk-ov.has-mus .stlk-lk{margin-top:6vh}'+
'#stlk-ov .stlk-mus{display:none;box-sizing:border-box;width:88%;max-width:380px;margin-top:22px;padding:14px 14px 10px;border-radius:var(--lk-rad,22px);'+
'background:var(--lk-card,rgba(30,24,28,.72));color:var(--lk-card-fg,inherit);border:var(--lk-card-bd,1px solid rgba(255,255,255,.08));box-shadow:var(--lk-card-sh,none);text-shadow:none}'+
'#stlk-ov .stlk-mus.on{display:block}'+
'#stlk-ov .stlk-mr{display:flex;gap:12px;align-items:center}'+
'#stlk-ov .stlk-mc{flex:none;width:62px;height:62px;border-radius:var(--lk-rad-s,12px);background:rgba(255,255,255,.12) center/cover no-repeat}'+
'#stlk-ov .stlk-mm{flex:1;min-width:0}'+
'#stlk-ov .stlk-mt{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-ov .stlk-ma{font-size:13px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}'+
'#stlk-ov .stlk-ml{font-size:12px;opacity:.85;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:1em}'+
'#stlk-ov .stlk-mb{height:var(--lk-trackh,4px);border-radius:2px;background:var(--lk-track,rgba(255,255,255,.18));border:var(--lk-track-bd,0);margin-top:10px;overflow:hidden}'+
'#stlk-ov .stlk-mb i{display:block;height:100%;width:0;background:var(--lk-fill,rgba(255,255,255,.85));border-radius:2px}'+
'#stlk-ov .stlk-mtm{display:flex;justify-content:space-between;font-size:11px;opacity:.6;margin-top:4px}'+
'#stlk-ov .stlk-mk{display:flex;justify-content:space-around;align-items:center;margin-top:4px}'+
'#stlk-ov .stlk-mk button{width:48px;height:48px;border:0;border-radius:var(--lk-btn-rad,50%);background:var(--lk-btn,transparent);border:var(--lk-btn-bd,0);box-sizing:border-box;color:var(--lk-card-fg,#fff);display:flex;align-items:center;justify-content:center;padding:0;touch-action:manipulation}'+
'#stlk-ov .stlk-mk button svg{width:24px;height:24px;fill:currentColor}'+
'#stlk-ov .stlk-mk button.pp{width:54px;height:54px;background:var(--lk-pp,#fff);color:var(--lk-pp-fg,#2a2226)}'+
'#stlk-ov .stlk-mk button:active{opacity:.6}'+
'#stlk-ov .stlk-ntf{display:none;box-sizing:border-box;width:88%;max-width:380px;margin-top:26px;padding:10px 12px;border-radius:var(--lk-rad2,18px);'+
'background:var(--lk-card2,rgba(255,255,255,.15));color:var(--lk-card2-fg,inherit);border:var(--lk-card2-bd,1px solid rgba(255,255,255,.12));box-shadow:var(--lk-card-sh,none);text-shadow:none;align-items:center;gap:11px}'+
'#stlk-ov .stlk-ntf.on{display:flex}'+
'#stlk-ov .stlk-ntf img{flex:none;width:44px;height:44px;border-radius:50%;object-fit:cover;background:rgba(255,255,255,.2)}'+
'#stlk-ov .stlk-ntf .stlk-nt{flex:1;min-width:0}'+
'#stlk-ov .stlk-ntf .stlk-nh{display:flex;font-size:11px;opacity:.6;margin-bottom:1px}'+
'#stlk-ov .stlk-ntf .stlk-nh span:first-child{flex:1}'+
'#stlk-ov .stlk-ntf .stlk-nn{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-ov .stlk-ntf .stlk-ns{font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-ov .stlk-ntf.wait .stlk-ns{opacity:.6}'+
'#stlk-ov .stlk-ntf.done .stlk-ns{color:var(--lk-ok,#9ff0bd)}'+
'#stlk-ov .stlk-ntf.fail .stlk-ns{color:var(--lk-bad,#ffb3b3)}'+
'#stlk-ov .stlk-hint{position:absolute;bottom:9vh;left:0;right:0;text-align:center;font-size:14px;opacity:.7}'+
'#stlk-ov .stlk-bar{width:120px;height:5px;border-radius:3px;background:var(--lk-line,rgba(255,255,255,.55));margin:12px auto 0}'+
'#stlk-ov.go .stlk-in{transition:transform .22s ease-out,opacity .22s ease-out!important;transform:translateY(-100%)!important;opacity:0}'+
'#stlk-ov.back .stlk-in{transition:transform .18s ease-out!important}'+
'#stlk-ov.fade{opacity:0!important;transition:opacity .14s ease-out!important}'+
'#stlk-ov .stlk-fp{position:absolute;left:50%;bottom:calc(9vh + 64px);width:76px;height:76px;margin-left:-38px;border-radius:var(--lk-fp-rad,50%);'+
'display:flex;align-items:center;justify-content:center;color:var(--lk-fp,rgba(255,255,255,.75));background:var(--lk-fpbg,rgba(255,255,255,.08));border:var(--lk-fp-bd,0);box-sizing:border-box}'+
'#stlk-ov .stlk-fp>svg.stlk-ico{width:40px;height:40px}'+
'#stlk-ov .stlk-cb{position:absolute;bottom:calc(9vh + 76px);width:52px;height:52px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
'color:var(--lk-fp,rgba(255,255,255,.85));background:var(--lk-fpbg,rgba(255,255,255,.12));border:var(--lk-fp-bd,0);box-sizing:border-box;touch-action:none;'+
'transition:transform .18s ease,filter .18s!important}'+
'#stlk-ov .stlk-cb.l{left:30px}#stlk-ov .stlk-cb.r{right:30px}'+
'#stlk-ov .stlk-cb svg{width:24px;height:24px}'+
'#stlk-ov .stlk-cb.press{transform:scale(1.18);filter:brightness(1.25)}'+
'#stlk-ov .stlk-cb.off{opacity:.55}'+
'#stlk-ov .stlk-fp>svg.stlk-ring{position:absolute;top:0;left:0;width:76px;height:76px;transform:rotate(-90deg)}'+
'#stlk-ov .stlk-fp .stlk-ring circle{stroke-dasharray:226.2;stroke-dashoffset:226.2;transition:stroke-dashoffset .15s ease-out!important}'+
'#stlk-ov .stlk-fp.holding .stlk-ring circle{stroke-dashoffset:0;transition:stroke-dashoffset .25s linear!important}'+
'#stlk-ov .stlk-fp.holding{color:var(--lk-fg2,#fff);filter:brightness(1.15)}'+
'#stlk-ov .stlk-fp.ok{color:var(--lk-ok,#8ef0b0)}'+
'#stlk-panel{position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147482000;display:none;'+
'flex-direction:column;justify-content:flex-end;align-items:center;background:rgba(0,0,0,.35);font-size:14px;line-height:1.45}'+
'#stlk-panel,#stlk-app{--sk-bg:var(--hp-box,var(--SmartThemeBlurTintColor,#fff));--sk-ink:var(--hp-ink,var(--SmartThemeBodyColor,#222));'+
'--sk-ink2:var(--hp-ink3,var(--SmartThemeEmColor,#777));--sk-line:var(--hp-line,var(--SmartThemeBorderColor,rgba(127,127,127,.25)));'+
'--sk-btn:var(--hp-tint,rgba(127,127,127,.16));--sk-acc:var(--hp-btn,var(--SmartThemeQuoteColor,#334155));--sk-acc-ink:var(--hp-btn-ink,#fff);'+
'--sk-field:var(--hp-field,rgba(127,127,127,.08))}'+
'#stlk-panel[data-th=light],#stlk-app[data-th=light]{--sk-bg:#fff;--sk-ink:#222;--sk-ink2:#777;--sk-line:#e6e6e6;--sk-btn:#eef0f2;--sk-acc:#334155;--sk-acc-ink:#fff;--sk-field:#fff}'+
'#stlk-panel[data-th=dark],#stlk-app[data-th=dark]{--sk-bg:#1f2023;--sk-ink:#ececf1;--sk-ink2:#9a9aa3;--sk-line:#35363b;--sk-btn:#2d2e33;--sk-acc:#8ab4f8;--sk-acc-ink:#10131a;--sk-field:#2a2b2f}'+
'#stlk-panel .stlk-sheet{display:flex;flex-direction:column;box-sizing:border-box;width:100%;max-width:460px;height:78vh;background:var(--sk-bg);color:var(--sk-ink);'+
'border-radius:16px 16px 0 0;box-shadow:0 -6px 30px rgba(0,0,0,.35);accent-color:var(--sk-acc)}'+
'#stlk-panel .stlk-hd{flex:none;display:flex;align-items:center;padding:12px 14px 8px;border-bottom:1px solid var(--sk-line)}'+
'#stlk-panel .stlk-hd h3{flex:1;margin:0;font-size:16px;color:var(--sk-ink)}'+
'#stlk-panel .stlk-hd button{flex:none;width:36px;height:36px;padding:0;font-size:18px;border-radius:50%}'+
'#stlk-panel .stlk-bd{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:4px 14px}'+
'#stlk-panel .stlk-ft{flex:none;display:flex;gap:6px;padding:8px 14px 12px;border-top:1px solid var(--sk-line)}'+
'#stlk-panel label{display:flex;gap:8px;align-items:flex-start;padding:5px 0;color:var(--sk-ink)}'+
'#stlk-panel label input{margin-top:3px;flex:none;width:18px;height:18px}'+
'#stlk-panel small{display:block;color:var(--sk-ink2);font-size:12px}'+
'#stlk-panel pre{background:var(--sk-field);color:var(--sk-ink);border:1px solid var(--sk-line);border-radius:8px;padding:8px;font-size:11px;line-height:1.4;height:18vh;overflow:auto;white-space:pre-wrap;word-break:break-all;margin:6px 0}'+
'#stlk-panel .stlk-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}'+
'#stlk-panel button{flex:1 1 auto;padding:8px 10px;border:1px solid var(--sk-line);border-radius:8px;background:var(--sk-btn);color:var(--sk-ink);font:inherit;font-size:14px}'+
'#stlk-panel button.pri{background:var(--sk-acc);border-color:var(--sk-acc);color:var(--sk-acc-ink)}'+
'#stlk-panel .stlk-sec{margin:10px 0 2px;font-weight:600;color:var(--sk-acc)}'+
'#stlk-panel .stlk-g{border:1px solid var(--sk-line);border-radius:12px;margin:8px 0;overflow:hidden}'+
'#stlk-panel .stlk-g>summary{list-style:none;display:flex;align-items:baseline;gap:8px;padding:11px 12px;cursor:pointer;user-select:none;-webkit-user-select:none}'+
'#stlk-panel .stlk-g>summary::-webkit-details-marker{display:none}'+
'#stlk-panel .stlk-g>summary::before{content:"\u25B8";color:var(--sk-acc);display:inline-block;width:12px;transition:transform .15s}'+
'#stlk-panel .stlk-g[open]>summary::before{transform:rotate(90deg)}'+
'#stlk-panel .stlk-g>summary b{color:var(--sk-ink);font-size:15px}'+
'#stlk-panel .stlk-g>summary small{display:inline;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-panel .stlk-g[open]>summary{border-bottom:1px solid var(--sk-line);background:var(--sk-btn)}'+
'#stlk-panel .stlk-gb{padding:6px 12px 10px}'+
'#stlk-panel .stlk-sub{margin:10px 0 6px;font-size:13px;font-weight:600;color:var(--sk-ink2)}'+
'#stlk-panel .stlk-sub small{display:inline;margin-left:6px;font-weight:400}'+
'#stlk-app{position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483646;display:none;flex-direction:column;background:var(--sk-bg);color:var(--sk-ink);font-size:14px;line-height:1.45;accent-color:var(--sk-acc)}'+
'#stlk-app.on{display:flex}'+
'#stlk-app .ap-hd{flex:none;display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--sk-line)}'+
'#stlk-app .ap-hd b{flex:1;font-size:17px}'+
'#stlk-app button{font:inherit;border:1px solid var(--sk-line);border-radius:10px;background:var(--sk-btn);color:var(--sk-ink);padding:8px 12px}'+
'#stlk-app button.pri{background:var(--sk-acc);border-color:var(--sk-acc);color:var(--sk-acc-ink)}'+
'#stlk-app .ap-x{width:36px;height:36px;padding:0;border-radius:50%;font-size:18px}'+
'#stlk-app .ap-bd{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:14px}'+
'#stlk-app .ap-top{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0 14px}'+
'#stlk-app .ap-ring{position:relative;width:168px;height:168px}'+
'#stlk-app .ap-ring svg{width:168px;height:168px;transform:rotate(-90deg)}'+
'#stlk-app .ap-ring .bgc{stroke:var(--sk-line)}'+
'#stlk-app .ap-ring .fgc{transition:stroke-dashoffset .8s ease,stroke .3s}'+
'#stlk-app .ap-sc{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center}'+
'#stlk-app .ap-sc b{font-size:46px;line-height:1;font-weight:700}'+
'#stlk-app .ap-sc small{color:var(--sk-ink2);margin-top:4px}'+
'#stlk-app .ap-vd{font-size:17px;font-weight:700}'+
'#stlk-app .ap-sub{color:var(--sk-ink2);font-size:12px;text-align:center}'+
'#stlk-app .ap-acts{display:flex;gap:8px;margin-top:8px}'+
'#stlk-app .ap-card{display:flex;gap:12px;padding:12px;border:1px solid var(--sk-line);border-radius:14px;margin-bottom:10px;background:var(--sk-field)}'+
'#stlk-app .ap-ic{flex:none;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;background:var(--sk-btn)}'+
'#stlk-app .ap-mn{flex:1;min-width:0}'+
'#stlk-app .ap-t{display:flex;align-items:baseline;gap:6px}'+
'#stlk-app .ap-t b{flex:1;font-size:15px}'+
'#stlk-app .ap-v{font-weight:600;font-variant-numeric:tabular-nums}'+
'#stlk-app .ap-d{color:var(--sk-ink2);font-size:12px;margin-top:2px;word-break:break-all}'+
'#stlk-app .ap-bar{height:6px;border-radius:3px;background:var(--sk-line);margin-top:8px;overflow:hidden}'+
'#stlk-app .ap-bar i{display:block;height:100%;border-radius:3px;transition:width .6s ease}'+
'#stlk-app .ap-chip{flex:none;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;color:#fff}'+
'#stlk-app .ok{background:#2e9e5b}#stlk-app .warn{background:#e0962b}#stlk-app .bad{background:#d64545}#stlk-app .na{background:#8a8f99}#stlk-app .info{background:#6b7a90}'+
'#stlk-app .ap-bd-r .ap-bar{margin-top:4px}'+
'#stlk-app .ap-bd-t{display:flex;gap:8px;font-size:13px}'+
'#stlk-app .ap-bd-n{flex:1;min-width:0;word-break:break-all}'+
'#stlk-app .ap-cb{margin-top:8px}'+
'#stlk-app .ap-rl{display:flex;flex-direction:column;gap:6px}'+
'#stlk-app .ap-ri{display:flex;align-items:center;gap:6px;font-size:12px}'+
'#stlk-app .ap-rn{flex:1;min-width:0;word-break:break-all}'+
'#stlk-app .ap-ri button{flex:none;padding:4px 8px;font-size:12px}'+
'#stlk-app .ap-tips{border:1px dashed var(--sk-line);border-radius:14px;padding:10px 12px;font-size:13px}'+
'#stlk-app .ap-tips div{margin:3px 0}'+
'#stlk-panel .stlk-hl{background:var(--sk-field);border:1px solid var(--sk-line);border-radius:8px;padding:8px 10px;font-size:13px;line-height:1.6;word-break:break-all}'+
'#stlk-panel .stlk-chips{display:flex;flex-wrap:wrap;gap:6px}'+
'#stlk-panel .stlk-chips button{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;font-size:13px}'+
'#stlk-panel .stlk-chips button i{display:inline-block;width:16px;height:16px;border-radius:50%;border:1px solid var(--sk-line)}'+
'#stlk-panel .stlk-chips button.on{background:var(--sk-acc);border-color:var(--sk-acc);color:var(--sk-acc-ink)}'+
'#stlk-panel .stlk-wps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}'+
'#stlk-panel .stlk-wp{position:relative;height:96px;border-radius:8px;overflow:hidden;border:1px solid var(--sk-line);background:var(--sk-field);cursor:pointer}'+
'#stlk-panel .stlk-wp img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}'+
'#stlk-panel .stlk-wp.none{display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--sk-ink2);text-align:center}'+
'#stlk-panel .stlk-wp.on{outline:3px solid var(--sk-acc);outline-offset:-3px}'+
'#stlk-panel .stlk-wp.bad::after{content:"載入失敗";position:absolute;left:0;right:0;bottom:0;font-size:10px;text-align:center;background:rgba(200,40,40,.85);color:#fff}'+
'#stlk-panel .stlk-wp button{position:absolute;top:3px;right:3px;flex:none;width:22px;height:22px;padding:0;border-radius:50%;font-size:14px;line-height:1;background:rgba(0,0,0,.55);color:#fff;border:0}'+
'#stlk-panel .stlk-wpadd{display:flex;gap:6px;margin-top:6px}'+
'#stlk-panel .stlk-wpadd input{flex:1;min-width:0}'+
'#stlk-panel .stlk-wpadd button{flex:none}'+
'#stlk-panel .stlk-row{display:flex;align-items:center;gap:8px;padding:4px 0}'+
'#stlk-panel .stlk-row span{flex:none;width:64px}'+
'#stlk-panel .stlk-row input[type=range]{flex:1;min-width:0}'+
'#stlk-panel .stlk-row b{flex:none;width:40px;text-align:right;font-weight:400;color:var(--sk-ink2)}'+
'#stlk-panel .stlk-row select{flex:1;min-width:0;padding:6px 8px;border:1px solid var(--sk-line);border-radius:8px;background:var(--sk-field);color:var(--sk-ink);font:inherit}'+
'#stlk-panel input.stlk-url{width:100%;box-sizing:border-box;padding:7px 8px;border:1px solid var(--sk-line);border-radius:8px;background:var(--sk-field);color:var(--sk-ink);font:inherit;font-size:14px}'+
'#stlk-ov .stlk-sb{position:absolute;top:0;left:0;right:0;height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 26px;box-sizing:border-box;'+
'font-size:15px;font-weight:600;color:var(--lk-fg2,#fff);pointer-events:none;z-index:1;text-shadow:var(--lk-tsh,0 1px 6px rgba(0,0,0,.35))}'+
'#stlk-ov .stlk-sbl{max-width:30%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#stlk-ov .stlk-bat{display:none;align-items:center;gap:5px}'+
'#stlk-ov .stlk-bat.on{display:flex}'+
'#stlk-ov .stlk-bt{position:relative;width:25px;height:12px;border:1.5px solid var(--lk-line,rgba(255,255,255,.55));border-radius:4px;box-sizing:border-box;padding:1.5px}'+
'#stlk-ov .stlk-bt::after{content:"";position:absolute;right:-4px;top:3px;width:2px;height:4px;border-radius:0 1px 1px 0;background:var(--lk-line,rgba(255,255,255,.55))}'+
'#stlk-ov .stlk-bt i{display:block;height:100%;border-radius:2px;background:var(--lk-fg2,#fff)}'+
'#stlk-ov .stlk-bat.low .stlk-bt i{background:#ff453a}'+
'#stlk-ov .stlk-bat.chg .stlk-bt i{background:#30d158}'+
'#stlk-ov .stlk-bat svg{display:none;width:9px;height:12px;fill:currentColor}'+
'#stlk-ov .stlk-bat.chg svg{display:block}';
var O='#stlk-ov';
var THEME_CSS=
O+'.th-ios.m-light{--lk-bg:linear-gradient(180deg,#eef2f8,#d5dde9);--lk-fg:#15181d;--lk-fg2:#15181d;--lk-tsh:none;'+
'--lk-card:rgba(255,255,255,.72);--lk-card-fg:#1d2026;--lk-card-bd:1px solid rgba(0,0,0,.06);--lk-card2:rgba(255,255,255,.68);--lk-card2-bd:1px solid rgba(0,0,0,.05);'+
'--lk-pp:#1d2026;--lk-pp-fg:#fff;--lk-track:rgba(0,0,0,.12);--lk-fill:rgba(0,0,0,.72);--lk-line:rgba(0,0,0,.38);--lk-fp:rgba(0,0,0,.6);--lk-fpbg:rgba(0,0,0,.06);--lk-ok:#1f9d55;--lk-bad:#d0342c}'+
O+'.th-xp{--lk-font:Tahoma,"Trebuchet MS","Microsoft JhengHei",sans-serif;--lk-tfont:Tahoma,"Trebuchet MS",sans-serif;--lk-tsize:80px;--lk-tw:700;--lk-tls:0;'+
'--lk-fg:#fff;--lk-fg2:#fff;--lk-tsh:1px 2px 3px rgba(0,0,40,.55);'+
'--lk-bg:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent) 0 64px/100% 2px no-repeat,'+
'linear-gradient(90deg,transparent,#f99d24,transparent) 0 calc(100% - 78px)/100% 2px no-repeat,'+
'linear-gradient(180deg,#00309c 0,#00309c 64px,#5a7edc 64px,#7ea3f0 52%,#5a7edc calc(100% - 78px),#00309c calc(100% - 78px));'+
'--lk-card:#ece9d8;--lk-card-fg:#000;--lk-card-bd:1px solid #0831d9;--lk-card2:#ece9d8;--lk-card2-fg:#000;--lk-card2-bd:1px solid #0831d9;'+
'--lk-rad:8px 8px 2px 2px;--lk-rad2:8px 8px 2px 2px;--lk-rad-s:2px;--lk-card-sh:2px 3px 6px rgba(0,0,0,.4);'+
'--lk-btn:linear-gradient(180deg,#fff,#e3e1d5 60%,#cfccbf);--lk-btn-bd:1px solid #7f9db9;--lk-pp:linear-gradient(180deg,#7bd36b,#3fa33f 55%,#2c8a2c);--lk-pp-fg:#fff;'+
'--lk-trackh:12px;--lk-track:#fff;--lk-track-bd:1px solid #7f9db9;--lk-fill:repeating-linear-gradient(90deg,#2fbf2f 0 7px,transparent 7px 9px);'+
'--lk-fp:#fff;--lk-fpbg:linear-gradient(180deg,#6fd25a,#3da42a 55%,#2e8a1e);--lk-fp-bd:2px solid #fff;--lk-fp-rad:12px;--lk-line:rgba(255,255,255,.7);--lk-ok:#0a7a0a;--lk-bad:#c00}'+
O+'.th-xp.m-dark{--lk-bg:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent) 0 64px/100% 2px no-repeat,'+
'linear-gradient(90deg,transparent,#c9781a,transparent) 0 calc(100% - 78px)/100% 2px no-repeat,'+
'linear-gradient(180deg,#001a5c 0,#001a5c 64px,#1d3f8f 64px,#2b52a8 52%,#1d3f8f calc(100% - 78px),#001a5c calc(100% - 78px))}'+
O+'.th-xp .stlk-mus::before,'+O+'.th-xp .stlk-ntf::before{display:block;margin:-14px -14px 10px;padding:4px 8px;border-radius:7px 7px 0 0;'+
'background:linear-gradient(180deg,#0a5bdb 0%,#3d95ff 8%,#0055ea 40%,#0047d6 88%,#003cc4 100%);color:#fff;font:bold 13px Tahoma,sans-serif;text-shadow:1px 1px #0b2fa0;content:"♪ 正在播放"}'+
O+'.th-xp .stlk-ntf{flex-wrap:wrap;padding-top:14px}'+
O+'.th-xp .stlk-ntf::before{flex:0 0 calc(100% + 24px);margin:-14px -12px 4px;content:"酒館通知"}'+
O+'.th-xp .stlk-mk button.pp{border:1px solid #1d6b1d}'+
O+'.th-xp .stlk-di{background:#ffffe1;color:#000;border:1px solid #000;border-radius:8px}'+
O+'.th-xp .stlk-di .stlk-dc{color:#c05800}'+O+'.th-xp .stlk-di.big .stlk-dc,'+O+'.th-xp .stlk-di .stlk-dt span{color:#0a7a0a}'+
O+'.th-xp .stlk-bar{display:none}'+
O+'.th-pixel{--lk-font:"DotGothic16","Courier New",monospace;--lk-tfont:"Press Start 2P","DotGothic16",monospace;--lk-tsize:54px;--lk-tw:400;--lk-tls:0;'+
'--lk-bg:repeating-conic-gradient(#1a1c2c 0 25%,#222538 0 50%) 0 0/8px 8px;--lk-fg:#f4f4f4;--lk-fg2:#f4f4f4;--lk-tsh:4px 4px 0 #5d275d;'+
'--lk-card:#333c57;--lk-card-fg:#f4f4f4;--lk-card-bd:4px solid #f4f4f4;--lk-card2:#333c57;--lk-card2-fg:#f4f4f4;--lk-card2-bd:4px solid #f4f4f4;'+
'--lk-rad:0;--lk-rad2:0;--lk-rad-s:0;--lk-card-sh:6px 6px 0 #000;--lk-btn-rad:0;--lk-pp:#ffcd75;--lk-pp-fg:#1a1c2c;'+
'--lk-trackh:8px;--lk-track:#1a1c2c;--lk-fill:#38b764;--lk-fp:#f4f4f4;--lk-fpbg:#333c57;--lk-fp-bd:4px solid #f4f4f4;--lk-fp-rad:0;--lk-line:#f4f4f4;--lk-ok:#a7f070;--lk-bad:#ef7d57}'+
O+'.th-pixel.m-light{--lk-bg:repeating-conic-gradient(#9bbc0f 0 25%,#8bac0f 0 50%) 0 0/8px 8px;--lk-fg:#0f380f;--lk-fg2:#0f380f;--lk-tsh:4px 4px 0 #8bac0f;'+
'--lk-card:#8bac0f;--lk-card-fg:#0f380f;--lk-card-bd:4px solid #0f380f;--lk-card2:#8bac0f;--lk-card2-fg:#0f380f;--lk-card2-bd:4px solid #0f380f;--lk-card-sh:6px 6px 0 #306230;'+
'--lk-pp:#306230;--lk-pp-fg:#9bbc0f;--lk-track:#9bbc0f;--lk-fill:#306230;--lk-fp:#0f380f;--lk-fpbg:#8bac0f;--lk-fp-bd:4px solid #0f380f;--lk-line:#0f380f;--lk-ok:#0f380f;--lk-bad:#0f380f}'+
O+'.th-pixel *{image-rendering:pixelated}'+O+'.th-pixel .stlk-di{border-radius:0;border:3px solid #fff}'+O+'.th-pixel .stlk-ntf img,'+O+'.th-pixel .stlk-di img{border-radius:0}'+
O+'.th-aero{--lk-font:"Segoe UI","Frutiger","Microsoft JhengHei",sans-serif;--lk-tfont:"Segoe UI",sans-serif;--lk-tsize:90px;--lk-tw:300;--lk-tls:-1px;'+
'--lk-bg:radial-gradient(circle at 18% 24%,rgba(255,255,255,.55) 0 5%,transparent 5.5%),radial-gradient(circle at 80% 16%,rgba(255,255,255,.4) 0 3.5%,transparent 4%),'+
'radial-gradient(circle at 70% 64%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 26% 78%,rgba(255,255,255,.25) 0 4%,transparent 4.5%),'+
'radial-gradient(ellipse 90% 30% at 50% 108%,#7ed957 0 60%,#4cb82d 61%,transparent 62%),linear-gradient(180deg,#2f9cea 0%,#8fd3ff 58%,#d2f3ff 100%);'+
'--lk-fg:#fff;--lk-fg2:#fff;--lk-tsh:0 2px 8px rgba(0,60,120,.45);'+
'--lk-card:linear-gradient(180deg,rgba(255,255,255,.82) 0%,rgba(255,255,255,.45) 50%,rgba(255,255,255,.28) 51%,rgba(255,255,255,.5) 100%);--lk-card-fg:#063a63;'+
'--lk-card-bd:1px solid rgba(255,255,255,.95);--lk-card2:var(--lk-card);--lk-card2-fg:#063a63;--lk-card2-bd:1px solid rgba(255,255,255,.95);--lk-card-sh:0 6px 20px rgba(0,80,160,.3);'+
'--lk-btn:radial-gradient(circle at 50% 28%,#fff 0 14%,#8fd8ff 42%,#1683d8 100%);--lk-btn-bd:1px solid rgba(255,255,255,.9);--lk-pp:radial-gradient(circle at 50% 28%,#fff 0 12%,#a6ef72 42%,#35a314 100%);--lk-pp-fg:#fff;'+
'--lk-track:rgba(255,255,255,.55);--lk-fill:linear-gradient(180deg,#a6f383,#3db51f);--lk-fp:#fff;--lk-fpbg:radial-gradient(circle at 50% 28%,rgba(255,255,255,.9) 0 12%,rgba(120,200,255,.75) 45%,rgba(20,120,210,.8) 100%);'+
'--lk-fp-bd:1px solid rgba(255,255,255,.9);--lk-line:rgba(255,255,255,.8);--lk-ok:#1d8f1d;--lk-bad:#c0392b}'+
O+'.th-aero.m-dark{--lk-bg:radial-gradient(circle at 18% 24%,rgba(255,255,255,.25) 0 5%,transparent 5.5%),radial-gradient(circle at 80% 16%,rgba(255,255,255,.18) 0 3.5%,transparent 4%),'+
'radial-gradient(circle at 70% 64%,rgba(255,255,255,.14) 0 7%,transparent 7.5%),radial-gradient(ellipse 90% 30% at 50% 108%,#2f7a3a 0 60%,#235e2c 61%,transparent 62%),'+
'linear-gradient(180deg,#071d45 0%,#1258a0 60%,#2a8fd6 100%);--lk-card:linear-gradient(180deg,rgba(255,255,255,.35) 0%,rgba(255,255,255,.14) 50%,rgba(255,255,255,.06) 51%,rgba(255,255,255,.16) 100%);'+
'--lk-card-fg:#fff;--lk-card2-fg:#fff;--lk-card-bd:1px solid rgba(255,255,255,.5);--lk-card2-bd:1px solid rgba(255,255,255,.5);--lk-ok:#9ff07a;--lk-bad:#ffb3a8}'+
O+'.th-aero .stlk-mk button svg{filter:drop-shadow(0 1px 1px rgba(0,60,120,.5))}'+
O+'.th-vapor{--lk-font:"Trebuchet MS","Microsoft JhengHei",sans-serif;--lk-tfont:"Trebuchet MS",sans-serif;--lk-tsize:88px;--lk-tw:800;--lk-tls:0;--lk-tst:italic;'+
'--lk-bg:repeating-linear-gradient(90deg,rgba(1,205,254,.55) 0 2px,transparent 2px 44px) 0 100%/100% 36% no-repeat,'+
'repeating-linear-gradient(0deg,rgba(1,205,254,.55) 0 2px,transparent 2px 26px) 0 100%/100% 36% no-repeat,'+
'radial-gradient(circle at 50% 64%,#ffd319 0 8%,#ff901f 11%,#ff2975 14.5%,transparent 15%),'+
'linear-gradient(180deg,#120458 0%,#7a04eb 46%,#ff2975 64%,#1b0033 64%,#1b0033 100%);'+
'--lk-fg:#fff;--lk-fg2:#fff;--lk-tsh:3px 3px 0 #ff71ce,6px 6px 0 #01cdfe;'+
'--lk-card:rgba(27,0,51,.78);--lk-card-fg:#fff;--lk-card-bd:2px solid #ff71ce;--lk-card2:rgba(27,0,51,.78);--lk-card2-fg:#fff;--lk-card2-bd:2px solid #ff71ce;'+
'--lk-rad:4px;--lk-rad2:4px;--lk-card-sh:0 0 14px #ff71ce,inset 0 0 10px rgba(1,205,254,.35);--lk-pp:#01cdfe;--lk-pp-fg:#1b0033;'+
'--lk-track:rgba(255,255,255,.2);--lk-fill:linear-gradient(90deg,#ff71ce,#01cdfe);--lk-fp:#01cdfe;--lk-fpbg:rgba(27,0,51,.7);--lk-fp-bd:2px solid #ff71ce;--lk-line:#ff71ce;--lk-ok:#05ffa1;--lk-bad:#ff71ce}'+
O+'.th-vapor.m-light{--lk-bg:repeating-linear-gradient(90deg,rgba(255,113,206,.45) 0 2px,transparent 2px 44px) 0 100%/100% 36% no-repeat,'+
'repeating-linear-gradient(0deg,rgba(255,113,206,.45) 0 2px,transparent 2px 26px) 0 100%/100% 36% no-repeat,'+
'radial-gradient(circle at 50% 64%,#fff3b0 0 8%,#ffc8dd 12%,transparent 15%),linear-gradient(180deg,#b8c0ff 0%,#e0c3fc 46%,#ffc8dd 64%,#bde0fe 64%,#bde0fe 100%);'+
'--lk-fg:#fff;--lk-fg2:#fff;--lk-tsh:3px 3px 0 #ff71ce,6px 6px 0 #7aa7ff;--lk-card:rgba(255,255,255,.62);--lk-card-fg:#4a2b6b;--lk-card2:rgba(255,255,255,.62);--lk-card2-fg:#4a2b6b;'+
'--lk-card-sh:0 0 12px rgba(255,113,206,.6);--lk-fpbg:rgba(255,255,255,.6);--lk-ok:#2e9e6e}';
var styleEl=PD.createElement('style');
styleEl.id='stlk-style';
styleEl.textContent=CSS+THEME_CSS;
PD.head.appendChild(styleEl);
var ov=PD.createElement('div');
ov.id='stlk-ov';
ov.setAttribute('data-inst',INST);
ov.innerHTML='<div class="stlk-bg"></div>'+
'<div class="stlk-sb"><span class="stlk-sbl"></span><span class="stlk-bat"><svg viewBox="0 0 9 12"><path d="M5.5 0L0 7h3.5L3 12l6-7.5H5.2z"/></svg>'+
'<span class="stlk-bp"></span><span class="stlk-bt"><i></i></span></span></div>'+
'<div class="stlk-di"><img alt=""><div class="stlk-dt"><b></b><span>生成完畢</span></div><span class="stlk-dc"></span></div>'+
'<div class="stlk-in"><div class="stlk-lk"><svg viewBox="0 0 24 28" fill="none">'+
'<path class="stlk-shk" d="M7 12.5V8.5a5 5 0 0 1 10 0v4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'+
'<rect x="3.5" y="12" width="17" height="14" rx="3.5" fill="currentColor"/></svg></div>'+
'<div class="stlk-date"></div><div class="stlk-time"></div>'+
'<div class="stlk-src"></div>'+
'<div class="stlk-mus"><div class="stlk-mr"><div class="stlk-mc"></div><div class="stlk-mm"><div class="stlk-mt"></div><div class="stlk-ma"></div></div></div>'+
'<div class="stlk-ml"></div><div class="stlk-mb"><i></i></div><div class="stlk-mtm"><span></span><span></span></div>'+
'<div class="stlk-mk"><button data-m="prev"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button>'+
'<button data-m="play" class="pp"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>'+
'<button data-m="next"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button></div></div>'+
'<div class="stlk-ntf"><img alt=""><div class="stlk-nt"><div class="stlk-nh"><span>酒館</span><span class="stlk-nw"></span></div>'+
'<div class="stlk-nn"></div><div class="stlk-ns"></div></div></div>'+
'<div class="stlk-fp"><svg class="stlk-ring" viewBox="0 0 76 76"><circle cx="38" cy="38" r="36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'+
'<svg class="stlk-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'+
'<path d="M4.5 8.5a9 9 0 0 1 15 0"/><path d="M6 13v-2a6 6 0 0 1 12 0v2"/><path d="M18 16.5c-.2 1-.5 1.9-.9 2.7"/>'+
'<path d="M9 11a3 3 0 0 1 6 0v2.5a8.5 8.5 0 0 1-1.2 4.4"/><path d="M12 11v2.5a6 6 0 0 1-1.6 4.1"/><path d="M6.6 16.8A8.6 8.6 0 0 0 9 13.4"/></svg></div>'+
'<button class="stlk-cb l" data-cb="health" aria-label="酒館健康"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5.5 12.5h3l1.5-2.5 2 4.5 1.5-2h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
'<button class="stlk-cb r" data-cb="sound" aria-label="提示音"><svg viewBox="0 0 24 24"></svg></button>'+
'<div class="stlk-hint">往上滑解鎖<div class="stlk-bar"></div></div></div>';
PD.body.appendChild(ov);
var fxHost=PD.createElement('div');fxHost.className='stlk-host';PD.body.appendChild(fxHost);
var ovIn=ov.querySelector('.stlk-in');
var ovBg=ov.querySelector('.stlk-bg');
var curWp='';
function chooseWp(){
var list=cfg.wps||[];
if(!list.length){curWp='';return;}
curWp=cfg.wpRandom?list[Math.floor(Math.random()*list.length)]:(list[cfg.wpSel]||'');
}
chooseWp();
var THEMES=[['ios','iOS','linear-gradient(135deg,#1b2333,#5b6b8a)'],['xp','Windows XP','linear-gradient(180deg,#00309c 30%,#7ea3f0 30%)'],
['pixel','像素','repeating-conic-gradient(#1a1c2c 0 25%,#38b764 0 50%) 0 0/8px 8px'],['aero','Frutiger Aero','linear-gradient(180deg,#2f9cea,#d2f3ff 70%,#7ed957 70%)'],
['vapor','蒸汽波','linear-gradient(180deg,#7a04eb,#ff2975 60%,#1b0033 60%)']];
function lockMode(){
var m=cfg.lockMode;
if(m==='light'||m==='dark')return m;
var de=PD.documentElement;
if(m!=='system'){
if(de.classList.contains('hp-night'))return 'dark';
try{if(de.hasAttribute('data-hp-theme')||P.getComputedStyle(de).getPropertyValue('--hp-box').trim())return 'light';}catch(e){}
}
try{return P.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}catch(e){return 'dark';}
}
function applyLockTheme(){
var th=cfg.lockTheme,ok=false;
THEMES.forEach(function(t){if(t[0]===th)ok=true;});
if(!ok)th='ios';
var keep=String(ov.className).split(/\s+/).filter(function(c){return c&&!/^(th|m)-/.test(c);});
ov.className=keep.concat(['th-'+th,'m-'+lockMode()]).join(' ');
if(th==='pixel'&&!PD.getElementById('stlk-pxfont')){
var l=PD.createElement('link');l.id='stlk-pxfont';l.rel='stylesheet';
l.href='https://fonts.googleapis.com/css2?family=DotGothic16&family=Press+Start+2P&display=swap';
PD.head.appendChild(l);
}
}
function applyBg(){
var u=String(curWp||'').replace(/[\r\n]/g,'').trim();
if(!u){ovBg.style.backgroundImage='';return;}
ovBg.style.backgroundImage='url('+JSON.stringify(u)+')';
ovBg.style.opacity=String(Math.max(0,Math.min(100,+cfg.imgOp||0))/100);
var bl=Math.max(0,Math.min(20,+cfg.imgBlur||0));
ovBg.style.filter=bl?'blur('+bl+'px)':'';
}
var WD=['日','一','二','三','四','五','六'];
function paintClock(){
var d=new Date();
ov.querySelector('.stlk-time').textContent=pad(d.getHours())+':'+pad(d.getMinutes());
ov.querySelector('.stlk-date').textContent=(d.getMonth()+1)+'月'+d.getDate()+'日 星期'+WD[d.getDay()];
if(typeof paintNtf==='function')paintNtf();
if(typeof paintMusic==='function')paintMusic();
if(typeof paintSB==='function')paintSB();
}
var locked=false,unlocking=false,lockedAt=0;
var pickUntil=0;
var SRC_NAME={startbg:'在背景重新載入',hidden:'頁面隱藏',stall:'畫面停止繪製',small:'視窗縮小',blur:'失去焦點',manual:'手動'};
function eachIframeDoc(fn){
var list=PD.querySelectorAll('iframe');
for(var i=0;i<list.length;i++){
try{var d=list[i].contentDocument;if(d&&d.documentElement)fn(d);}catch(e){}
}
}
var frozen=false,rafQ=[],fakeSeq=1000000000,fakeMap={},timingPatched=[];
function isStScroll(cb){try{var t=Function.prototype.toString.call(cb);return t.length<80&&t.indexOf('doScroll')>=0;}catch(e){return false;}}
var LOOP_MS=1200,SLOW_MS=300,chain=0,softUntil=0,hot=new WeakMap();
function wrapRaf(w,cb,t0){
return function(ts){var o=chain;chain=t0;try{return cb.call(w,ts);}finally{chain=o;}};
}
function holdRaf(cb){
if(locked)return Infinity;
var now=Date.now();
if(now<softUntil||typeof cb!=='function'||isStScroll(cb))return 0;
if(chain&&now-chain>LOOP_MS)return Infinity;
var h=hot.get(cb);
if(!h||now-h.l>500){hot.set(cb,{f:now,l:now});return 0;}
h.l=now;
return now-h.f>LOOP_MS?now+SLOW_MS:0;
}
function pumpRaf(all){
if(!frozen||locked||!rafQ.length)return;
var now=Date.now(),keep=[],go=[];
rafQ.forEach(function(q){(all||q[4]<=now?go:keep).push(q);});
rafQ.length=0;Array.prototype.push.apply(rafQ,keep);
go.forEach(function(q){try{fakeMap[q[0]]=q[1].call(q[2],wrapRaf(q[2],q[3],now));}catch(e){}});
}
function settle(){
P.setTimeout(unshift,350);P.setTimeout(unshift,1100);
if(!frozen||locked)return;
softUntil=Date.now()+900;pumpRaf(true);
}
function unshift(){
try{
var a=PD.activeElement,e=PD.documentElement,y=Math.round(P.scrollY||e.scrollTop||PD.body.scrollTop),x=Math.round(P.scrollX||e.scrollLeft||PD.body.scrollLeft);
if((!y&&!x)||locked||(a&&(/^(TEXTAREA|INPUT|IFRAME)$/.test(a.tagName)||a.isContentEditable)))return;
P.scrollTo(0,0);e.scrollTop=e.scrollLeft=PD.body.scrollTop=PD.body.scrollLeft=0;
log('unshift','整頁歪掉 '+x+','+y+'，已推回');
}catch(e){}
}
var pumpIv=P.setInterval(function(){pumpRaf(false);},150);
function patchTiming(w,isIframe){
try{
if(!w||(w===window&&!REVIVED))return;
if(w.__stlkT){
if(w.__stlkTOwner===INST)return;
takeBack(w);
if(w.__stlkT)return;
}
var oR=w.requestAnimationFrame,oC=w.cancelAnimationFrame,oT=w.setTimeout;
if(typeof oR!=='function')return;
if(!w.__stlkNative&&/\[native code\]/.test(String(oR)))w.__stlkNative={r:oR,c:oC,t:oT};
var nR=function(cb){
if(frozen&&cfg.freezeRaf&&cb!==rafCb){
var due=holdRaf(cb);
if(due){var id=++fakeSeq;rafQ.push([id,oR,w,cb,due]);return id;}
return oR.call(w,wrapRaf(w,cb,chain||Date.now()));
}
return oR.call(w,cb);
};
var nC=function(id){
if(id>1000000000){
for(var i=0;i<rafQ.length;i++)if(rafQ[i][0]===id){rafQ.splice(i,1);break;}
if(fakeMap[id]){oC.call(w,fakeMap[id]);delete fakeMap[id];}
return;
}
return oC.call(w,id);
};
w.requestAnimationFrame=nR;w.cancelAnimationFrame=nC;
var nT=null;
if(isIframe){
nT=function(cb,ms){
if(frozen&&cfg.slowTimers&&typeof cb==='function'&&(+ms||0)<1000){
var a=Array.prototype.slice.call(arguments);a[1]=1000;return oT.apply(w,a);
}
return oT.apply(w,arguments);
};
w.setTimeout=nT;
}
w.__stlkT=1;w.__stlkTOwner=INST;w.__stlkQ=rafQ;
timingPatched.push(function(){
try{
if(w.requestAnimationFrame===nR)w.requestAnimationFrame=oR;
if(w.cancelAnimationFrame===nC)w.cancelAnimationFrame=oC;
if(nT&&w.setTimeout===nT)w.setTimeout=oT;
if(w.__stlkTOwner===INST){delete w.__stlkT;delete w.__stlkTOwner;delete w.__stlkQ;}
}catch(e){}
});
}catch(e){}
}
function takeBack(w){
try{
var n=w.__stlkNative;if(!n)return;
w.requestAnimationFrame=n.r;w.cancelAnimationFrame=n.c;if(n.t)w.setTimeout=n.t;
var q=w.__stlkQ;
if(q&&q.length){
var l=q.splice(0,q.length);
for(var i=0;i<l.length;i++){try{var ww=l[i][2],nn=ww&&ww.__stlkNative;(nn?nn.r:l[i][1]).call(ww,l[i][3]);}catch(e){}}
}
delete w.__stlkT;delete w.__stlkTOwner;delete w.__stlkQ;
}catch(e){}
}
function patchAllTiming(){
patchTiming(P,false);
var fl=PD.querySelectorAll('iframe');
for(var i=0;i<fl.length;i++){try{patchTiming(fl[i].contentWindow,true);}catch(e){}}
}
function setFrozen(on,quiet){
if(on===frozen)return;
if(on){patchAllTiming();fakeMap={};frozen=true;return;}
frozen=false;
var total=rafQ.length;
drip();
if(total&&!quiet)log('thaw','放行 '+total+' 個暫停中的動畫');
}
function drip(){
if(frozen||!rafQ.length)return;
var q=rafQ.splice(0,6),n=P.__stlkNative;
for(var i=0;i<q.length;i++){try{fakeMap[q[i][0]]=q[i][1].call(q[i][2],q[i][3]);}catch(e){}}
if(rafQ.length){if(n)n.r.call(P,drip);else P.setTimeout(drip,16);}
}
function markHid(on){
PD.documentElement.classList.toggle('stlk-paused',on);
var old=PD.querySelectorAll('.stlk-hid,.stlk-cv'),i,l;
for(i=0;i<old.length;i++)old[i].classList.remove('stlk-hid','stlk-cv');
if(!on)return;
l=PD.documentElement.children;
for(i=0;i<l.length;i++)if(l[i]!==PD.head&&l[i]!==PD.body)l[i].classList.add('stlk-hid');
l=PD.querySelectorAll('dialog[open],[popover]');
for(i=0;i<l.length;i++)if(!ov.contains(l[i]))l[i].classList.add('stlk-hid');
if(cfg.heavy){l=PD.body.children;for(i=0;i<l.length;i++)if(l[i]!==ov&&l[i]!==fxHost&&l[i]!==panel)l[i].classList.add('stlk-cv');}
}
function setPaused(on){
setFrozen(on||focusOn);
markHid(on);
if(on){pauseNew(lockAnims,!cfg.pauseIframes);return;}
if(focusOn){focusAnims=focusAnims.concat(lockAnims);lockAnims=[];return;}
var l=lockAnims;lockAnims=[];
for(var i=0;i<l.length;i++){try{if(l[i].playState==='paused')l[i].play();}catch(e){}}
}
var lockAnims=[];
var lockIv=P.setInterval(function(){if(locked&&!unlocking&&PD.visibilityState==='visible'){ovGuard();if(locked)pauseNew(lockAnims,!cfg.pauseIframes);}},4000);
function diag(){
if(!locked)return;
ovGuard();if(!locked)return;
try{
var r=ov.getBoundingClientRect(),cs=P.getComputedStyle(ov);
var top=PD.elementFromPoint(P.innerWidth/2,P.innerHeight/2);
var hit=top?(top===ov||ov.contains(top)?'ov':(top.tagName+(top.id?'#'+top.id:'')+(top.className&&typeof top.className==='string'?'.'+top.className.split(' ')[0]:''))):'null';
log('diag','rect='+Math.round(r.width)+'x'+Math.round(r.height)+' disp='+cs.display+' z='+cs.zIndex+' inBody='+(ov.parentNode===PD.body)+' top='+hit);
}catch(e){log('diag-err',String(e));}
coverFix();
}
var hiddenEls=[];
function descEl(el){
return el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+
(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):'');
}
function coverFix(){
if(!locked)return;
var found=[];
try{
var W=P.innerWidth,H=P.innerHeight;
for(var gx=0;gx<6;gx++)for(var gy=0;gy<10;gy++){
var el=PD.elementFromPoint(W*(gx+0.5)/6,H*(gy+0.5)/10);
if(!el||el===ov||ov.contains(el)||el===PD.documentElement||el===PD.body)continue;
var t=el,n=el;
while(n&&n!==PD.body&&n!==PD.documentElement){
var pos=P.getComputedStyle(n).position;
if(pos==='fixed'||pos==='absolute'||pos==='sticky')t=n;
if(n.parentElement===PD.body||n.parentElement===PD.documentElement)break;
n=n.parentElement;
}
if(hiddenEls.some(function(h){return h[0]===t;}))continue;
hiddenEls.push([t,t.style.getPropertyValue('visibility'),t.style.getPropertyPriority('visibility')]);
t.style.setProperty('visibility','hidden','important');
found.push(descEl(t));
}
}catch(e){log('cover-err',String(e));}
if(found.length)log('cover','藏起蓋在鎖屏上的：'+found.join(', '));
}
function coverRestore(){
for(var i=0;i<hiddenEls.length;i++){
try{var h=hiddenEls[i];if(h[1])h[0].style.setProperty('visibility',h[1],h[2]);else h[0].style.removeProperty('visibility');}catch(e){}
}
hiddenEls=[];
}
function unhide(el){
var did=false;
['content-visibility','visibility','opacity','pointer-events'].forEach(function(k){
if(el.style.getPropertyPriority(k)==='important'){el.style.removeProperty(k);did=true;}
});
if(el.hasAttribute('data-sttts-panel-hidden')){el.removeAttribute('data-sttts-panel-hidden');did=true;}
return did;
}
var freeN=0;
function freeOv(){
var a=unhide(ov),b=unhide(fxHost);
if(a||b)log('unhide','別的擴充把鎖屏藏起來了，已經拿掉');
}
var ovMo=new P.MutationObserver(function(){if(locked&&freeN++<40)freeOv();});
[ov,fxHost].forEach(function(e){ovMo.observe(e,{attributes:true,attributeFilter:['style','data-sttts-panel-hidden']});});
function ovBad(){
var c=P.getComputedStyle(ov),r=ov.getBoundingClientRect();
return c.display==='none'||c.visibility!=='visible'||c.pointerEvents==='none'||r.width<10||r.height<10;
}
function ovGuard(){
if(!locked||unlocking||PD.visibilityState!=='visible')return;
try{freeOv();if(ovBad()){log('ov-bad','鎖屏被藏住，自動解開');unlock();}}catch(e){}
}
function showOv(){
freeN=0;freeOv();
if(ov.parentNode!==PD.body||ov.nextSibling!==fxHost||fxHost.nextSibling){PD.body.appendChild(ov);PD.body.appendChild(fxHost);}
ov.style.display='block';
ov.classList.add('on');
}
function miniWin(){try{var N=P.TavernAppNative;return!!(INAPP&&N&&N.miniWin&&N.miniWin());}catch(e){return false;}}
function lock(src){
if(!cfg.enabled&&src!=='manual')return;
if(src!=='manual'&&cfg.miniNoLock!==false&&miniWin()&&PD.visibilityState==='visible'){log('skip','src='+src+'（ラムネ館小視窗開著、看得到）');return;}
if(src!=='manual'&&Date.now()<pickUntil){log('skip','src='+src+'（正在選檔案）');return;}
ecoReset();
if(locked){if(src==='manual'){showOv();log('LOCK-again','src='+src);P.setTimeout(diag,300);}return;}
locked=true;unlocking=false;lockedAt=Date.now();
fxClear();
ov.classList.remove('go','back','fade');
ovIn.style.transform='';
ovIn.style.opacity='';
ov.querySelector('.stlk-src').textContent='觸發：'+(SRC_NAME[src]||src)+'　·　動畫已暫停';
chooseWp();applyLockTheme();
paintClock();
applyBg();
fpReset();fpEl.classList.remove('ok');
ov.querySelector('.stlk-lk').classList.remove('open');
fpEl.style.display=cfg.fpUnlock?'':'none';
musStart();
ov.querySelector('.stlk-hint').firstChild.nodeValue=hintText();
paintCorners();
showOv();
setPaused(true);
if(PD.visibilityState==='visible')P.setTimeout(diag,300);
if(panel)closePanel();
if(app)closeApp();
log('LOCK','src='+src+' | '+memStr());
}
var FX={slide:'往上滑',book:'往左翻開',curl:'從右下角掀開',cal:'往上翻開',card:'往兩邊打開'};
var fxP=0,fxTok=0,fxEls=null,fxUsed='',fxAn=null,fxWant=-1;
function fxKind(){return FX[cfg.openFx]?cfg.openFx:'slide';}
function nraf(cb){var n=P.__stlkNative;return(n?n.r:P.requestAnimationFrame).call(P,cb);}
function fxEl(cls){var d=PD.createElement('div');d.className='stlk-fx '+cls;fxHost.appendChild(d);return d;}
function fxClone(){var c=ov.cloneNode(true);c.style.pointerEvents='none';c.classList.remove('fx');return c;}
function fxSetup(){
if(fxEls)return;
fxUsed=fxKind();
if(cfg.heavy){var cv=PD.querySelectorAll('.stlk-cv');for(var ci=0;ci<cv.length;ci++)cv[ci].classList.remove('stlk-cv');}
var E=fxEls={W:ov.offsetWidth||P.innerWidth,H:ov.offsetHeight||P.innerHeight};
if(fxUsed!=='slide')E.sd=fxEl('sd');
if(fxUsed==='curl'){
var S=E.W+E.H;
E.wr=PD.createElement('div');E.wr.className='stlk-fx wr';E.wr.style.width=E.wr.style.height=S+'px';
E.hd=PD.createElement('div');E.hd.className='hd';E.hd.appendChild(fxClone());E.wr.appendChild(E.hd);
E.sh=fxEl('sh');E.sh.style.height=S+'px';
fxHost.appendChild(E.wr);
E.fl=fxEl('fl');E.st=PD.createElement('div');E.st.className='st';E.st.style.width=E.st.style.height=S+'px';E.fl.appendChild(E.st);
}else if(fxUsed!=='slide'){
E.gl=PD.createElement('div');E.gl.className='stlk-gl '+fxUsed;ov.appendChild(E.gl);
ov.style.transformOrigin=fxUsed==='cal'?'50% 0':'0 50%';
if(fxUsed==='cal'){E.rg=fxEl('rg');var h='';for(var i=0;i<9;i++)h+='<b style="left:calc('+(4+i*11.2)+'% - 4px)"></b>';E.rg.innerHTML=h;}
if(fxUsed==='card'){
E.r=fxClone();E.r.classList.add('fx');E.gr=E.r.querySelector('.stlk-gl');
E.r.style.transformOrigin='100% 50%';E.r.style.clipPath='inset(0 0 0 50%)';ov.style.clipPath='inset(0 50% 0 0)';fxHost.appendChild(E.r);
}
}
ov.classList.add('fx');
fxPut(0);
if(fxUsed==='curl')ov.style.opacity='0';
}
function fxStop(){if(fxAn){fxAn.forEach(function(a){try{a.cancel();}catch(e){}});fxAn=null;}}
function fxClear(){
fxTok++;fxP=0;fxWant=-1;fxStop();
ov.classList.remove('fx');
ov.style.transform=ov.style.transformOrigin=ov.style.clipPath=ov.style.opacity='';
ovIn.style.transform=ovIn.style.opacity='';
if(!fxEls)return;
['sd','sh','wr','fl','rg','r','gl'].forEach(function(k){try{if(fxEls[k])fxEls[k].remove();}catch(e){}});
fxEls=null;
}
function mtx(a){return 'matrix('+a.map(function(v){return v.toFixed(5);}).join(',')+')';}
function fxPose(t){
var E=fxEls,W=E.W,H=E.H,a=90*Math.pow(t,0.75),o=[];
function op(v){return Math.max(0,Math.min(1,v)).toFixed(3);}
if(fxUsed==='slide')return[[ovIn,{transform:'translateY('+(-t*H).toFixed(1)+'px)',opacity:op(1-t*0.9)}],[ov,{opacity:op((1-t)*2.2)}]];
o.push([E.sd,{opacity:op(0.38*(1-t))}]);
if(E.gl)o.push([E.gl,{opacity:op(t)}]);
if(fxUsed==='book')o.push([ov,{transform:'perspective('+W*5+'px) rotateY('+(-a).toFixed(2)+'deg)'}]);
else if(fxUsed==='cal'){
o.push([ov,{transform:'perspective('+H*6+'px) rotateX('+a.toFixed(2)+'deg)'}]);
o.push([E.rg,{opacity:op(Math.min(t*12,(1-t)*8))}]);
}else if(fxUsed==='card'){
var pp='perspective('+W*2.5+'px) rotateY(';
o.push([ov,{transform:pp+(-a).toFixed(2)+'deg)'}],[E.r,{transform:pp+a.toFixed(2)+'deg)'}]);
if(E.gr)o.push([E.gr,{opacity:op(t)}]);
}else{
var an=(-38+30*t)*Math.PI/180,nx=Math.cos(an),ny=-Math.sin(an),mx=W*nx+H*ny,c=mx-(mx+40)*t*1.04;
var strip=mtx([nx,ny,ny,-nx,c*nx-H*ny,c*ny+H*nx]);
o.push([E.wr,{transform:mtx([-nx,-ny,ny,-nx,c*nx-H*ny,c*ny+H*nx])}]);
o.push([E.hd,{transform:mtx([-nx,ny,-ny,-nx,c,H])}]);
o.push([E.fl,{transform:mtx([1-2*nx*nx,-2*nx*ny,-2*nx*ny,1-2*ny*ny,2*c*nx,2*c*ny])}]);
o.push([E.st,{transform:strip}],[E.sh,{transform:strip,opacity:op(t*20)}]);
}
return o;
}
function fxPut(t){
fxP=t;
fxPose(t).forEach(function(x){for(var k in x[1])x[0].style[k]=x[1][k];});
}
function fxDrag(t){
var had=fxWant>=0;fxWant=t;
if(had)return;
nraf(function(){var w=fxWant;fxWant=-1;if(w>=0&&fxEls&&!fxAn)fxPut(w);});
}
function fxRun(to,ms,cb){
fxSetup();fxStop();fxWant=-1;
var tok=++fxTok,from=fxP,N=24,tr=[],ended=false;
function fin(){if(ended||tok!==fxTok)return;ended=true;cb();}
try{
for(var i=0;i<=N;i++)fxPose(from+(to-from)*(1-Math.pow(1-i/N,2.2))).forEach(function(x,j){(tr[j]=tr[j]||[x[0],[]])[1].push(x[1]);});
fxAn=tr.map(function(x){return x[0].animate(x[1],{duration:ms,easing:'linear',fill:'forwards'});});
fxAn[0].onfinish=fin;
}catch(e){try{fxPut(to);}catch(e2){}fin();return;}
P.setTimeout(fin,ms+250);
}
function fxDist(e){
var W=P.innerWidth,H=P.innerHeight,l=Math.max(0,sx-e.clientX),u=Math.max(0,sy-e.clientY),h=0;
if(fxKind()==='slide')return Math.min(1,u/H);
if(fxKind()==='book')h=l/(W*0.8);
else if(fxKind()==='card')h=Math.abs(e.clientX-sx)/(W*0.55);
else if(fxKind()==='curl')h=(l+u)/(W*1.7);
return Math.min(1,Math.max(h,u/(H*0.55)));
}
function hintText(){var k=fxKind(),a=FX[k],c=k==='slide'?'':'，';return cfg.fpUnlock?a+c+'或按住指紋解鎖':a+(k==='slide'?'解鎖':'');}
function unlock(){
if(!locked||unlocking)return;
unlocking=true;lastAct=Date.now();
ov.querySelector('.stlk-lk').classList.add('open');
coverRestore();
locked=false;
var gone=function(){
unlocking=false;
if(locked)return;
ov.classList.remove('on','go','back');
ov.style.display='';
markHid(false);
fxClear();
};
var slide=fxKind()==='slide';
fxRun(1,(slide?160:220)+(slide?120:300)*(1-fxP),function(){gone();P.setTimeout(function(){if(!locked)try{setPaused(false);}catch(e){}},60);});
musStop();
if(gen&&!gen.done&&isGenerating())P.setTimeout(function(){if(!locked&&gen&&!gen.done)focusStart(gen.ci);},900);
log('UNLOCK','鎖了 '+Math.round((Date.now()-lockedAt)/1000)+'s');
if(ntf&&ntf.state!=='wait')ntf=null;
}
var sy=0,sx=0,st=0,dragging=false,pid=null,axis=null,ntfDrag=false;
var BELL_ON='<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
var BELL_OFF=BELL_ON+'<path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
function paintCorners(){
var bs=ov.querySelectorAll('.stlk-cb');
for(var i=0;i<bs.length;i++)bs[i].style.display=cfg.corners?'':'none';
var sb=ov.querySelector('.stlk-cb.r');
if(INAPP)sb.style.display='none';
sb.querySelector('svg').innerHTML=cfg.sound?BELL_ON:BELL_OFF;
sb.classList.toggle('off',!cfg.sound);
}
var cbT=null,cbBtn=null,cbT0=0,cbDone=false;
function cbAction(kind){
try{if(P.navigator.vibrate)P.navigator.vibrate(20);}catch(x){}
if(kind==='sound'){
cfg.sound=!cfg.sound;save(LS_CFG,cfg);paintCorners();
ov.querySelector('.stlk-src').textContent='完成提示音：'+(cfg.sound?'開':'關');
log('cfg','sound='+cfg.sound);
}else if(kind==='health'){
unlock();
P.setTimeout(openApp,640);
}
}
function cbFire(){
if(!cbBtn||cbDone)return;
cbDone=true;cbBtn.classList.remove('press');
var k=cbBtn.getAttribute('data-cb');cbBtn=null;
if(cbT){P.clearTimeout(cbT);cbT=null;}
cbAction(k);
}
function cbStart(btn){
if(!locked)return;
cbBtn=btn;cbT0=Date.now();cbDone=false;
btn.classList.add('press');
if(cbT)P.clearTimeout(cbT);
cbT=P.setTimeout(cbFire,450);
log('cb','down '+btn.getAttribute('data-cb'));
}
function cbEnd(ev){
if(!cbBtn)return;
var held=Date.now()-cbT0;
log('cb',ev+' '+held+'ms');
if(ev==='cancel')return;
if(held>=400){cbFire();return;}
if(cbT){P.clearTimeout(cbT);cbT=null;}
cbBtn.classList.remove('press');cbBtn=null;
ov.querySelector('.stlk-src').textContent='圓鈕要按住約半秒';
}
ov.addEventListener('pointerdown',function(e){
var bt=e.target&&e.target.closest&&e.target.closest('.stlk-cb');if(!bt)return;
e.preventDefault();cbStart(bt);
});
ov.addEventListener('pointerup',function(){cbEnd('up');});
ov.addEventListener('pointercancel',function(){cbEnd('cancel');});
ov.addEventListener('touchstart',function(e){
var bt=e.target&&e.target.closest&&e.target.closest('.stlk-cb');if(!bt||cbBtn===bt)return;
cbStart(bt);
},{passive:true});
ov.addEventListener('touchend',function(){cbEnd('up');},{passive:true});
var fpEl=ov.querySelector('.stlk-fp'),holdT=null,fpDone=false;
function fpOk(){
if(holdT){P.clearTimeout(holdT);holdT=null;}
if(fpDone)return;
fpDone=true;dragging=false;
fpEl.classList.remove('holding');fpEl.classList.add('ok');
ov.querySelector('.stlk-lk').classList.add('open');
try{if(P.navigator.vibrate)P.navigator.vibrate(25);}catch(x){}
log('fingerprint');
unlock();
}
function fpReset(){if(holdT){P.clearTimeout(holdT);holdT=null;}fpEl.classList.remove('holding');}
function onDown(e){
if(!locked||unlocking)return;
if(e.target&&e.target.closest&&e.target.closest('.stlk-mk button, .stlk-cb'))return;
dragging=true;pid=e.pointerId;sy=e.clientY;sx=e.clientX;st=Date.now();fpDone=false;
axis=null;ntfDrag=ntfEl.classList.contains('on')&&ntfEl.contains(e.target);
ntfEl.classList.remove('snap');
if(cfg.fpUnlock&&fpEl.contains(e.target)){
fpEl.classList.add('holding');
holdT=P.setTimeout(fpOk,FP_HOLD);
}
ov.classList.remove('back');
if(!ntfDrag){fxClear();fxSetup();}
try{ov.setPointerCapture(pid);}catch(x){}
}
function onMove(e){
if(!dragging||e.pointerId!==pid)return;
if(holdT&&Math.abs(e.clientY-sy)>12)fpReset();
if(holdT){e.preventDefault();return;}
if(ntfDrag&&!axis){
var mx=e.clientX-sx,my=e.clientY-sy;
if(Math.abs(mx)>10||Math.abs(my)>10)axis=Math.abs(mx)>Math.abs(my)?'x':'y';
if(!axis){e.preventDefault();return;}
}
if(axis==='x'){
var dx=Math.min(0,e.clientX-sx);
ntfEl.style.transform='translateX('+dx+'px)';
ntfEl.style.opacity=String(Math.max(0.2,1+dx/(ntfEl.offsetWidth||300)));
e.preventDefault();return;
}
fxStop();fxSetup();fxDrag(fxDist(e));e.preventDefault();
}
function onUp(e){
if(!dragging||e.pointerId!==pid)return;
if(holdT&&Date.now()-st>=FP_HOLD){fpOk();return;}
dragging=false;
if(holdT){fpReset();fxClear();return;}
if(axis==='x'){
var ddx=e.clientX-sx;
if(ddx<-(ntfEl.offsetWidth||300)*0.35){
ntfEl.classList.add('gone');
P.setTimeout(function(){
ntfEl.classList.remove('gone');ntfEl.style.transform='';ntfEl.style.opacity='';
if(ntf&&ntf.state!=='wait'){ntf=null;}else if(ntf)ntf.hideCard=true;
paintNtf();log('ntf-dismiss');
},210);
}else{
ntfEl.classList.add('snap');ntfEl.style.transform='';ntfEl.style.opacity='';
}
return;
}
if(!fxEls)return;
if(e.type!=='pointercancel'){
var fq=fxDist(e),v=fq/Math.max(1,Date.now()-st);if(!fxAn)fxP=fq;
if(fq>(fxKind()==='slide'?0.22:0.32)||(fq>0.06&&v>0.0009)){unlock();return;}
}
if(fxP<0.004){fxClear();return;}
fxRun(0,200,function(){if(locked)fxClear();});
}
ov.addEventListener('pointerdown',onDown);
ov.addEventListener('pointermove',onMove,{passive:false});
ov.addEventListener('pointerup',onUp);
ov.addEventListener('pointercancel',onUp);
ov.addEventListener('contextmenu',function(e){e.preventDefault();});
var L=[];
function on(t,type,fn,opt){t.addEventListener(type,fn,opt);L.push([t,type,fn,opt]);}
on(P,'resize',settle);
if(P.visualViewport)on(P.visualViewport,'resize',settle);
on(PD,'focusout',function(){P.setTimeout(settle,50);},true);
var lastHidden=0,hidT=null;
function checkBg(tag){
if(PD.visibilityState==='hidden'||!PD.hasFocus()){if(cfg.onHidden)lock('hidden');}
else log('ignore',tag+'（回到前景的閃動）');
}
on(PD,'visibilitychange',function(){
log('visibilitychange');
if(PD.visibilityState==='hidden'){
lastHidden=Date.now();
if(hidT)P.clearTimeout(hidT);
hidT=P.setTimeout(function(){hidT=null;checkBg('hidden');},1200);
}else if(locked){paintClock();P.setTimeout(diag,400);}
});
on(P,'pagehide',function(e){log('pagehide','persisted='+e.persisted);});
on(P,'pageshow',function(e){log('pageshow','persisted='+e.persisted);});
on(PD,'freeze',function(){log('freeze');});
on(PD,'resume',function(){log('resume');if(locked)paintClock();});
on(P,'blur',function(){
log('blur');
if(Date.now()-lastHidden<2500){if(hidT){P.clearTimeout(hidT);hidT=null;}if(cfg.onHidden)lock('hidden');}
else if(opt('onBlur'))lock('blur');
});
on(P,'focus',function(){
log('focus');
if(pickUntil>Date.now())pickUntil=Date.now()+2500;
if(locked){paintClock();P.setTimeout(diag,400);}
});
function markPick(how){pickUntil=Date.now()+300000;log('file-picker',how);}
function isFileInput(el){return el&&el.tagName==='INPUT'&&String(el.type).toLowerCase()==='file';}
on(PD,'click',function(e){
var t=e.target;
if(isFileInput(t))return markPick('click');
var lb=t&&t.closest&&t.closest('label');
if(lb&&isFileInput(lb.control))markPick('label');
},true);
var protoPatches=[];
function patchProto(win){
try{
var proto=win.HTMLInputElement.prototype;
['click','showPicker'].forEach(function(m){
var orig=proto[m];
if(typeof orig!=='function'||orig.__stlk)return;
var wrapped=function(){if(isFileInput(this))markPick(m);return orig.apply(this,arguments);};
wrapped.__stlk=true;
proto[m]=wrapped;
protoPatches.push([proto,m,orig]);
});
}catch(e){}
}
patchProto(P);
try{var fl=PD.querySelectorAll('iframe');for(var fi=0;fi<fl.length;fi++){try{if(fl[fi].contentWindow)patchProto(fl[fi].contentWindow);}catch(e){}}}catch(e){}
var maxW=P.innerWidth,rzT=null;
on(P,'resize',function(){
if(rzT)P.clearTimeout(rzT);
rzT=P.setTimeout(function(){
rzT=null;
var w=P.innerWidth;
if(w>maxW)maxW=w;
log('resize');
if(opt('onSmall')&&w<maxW*0.6)lock('small');
},300);
});
var rafPending=false,miss=0,stalled=false,lastTick=Date.now();
function rafCb(){rafPending=false;}
function memStr(){
var out=[];
try{var m=P.performance&&P.performance.memory;if(m)out.push('heap='+Math.round(m.usedJSHeapSize/1048576)+'/'+Math.round(m.jsHeapSizeLimit/1048576)+'MB');}catch(e){}
try{out.push('dom='+PD.getElementsByTagName('*').length);}catch(e){}
try{out.push('iframe='+PD.getElementsByTagName('iframe').length);}catch(e){}
return out.join(' ');
}
function thFrames(){try{return PD.querySelectorAll('iframe[id^="TH-script"]').length;}catch(e){return-1;}}
var hb=P.__stlkBase||(P.__stlkBase={t0:Date.now(),dom:0});
function domCount(){try{return PD.getElementsByTagName('*').length;}catch(e){return 0;}}
function heapMB(){try{var m=P.performance.memory;return m?Math.round(m.usedJSHeapSize/1048576):0;}catch(e){return 0;}}
var KIND={DIALOG:'對話框',STYLE:'樣式表',LINK:'樣式表',IFRAME:'內嵌頁面',TEMPLATE:'範本'};
function hashStr(t){var h=5381,n=Math.min(t.length,40000);for(var i=0;i<n;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return t.length+':'+h;}
function isHiddenEl(el){
try{
if(el.tagName==='STYLE'||el.tagName==='LINK'||el.tagName==='TEMPLATE')return true;
if(el.tagName==='DIALOG')return!el.open;
var cs=P.getComputedStyle(el);
if(cs.display==='none'||cs.visibility==='hidden')return true;
var r=el.getBoundingClientRect();
return r.width===0||r.height===0;
}catch(e){return false;}
}
function sameContent(a,b){
if(a.tagName==='STYLE'||a.tagName==='LINK')return a.tagName===b.tagName&&(a.tagName==='LINK'?a.href===b.href:hashStr(a.textContent||'')===hashStr(b.textContent||''));
return false;
}
function findDups(){
var de=PD.documentElement,hadAppOn=de.classList.contains('stlk-appon');
if(hadAppOn)de.classList.remove('stlk-appon');
try{return findDupsRaw();}finally{if(hadAppOn)de.classList.add('stlk-appon');}
}
function findDupsRaw(){
var map={};
function add(key,el){(map[key]||(map[key]=[])).push(el);}
[PD.body,PD.documentElement,PD.head].forEach(function(r){
if(!r)return;
for(var i=0;i<r.children.length;i++){
var el=r.children[i],id=el.id;
if(/^(HEAD|BODY|SCRIPT|META|TITLE)$/.test(el.tagName))continue;
if(id){
if(id.indexOf('stlk-')===0||/^\d+$/.test(id)||id.length<3)continue;
add('#'+id,el);
}else if(el.tagName==='STYLE'&&(el.textContent||'').length>200){
add('style:'+hashStr(el.textContent),el);
}
}
});
var out=[];
for(var k in map){
var els=map[k];if(els.length<2)continue;
var keep=els[els.length-1],old=els.slice(0,-1);
var safe=old.every(function(el){return isHiddenEl(el)||sameContent(el,keep);});
var visibleOld=old.filter(function(el){return!isHiddenEl(el);}).length;
var kind=KIND[keep.tagName]||'面板';
var name=k.charAt(0)==='#'?k.slice(1):'（沒有名字的'+kind+'）';
out.push({
key:k,id:name,kind:kind,els:els,safe:safe,
size:els.reduce(function(s,e){return s+e.getElementsByTagName('*').length+1;},0),
why:safe?(kind==='樣式表'?'內容完全相同':'舊的那份目前看不到'):(visibleOld?'舊的那份現在還顯示在畫面上':'內容跟最新那份不一樣')
});
}
out.sort(function(a,b){return(b.safe-a.safe)||(b.size-a.size);});
return out;
}
function removeOld(d){
var keep=d.els[d.els.length-1],n=0;
d.els.slice(0,-1).forEach(function(el){if(el.isConnected&&!el.contains(keep)&&!keep.contains(el)){el.remove();n++;}});
return n;
}
function cleanDups(onlySafe,key){
var n=0,names=[];
findDups().forEach(function(d){
if(key?d.key!==key:(onlySafe&&!d.safe))return;
var c=removeOld(d);if(c){n+=c;names.push(d.id+'×'+c);}
});
if(n)log('health','移除舊副本：'+names.join('、')+'，元素剩 '+domCount());
return n;
}
function healthInfo(){
var dom=domCount(),hp=heapMB(),ifr=PD.getElementsByTagName('iframe').length;
var grow=hb.dom?Math.round((dom/hb.dom-1)*100):null;
return{dom:dom,heap:hp,ifr:ifr,grow:grow,dups:findDups()};
}
function renderHealth(){
var box=panel&&panel.querySelector('.stlk-hl');if(!box)return;
var h=healthInfo(),bad=(h.grow!==null&&h.grow>=25)||h.heap>600;
var lines=[
'元素 '+h.dom.toLocaleString()+(hb.dom?'（剛開時 '+hb.dom.toLocaleString()+'，'+(h.grow>=0?'+':'')+h.grow+'%）':'（基準還在記錄，開酒館 90 秒後才有）'),
'記憶體 '+(h.heap?h.heap+'MB':'無法讀取')+'　·　iframe '+h.ifr+' 個',
h.dups.length?'重複的面板：可安全清理 '+h.dups.filter(function(d){return d.safe;}).length+' 種、需確認 '+h.dups.filter(function(d){return!d.safe;}).length+' 種（細節在「酒館健康」）':'沒有重複的面板',
bad?'⚠ 頁面偏肥，建議先「清理可安全清理的」，不行就重新整理':'✓ 狀態正常'
];
box.textContent='';
lines.forEach(function(t,i){var dv=PD.createElement('div');dv.textContent=t;if(i===3)dv.style.fontWeight='600';box.appendChild(dv);});
}
var app=null,appScan=null,appCpu=null,appBusy=false;
var lsOpen=false;
function ownerGuess(k){
var m=[[/^stlk\./,'酒館鎖屏（本腳本）'],[/^hp-|^hp_/,'QuietRoom'],[/^hide-helper/,'隱藏助手'],[/purifier/,'淨化腳本'],[/^astra_projecta/,'AstraProjecta'],
[/^wi-|^wiplus|lorebook|worldbook/i,'世界書相關'],[/^TH-|tavern_helper|TavernHelper/i,'酒館助手'],[/^st_|^SillyTavern|^(lastUser|selected)/i,'酒館本體']];
for(var i=0;i<m.length;i++)if(m[i][0].test(k))return m[i][1];
return '';
}
function renderLsList(box){
var items=[];
try{var L0=P.localStorage;for(var i=0;i<L0.length;i++){var k=L0.key(i),v=L0.getItem(k)||'';items.push([k,(k.length+v.length)*2]);}}catch(e){}
items.sort(function(a,b){return b[1]-a[1];});
box.textContent='';
var tip=PD.createElement('div');tip.className='ap-d';
tip.textContent='刪除前請確認那個擴充或腳本已經不用了。刪了就沒了，正在用的腳本可能會遺失設定或紀錄。';
box.appendChild(tip);
items.slice(0,30).forEach(function(it){
var row=PD.createElement('div');row.className='ap-ri';
var nm=PD.createElement('span');nm.className='ap-rn';
var ow=ownerGuess(it[0]);
nm.textContent=it[0]+'　'+mb(it[1])+(ow?'　·　'+ow:'');
row.appendChild(nm);
if(!/^stlk\./.test(it[0])&&it[1]>=1024){
var bt=PD.createElement('button');bt.textContent='刪除';bt.setAttribute('data-ap','lsdel:'+encodeURIComponent(it[0]));
row.appendChild(bt);
}
box.appendChild(row);
});
if(items.length>30){var more=PD.createElement('div');more.className='ap-d';more.textContent='…還有 '+(items.length-30)+' 個小項目沒列出';box.appendChild(more);}
}
function lsInfo(){
var tot=0,items=[];
try{
var ls=P.localStorage;
for(var i=0;i<ls.length;i++){var k=ls.key(i),v=ls.getItem(k)||'';var b=(k.length+v.length)*2;tot+=b;items.push([k,b]);}
}catch(e){}
items.sort(function(a,b){return b[1]-a[1];});
return{tot:tot,top:items.slice(0,3)};
}
function killInfo(){
var n=0,last='',prevStop=true,idx=[];
logs.forEach(function(l,i){
if(/ (STOP|after-stop) /.test(l))prevStop=true;
else if(/ START /.test(l)){if(!prevStop){n++;last=l.slice(0,5);idx.push(i);}prevStop=false;}
});
return{n:n,last:last,idx:idx};
}
function killReport(){
var kl=killInfo(),h=healthInfo(),th=thNames(),ls=lsInfo();
var short=function(l){return l.replace(/ \| vis=\S+ focus=\S+ w=\S+/,'');};
var out=['【酒館鎖屏 v'+VER+' 閃退診斷】'+(new Date().getMonth()+1)+'/'+new Date().getDate()+' '+hms(new Date()),
'目前：元素 '+h.dom+(hb.dom?'（基準 '+hb.dom+'）':'')+'｜記憶體 '+(h.heap||'?')+'MB｜iframe '+h.ifr+'｜腳本 '+th.length+'｜儲存 '+mb(ls.tot)+
'｜殘留 '+h.dups.length+'｜省電 '+(cfg.eco?'開':'關')+'｜UA '+String(P.navigator.userAgent).replace(/^.*Android ([\d.]+).*Chrome\/([\d]+).*$/,'Android $1 / Chrome $2')];
if(!kl.n)out.push('最近紀錄中沒有被系統直接關掉的紀錄。');
kl.idx.slice(-3).forEach(function(i,k){
out.push('— 第 '+(k+1)+' 次（'+logs[i].slice(0,8)+' 重新開始）被關掉前的紀錄：');
var from=i;
while(from>0&&i-from<10&&!/ START /.test(logs[from-1]))from--;
if(from>0&&/ START /.test(logs[from-1]))from--;
var gap=i-from-1;
for(var j=Math.max(0,from);j<=i;j++)out.push(short(logs[j]));
if(/ START .*focus=0/.test(logs[i]))out.push('（重新開始時你不在酒館：是在背景被系統關掉後，又被瀏覽器自動重新載入）');
else if(gap<=0)out.push('（這一輪中間沒有任何紀錄，而且重新開始時你在酒館裡：可能是在前景用著時被關掉）');
});
return out.join('\n');
}
function envReport(){
var W=P,D=PD,out=[],cs=function(el){try{return W.getComputedStyle(el);}catch(e){return null;}};
var mq=function(q){try{return W.matchMedia(q).matches?'是':'否';}catch(e){return '?';}};
var ua=String(W.navigator.userAgent);
out.push('【酒館鎖屏 v'+VER+' 瀏覽器環境】'+(new Date().getMonth()+1)+'/'+new Date().getDate()+' '+hms(new Date()));
out.push('瀏覽器：'+(W.TavernApp&&W.TavernApp.isNativeApp?'酒館 App v'+W.TavernApp.version:'不是酒館 App')+'｜'+
ua.replace(/^.*Android ([\d.]+).*Chrome\/([\d.]+).*$/,'Android $1 / Chrome $2')+(/; wv\)/.test(ua)?'（WebView）':''));
out.push('UA 結尾：'+ua.slice(-60));
out.push('配色：深色模式='+mq('(prefers-color-scheme: dark)')+'｜強制色彩='+mq('(forced-colors: active)')+'｜高對比='+mq('(prefers-contrast: more)')+
'｜減少動態='+mq('(prefers-reduced-motion: reduce)'));
var hs=cs(D.documentElement),bs=cs(D.body);
if(hs&&bs){
out.push('頁面：color-scheme='+(hs.colorScheme||'-')+'｜html濾鏡='+hs.filter+'｜body濾鏡='+bs.filter+'｜body背景='+bs.backgroundColor+'｜文字='+bs.color);
out.push('字型(body)：'+bs.fontFamily.slice(0,120)+'｜大小 '+bs.fontSize);
var mt=D.querySelector('#chat .mes_text'),ms=mt&&cs(mt);
if(ms)out.push('字型(訊息)：'+ms.fontFamily.slice(0,120)+'｜大小 '+ms.fontSize);
}
try{
var t=D.createElement('span');t.textContent='M';t.style.cssText='position:absolute;left:-9999px;top:0;font-size:100px;line-height:1;font-family:monospace';
D.body.appendChild(t);var hgt=t.getBoundingClientRect().height;t.remove();
out.push('縮放：文字 '+Math.round(hgt)+'%｜DPR '+W.devicePixelRatio+'｜視窗 '+W.innerWidth+'×'+W.innerHeight+'｜螢幕 '+W.screen.width+'×'+W.screen.height);
}catch(e){}
var css=['backdrop-filter: blur(1px)','color: color-mix(in srgb, red, blue)','selector(:has(a))','container-type: inline-size','text-wrap: balance'];
out.push('CSS：'+css.map(function(c){var ok=false;try{ok=c.indexOf('selector(')===0?W.CSS.supports(c):W.CSS.supports(c.split(':')[0],c.split(':').slice(1).join(':').trim());}catch(e){}return['backdrop-filter','color-mix',':has','container','text-wrap'][css.indexOf(c)]+(ok?'✓':'✗');}).join(' '));
var ls=lsInfo(),n=0;try{n=W.localStorage.length;}catch(e){}
out.push('儲存：localStorage '+n+' 項 '+mb(ls.tot)+'｜最大：'+ls.top.map(function(x){return x[0].slice(0,30);}).join('、'));
out.push('狀態：hidden='+D.hidden+'｜focus='+(D.hasFocus()?1:0)+'｜online='+W.navigator.onLine+'｜'+W.location.origin);
var fonts=[],fs=D.fonts;
var fam=bs?bs.fontFamily.split(',').map(function(x){return x.trim().replace(/^["']|["']$/g,'');}).slice(0,5):[];
var p1=Promise.resolve().then(function(){
if(!fs)return;
return fs.ready.then(function(){
var loaded=0,failed=0;fs.forEach(function(f){if(f.status==='loaded')loaded++;else if(f.status==='error')failed++;});
fonts.push('網路字型：'+fs.size+' 個（載入 '+loaded+'、失敗 '+failed+'）');
fonts.push('字型可用：'+fam.map(function(f){var ok=false;try{ok=fs.check('16px "'+f+'"');}catch(e){}return f+(ok?'✓':'✗');}).join(' '));
});
}).catch(function(){});
var p2=(W.indexedDB&&W.indexedDB.databases?W.indexedDB.databases():Promise.resolve([])).then(function(l){
fonts.push('IndexedDB：'+(l.length?l.map(function(d){return d.name;}).join('、'):'無'));
}).catch(function(){});
return Promise.all([p1,p2]).then(function(){return out.concat(fonts).join('\n');});
}
function lsExport(btn){
var items={},n=0;
try{var ls=P.localStorage;for(var i=0;i<ls.length;i++){var k=ls.key(i);items[k]=ls.getItem(k);n++;}}catch(e){}
var d=new Date(),p2=function(x){return(x<10?'0':'')+x;};
var name='tavern-storage_'+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'_'+p2(d.getHours())+p2(d.getMinutes())+'.json';
var blob=new P.Blob([JSON.stringify({kind:'stlk-localStorage',v:1,at:d.toISOString(),origin:P.location.origin,n:n,items:items})],{type:'application/json'});
var a=PD.createElement('a');a.href=P.URL.createObjectURL(blob);a.download=name;a.style.display='none';PD.body.appendChild(a);a.click();P.setTimeout(function(){a.remove();},1000);
P.setTimeout(function(){try{P.URL.revokeObjectURL(a.href);}catch(e){}},60000);
flash(btn,'已匯出 '+n+' 項');log('health','整包匯出 '+n+' 項 '+mb(blob.size));
}
var MIG='stlk-storage-migrate.json';
function stHeaders(){
var c=ctxGet(),h={'Content-Type':'application/json'};
try{if(c&&c.getRequestHeaders)h=c.getRequestHeaders();}catch(e){}
return h;
}
function lsDump(){
var items={},n=0;
try{var ls=P.localStorage;for(var i=0;i<ls.length;i++){var k=ls.key(i);items[k]=ls.getItem(k);n++;}}catch(e){}
return{kind:'stlk-localStorage',v:1,at:new Date().toISOString(),origin:P.location.origin,n:n,items:items};
}
function lsApply(j,btn){
if(!j||j.kind!=='stlk-localStorage'||!j.items){flash(btn,'不是搬家的資料');return;}
var ok=0,fail=0;
Object.keys(j.items).forEach(function(k){try{P.localStorage.setItem(k,j.items[k]);ok++;}catch(e){fail++;}});
log('health','搬家讀回 '+ok+' 項'+(fail?'，失敗 '+fail:''));
flash(btn,'讀回 '+ok+' 項'+(fail?'（'+fail+' 項失敗）':'')+'，重新整理中…');
P.setTimeout(function(){P.location.reload();},1500);
}
function lsToServer(btn){
var j=lsDump(),txt=JSON.stringify(j);
var b64=P.btoa(P.unescape(P.encodeURIComponent(txt)));
btn.textContent='上傳中…';
P.fetch('/api/files/upload',{method:'POST',headers:stHeaders(),body:JSON.stringify({name:MIG,data:b64})})
.then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);log('health','搬家存到酒館 '+j.n+' 項 '+mb(txt.length));flash(btn,'存好了 '+j.n+' 項 ✓ 去另一邊按「從酒館讀回」');})
.catch(function(e){flash(btn,'存不進去：'+e.message);log('health','搬家上傳失敗 '+e.message);});
}
function lsFromServer(btn){
btn.textContent='讀取中…';
P.fetch('/user/files/'+MIG+'?t='+Date.now(),{headers:stHeaders(),cache:'no-store'})
.then(function(r){if(r.status===404)throw new Error('酒館裡還沒有，先在另一邊按「存到酒館」');if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
.then(function(j){lsApply(j,btn);})
.catch(function(e){flash(btn,e.message);});
}
function lsImport(btn){
var inp=PD.createElement('input');inp.type='file';inp.accept='.json,application/json';
inp.style.cssText='position:fixed;left:-9999px';PD.body.appendChild(inp);
inp.onchange=function(){
var f=inp.files&&inp.files[0];inp.remove();if(!f)return;
var r=new P.FileReader();
r.onload=function(){
var j;try{j=JSON.parse(r.result);}catch(e){flash(btn,'檔案讀不懂');return;}
if(!j||j.kind!=='stlk-localStorage'||!j.items){flash(btn,'不是整包搬家的檔案');return;}
var ok=0,fail=0;
Object.keys(j.items).forEach(function(k){try{P.localStorage.setItem(k,j.items[k]);ok++;}catch(e){fail++;}});
log('health','整包匯入 '+ok+' 項'+(fail?'，失敗 '+fail:''));
flash(btn,'匯入 '+ok+' 項'+(fail?'（'+fail+' 項失敗）':'')+'，重新整理中…');
P.setTimeout(function(){P.location.reload();},1500);
};
r.readAsText(f);
};
markPick('整包匯入');inp.click();
}
function thNames(){
var out=[];
try{
PD.querySelectorAll('iframe[id^="TH-script"]').forEach(function(f){
var m=String(f.id).replace(/^TH-script--/,'').replace(/--[0-9a-f-]{36}$/i,'');
out.push(m);
});
}catch(e){}
return out;
}
function mb(b){return(b/1048576).toFixed(b>10485760?0:1)+'MB';}
function grade(v,warn,bad){return v===null||v===undefined?'na':v>=bad?'bad':v>=warn?'warn':'ok';}
var CHIP={ok:'良好',warn:'注意',bad:'偏高',na:'未測',info:'資訊'};
var COLOR={ok:'#2e9e5b',warn:'#e0962b',bad:'#d64545',na:'#8a8f99',info:'#6b7a90'};
function buildApp(){
app=PD.createElement('div');app.id='stlk-app';
app.innerHTML='<div class="ap-hd"><b>酒館健康</b><button class="ap-x" data-ap="close">✕</button></div><div class="ap-bd">'+
'<div class="ap-top"><div class="ap-ring"><svg viewBox="0 0 168 168"><circle class="bgc" cx="84" cy="84" r="72" fill="none" stroke-width="14"/>'+
'<circle class="fgc" cx="84" cy="84" r="72" fill="none" stroke-width="14" stroke-linecap="round" stroke-dasharray="452.4" stroke-dashoffset="452.4"/></svg>'+
'<div class="ap-sc"><b>--</b><small>健康分數</small></div></div><div class="ap-vd"></div><div class="ap-sub"></div>'+
'<div class="ap-acts"><button data-ap="full" class="pri">完整診斷（5 秒）</button><button data-ap="fix">清理可安全的殘留</button></div></div>'+
'<div class="ap-list"></div><div class="ap-tips"></div></div>';
PD.body.appendChild(app);
app.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-ap]');if(!b||appBusy)return;
var a=b.getAttribute('data-ap');
if(a==='close'){closeApp();return;}
if(a==='lsm'){lsOpen=!lsOpen;renderApp();return;}
if(a==='copykill'){copyText(killReport(),b);log('health','複製閃退診斷');return;}
if(a==='lsexp'){lsExport(b);return;}
if(a==='lsup'){lsToServer(b);return;}
if(a==='lsdown'){
if(b.getAttribute('data-sure')!=='1'){b.setAttribute('data-sure','1');b.textContent='會覆蓋同名設定，再按一次';P.setTimeout(function(){if(b.isConnected){b.removeAttribute('data-sure');b.textContent='從酒館讀回';}},4000);return;}
b.removeAttribute('data-sure');lsFromServer(b);return;
}
if(a==='lsimp'){
if(b.getAttribute('data-sure')!=='1'){b.setAttribute('data-sure','1');b.textContent='會覆蓋同名設定，再按一次';P.setTimeout(function(){if(b.isConnected){b.removeAttribute('data-sure');b.textContent='整包匯入';}},4000);return;}
b.removeAttribute('data-sure');lsImport(b);return;
}
if(a==='copyenv'){envReport().then(function(t){copyText(t,b);});log('health','複製瀏覽器環境');return;}
if(a.indexOf('lsdel:')===0){
if(b.getAttribute('data-sure')!=='1'){b.setAttribute('data-sure','1');b.textContent='再按一次';P.setTimeout(function(){if(b.isConnected){b.removeAttribute('data-sure');b.textContent='刪除';}},3000);return;}
var lk=decodeURIComponent(a.slice(6));
try{var sz=((P.localStorage.getItem(lk)||'').length+lk.length)*2;P.localStorage.removeItem(lk);log('health','刪除儲存項目 '+lk+'（'+mb(sz)+'）');}catch(e){}
scanApp();return;
}
if(a==='fix'){var n=cleanDups(true);flash(b,n?'清掉 '+n+' 個':'沒有可安全清理的');scanApp();return;}
if(a.indexOf('one:')===0){
if(b.getAttribute('data-sure')!=='1'){b.setAttribute('data-sure','1');b.textContent='再按一次';return;}
cleanDups(false,decodeURIComponent(a.slice(4)));scanApp();return;
}
if(a==='reload'){if(b.getAttribute('data-sure')!=='1'){b.setAttribute('data-sure','1');b.textContent='再按一次確認';return;}flushLog();P.location.reload();return;}
if(a==='eco'){closeApp();openPanel();var d=panel.querySelector('details[data-g=eco]');if(d)d.open=true;return;}
if(a==='full'){
appBusy=true;b.textContent='測量中…';
app.querySelector('.ap-sc b').textContent='…';
measure(b,false,function(r){appBusy=false;b.textContent='完整診斷（5 秒）';appCpu=r;scanApp();});
}
});
}
var FRIENDLY={
chat:['聊天訊息','顯示的樓層越多越大；訊息裡的美化 HTML 也會讓每則變大。可在酒館設定調少「一次載入的訊息數」'],
extensions_settings:['擴充功能設定（左欄）','平常收著看不到，但元素一直都在；裝越多擴充越大'],
extensions_settings2:['擴充功能設定（右欄）','平常收著看不到，但元素一直都在；裝越多擴充越大'],
'left-nav-panel':['AI 回覆設定面板','收著的設定抽屜，元素一直都在'],
'right-nav-panel':['角色管理面板','角色越多越大'],
'top-settings-holder':['頂部設定抽屜','所有收著的設定都在這裡'],
WorldInfo:['酒館原生世界書',''],world_popup:['酒館原生世界書',''],
'enhanced-lorebook-panel':['世界書 plus 面板','世界書條目越多越大'],
'user-settings-block':['使用者設定',''],rm_api_block:['API 連線設定',''],AdvancedFormatting:['進階格式設定',''],
sheld:['主畫面',''],movingDivs:['浮動視窗',''],extensionsMenu:['擴充功能選單',''],rm_characters_block:['角色列表','角色越多越大'],
'rightNavHolder':['角色管理面板','角色越多越大'],'leftNavDrawerIcon':['AI 回覆設定','']
};
var LEAF={};['chat','extensions_settings','extensions_settings2','left-nav-panel','right-nav-panel','WorldInfo','world_popup','enhanced-lorebook-panel',
'user-settings-block','rm_api_block','AdvancedFormatting','rm_characters_block','extensionsMenu'].forEach(function(k){LEAF[k]=1;});
function domBreakdown(){
var total=domCount(),out=[];
function cnt(el){return el.getElementsByTagName('*').length+1;}
function nameOf(el){
if(el.id&&FRIENDLY[el.id])return{name:FRIENDLY[el.id][0],hint:FRIENDLY[el.id][1],raw:'#'+el.id};
var raw=el.id?'#'+el.id:(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(/\s+/)[0]:el.tagName.toLowerCase());
return{name:raw,hint:'',raw:raw};
}
function explore(node,depth){
var kids=[];
for(var i=0;i<node.children.length;i++){var c=node.children[i];if(c.id&&c.id.indexOf('stlk-')===0)continue;var n=cnt(c);if(n>=total*0.02)kids.push([c,n]);}
kids.sort(function(a,b){return b[1]-a[1];});
kids.forEach(function(k){
var c=k[0],n=k[1],sig=0;
for(var j=0;j<c.children.length;j++){var m=cnt(c.children[j]);if(m>=total*0.02)sig+=m;}
if(!LEAF[c.id]&&depth<7&&sig>=n*0.6)explore(c,depth+1);
else{var nm=nameOf(c);out.push({name:nm.name,hint:nm.hint,raw:nm.raw,n:n});}
});
}
try{explore(PD.body,0);}catch(e){}
out.sort(function(a,b){return b.n-a.n;});
var tags={};
['option','input','i','svg','div'].forEach(function(t){tags[t]=PD.getElementsByTagName(t).length;});
return{total:total,list:out.slice(0,7),tags:tags};
}
function scanApp(){
var h=healthInfo(),ls=lsInfo(),kl=killInfo(),th=thNames();
appScan={h:h,ls:ls,kl:kl,th:th,bd:domBreakdown()};
renderApp();
}
function renderApp(){
if(!app||!appScan)return;
var h=appScan.h,ls=appScan.ls,kl=appScan.kl,th=appScan.th,c=appCpu;
var cards=[],score=100,tips=[];
function card(ic,title,val,desc,g,pct,extra){cards.push({ic:ic,title:title,val:val,desc:desc,g:g,pct:pct,extra:extra||''});}
var gH=h.heap?grade(h.heap,400,600):'na';
card('🧠','記憶體',h.heap?h.heap+'MB':'—',h.heap?'超過 600MB 時，放背景容易被系統關掉':'這個瀏覽器不提供記憶體資訊',gH,h.heap?Math.min(100,h.heap/8):0);
if(gH==='bad'){score-=25;tips.push('記憶體偏高：先「一鍵清理殘留」，不行就重新整理酒館');}else if(gH==='warn')score-=10;
var gD=h.grow===null?(h.dom>30000?'warn':'ok'):grade(h.grow,10,25);
card('🧱','頁面元素',h.dom.toLocaleString(),hb.dom?'剛開時 '+hb.dom.toLocaleString()+'（'+(h.grow>=0?'+':'')+h.grow+'%）':'基準還在記錄（開酒館 90 秒後）',gD,Math.min(100,h.dom/400));
if(gD==='bad'){score-=20;tips.push('元素比剛開時多很多，通常是腳本重載的殘留：先清理，不行就重新整理');}else if(gD==='warn')score-=8;
var bd=appScan.bd;
if(bd&&bd.list.length){
var maxN=bd.list[0].n;
var bl='<div class="ap-rl">'+bd.list.map(function(x){
return '<div class="ap-bd-r"><div class="ap-bd-t"><span class="ap-bd-n"></span><b>'+x.n.toLocaleString()+'</b></div>'+
'<div class="ap-bar"><i style="width:'+Math.max(3,Math.round(x.n/maxN*100))+'%;background:var(--sk-acc)"></i></div><div class="ap-d ap-bd-h"></div></div>';
}).join('')+'</div>';
card('📊','元素都在哪裡','前 '+bd.list.length+' 大',
'下拉選單選項 '+bd.tags.option.toLocaleString()+'、輸入框 '+bd.tags.input.toLocaleString()+'、圖示 '+bd.tags.i.toLocaleString()+'。收著的設定面板看不到，但元素一直都在。',
'info',0,bl);
}
var safeD=h.dups.filter(function(d){return d.safe;}),askD=h.dups.filter(function(d){return!d.safe;});
var gR=askD.length?'warn':safeD.length?'warn':'ok';
if(safeD.length>2)gR='bad';
var rlist='';
if(h.dups.length){
rlist='<div class="ap-rl">'+h.dups.slice(0,12).map(function(d){
return '<div class="ap-ri"><span class="ap-chip '+(d.safe?'ok':'warn')+'">'+(d.safe?'可安全清理':'需確認')+'</span>'+
'<span class="ap-rn"></span>'+(d.safe?'':'<button data-ap="one:'+encodeURIComponent(d.key)+'">清除舊的</button>')+'</div>';
}).join('')+'</div>';
}
card('🧹','殘留面板',h.dups.length?safeD.length+' 可清 · '+askD.length+' 待確認':'沒有',
h.dups.length?'同一個面板出現好幾份＝舊版腳本留下的。一律保留最新那份，只刪舊的。':'沒有重複的面板',gR,Math.min(100,h.dups.length*20),rlist);
score-=Math.min(15,safeD.length*5+askD.length*3);
if(safeD.length)tips.push('有 '+safeD.length+' 種殘留可以安全清掉：按「清理可安全的殘留」');
if(askD.length)tips.push('有 '+askD.length+' 種重複面板舊的那份還在顯示或內容不同，確定沒在用再逐項「清除舊的」；不確定就重新整理酒館');
var gB=c?grade(c.busy,10,25):'na';
card('⚙️','處理器忙碌',c?c.busy.toFixed(0)+'%':'未測',c?'最長卡 '+c.lagMax+'ms'+(c.ltTop?'　·　卡頓來源：'+c.ltTop:''):'按「完整診斷」量 5 秒',gB,c?Math.min(100,c.busy*2):0);
if(gB==='bad'){score-=20;tips.push('處理器很忙：手機容易發熱，看看動畫那一欄是誰在跑');}else if(gB==='warn')score-=8;
var gA=c?grade(c.fps,5,20):'na';
var who=c&&c.top?c.top.label.replace(/^iframe:TH-script--/,'').replace(/--[0-9a-f-]{36}$/i,'').slice(0,24)+'：'+c.top.key.slice(0,40):'';
card('🎞️','背景動畫',c?c.fps.toFixed(0)+' 格/秒':'未測',c?(who?'最耗時：'+who:'沒有明顯的耗時來源'):'按「完整診斷」量 5 秒',gA,c?Math.min(100,c.fps*1.6):0,
c&&gA!=='ok'?'<button data-ap="eco">打開省電設定</button>':'');
if(gA==='bad')score-=10;else if(gA==='warn')score-=4;
if(c&&c.ltMs>1000)score-=10;else if(c&&c.ltMs>300)score-=5;
var lsMB=ls.tot/1048576,gS=grade(lsMB,4,7);
card('💾','瀏覽器儲存',mb(ls.tot),ls.top.map(function(t){return t[0].slice(0,22)+' '+mb(t[1]);}).join('、')||'—',gS,Math.min(100,lsMB*10),
'<button data-ap="lsm">'+(lsOpen?'收起':'管理儲存項目')+'</button><button data-ap="lsup">存到酒館（搬家）</button><button data-ap="lsdown">從酒館讀回</button><button data-ap="lsexp">匯出成檔案</button><button data-ap="lsimp">從檔案匯入</button>'+(lsOpen?'<div class="ap-rl ap-ls"></div>':''));
if(gS==='bad'){score-=10;tips.push('瀏覽器儲存快滿了（上限約 10MB），每次開酒館都要讀一遍');}else if(gS==='warn')score-=5;
var gT=grade(h.ifr,22,28);
card('🧩','腳本與插件',th.length+' 個腳本 · '+h.ifr+' 個 iframe',th.slice(0,6).join('、')+(th.length>6?'…':''),gT,Math.min(100,h.ifr*3));
if(gT==='bad')score-=5;
var gK=kl.n>=2?'bad':kl.n===1?'warn':'ok';
card('🛡️','穩定度',kl.n?'被關 '+kl.n+' 次':'穩定',kl.n?'最近紀錄中被系統直接關掉 '+kl.n+' 次，最後一次 '+kl.last:'最近紀錄中沒有被系統關掉',gK,Math.min(100,kl.n*34));
cards[cards.length-1].extra='<button data-ap="copykill">複製閃退診斷</button><button data-ap="copyenv">複製瀏覽器環境</button>';
score-=Math.min(20,kl.n*10);
score=Math.max(0,Math.min(100,Math.round(score)));
var vg=score>=80?'ok':score>=60?'warn':'bad';
var fg=app.querySelector('.fgc');
fg.style.stroke=COLOR[vg];
fg.style.strokeDashoffset=String(452.4*(1-score/100));
app.querySelector('.ap-sc b').textContent=score;
app.querySelector('.ap-vd').textContent=vg==='ok'?'狀態良好':vg==='warn'?'還可以，有幾項可以改善':'需要處理';
app.querySelector('.ap-sub').textContent=(c?'已含 5 秒效能測量':'快速檢查（不含效能測量）')+'　·　'+hms(new Date());
var list=app.querySelector('.ap-list');list.textContent='';
cards.forEach(function(k){
var el=PD.createElement('div');el.className='ap-card';
el.innerHTML='<div class="ap-ic"></div><div class="ap-mn"><div class="ap-t"><b></b><span class="ap-v"></span><span class="ap-chip"></span></div>'+
'<div class="ap-d"></div><div class="ap-bar"><i></i></div>'+(k.extra?'<div class="ap-cb">'+k.extra+'</div>':'')+'</div>';
el.querySelector('.ap-ic').textContent=k.ic;
el.querySelector('.ap-t b').textContent=k.title;
el.querySelector('.ap-v').textContent=k.val;
var ch=el.querySelector('.ap-chip');ch.textContent=CHIP[k.g];ch.classList.add(k.g);
el.querySelector('.ap-d').textContent=k.desc;
var bar=el.querySelector('.ap-bar i');bar.style.width=Math.max(3,k.pct)+'%';bar.style.background=COLOR[k.g];
if(k.title==='元素都在哪裡'){
var rows=el.querySelectorAll('.ap-bd-r');
appScan.bd.list.forEach(function(x,i){
if(!rows[i])return;
rows[i].querySelector('.ap-bd-n').textContent=x.name+(x.name!==x.raw?'（'+x.raw+'）':'');
rows[i].querySelector('.ap-bd-h').textContent=x.hint;
if(!x.hint)rows[i].querySelector('.ap-bd-h').style.display='none';
});
el.querySelector('.ap-bar').style.display='none';
}
if(k.title==='瀏覽器儲存'&&lsOpen){var lb=el.querySelector('.ap-ls');if(lb)renderLsList(lb);}
if(k.title==='殘留面板'){
var rn=el.querySelectorAll('.ap-rn');
h.dups.slice(0,12).forEach(function(d,i){if(rn[i])rn[i].textContent=d.kind+'「'+d.id+'」×'+d.els.length+'：'+d.why;});
}
list.appendChild(el);
});
var tp=app.querySelector('.ap-tips');tp.textContent='';
var t0=PD.createElement('div');t0.style.fontWeight='700';t0.textContent=tips.length?'建議':'建議：目前沒有需要處理的';tp.appendChild(t0);
tips.forEach(function(t){var d=PD.createElement('div');d.textContent='• '+t;tp.appendChild(d);});
if(vg!=='ok'){var rb=PD.createElement('button');rb.setAttribute('data-ap','reload');rb.textContent='重新整理酒館';rb.style.marginTop='6px';tp.appendChild(rb);}
}
function closeApp(){if(!app)return;app.classList.remove('on');PD.documentElement.classList.remove('stlk-appon');}
function openApp(){
if(!panel)buildPanel();
applyPanelTheme();
if(!app)buildApp();
if(panel.getAttribute('data-th'))app.setAttribute('data-th',panel.getAttribute('data-th'));else app.removeAttribute('data-th');
try{
app.style.backgroundColor='';
var cs=P.getComputedStyle(app),bg=parseRgb(cs.backgroundColor),ink=parseRgb(cs.color);
var dark=ink?(0.299*ink.r+0.587*ink.g+0.114*ink.b)>140:false;
var base=dark?28:255;
if(!bg)bg={r:base,g:base,b:base,a:1};
var a=bg.a;
app.style.backgroundColor='rgb('+[bg.r,bg.g,bg.b].map(function(x){return Math.round(x*a+base*(1-a));}).join(',')+')';
}catch(e){app.style.backgroundColor='#fff';}
if(app.parentNode!==PD.body||app.nextSibling)PD.body.appendChild(app);
unhide(app);P.setTimeout(function(){unhide(app);},60);
app.classList.add('on');
PD.documentElement.classList.add('stlk-appon');
scanApp();
}
var lastWarn=0;
function healthTick(){
if(cfg.verboseLog&&!locked)log('mem',memStr()+' | 前景');
if(!hb.dom&&Date.now()-hb.t0>90000){hb.dom=domCount();log('health','基準元素 '+hb.dom);}
if(!cfg.healthWarn||locked||!hb.dom||Date.now()-lastWarn<600000)return;
var dom=domCount(),hp=heapMB();
var grow=Math.round((dom/hb.dom-1)*100);
if(grow<25&&hp<=600)return;
lastWarn=Date.now();
var msg='頁面比剛開時'+(grow>=25?'多了 '+grow+'% 元素':'')+(grow>=25&&hp>600?'、':'')+(hp>600?'記憶體 '+hp+'MB':'')+'，點這裡清理';
log('health',msg);
try{
if(P.toastr)P.toastr.warning(msg,'酒館鎖屏',{timeOut:10000,onclick:function(){openApp();}});
}catch(e){}
}
var healthIv=P.setInterval(healthTick,30000);
var memTick=0;
var probe=P.setInterval(function(){
if(locked){if(++memTick>=150){memTick=0;log('mem',memStr());}}else memTick=0;
var now=Date.now();
var gap=now-lastTick;lastTick=now;
if(gap>6000)log('timer-gap',Math.round(gap/1000)+'s（計時器被凍結）');
if(rafPending)miss++;else miss=0;
if(miss>=3&&!stalled){
stalled=true;
log('render-stall','約 '+(miss*2)+'s 沒有繪製');
if(opt('onStall'))lock('stall');
}else if(miss===0&&stalled){
stalled=false;
log('render-resume');
if(locked)paintClock();
}
if(!rafPending){rafPending=true;P.requestAnimationFrame(rafCb);}
},2000);
var panel=null;
var OPTS=[
['enabled','啟用自動鎖屏','關掉後只剩手動鎖屏'],
['onHidden','進入背景時鎖','頁面隱藏＋失去焦點（已配合柏宝阁保活）'],
['miniNoLock','ラムネ館小視窗開著時不鎖','懸浮球選「小視窗」時酒館還看得到，就先不鎖；回到 App 時由 App 自己的鎖照設定的時間上鎖。關掉＝跟以前一樣一離開就鎖'],
['onStartBg','在背景被重新載入時直接上鎖','你在別的 App 時，酒館被系統關掉又自動重新載入，這時直接鎖住、暫停動畫，減少再被關掉'],
['onStall','畫面停止繪製時鎖','備用：保活讓頁面以為自己在前景時用'],
['onSmall','視窗明顯縮小時鎖','小窗模式用，只看寬度'],
['onBlur','失去焦點時鎖','容易誤判，預設關'],
['pauseIframes','連腳本/插件 iframe 的動畫也暫停',''],
['music','鎖屏音樂播放器','連動播歌側欄 Melody、QuietRoom：播放中才顯示，可切歌、暫停'],
['island','動態島','等回覆時頂端一顆膠囊計時，完成時展開一下'],
['notify','鎖屏通知','顯示「正在回覆／生成完畢」，只保留最新一則'],
['notifyPreview','通知顯示回覆開頭','鎖屏上會露出內容，介意就關著'],
['fpUnlock','指紋解鎖','按住指紋圖示 0.25 秒解鎖（假的，純裝飾）'],
['eco','使用中省電：閒置時暫停動畫','在酒館裡停手幾秒（下面可調）就暫停 JS 動畫與循環 CSS 動畫，一碰螢幕立刻恢復'],
['genFocus','生成中暫停動畫','按下送出後，AI 回覆完成前暫停 JS 動畫與循環動畫（頂欄、輸入框照常可用）'],
['genPill','生成中動態島','聊天區頂端一顆小膠囊：頭貼＋旋轉圈＋計時，不擋任何東西；點一下收起'],
['genVeil','生成中霧面（較耗電）','聊天區蓋一層淡淡的霧面，中間只留一個「正在回覆」動畫；點一下霧面可暫時拿掉'],
['noBlur','關閉毛玻璃效果','毛玻璃是最吃顯示晶片的效果之一，關掉會明顯比較不熱，但外觀會變'],
['freezeRaf','鎖屏時暫停 JS 動畫','例如觸控特效的 canvas；和瀏覽器背景分頁做法相同，不影響 AI 生成'],
['slowTimers','鎖屏時放慢腳本的快速計時器','只限腳本/插件 iframe，最快 1 秒一次（例如輸入框打字動畫）'],
['heavy','加強模式：鎖屏時跳過繪製底下頁面','更省，但解鎖可能卡 0.5～1 秒']
];
function buildPanel(){
panel=PD.createElement('div');
panel.id='stlk-panel';
var OPT={};OPTS.forEach(function(o){OPT[o[0]]=o;});
function ck(k){var o=OPT[k];return '<label><input type="checkbox" data-k="'+k+'"><span>'+o[1]+(o[2]?'<small>'+o[2]+'</small>':'')+'</span></label>';}
function ck2(k,t,sub){return '<label><input type="checkbox" data-k="'+k+'"><span>'+t+(sub?'<small>'+sub+'</small>':'')+'</span></label>';}
function rng(k,t,mn,mx,st){return '<div class="stlk-row"><span>'+t+'</span><input type="range" min="'+mn+'" max="'+mx+'" step="'+st+'" data-s="'+k+'"><b></b></div>';}
function txt(k,ph,type){return '<input class="stlk-url" data-s="'+k+'" type="'+(type||'url')+'" maxlength="300" placeholder="'+ph+'">';}
var opens=cfg._open||{look:true};
function sec(id,title,sub,inner){
return '<details class="stlk-g" data-g="'+id+'"'+(opens[id]?' open':'')+'><summary><b>'+title+'</b><small>'+sub+'</small></summary>'+
'<div class="stlk-gb">'+inner+'</div></details>';
}
var h='<div class="stlk-sheet"><div class="stlk-hd"><h3>酒館鎖屏 v'+VER+'</h3><button data-a="close">✕</button></div><div class="stlk-bd">'+
sec('look','外觀','配色、狀態列、背景圖、指紋',
'<div class="stlk-row"><span>面板配色</span><select data-s="panelTheme"><option value="auto">跟隨酒館主題（含日夜）</option>'+
'<option value="light">固定淺色</option><option value="dark">固定深色</option></select></div>'+
ck2('statusBar','鎖屏狀態列（左上文字＋右上電量）')+
txt('sbText','左上角文字（留空＝顯示「酒館」）','text')+
'<div class="stlk-sub">鎖屏風格</div><div class="stlk-chips"></div>'+
'<div class="stlk-row"><span>日夜</span><select data-s="lockMode"><option value="auto">跟隨酒館主題（含日夜）</option>'+
'<option value="system">跟隨手機深淺色</option><option value="light">固定日間</option><option value="dark">固定夜間</option></select></div>'+
'<div class="stlk-row"><span>打開方式</span><select data-s="openFx"><option value="slide">往上滑開（原本的）</option>'+
'<option value="book">書封翻開</option><option value="curl">捲角翻頁</option><option value="cal">桌曆上翻</option><option value="card">雙開卡片</option></select></div>'+
'<div class="stlk-sub">桌布圖庫<small>點一張設為桌布；長圖網址貼下面，可一次貼多個</small></div><div class="stlk-wps"></div>'+
'<div class="stlk-wpadd"><input class="stlk-url stlk-wpin" type="url" placeholder="貼上圖片網址（換行或空白隔開）"><button data-a="wpadd">加入</button></div>'+
ck2('wpRandom','每次鎖屏隨機換一張')+
rng('imgOp','桌布濃淡',5,100,5)+rng('imgBlur','桌布模糊',0,20,1)+
ck('fpUnlock'))+
sec('lockui','鎖屏內容','音樂、動態島、通知',
ck('music')+ck('island')+ck('notify')+ck('notifyPreview')+
ck2('corners',INAPP?'左下圓鈕':'左下、右下圓鈕',INAPP?'酒館健康（按住 0.5 秒）':'左：酒館健康　右：提示音開關（按住 0.5 秒）'))+
(INAPP?sec('sound','完成提示音','交給 ラムネ館',
'<small>在 ラムネ館 裡，生成完畢的提示音和通知由 App 負責（App 設定 › 通知），這裡不再響，避免響兩次。</small>'):
sec('sound','完成提示音','生成完畢時響一聲',
ck2('sound','生成完畢時播放提示音')+
ck2('soundLockOnly','只在鎖屏時播','關掉的話平常用著也會響')+
rng('soundVol','音量',5,100,5)+
txt('soundUrl','自訂音效網址（留空＝內建叮咚）')+
'<div class="stlk-btns"><button data-a="testSound">試聽</button></div>'))+
sec('eco','使用中省電','閒置、生成中暫停動畫',
ck('eco')+rng('ecoSec','閒置秒數',3,30,1)+
ck2('idlePill','閒置時顯示「休息中」動態島','放著一陣子後，聊天區頂端一顆不會動的膠囊；一碰螢幕就收起')+
rng('idleSec','多久算閒置',10,600,10)+
txt('idleText','休息中文字：用 / 分隔多句隨機一句，{name}＝角色名','text')+
ck('genFocus')+ck('genPill')+
txt('genText','生成中膠囊文字：{name}＝角色名（留空＝角色名）','text')+
ck('genVeil')+(INAPP?'<small>毛玻璃：在 ラムネ館 裡用 App 的「健康 › 省電模式」，會連 App 畫面一起關</small>':ck('noBlur')))+
sec('lockpow','鎖屏時省電','鎖著時要停哪些東西',
ck('pauseIframes')+ck('freezeRaf')+ck('slowTimers')+ck('heavy'))+
sec('detect','自動鎖屏偵測','什麼情況算離開酒館',
ck('enabled')+ck('onHidden')+ck('onStartBg')+(INAPP?ck('miniNoLock')+'<small>在 ラムネ館 裡，App 會直接告訴腳本什麼時候切到背景，其他偵測用不到，已經拿掉</small>':ck('onStall')+ck('onSmall')+ck('onBlur')))+
sec('health','頁面健康','殘留、重複面板、記憶體',
'<div class="stlk-btns"><button data-a="app" class="pri">打開「酒館健康」</button></div>'+
'<div class="stlk-hl"><small>展開後自動檢查</small></div>'+
'<div class="stlk-btns"><button data-a="hcheck">重新檢查</button><button data-a="hclean">清理可安全清理的</button><button data-a="hreload" class="pri">重新整理酒館</button></div>'+
'<small>只清「舊的那份看不到、或內容完全相同」的重複面板，保留最新一份；需要確認的請到「酒館健康」逐項處理。最乾淨的做法是重新整理。</small>'+
ck2('healthWarn','頁面變肥時提醒我','元素比剛開時多 25% 以上，或記憶體超過 600MB，就跳提示（最多 10 分鐘一次）'))+
sec('backup','備份與還原','換手機、清資料前先匯出',
'<small>匯出全部設定（風格、桌布圖庫網址、各種開關）。換手機或重裝後再匯入就能還原。</small>'+
'<div class="stlk-btns"><button data-a="exportFile" class="pri">匯出成檔案</button><button data-a="exportCopy">複製設定文字</button></div>'+
'<div class="stlk-btns"><button data-a="importFile">從檔案匯入</button><button data-a="importPaste">貼上文字匯入</button></div>'+
'<textarea class="stlk-url stlk-imp" rows="3" placeholder="貼上匯出的設定文字，再按「貼上文字匯入」" style="display:none;margin-top:6px;resize:vertical"></textarea>'+
'<input type="file" class="stlk-impfile" accept=".json,application/json,text/plain" style="display:none">')+
sec('debug','排查工具','偵測檢查、紀錄、強制解鎖',
'<div class="stlk-btns"><button data-a="chk" class="pri">偵測檢查（閒置、回覆中）</button></div>'+
'<div class="stlk-btns"><button data-a="measure" class="pri">測量：平常</button><button data-a="measureLock" class="pri">測量：鎖屏中</button></div>'+
'<small>各 5 秒，按下後放著別碰螢幕。「鎖屏中」會先鎖屏再量，看暫停後還剩什麼在跑；結果寫進下面紀錄</small>'+
ck2('verboseLog','詳細紀錄','平常只記上鎖、解鎖、生成、被關掉；打開後連每次切換、焦點變化都記，前景每 30 秒記一次記憶體（排查用）')+
'<div class="stlk-sub">紀錄（最新在下）</div><pre></pre>'+
'<div class="stlk-btns"><button data-a="copy">複製紀錄</button><button data-a="clear">清除紀錄</button><button data-a="unlock">強制解鎖</button></div>')+
'<div style="height:8px"></div></div>'+
'<div class="stlk-ft"><button data-a="lock" class="pri">預覽鎖屏</button><button data-a="close">關閉</button></div></div>';
panel.innerHTML=h;
PD.body.appendChild(panel);
panel.querySelector('.stlk-impfile').addEventListener('change',function(e){
var f=e.target.files&&e.target.files[0];if(!f)return;
var rd=new P.FileReader();
rd.onload=function(){importCfg(String(rd.result||''),panel.querySelector('[data-a=importFile]'));};
rd.readAsText(f);e.target.value='';
});
panel.addEventListener('keydown',function(e){
if(e.target&&e.target.classList&&e.target.classList.contains('stlk-wpin')&&(e.key==='Enter'||e.keyCode===13)&&!e.isComposing){e.preventDefault();addWps();}
});
panel.addEventListener('toggle',function(e){
var g=e.target&&e.target.getAttribute&&e.target.getAttribute('data-g');
if(!g)return;
cfg._open=cfg._open||{look:true};
cfg._open[g]=e.target.open;save(LS_CFG,cfg);
if(g==='health'&&e.target.open)renderHealth();
if(g==='look'){if(e.target.open){renderGallery();renderChips();}else clearGallery();}
if(g==='debug'&&e.target.open)renderLog();
},true);
function showVal(el){
var b=el.parentNode.querySelector('b');
if(b)b.textContent=el.value+unitOf(el.getAttribute('data-s'));
}
panel.addEventListener('input',function(e){
if(e.target&&e.target.type==='range')showVal(e.target);
});
panel.addEventListener('change',function(e){
var sk=e.target&&e.target.getAttribute('data-s');
if(sk){
cfg[sk]=e.target.type==='range'?+e.target.value:String(e.target.value||'').trim();
save(LS_CFG,cfg);applyBg();applyPanelTheme();paintSB();
if(sk==='lockMode')applyLockTheme();
log('cfg',sk+'='+cfg[sk]);
return;
}
var k=e.target&&e.target.getAttribute('data-k');
if(!k)return;
cfg[k]=!!e.target.checked;save(LS_CFG,cfg);paintSB();
if(k==='enabled'){var xo=PD.querySelector('#stlk-ext [data-x=on]');if(xo)xo.checked=cfg.enabled;}
if(k==='noBlur')applyNoBlur();
if(k==='wpRandom'){chooseWp();applyBg();}
if(k==='eco'&&!cfg.eco)ecoWake();
log('cfg',k+'='+cfg[k]);
});
var busy=false;
panel.addEventListener('click',function(e){
var ae=e.target&&e.target.closest&&e.target.closest('[data-a]');
var a=ae&&panel.contains(ae)?ae.getAttribute('data-a'):null;
if(e.target===panel){closePanel();return;}
if(!a||busy)return;
busy=true;P.setTimeout(function(){busy=false;},400);
if(a.indexOf('theme:')===0){cfg.lockTheme=a.slice(6);save(LS_CFG,cfg);applyLockTheme();renderChips();log('cfg','lockTheme='+cfg.lockTheme);return;}
if(a.indexOf('wpsel:')===0){cfg.wpSel=+a.slice(6);save(LS_CFG,cfg);chooseWp();applyBg();renderGallery();return;}
if(a.indexOf('wpdel:')===0){
var di=+a.slice(6);cfg.wps.splice(di,1);
if(cfg.wpSel===di)cfg.wpSel=cfg.wps.length?0:-1;else if(cfg.wpSel>di)cfg.wpSel--;
save(LS_CFG,cfg);chooseWp();applyBg();renderGallery();return;
}
if(a==='wpadd'){addWps();return;}
if(a==='app'){openApp();return;}
if(a==='hcheck'){renderHealth();return;}
if(a==='hclean'){var nRm=cleanDups(true);renderHealth();flash(ae,nRm?'移除了 '+nRm+' 個':'沒有可安全清理的');return;}
if(a==='hreload'){
if(ae.getAttribute('data-sure')!=='1'){ae.setAttribute('data-sure','1');ae.textContent='再按一次確認';P.setTimeout(function(){ae.removeAttribute('data-sure');ae.textContent='重新整理酒館';},3000);return;}
log('health','手動重新整理');flushLog();P.location.reload();return;
}
if(a==='exportFile'){exportCfg(true,ae);return;}
if(a==='exportCopy'){exportCfg(false,ae);return;}
if(a==='importFile'){panel.querySelector('.stlk-impfile').click();return;}
if(a==='importPaste'){
var ta=panel.querySelector('.stlk-imp');
if(ta.style.display==='none'||!ta.value.trim()){ta.style.display='';ta.focus();return;}
importCfg(ta.value,ae);return;
}
if(a==='close')closePanel();
else if(a==='lock')lock('manual');
else if(a==='unlock'){if(locked)unlock();else setPaused(false);log('force-unlock');}
else if(a==='clear'){logs=[];save(LS_LOG,logs);renderLog();}
else if(a==='copy')copyText(logs.join('\n'),e.target);
else if(a==='chk')chkOpen();
else if(a==='measure')measure(e.target,false);
else if(a==='measureLock')measure(e.target,true);
else if(a==='testSound')playDone(true);
});
}
function flash(btn,t){if(!btn)return;var o=btn.textContent;btn.textContent=t;P.setTimeout(function(){btn.textContent=o;},1600);}
function exportCfg(asFile,btn){
var c={};for(var k in cfg)if(k!=='_open')c[k]=cfg[k];
var txt=JSON.stringify({app:'tavern-lock',ver:VER,at:new Date().toISOString(),cfg:c},null,1);
if(asFile){
try{
var url=P.URL.createObjectURL(new P.Blob([txt],{type:'application/json'}));
var aEl=PD.createElement('a');aEl.href=url;aEl.download='tavern-lock-settings.json';
PD.body.appendChild(aEl);aEl.click();aEl.remove();
P.setTimeout(function(){P.URL.revokeObjectURL(url);},4000);
flash(btn,'已下載（沒反應就用「複製」）');
}catch(e){copyText(txt,btn);}
}else copyText(txt,btn);
log('backup','匯出設定（桌布 '+(cfg.wps||[]).length+' 張）');
}
function importCfg(txt,btn){
var o;
try{o=JSON.parse(txt);}catch(e){flash(btn,'格式不對');return;}
var src=o&&o.app==='tavern-lock'&&o.cfg?o.cfg:null;
if(!src){flash(btn,'不是鎖屏的設定');return;}
var n=0;
for(var k in DEF){
if(!(k in src))continue;
var v=src[k],dv=DEF[k];
if(Array.isArray(dv)?Array.isArray(v):typeof v===typeof dv){cfg[k]=v;n++;}
}
if(!Array.isArray(cfg.wps))cfg.wps=[];
cfg.wps=cfg.wps.filter(function(u){return typeof u==='string'&&/^https?:\/\//i.test(u);});
save(LS_CFG,cfg);
chooseWp();applyBg();applyLockTheme();applyNoBlur();paintSB();applyPanelTheme();
log('backup','匯入 '+n+' 項設定');
var ta=panel.querySelector('.stlk-imp');ta.value='';ta.style.display='none';
openPanel();
flash(btn,'已匯入 '+n+' 項');
}
function closePanel(){if(!panel)return;panel.style.display='none';clearGallery();}
function clearGallery(){var w=panel&&panel.querySelector('.stlk-wps');if(w)w.textContent='';}
function renderChips(){
var box=panel&&panel.querySelector('.stlk-chips');if(!box)return;
box.textContent='';
THEMES.forEach(function(t){
var b=PD.createElement('button');b.type='button';b.setAttribute('data-a','theme:'+t[0]);
if((cfg.lockTheme||'ios')===t[0])b.className='on';
var i=PD.createElement('i');i.style.background=t[2];
b.appendChild(i);b.appendChild(PD.createTextNode(t[1]));box.appendChild(b);
});
}
function renderGallery(){
var w=panel&&panel.querySelector('.stlk-wps');if(!w)return;
w.textContent='';
var none=PD.createElement('div');none.className='stlk-wp none'+(cfg.wpSel<0||!cfg.wps.length?' on':'');
none.setAttribute('data-a','wpsel:-1');none.textContent='不用桌布';w.appendChild(none);
(cfg.wps||[]).forEach(function(u,i){
var t=PD.createElement('div');t.className='stlk-wp'+(!cfg.wpRandom&&cfg.wpSel===i?' on':'');t.setAttribute('data-a','wpsel:'+i);
var im=PD.createElement('img');im.loading='lazy';im.decoding='async';im.alt='';im.src=u;
im.onerror=function(){t.classList.add('bad');};
var x=PD.createElement('button');x.type='button';x.setAttribute('data-a','wpdel:'+i);x.textContent='×';
t.appendChild(im);t.appendChild(x);w.appendChild(t);
});
}
function addWps(){
var inp=panel.querySelector('.stlk-wpin');if(!inp)return;
var add=String(inp.value||'').split(/[\s,]+/).filter(function(u){return/^https?:\/\//i.test(u);});
var n=0;
add.forEach(function(u){if(cfg.wps.indexOf(u)<0){cfg.wps.push(u);n++;}});
if(n&&(cfg.wpSel<0||!cfg.wps[cfg.wpSel]))cfg.wpSel=cfg.wps.length-n;
inp.value='';
save(LS_CFG,cfg);chooseWp();applyBg();renderGallery();
log('wallpaper','加入 '+n+' 張，共 '+cfg.wps.length+' 張');
}
function renderLog(){
var pre=panel.querySelector('pre');
pre.textContent=logs.length?logs.join('\n'):'（還沒有紀錄）';
pre.scrollTop=pre.scrollHeight;
}
function openPanel(){
if(panel&&!panel.isConnected)panel=null;
if(!panel)buildPanel();
applyPanelTheme();
var boxes=panel.querySelectorAll('input[data-k]');
for(var i=0;i<boxes.length;i++)boxes[i].checked=!!cfg[boxes[i].getAttribute('data-k')];
var ss=panel.querySelectorAll('[data-s]');
for(var j=0;j<ss.length;j++){
ss[j].value=cfg[ss[j].getAttribute('data-s')];
if(ss[j].type==='range'){var b=ss[j].parentNode.querySelector('b');if(b)b.textContent=ss[j].value+unitOf(ss[j].getAttribute('data-s'));}
}
panel.style.display='flex';
panel.querySelector('.stlk-bd').scrollTop=0;
renderChips();
var lookEl=panel.querySelector('details[data-g=look]');
if(lookEl&&lookEl.open)renderGallery();
if(panel.parentNode!==PD.body||panel.nextSibling)PD.body.appendChild(panel);
unhide(panel);P.setTimeout(function(){unhide(panel);},60);
P.setTimeout(function(){
var r=panel.querySelector('.stlk-sheet').getBoundingClientRect();
log('panel','sheet top='+Math.round(r.top)+' bottom='+Math.round(r.bottom)+' h='+Math.round(r.height)+' vh='+P.innerHeight);
},200);
renderLog();
}
var measuring=false;
function winLabel(w,i){
if(w===P)return '主頁面';
try{
var f=w.frameElement;
if(f)return 'iframe:'+(f.id||f.name||(f.src?String(f.src).split('/').pop().slice(0,30):'')||('#'+i));
}catch(e){}
return 'iframe#'+i;
}
function fnKey(fn){
try{
var src=String(fn).replace(/\s+/g,' ');
return(fn.name||'匿名')+' '+src.slice(0,50);
}catch(e){return '?';}
}
function measure(btn,inLock,done){
if(measuring)return;
measuring=true;
patchAllTiming();
if(inLock){
var t0=Date.now();
lock('manual');
btn.textContent='準備中…';
ov.querySelector('.stlk-src').textContent='準備測量…';
measuring=false;
try{void PD.body.offsetWidth;}catch(e){}
var sw=Date.now()-t0;
P.setTimeout(function(){log('lock-cost','鎖屏切換約 '+sw+'ms');measureRun(btn,true,done);},1500);
return;
}
measureRun(btn,false,done);
}
function measureRun(btn,inLock,done){
measuring=true;
var SEC=5,wins=[P],active=true;
var fl=PD.querySelectorAll('iframe');
for(var i=0;i<fl.length;i++){
try{var w=fl[i].contentWindow;if(w&&w!==window&&w.document)wins.push(w);}catch(e){}
}
var stats=[],restores=[];
function track(st,kind,k,cb){
return function(){
if(!active)return cb.apply(this,arguments);
var t0=P.performance.now();
try{return cb.apply(this,arguments);}
finally{
var dt=P.performance.now()-t0,f=st.fns[k]||(st.fns[k]={n:0,ms:0});
f.n++;f.ms+=dt;st.ms+=dt;st[kind]++;
}
};
}
wins.forEach(function(w,idx){
var st={label:winLabel(w,idx),raf:0,to:0,iv:0,ms:0,fns:{}};
stats.push(st);
try{
var oR=w.requestAnimationFrame,oT=w.setTimeout,oI=w.setInterval;
var mR=function(cb){
if(cb===rafCb||typeof cb!=='function')return oR.apply(w,arguments);
return oR.call(w,track(st,'raf','rAF '+fnKey(cb),cb));
};
var mT=function(cb,ms){
if(typeof cb!=='function'||cb.__stlk)return oT.apply(w,arguments);
var a=Array.prototype.slice.call(arguments);a[0]=track(st,'to','timer '+fnKey(cb),cb);
return oT.apply(w,a);
};
var mI=function(cb,ms){
if(typeof cb!=='function'||cb.__stlk)return oI.apply(w,arguments);
var a=Array.prototype.slice.call(arguments);a[0]=track(st,'iv','interval '+fnKey(cb),cb);
return oI.apply(w,a);
};
w.requestAnimationFrame=mR;w.setTimeout=mT;w.setInterval=mI;
restores.push(function(){
if(w.requestAnimationFrame===mR)w.requestAnimationFrame=oR;
if(w.setTimeout===mT)w.setTimeout=oT;
if(w.setInterval===mI)w.setInterval=oI;
});
}catch(e){}
});
var lt={n:0,ms:0,by:{}},ltObs=null;
try{
ltObs=new P.PerformanceObserver(function(list){
list.getEntries().forEach(function(en){
if(!active)return;
var at=en.attribution&&en.attribution[0],key='主頁面';
if(at&&at.containerType&&at.containerType!=='window')key='iframe:'+(at.containerId||at.containerName||String(at.containerSrc||'').split('/').pop()||at.containerType);
else if(en.name&&en.name!=='self')key=en.name;
lt.n++;lt.ms+=en.duration;lt.by[key]=(lt.by[key]||0)+en.duration;
});
});
ltObs.observe({entryTypes:['longtask']});
}catch(e){ltObs=null;}
var lagSum=0,lagMax=0,lagLast=Date.now();
var lagFn=function(){
var now=Date.now(),lag=Math.max(0,now-lagLast-100);
lagSum+=lag;if(lag>lagMax)lagMax=lag;lagLast=now;
};
lagFn.__stlk=1;
var lagIv=P.setInterval(lagFn,100);
var tag=inLock?'（鎖屏中）':'';
log('measure'+tag,'開始，共 '+wins.length+' 個視窗，請別碰螢幕');
var left=SEC,orig=btn.textContent;
var srcEl=ov.querySelector('.stlk-src'),srcOrig=srcEl.textContent;
function show(t){btn.textContent=t;if(inLock)srcEl.textContent=t;}
show('測量中… '+left);
var cdFn=function(){left--;if(left>0)show('測量中… '+left);};cdFn.__stlk=1;
var cd=P.setInterval(cdFn,1000);
var endFn=function(){
active=false;
P.clearInterval(cd);P.clearInterval(lagIv);
try{if(ltObs)ltObs.disconnect();}catch(e){}
restores.forEach(function(f){try{f();}catch(e){}});
measuring=false;
btn.textContent=orig;
if(inLock)srcEl.textContent='測量完成，解鎖後到「鎖屏設定」看紀錄';
var totR=0,totT=0,totMs=0;
stats.forEach(function(s){totR+=s.raf;totT+=s.to+s.iv;totMs+=s.ms;});
var busy=Math.min(100,lagSum/(SEC*10));
log('RESULT'+tag,'動畫幀 '+(totR/SEC).toFixed(1)+'/秒，計時器 '+(totT/SEC).toFixed(1)+'/秒，主執行緒忙碌約 '+
busy.toFixed(1)+'%（最長卡 '+lagMax+'ms）'+
(totR/SEC>20?'（有東西在持續跑動畫）':totR/SEC>2?'（偶爾在跑）':'（動畫幾乎沒有）'));
log('  耗時','抓得到的計時器/動畫共花 '+Math.round(totMs)+'ms'+
(ltObs?'；長任務 '+lt.n+' 次共 '+Math.round(lt.ms)+'ms':'；（這個瀏覽器不提供長任務資訊）'));
if(lt.n){
log('  長任務來源',Object.keys(lt.by).sort(function(a,b){return lt.by[b]-lt.by[a];}).slice(0,3)
.map(function(k){return k+' '+Math.round(lt.by[k])+'ms';}).join(' ; '));
}
stats.sort(function(a,b){return b.ms-a.ms||(b.raf+b.to+b.iv)-(a.raf+a.to+a.iv);});
stats.forEach(function(s){
if(s.raf+s.to+s.iv===0)return;
var top=Object.keys(s.fns).sort(function(a,b){return s.fns[b].ms-s.fns[a].ms;}).slice(0,2)
.map(function(k){var f=s.fns[k];return Math.round(f.ms)+'ms/'+(f.n/SEC).toFixed(1)+'次每秒 '+k;}).join(' ; ');
log('  '+s.label.slice(0,50),'共 '+Math.round(s.ms)+'ms | '+top);
});
void srcOrig;
if(done){
var topSrc=null;
stats.forEach(function(s){
Object.keys(s.fns).forEach(function(k){var f=s.fns[k];if(!topSrc||f.ms>topSrc.ms)topSrc={ms:f.ms,n:f.n,label:s.label,key:k};});
});
var ltTop=Object.keys(lt.by).sort(function(a,b){return lt.by[b]-lt.by[a];})[0];
try{done({fps:totR/SEC,timers:totT/SEC,busy:busy,lagMax:lagMax,ltN:lt.n,ltMs:lt.ms,ltTop:ltTop?ltTop+' '+Math.round(lt.by[ltTop])+'ms':'',hasLt:!!ltObs,top:topSrc,sec:SEC});}catch(e){}
}
};
endFn.__stlk=1;
P.setTimeout(endFn,SEC*1000);
}
function copyText(t,btn){
function ok(){var o=btn.textContent;btn.textContent='已複製';P.setTimeout(function(){btn.textContent=o;},1200);}
function fallback(){
var ta=PD.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
PD.body.appendChild(ta);ta.select();
try{PD.execCommand('copy');ok();}catch(e){}
ta.remove();
}
try{P.navigator.clipboard.writeText(t).then(ok,fallback);}catch(e){fallback();}
}
var BTN_LOCK='立即鎖屏',BTN_SET='鎖屏設定';
try{
if(typeof eventOn==='function'&&typeof getButtonEvent==='function'){
eventOn(getButtonEvent(BTN_LOCK),function(){var a=P.__stLock||api;a.lock('manual');});
eventOn(getButtonEvent(BTN_SET),function(){
try{var a=P.__stLock||api;a.openPanel();a.log('btn','鎖屏設定');}
catch(err){console.error('[stlk]',err);try{P.toastr.error('鎖屏設定開啟失敗：'+err.message);}catch(x){}}
});
}
}catch(e){console.warn('[stlk] 按鈕註冊失敗',e);}
try{
if(typeof replaceScriptButtons==='function'){
replaceScriptButtons([{name:BTN_LOCK,visible:true},{name:BTN_SET,visible:true}]);
}
}catch(e){}
var extEls=[],extIv=null;
function extUi(){
var hub=PD.getElementById('extensions_settings2')||PD.getElementById('extensions_settings');
if(hub&&!PD.getElementById('stlk-ext')){
var d=PD.createElement('div');d.id='stlk-ext';
d.innerHTML='<div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>酒館鎖屏</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>'+
'<div class="inline-drawer-content"><label class="checkbox_label"><input type="checkbox" data-x="on"><span>離開酒館時自動鎖屏</span></label>'+
'<div class="flex-container" style="margin:8px 0;flex-wrap:wrap"><div class="menu_button menu_button_icon" data-x="set"><i class="fa-solid fa-gear"></i><span>鎖屏設定</span></div>'+
'<div class="menu_button menu_button_icon" data-x="lock"><i class="fa-solid fa-lock"></i><span>立即鎖屏</span></div>'+
'<div class="menu_button menu_button_icon" data-x="app"><i class="fa-solid fa-heart-pulse"></i><span>酒館健康</span></div>'+
'<div class="menu_button menu_button_icon" data-x="chk"><i class="fa-solid fa-stethoscope"></i><span>偵測檢查</span></div></div><small>v'+VER+'</small></div></div>';
var c=d.querySelector('[data-x=on]');c.checked=!!cfg.enabled;
c.addEventListener('change',function(){cfg.enabled=c.checked;save(LS_CFG,cfg);});
d.addEventListener('click',extClick);hub.appendChild(d);extEls.push(d);
}
var wand=PD.getElementById('extensionsMenu');
if(wand&&!PD.getElementById('stlk-wand')){
var w=PD.createElement('div');w.id='stlk-wand';w.className='extension_container';
w.innerHTML=[['lock','fa-lock','立即鎖屏'],['set','fa-gear','鎖屏設定']].map(function(x){
return '<div class="list-group-item flex-container flexGap5 interactable" tabindex="0" data-x="'+x[0]+'"><div class="fa-solid '+x[1]+' extensionsMenuExtensionButton"></div><span>'+x[2]+'</span></div>';}).join('');
w.addEventListener('click',extClick);wand.appendChild(w);extEls.push(w);
}
}
function extClick(e){
var b=e.target&&e.target.closest&&e.target.closest('[data-x]'),k=b&&b.getAttribute('data-x');
if(k==='lock')lock('manual');else if(k==='set')openPanel();else if(k==='app')openApp();else if(k==='chk')chkOpen();
}
var LS_RL='stlk.reloaded',upNew='',upIv=null,upToast=null,upAt=0,upTs=[];
function upNewer(a,b){
var x=String(a).split('.'),y=String(b).split('.');
for(var i=0;i<3;i++){var d=(+x[i]||0)-(+y[i]||0);if(d)return d>0;}
return false;
}
function upDone(){try{return P.sessionStorage.getItem(LS_RL)||'';}catch(e){return VER;}}
function upSkip(v){try{P.sessionStorage.setItem(LS_RL,v);return true;}catch(e){return false;}}
function upCheck(){
if(!EXT||upNew||P.__stLock!==api)return;
var sc=PD.querySelector('script[src*="tavern-lockscreen"][src*="index.js"]');
if(!sc)return;
P.fetch(sc.src.replace(/index\.js.*$/,'manifest.json')+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(m){
var v=m&&m.version;
if(upNew||!v||!upNewer(v,VER)||upDone()===v||P.__stLock!==api)return;
upNew=v;log('update','有新版 v'+v+'，等沒在用的時候刷新');
if(!upIv)upIv=P.setInterval(upTick,1000);
}).catch(function(){});
}
function upCalm(){
if(PD.visibilityState!=='visible'||locked||unlocking||isGenerating()||(gen&&!gen.done))return false;
if(Date.now()-lastAct<5000||Date.now()<pickUntil)return false;
var ta=PD.getElementById('send_textarea');if(ta&&ta.value.trim())return false;
if(PD.querySelector('dialog[open], #curEditTextarea, .edit_textarea, .reasoning_edit_textarea, #stlk-chk'))return false;
if((panel&&panel.style.display!=='none'&&panel.style.display)||PD.documentElement.classList.contains('stlk-appon'))return false;
var f=PD.activeElement;return!(f&&f!==ta&&(/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(f.tagName)||f.isContentEditable));
}
function upStop(){if(upIv){P.clearInterval(upIv);upIv=null;}if(upToast){try{P.toastr.clear(upToast);}catch(e){}upToast=null;}upAt=0;}
function upTick(){
if(P.__stLock!==api){upStop();return;}
if(!upCalm()){if(upAt){upAt=0;if(upToast){try{P.toastr.clear(upToast);}catch(e){}upToast=null;}}return;}
if(!upAt){
upAt=Date.now();
try{upToast=P.toastr.info('4 秒後自動刷新酒館，新版才會生效。點這裡可以先不刷新。','酒館鎖屏更新到 v'+upNew,{timeOut:0,extendedTimeOut:0,onclick:function(){upSkip(upNew);upToast=null;upStop();log('update','先不刷新');}});}catch(e){}
return;
}
if(Date.now()-upAt<4000)return;
var v=upNew;upStop();
if(!upSkip(v))return;
log('update','自動刷新，換成 v'+v);flushLog();
P.location.reload();
}
function upSoon(l){l.forEach(function(ms){upTs.push(P.setTimeout(upCheck,ms));});}
if(EXT){
upSoon([20000,75000]);
on(PD,'click',function(e){if(e.target&&e.target.closest&&e.target.closest('.btn_update, .extensions_info, dialog.popup')){upTs.forEach(function(t){P.clearTimeout(t);});upTs=[];upSoon([3000,9000,25000]);}},true);
}
var oldTold=false,mySrc=P.__stlkSrc;
function extGuard(){
extUi();
var o=P.__stLock;
if(!o||o===api)return;
try{if(o.destroy)o.destroy();}catch(e){}
P.__stLock=api;P.__stlkSrc=mySrc;P.__stlkBeat={inst:INST,t:Date.now()};
log('take-over','停掉酒館助手裡的舊腳本 v'+o.ver);
if(!oldTold){oldTold=true;try{P.toastr.warning('酒館助手裡的舊「酒館鎖屏」腳本還開著，這次先幫你停掉了。請到酒館助手把它關掉。','酒館鎖屏',{timeOut:12000});}catch(e){}}
}
var musEl=ov.querySelector('.stlk-mus'),musIv=null,musSeen=false;
var ICON_PLAY='<path d="M8 5v14l11-7z"/>',ICON_PAUSE='<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
function npBox(){return PD.querySelector('section.hp-np');}
function npBtns(box){
var sp=box.querySelectorAll('.hp-np-ctrl > span');
var b=sp[1]?sp[1].querySelectorAll('button'):[];
return{prev:b[0],play:box.querySelector('.hp-play'),next:b[2],cur:sp[0],dur:sp[2]};
}
function melBox(){var r=PD.getElementById('mel-root');return r&&r.querySelector('[data-a="play"]')?r:null;}
function melInfo(r){
var q=function(s){var e=r.querySelector(s);return e?e.textContent.trim():'';},t=q('[data-r="t"]');
if(!t||t==='還沒有歌')return null;
var sd=r.querySelector('.mel-side'),on=r.querySelector('.mel-fl.on span'),sk=r.querySelector('input.mel-sk');
return{on:r.classList.contains('is-play'),t:t,a:q('[data-r="a"]'),l:on?on.textContent.trim():'',c:(sd&&sd.dataset.cv)||'',p:sk?+sk.value/10:0,t1:q('[data-r="t1"]'),t2:q('[data-r="t2"]')};
}
function musNow(){var m=melBox(),i=m&&melInfo(m),b=npBox();return i&&(i.on||!b||!b.classList.contains('is-playing'))?i:null;}
function setPlayIc(playing){
var svg=musEl.querySelector('button[data-m=play] svg');
if(svg.getAttribute('data-i')!==(playing?'1':'0')){svg.innerHTML=playing?ICON_PAUSE:ICON_PLAY;svg.setAttribute('data-i',playing?'1':'0');}
}
function paintMusic(){
var mi=cfg.music?musNow():null;
if(mi){
if(mi.on)musSeen=true;
musEl.classList.toggle('on',musSeen);ov.classList.toggle('has-mus',musSeen);
if(!musSeen)return;
musEl.querySelector('.stlk-mt').textContent=mi.t;musEl.querySelector('.stlk-ma').textContent=mi.a;musEl.querySelector('.stlk-ml').textContent=mi.l;
musEl.querySelector('.stlk-mc').style.backgroundImage=mi.c;
musEl.querySelector('.stlk-mb i').style.width=Math.max(0,Math.min(100,mi.p))+'%';
var ts=musEl.querySelectorAll('.stlk-mtm span');ts[0].textContent=mi.t1;ts[1].textContent=mi.t2;
setPlayIc(mi.on);return;
}
var box=cfg.music?npBox():null;
var playing=!!(box&&box.classList.contains('is-playing'));
if(playing)musSeen=true;
var show=!!box&&(playing||musSeen);
musEl.classList.toggle('on',show);
ov.classList.toggle('has-mus',show);
if(!show)return;
var q=function(sel){var el=box.querySelector(sel);return el?el.textContent.trim():'';};
musEl.querySelector('.stlk-mt').textContent=q('.hp-song');
musEl.querySelector('.stlk-ma').textContent=q('.hp-artist');
var lyr='';
try{var lo=box.querySelector('.hp-lyr-o');if(lo)lyr=lo.textContent.trim();}catch(e){}
musEl.querySelector('.stlk-ml').textContent=lyr;
var cv=box.querySelector('.hp-cover');
musEl.querySelector('.stlk-mc').style.backgroundImage=cv?cv.style.backgroundImage:'';
var fill=box.querySelector('.hp-bar > i');
var pct=fill?parseFloat(fill.style.getPropertyValue('--p'))||0:0;
musEl.querySelector('.stlk-mb i').style.width=Math.max(0,Math.min(100,pct))+'%';
var b=npBtns(box),tm=musEl.querySelectorAll('.stlk-mtm span');
tm[0].textContent=b.cur?b.cur.textContent:'';tm[1].textContent=b.dur?b.dur.textContent:'';
setPlayIc(playing);
}
musEl.addEventListener('click',function(e){
var btn=e.target&&e.target.closest&&e.target.closest('button[data-m]');
if(!btn)return;
if(musNow()){
var mb=melBox().querySelector('[data-a="'+btn.getAttribute('data-m')+'"]');if(mb){mb.click();log('music','mel '+btn.getAttribute('data-m'));}
P.setTimeout(paintMusic,150);P.setTimeout(paintMusic,600);return;
}
var box=npBox();if(!box)return;
var b=npBtns(box)[btn.getAttribute('data-m')];
if(b){b.click();log('music',btn.getAttribute('data-m'));}
P.setTimeout(paintMusic,150);P.setTimeout(paintMusic,600);
});
function musStart(){
musSeen=false;
var box=npBox(),mi=musNow();if((box&&box.classList.contains('is-playing'))||(mi&&mi.on))musSeen=true;
paintMusic();
if(musIv)P.clearInterval(musIv);
musIv=P.setInterval(function(){if(locked&&PD.hasFocus())paintMusic();},1000);
}
function musStop(){if(musIv){P.clearInterval(musIv);musIv=null;}}
var actx=null,actxT=null;
function playChime(vol){
var AC=P.AudioContext||P.webkitAudioContext;
if(!AC)return log('sound','不支援 Web Audio');
if(!actx)actx=new AC();
if(actxT){P.clearTimeout(actxT);actxT=null;}
var go=function(){
var t=actx.currentTime+0.02;
[[1318.5,0],[1975.5,0.13]].forEach(function(n){
var o=actx.createOscillator(),g=actx.createGain();
o.type='sine';o.frequency.value=n[0];
g.gain.setValueAtTime(0.0001,t+n[1]);
g.gain.exponentialRampToValueAtTime(Math.max(0.001,vol*0.5),t+n[1]+0.015);
g.gain.exponentialRampToValueAtTime(0.0001,t+n[1]+0.9);
o.connect(g);g.connect(actx.destination);
o.start(t+n[1]);o.stop(t+n[1]+1);
});
actxT=P.setTimeout(function(){actxT=null;try{actx.suspend();}catch(e){}},1500);
};
var r=actx.state==='running'?null:actx.resume();
if(r&&r.then)r.then(go,function(e){log('sound','無法播放：'+e);});else go();
}
function playDone(isTest){
var vol=Math.max(0,Math.min(100,+cfg.soundVol||0))/100;
var url=String(cfg.soundUrl||'').trim();
try{
if(url){
var a=new P.Audio(url);a.volume=vol;
var pr=a.play();
if(pr&&pr.catch)pr.catch(function(e){log('sound','自訂音效播放失敗，改用內建：'+(e&&e.name));playChime(vol);});
}else playChime(vol);
if(isTest)log('sound','試聽');
}catch(e){log('sound','錯誤 '+e);}
}
var ntf=null;
var gen=null,ntfIv=null,stOff=[];
var ntfEl=ov.querySelector('.stlk-ntf');
function ctxGet(){try{return P.SillyTavern.getContext();}catch(e){return null;}}
function stripText(m){
try{
var doc=new P.DOMParser().parseFromString(String(m||''),'text/html');
var rm=doc.querySelectorAll('style,script');for(var i=0;i<rm.length;i++)rm[i].remove();
return((doc.body&&doc.body.textContent)||'').replace(/\s+/g,' ').trim();
}catch(e){return '';}
}
function charInfo(c,msg){
var name='',av='';
try{
var ch=c.characters&&c.characterId!==undefined?c.characters[c.characterId]:null;
if(ch){name=ch.name;av=ch.avatar;}
if(!name)name=c.name2||(msg&&msg.name)||'角色';
if(msg&&msg.force_avatar)return{name:msg.name||name,url:msg.force_avatar};
}catch(e){}
return{name:name||'角色',url:av?'/thumbnail?type=avatar&file='+encodeURIComponent(av):''};
}
function lastMsg(c){try{return c.chat[c.chat.length-1];}catch(e){return null;}}
function fmtDur(ms){var s=Math.max(0,Math.round(ms/1000));return s<60?s+' 秒':Math.floor(s/60)+' 分 '+(s%60)+' 秒';}
var diEl=ov.querySelector('.stlk-di');
function fmtClock(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+pad(s%60);}
function paintIsland(){
var mode='';
if(cfg.island&&ntf){
if(ntf.state==='wait')mode='wait';
else if(ntf.state==='done'){
if(!ntf.bigAt&&locked&&PD.hasFocus()){ntf.bigAt=Date.now();P.setTimeout(paintNtf,3600);}
if(ntf.bigAt&&Date.now()-ntf.bigAt<3500)mode='big';
}
}
diEl.className='stlk-di'+(mode?' on '+mode:'');
if(!mode)return;
var img=diEl.querySelector('img');
if(ntf.url&&img.getAttribute('src')!==ntf.url)img.setAttribute('src',ntf.url);
diEl.querySelector('.stlk-dt b').textContent=ntf.name;
diEl.querySelector('.stlk-dc').textContent=mode==='wait'?fmtClock(Date.now()-ntf.t0):'✓';
}
function paintNtf(){
paintIsland();
var cardOff=ntf&&ntf.state==='wait'&&(cfg.island||ntf.hideCard);
if(!ntf||!cfg.notify||cardOff){ntfEl.classList.remove('on');return;}
ntfEl.className='stlk-ntf on '+ntf.state;
var img=ntfEl.querySelector('img');
if(ntf.url){if(img.getAttribute('src')!==ntf.url)img.setAttribute('src',ntf.url);img.style.visibility='';}
else{img.removeAttribute('src');img.style.visibility='hidden';}
ntfEl.querySelector('.stlk-nn').textContent=ntf.name;
var d=new Date(ntf.t1||ntf.t0);
ntfEl.querySelector('.stlk-nw').textContent=ntf.state==='wait'?'已等 '+fmtDur(Date.now()-ntf.t0):pad(d.getHours())+':'+pad(d.getMinutes());
var st=ntf.state==='wait'?'正在回覆…':
ntf.state==='done'?'生成完畢（'+fmtDur(ntf.t1-ntf.t0)+'）'+(cfg.notifyPreview&&ntf.text?'：'+ntf.text:''):
ntf.state==='stop'?'已停止生成':'沒有收到回覆（可能失敗）';
ntfEl.querySelector('.stlk-ns').textContent=st;
}
function ntfTick(){
if(ntfIv){P.clearInterval(ntfIv);ntfIv=null;}
if(ntf&&ntf.state==='wait')ntfIv=P.setInterval(function(){if(locked&&PD.hasFocus())paintNtf();},1000);
}
function setNtf(n){ntf=n;paintNtf();ntfTick();}
function onGenStart(type,opts,dryRun){
if(dryRun||type==='quiet')return;
try{genStart(type);}catch(e){log('gen-err','開始生成時出錯：'+(e&&e.message||e));try{focusStart(null);}catch(e2){}}
}
function genStart(type){
var c=ctxGet();if(!c){log('gen-err','拿不到酒館資料');focusStart(null);return;}
var lm=lastMsg(c);
gen={len:c.chat?c.chat.length:0,mes:lm?lm.mes:null,t0:Date.now(),done:false,stopped:false};
var ci=charInfo(c,null);
gen.ci=ci;
setNtf({state:'wait',name:ci.name,url:ci.url,t0:gen.t0});
log('gen-start',String(type||'normal'));
focusStart(ci);
}
function finishGen(why){
if(!gen||gen.done)return;
var c=ctxGet();var lm=c?lastMsg(c):null;
var ok=lm&&!lm.is_user&&!lm.is_system&&((c.chat.length>gen.len)||lm.mes!==gen.mes);
gen.done=true;
var ci=charInfo(c||{},ok?lm:null);
var state=gen.stopped?'stop':ok?'done':'fail';
setNtf({state:state,name:ci.name,url:ci.url,t0:gen.t0,t1:Date.now(),text:ok?stripText(lm.mes).slice(0,60):''});
log('gen-end',state+' via '+why);
focusEnd();
if(state==='done'&&opt('sound')&&(!cfg.soundLockOnly||locked)){
var appNtf=false;
try{appNtf=!!(P.TavernApp&&P.TavernApp.isNativeApp&&P.TavernApp.notifiesGen&&P.TavernApp.notifiesGen());}catch(e){}
if(appNtf)log('sound','交給酒館 App 的通知');else playDone(false);
}
}
function onGenStop(){if(gen&&!gen.done){gen.stopped=true;P.setTimeout(function(){finishGen('stopped');},800);}}
var recvT=null;
var seenGenFlag=false;
function isGenerating(){
try{
if(PD.body.getAttribute('data-generating')==='true'){seenGenFlag=true;return true;}
if(seenGenFlag)return false;
var el=PD.getElementById('mes_stop');if(!el)return false;
return!!el.style.display&&el.style.display!=='none';
}catch(e){return false;}
}
function onRecv(){
if(recvT)P.clearTimeout(recvT);
recvT=P.setTimeout(function chk(){
if(gen&&!gen.done&&isGenerating()){recvT=P.setTimeout(chk,2000);return;}
recvT=null;finishGen('received');
},1500);
}
function onEnded(){if(recvT){P.clearTimeout(recvT);recvT=null;}P.setTimeout(function(){finishGen('ended');},100);}
function onChatChanged(){gen=null;if(ntf&&ntf.state==='wait')setNtf(null);focusEnd();}
var hooked=false;
(function hookEvents(tries){
var c=ctxGet();
if(!c||!c.eventSource||!c.event_types){if((tries||0)<40){P.setTimeout(function(){hookEvents((tries||0)+1);},1500);return;}log('hook','找不到酒館事件，改用「看停止鍵」判斷生成中');return;}
hooked=true;
log('hook','接上酒館的生成事件'+(tries?'（等了 '+tries+' 次）':''));
var es=c.eventSource,T=c.event_types;
function onE(name,fn){
if(!T[name])return;
es.on(T[name],fn);
stOff.push(function(){try{(es.removeListener||es.off).call(es,T[name],fn);}catch(e){}});
}
onE('GENERATION_STARTED',onGenStart);
onE('GENERATION_STOPPED',onGenStop);
onE('GENERATION_ENDED',onEnded);
onE('MESSAGE_RECEIVED',onRecv);
onE('CHAT_CHANGED',onChatChanged);
})(0);
function unitOf(k){return k==='imgBlur'?'px':(k==='ecoSec'||k==='idleSec')?' 秒':'%';}
var ecoIdle=false,ecoAnims=[],lastAct=Date.now();
function applyNoBlur(){PD.documentElement.classList.toggle('stlk-noblur',opt('noBlur'));}
function eachAnimDoc(fn){
fn(PD);
var fl=PD.querySelectorAll('iframe');
for(var i=0;i<fl.length;i++){try{var d=fl[i].contentDocument;if(d&&d.getAnimations)fn(d);}catch(e){}}
}
var ECO_EV=['pointerdown','touchstart','touchmove','keydown','wheel'];
function ecoListen(d){
if(d.__stlkEco)return;
d.__stlkEco=1;
ECO_EV.forEach(function(ev){on(d,ev,ecoWake,{capture:true,passive:true});});
}
function pauseNew(store,mainOnly){
try{
(mainOnly?function(f){f(PD);}:eachAnimDoc)(function(d){
if(!d.getAnimations)return;
d.getAnimations().forEach(function(a){try{if(isPausable(a)){a.pause();store.push(a);}}catch(e){}});
});
}catch(e){}
}
function ecoSleep(){
ecoIdle=true;
eachAnimDoc(ecoListen);
if(!isGenerating())setFrozen(true);
pauseNew(ecoAnims);
}
function ecoReset(){
for(var i=0;i<ecoAnims.length;i++){try{if(ecoAnims[i].playState==='paused')ecoAnims[i].play();}catch(e){}}
ecoAnims=[];
ecoIdle=false;
}
function ecoWake(e){
if(e&&e.isTrusted===false)return;
lastAct=Date.now();
if(veil&&veil.classList.contains('idle'))removeVeil();
if(!ecoIdle)return;
ecoReset();
if(!locked&&!focusOn)setFrozen(false,true);
}
ecoListen(PD);
var ecoIv=P.setInterval(function(){
if(locked||focusOn||measuring||PD.visibilityState!=='visible')return;
var still=Date.now()-lastAct;
if(cfg.eco){
if(!ecoIdle){if(still>Math.max(3,+cfg.ecoSec||5)*1000)ecoSleep();}
else{
if(frozen&&isGenerating())setFrozen(false,true);
if(++ecoN%5===0){eachAnimDoc(ecoListen);pauseNew(ecoAnims);}
}
}else if(++ecoN%5===0)eachAnimDoc(ecoListen);
if(cfg.idlePill&&!veil&&!isGenerating()&&still>Math.max(10,+cfg.idleSec||60)*1000){showIdlePill();log('idle','休息中（停手 '+Math.round(still/1000)+' 秒）');}
},1000);
applyNoBlur();
var focusOn=false,focusAnims=[],veil=null,veilIv=null,veilT0=0,idleGen=0;
function isPausable(a){
try{
if(a.playState!=='running'||!a.effect||!a.effect.getTiming||a.effect.getTiming().iterations!==Infinity)return false;
var t=a.effect.target;
return!(t&&t.closest&&t.closest('#stlk-veil'));
}catch(e){return false;}
}
function veilHit(){
var c=veil&&veil.querySelector('.stlk-vc');if(!c)return '沒有動態島';
var r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
if(!r.width||x<0||y<0||x>P.innerWidth||y>P.innerHeight)return '不在畫面裡 '+Math.round(x)+','+Math.round(y);
var t=PD.elementFromPoint(x,y);
return t&&veil.contains(t)?'':'被蓋住：'+(t?descEl(t):'無');
}
function veilUp(){
P.setTimeout(function(){
var h=veilHit();if(!h||!veil)return;
if(/^被蓋住/.test(h))veil.style.zIndex='2147483000';
else if(veil.classList.contains('pill'))veil.style.top='64px';
log('veil-up',h+' → '+(veilHit()||'修好了'));
},400);
}
function placeVeil(){
if(!veil)return;
var top=0,bottom=P.innerHeight;
try{
var ch=PD.getElementById('chat'),sf=PD.getElementById('send_form');
if(ch){var r=ch.getBoundingClientRect();if(r.height>50)top=Math.max(0,r.top);}
['top-bar','top-settings-holder'].forEach(function(id){
var tb=PD.getElementById(id);if(!tb)return;
var q=tb.getBoundingClientRect(),cs=P.getComputedStyle(tb);
if(q.height>10&&q.height<120&&q.top<80&&q.bottom>top&&cs.visibility!=='hidden'&&+cs.opacity>0.1)top=q.bottom;
});
if(sf){var r2=sf.getBoundingClientRect();if(r2.top>top+50)bottom=r2.top;}
}catch(e){}
if(veil.classList.contains('pill')){veil.style.top=Math.round(top+8)+'px';veil.style.height='';return;}
veil.style.top=Math.round(top)+'px';
veil.style.height=Math.max(0,Math.round(bottom-top))+'px';
}
function paintVeil(){
if(!veil)return;
veil.querySelector('.stlk-vs').textContent=veil.classList.contains('pill')?fmtClock(Date.now()-veilT0):
'正在回覆… '+fmtClock(Date.now()-veilT0)+'　·　點一下霧面可先看';
}
function fillText(t,name){return String(t||'').replace(/\{name\}/g,name||'');}
function showIdlePill(){
var c=ctxGet(),ci=c?charInfo(c,null):{name:'',url:''};
var list=String(cfg.idleText||'').split('/').map(function(x){return x.trim();}).filter(Boolean);
var text=fillText(list.length?list[Math.floor(Math.random()*list.length)]:'正在休息中…',ci.name);
veil=PD.createElement('div');
veil.id='stlk-veil';veil.className='pill idle';
veil.innerHTML='<div class="stlk-vc"><div class="stlk-va"><img alt=""></div><div class="stlk-vn"></div><div class="stlk-vs"></div></div>';
if(ci.url)veil.querySelector('img').src=ci.url;else veil.querySelector('img').style.visibility='hidden';
veil.querySelector('.stlk-vn').textContent=text;
var paintIdle=function(){if(veil)veil.querySelector('.stlk-vs').textContent='☾ '+Math.max(1,Math.round((Date.now()-lastAct)/60000))+' 分';};
paintIdle();
veil.addEventListener('click',function(){removeVeil();});
PD.body.appendChild(veil);
placeVeil();
P.setTimeout(function(){if(veil)veil.classList.add('on');},30);veilUp();
veilIv=P.setInterval(paintIdle,30000);
}
var refreezeT=null;
function focusTouch(e){
if(!focusOn||locked||(e&&e.isTrusted===false))return;
if(frozen)setFrozen(false,true);
if(refreezeT)P.clearTimeout(refreezeT);
refreezeT=P.setTimeout(function(){refreezeT=null;if(focusOn&&!locked)setFrozen(true);},3000);
}
function focusListen(d){
if(!d||d.__stlkFocusEv)return;
d.__stlkFocusEv=1;
ECO_EV.forEach(function(ev){on(d,ev,focusTouch,{capture:true,passive:true});});
}
function focusStart(ci){
if(veil&&veil.classList.contains('idle'))removeVeil();
if(locked||!cfg.genFocus)return;
if(!focusOn){
focusOn=true;idleGen=0;
if(ecoIdle)ecoReset();
setFrozen(true);
try{focusListen(PD);eachAnimDoc(focusListen);}catch(e){}
pauseNew(focusAnims);
}
if((cfg.genVeil||cfg.genPill)&&!veil){
veil=PD.createElement('div');
veil.id='stlk-veil';
if(!cfg.genVeil)veil.className='pill';
veil.innerHTML='<div class="stlk-vc"><div class="stlk-va"><div class="stlk-vr"></div><img alt=""></div><div class="stlk-vn"></div><div class="stlk-vs"></div></div>';
veil.classList.toggle('flat',opt('noBlur'));
if(ci&&ci.url)veil.querySelector('img').src=ci.url;else veil.querySelector('img').style.visibility='hidden';
veil.querySelector('.stlk-vn').textContent=veil.classList.contains('pill')&&cfg.genText?fillText(cfg.genText,ci&&ci.name):((ci&&ci.name)||'');
veil.addEventListener('click',function(){removeVeil();log('veil','點掉');});
PD.body.appendChild(veil);
veilT0=Date.now();
placeVeil();paintVeil();
P.setTimeout(function(){if(veil)veil.classList.add('on');},30);veilUp();
veilIv=P.setInterval(function(){
if(!PD.hasFocus())return;
paintVeil();placeVeil();
},1000);
}
log('focus','開始'+(veil?(veil.classList.contains('pill')?'（動態島）':'（霧面）'):''));
}
function removeVeil(){
if(veilIv){P.clearInterval(veilIv);veilIv=null;}
if(!veil)return;
var v=veil;veil=null;
v.classList.remove('on');
P.setTimeout(function(){v.remove();},260);
}
function focusEnd(){
removeVeil();
if(!focusOn)return;
focusOn=false;
if(refreezeT){P.clearTimeout(refreezeT);refreezeT=null;}
for(var i=0;i<focusAnims.length;i++){try{if(focusAnims[i].playState==='paused')focusAnims[i].play();}catch(e){}}
focusAnims=[];
if(!locked)setFrozen(false,true);
lastAct=Date.now();
log('focus','結束');
}
var pollGen=0;
var genPollIv=P.setInterval(function(){
if(PD.visibilityState!=='visible'||locked)return;
var g=isGenerating();
if(g&&(!gen||gen.done)&&!focusOn){if(++pollGen>=2){pollGen=0;log('gen-start','poll（沒收到酒館的開始事件，看停止鍵判斷）');try{genStart('poll');if(gen)gen.poll=true;}catch(e){log('gen-err',String(e&&e.message||e));}}}
else pollGen=0;
if(gen&&gen.poll&&!gen.done){if(g)gen.pollOff=0;else{gen.pollOff=(gen.pollOff||0)+1;if(gen.pollOff>=3)finishGen('poll');}}
},700);
stOff.push(function(){P.clearInterval(genPollIv);});
var focusN=0,ecoN=0;
var focusIv=P.setInterval(function(){
if(!focusOn)return;
if(isGenerating()){idleGen=0;if(!locked&&++focusN%3===0){pauseNew(focusAnims);if(frozen)patchAllTiming();}return;}
if(++idleGen>=3)focusEnd();
},1000);
on(P,'resize',placeVeil);
var chk=null;
function chkSig(){
var b=PD.body,m=PD.getElementById('mes_stop'),c='',s=PD.getElementById('send_but');
try{c=m?P.getComputedStyle(m).display:'';}catch(e){}
return 'flag='+(b.getAttribute('data-generating')||'-')+' stop='+(m?(m.style.display||'空')+'/'+c:'沒有')+' send='+(s?P.getComputedStyle(s).display:'沒有');
}
function chkState(){
return[isGenerating()?'生成中':'沒生成',focusOn?'回覆專注開':'',ecoIdle?'閒置中':'',frozen?'動畫幀停':'',locked?'鎖著':'',measuring?'測量中':'',
veil?(veil.classList.contains('idle')?'休息膠囊':'動態島')+'('+(veilHit()||'看得到')+')':'',PD.visibilityState!=='visible'?'頁面='+PD.visibilityState:'',chkSig()].filter(Boolean).join(' ');
}
function chkMoving(ms,cb){
var runs={},mut={},n=0,mo;
eachAnimDoc(function(d){try{d.getAnimations().forEach(function(a){if(a.playState!=='running')return;var t=a.effect&&a.effect.target;if(t&&t.closest&&t.closest('#stlk-veil,#stlk-chk'))return;var k=(t?descEl(t):'?')+':'+(a.animationName||a.transitionProperty||a.constructor.name)+(a.effect.getTiming().iterations===Infinity?'∞':'');runs[k]=(runs[k]||0)+1;});}catch(e){}});
try{
mo=new P.MutationObserver(function(l){l.forEach(function(r){var t=r.target;if(t.closest&&t.closest('#stlk-veil,#stlk-chk'))return;n++;var k=descEl(t)+':'+r.attributeName;mut[k]=(mut[k]||0)+1;});});
mo.observe(PD.documentElement,{attributes:true,subtree:true,attributeFilter:['style','class','transform']});
}catch(e){}
function top(o){return Object.keys(o).sort(function(a,b){return o[b]-o[a];}).slice(0,8).map(function(k){return k+'×'+o[k];}).join('、')||'沒有';}
P.setTimeout(function(){
if(mo)mo.disconnect();
var vid=0;PD.querySelectorAll('video').forEach(function(v){if(!v.paused)vid++;});
cb('還在跑的動畫：'+top(runs)+'\n   還在改樣式（'+n+' 次/'+ms/1000+' 秒）：'+top(mut)+'\n   播放中影片 '+vid+'、canvas '+PD.querySelectorAll('canvas').length+'、gif '+PD.querySelectorAll('img[src*=".gif"]').length);
},ms);
}
function chkEnv(){
var o=[],c=ctxGet(),K=['enabled','eco','ecoSec','idlePill','idleSec','genFocus','genPill','genVeil','freezeRaf','openFx','heavy'];
o.push('鎖屏 v'+VER+(EXT?' 擴充':' 腳本')+'｜App '+(INAPP?'ラムネ館 '+(P.TavernApp.version||''):'不是')+'｜'+((PD.getElementById('version_display')||{}).textContent||'酒館版本不明'));
o.push('瀏覽器：'+(String(P.navigator.userAgent).match(/(Android [\d.]+|iPhone OS [\d_]+|Chrome\/[\d.]+|Version\/[\d.]+)/g)||[]).join(' '));
try{o.push('美化：'+(c&&c.powerUserSettings&&c.powerUserSettings.theme||'不明'));}catch(e){}
o.push('設定：'+K.map(function(k){return k+'='+cfg[k];}).join(' '));
o.push('同時有幾個鎖屏：'+PD.querySelectorAll('#stlk-ov').length+'｜主人是我='+(P.__stLock===api)+'｜酒館事件='+(hooked?'接上':'沒接上'));
var ex={};PD.querySelectorAll('script[src*="/extensions/third-party/"]').forEach(function(x){var m=x.src.match(/third-party\/([^\/]+)/);if(m)ex[decodeURIComponent(m[1])]=1;});
o.push('擴充：'+(Object.keys(ex).join('、')||'沒有'));
var th=[];PD.querySelectorAll('iframe[id^="TH-script"]').forEach(function(f){th.push(f.id.replace(/^TH-script--/,'').replace(/--[0-9a-f-]{36}$/i,''));});
o.push('酒館助手腳本：'+(th.join('、')||'沒有'));
o.push('元素 '+PD.querySelectorAll('*').length+'、iframe '+PD.querySelectorAll('iframe').length);
return o;
}
function chkOpen(){
if(chk)return;
if(panel)closePanel();if(app)closeApp();
var box=PD.createElement('div');box.id='stlk-chk';
box.innerHTML='<style>#stlk-chk{position:fixed;left:10px;width:calc(100vw - 20px);box-sizing:border-box;top:calc(100vh - 90px);transform:translateY(-100%);z-index:2147483001;background:#1f2430;color:#fff;border-radius:16px;padding:12px 14px;font:14px/1.6 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.45);text-align:left}'+
'#stlk-chk b{display:block;font-size:15px}#stlk-chk p{margin:4px 0;color:#cfd6e4;font-size:13px}#stlk-chk .r{color:#ffd48a;font-size:12px;white-space:pre-line}#stlk-chk .bt{display:flex;gap:8px;margin-top:8px}'+
'#stlk-chk button{flex:1;border:0;border-radius:10px;padding:9px;font-size:14px;background:#3b4256;color:#fff}#stlk-chk button.p{background:#e77aa4}#stlk-chk textarea{width:100%;height:34vh;box-sizing:border-box;background:#141822;color:#dfe6f3;border:1px solid #3b4256;border-radius:10px;font:11px/1.5 monospace;padding:8px}</style>'+
'<b></b><p></p><div class="r"></div><div class="bt"></div>';
PD.body.appendChild(box);
var T0=Date.now(),tl=[],last='',wakes={},ticks=0,res=[],step=0,old={a:cfg.ecoSec,b:cfg.idleSec},iv,tIdle=0,seenGen=0,moved={},off=[];
function sec(){return((Date.now()-T0)/1000).toFixed(1);}
function ui(t,p,bt){box.querySelector('b').textContent=t;box.querySelector('p').textContent=p;box.querySelector('.bt').innerHTML=bt||'';}
function onEv(e){
if(e.target&&e.target.closest&&e.target.closest('#stlk-chk'))return;
var k=e.type+(e.isTrusted?'':'(模擬)')+'@'+(e.target&&e.target.tagName?descEl(e.target):'文件');wakes[k]=(wakes[k]||0)+1;
}
eachAnimDoc(function(d){ECO_EV.concat('scroll').forEach(function(ev){d.addEventListener(ev,onEv,{capture:true,passive:true});off.push([d,ev]);});});
function close(){
P.clearInterval(iv);off.forEach(function(x){try{x[0].removeEventListener(x[1],onEv,{capture:true});}catch(e){}});
cfg.ecoSec=old.a;cfg.idleSec=old.b;box.remove();chk=null;lastAct=Date.now();
}
function snap(tag){chkMoving(2000,function(t){moved[tag]=1;tl.push(sec()+' ◆'+tag+'：'+chkState()+'\n   '+t);});}
function done(){
step=3;P.clearInterval(iv);
cfg.ecoSec=old.a;cfg.idleSec=old.b;
var w=Object.keys(wakes).sort(function(a,b){return wakes[b]-wakes[a];}).slice(0,12).map(function(k){return k+'×'+wakes[k];}).join('、')||'沒有';
var out=['【酒館鎖屏 偵測檢查】'+new Date().toLocaleString()].concat(chkEnv(),['結果：'+res.join('｜'),'計時器：'+ticks+' 下/'+sec()+' 秒','收到的操作：'+w,'— 經過 —'],tl,['— 紀錄 —'],logs.slice(-14)).join('\n');
ui('檢查完了','按「複製結果」，貼給幫你看的人。裡面沒有聊天內容。','<button class="p" data-c="copy">複製結果</button><button data-c="x">關閉</button>');
box.querySelector('.r').innerHTML='<textarea readonly></textarea>';box.querySelector('textarea').value=out;
}
function idleEnd(ok){res.push('閒置='+(ok?'有抓到':'沒抓到'));snap('閒置');step=2;P.setTimeout(function(){if(step===2)ui('② 送一則訊息給角色','照平常那樣送出，等它回完。動態島有沒有出現都沒關係。','<button data-c="end">回完了／跳過</button><button data-c="x">取消</button>');},2100);}
function tick(){
ticks++;
var s=chkState();if(s!==last){last=s;tl.push(sec()+' '+s);if(tl.length>60)tl.splice(30,1);}
var r=box.querySelector('.r');
if(step===1){
var left=Math.ceil(18-(Date.now()-tIdle)/1000);
r.textContent='停手 '+Math.round((Date.now()-lastAct)/1000)+' 秒｜還有 '+Math.max(0,left)+' 秒';
if(veil&&veil.classList.contains('idle'))idleEnd(true);else if(left<=0)idleEnd(false);
}else if(step===2){
r.textContent=isGenerating()?'有偵測到正在回覆':seenGen?'回覆結束':'還沒偵測到回覆';
if(isGenerating()){if(!seenGen){seenGen=Date.now();res.push('生成=有抓到');}if(!moved['回覆中']&&Date.now()-seenGen>2500){moved['回覆中']=1;snap('回覆中');}}
else if(seenGen&&!moved.fin){moved.fin=1;P.setTimeout(function(){if(step===2)done();},2500);}
}
}
box.addEventListener('click',function(e){
var k=e.target.getAttribute&&e.target.getAttribute('data-c');
if(k==='x')close();
else if(k==='go'){step=1;tIdle=lastAct=Date.now();cfg.ecoSec=3;cfg.idleSec=10;ui('① 手放開，別碰螢幕','大約 10～18 秒，檢查有沒有偵測到你沒在動。');}
else if(k==='end'){if(!seenGen)res.push('生成=沒抓到');done();}
else if(k==='copy')copyText(box.querySelector('textarea').value,e.target);
});
iv=P.setInterval(tick,500);
chk=box;
ui('偵測檢查','兩個步驟，大約一分鐘：先放著不碰，再送一則訊息。','<button class="p" data-c="go">開始</button><button data-c="x">取消</button>');
}
function parseRgb(c){
var m=String(c).match(/rgba?\(([^)]+)\)/);if(!m)return null;
var v=m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);
return{r:v[0],g:v[1],b:v[2],a:v.length>3?v[3]:1};
}
function applyPanelTheme(){
if(!panel)return;
if(cfg.panelTheme==='light'||cfg.panelTheme==='dark')panel.setAttribute('data-th',cfg.panelTheme);
else panel.removeAttribute('data-th');
var sh=panel.querySelector('.stlk-sheet');sh.style.backgroundColor='';
try{
var cs=P.getComputedStyle(sh),bg=parseRgb(cs.backgroundColor),ink=parseRgb(cs.color);
if(bg&&bg.a<0.95){
var dark=ink?(0.299*ink.r+0.587*ink.g+0.114*ink.b)>140:false;
var base=dark?28:255,a=bg.a;
sh.style.backgroundColor='rgb('+[bg.r,bg.g,bg.b].map(function(x){return Math.round(x*a+base*(1-a));}).join(',')+')';
}
}catch(e){}
}
var batt=null;
function paintSB(){
var sb=ov.querySelector('.stlk-sb');
sb.style.display=cfg.statusBar?'':'none';
if(!cfg.statusBar)return;
sb.querySelector('.stlk-sbl').textContent=cfg.sbText||'酒館';
var bt=sb.querySelector('.stlk-bat');
if(!batt){bt.classList.remove('on');return;}
var pct=Math.round(batt.level*100);
bt.className='stlk-bat on'+(batt.charging?' chg':pct<=20?' low':'');
bt.querySelector('.stlk-bp').textContent=pct+'%';
bt.querySelector('.stlk-bt i').style.width=Math.max(4,pct)+'%';
}
try{
if(P.navigator.getBattery)P.navigator.getBattery().then(function(b){
batt=b;
['levelchange','chargingchange'].forEach(function(ev){
b.addEventListener(ev,paintSB);
stOff.push(function(){try{b.removeEventListener(ev,paintSB);}catch(e){}});
});
paintSB();
},function(){log('battery','無法讀取電量');});
else log('battery','這個瀏覽器不提供電量');
}catch(e){}
paintSB();
function afterStop(sid,LSK,MAX){
setTimeout(function(){
function pad2(n){return(n<10?'0':'')+n;}
function add(t){
try{
if(window.__stLock&&window.__stLock.log){window.__stLock.log('after-stop',t);return;}
var a=JSON.parse(localStorage.getItem(LSK)||'[]'),d=new Date();
a.push(pad2(d.getHours())+':'+pad2(d.getMinutes())+':'+pad2(d.getSeconds())+' after-stop | '+t);
if(a.length>MAX)a.splice(0,a.length-MAX);
localStorage.setItem(LSK,JSON.stringify(a));
}catch(e){}
}
function findEnabled(){
var seen=[],res=null;
function walk(o,depth){
if(res!==null||!o||typeof o!=='object'||depth>8||seen.indexOf(o)>=0)return;
seen.push(o);
if(o.id===sid&&typeof o.enabled==='boolean'){res=o.enabled;return;}
for(var k in o){try{walk(o[k],depth+1);}catch(e){}}
}
try{
var c=window.SillyTavern.getContext();
walk(c.extensionSettings,0);
if(res===null&&c.characters&&c.characterId!==undefined&&c.characters[c.characterId])walk(c.characters[c.characterId].data,0);
}catch(e){}
return res;
}
try{
if(window.__stLock){add('頁面還在，新的鎖屏已接手（酒館助手重載腳本）');return;}
var frames=document.querySelectorAll('iframe[id*="'+sid+'"]').length;
var en=findEnabled();
if(!frames&&en===true&&window.__stlkSrc){
add('頁面還在，但鎖屏腳本的 iframe 不見了（腳本仍是啟用）→ 自動恢復');
(new Function('('+window.__stlkSrc+')()'))();
}else{
add('頁面還在，沒有新的鎖屏；腳本啟用='+en+' iframe='+frames+'（不自動恢復）');
}
}catch(e){add('檢查失敗 '+e);}
},3000);
}
var stopped=false;
function destroy(ev){
if(stopped)return;
stopped=true;
var why=ev&&ev.type?ev.type:'replaced';
try{fxClear();ov.remove();fxHost.remove();}catch(e){}
try{setFrozen(false,true);while(rafQ.length)drip();}catch(e){}
try{var tp=timingPatched.splice(0,timingPatched.length);for(var ti=0;ti<tp.length;ti++)tp[ti]();}catch(e){}
try{PD.documentElement.classList.remove('stlk-paused','stlk-appon');markHid(false);}catch(e){}
try{P.clearInterval(beatIv);}catch(e){}
try{upStop();upTs.forEach(function(t){P.clearTimeout(t);});}catch(e){}
try{log('STOP',why+' | 腳本iframe='+thFrames()+' 鎖著='+(locked?1:0)+' | '+memStr());}catch(e){}
if(why!=='replaced'&&!REVIVED){
try{
(new P.Function('return '+afterStop.toString()))()(SID,LS_LOG,LOG_MAX);
}catch(e){}
}
try{
P.clearInterval(probe);ovMo.disconnect();P.clearInterval(lockIv);P.clearInterval(pumpIv);
if(ntfIv)P.clearInterval(ntfIv);musStop();if(actx){try{actx.close();}catch(e){}}if(recvT)P.clearTimeout(recvT);
for(var so=0;so<stOff.length;so++)stOff[so]();
if(rzT)P.clearTimeout(rzT);if(hidT)P.clearTimeout(hidT);
if(logTimer){P.clearTimeout(logTimer);save(LS_LOG,logs);}
for(var i=0;i<L.length;i++)L[i][0].removeEventListener(L[i][1],L[i][2],L[i][3]);
for(var j=protoPatches.length-1;j>=0;j--){try{protoPatches[j][0][protoPatches[j][1]]=protoPatches[j][2];}catch(e){}}
if(sbT)P.clearTimeout(sbT);P.clearInterval(healthIv);P.clearInterval(focusIv);focusEnd();P.clearInterval(ecoIv);ecoReset();eachAnimDoc(function(d){try{delete d.__stlkEco;}catch(e){}});PD.documentElement.classList.remove('stlk-noblur');
coverRestore();setPaused(false);
for(var t=0;t<timingPatched.length;t++)timingPatched[t]();
ov.remove();styleEl.remove();if(panel)panel.remove();if(app)app.remove();PD.documentElement.classList.remove('stlk-appon');
var pf=PD.getElementById('stlk-pxfont');if(pf)pf.remove();
eachIframeDoc(function(d){var s=d.getElementById('stlk-ifr-style');if(s)s.remove();});
}catch(e){}
if(P.__stLock===api)P.__stLock=null;
}
var beatIv=P.setInterval(function(){P.__stlkBeat={inst:INST,t:Date.now()};},1000);
P.__stlkBeat={inst:INST,t:Date.now()};
function watchdog(LS_LOG,LOG_MAX){
var W=window,D=document,WDV=2;
if(W.__stlkWd&&W.__stlkWd.v>=WDV)return;
if(W.__stlkWd)W.clearInterval(W.__stlkWd.id);
var bad=0;
function note(msg){
try{
var l=JSON.parse(W.localStorage.getItem(LS_LOG)||'[]'),d=new Date(),p=function(n){return(n<10?'0':'')+n;};
l.push(p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+' rescue '+msg);
while(l.length>LOG_MAX)l.shift();
W.localStorage.setItem(LS_LOG,JSON.stringify(l));
}catch(e){}
}
function back(w){
try{
var n=w.__stlkNative;if(!n)return;
w.requestAnimationFrame=n.r;w.cancelAnimationFrame=n.c;if(n.t)w.setTimeout=n.t;
var q=w.__stlkQ;
if(q&&q.length){var l=q.splice(0,q.length);for(var i=0;i<l.length;i++){try{var ww=l[i][2],nn=ww&&ww.__stlkNative;(nn?nn.r:l[i][1]).call(ww,l[i][3]);}catch(e){}}}
delete w.__stlkT;delete w.__stlkTOwner;delete w.__stlkQ;
}catch(e){}
}
var id=W.setInterval(function(){
try{
if(D.visibilityState!=='visible'){bad=0;return;}
var ovs=D.querySelectorAll('#stlk-ov'),api=W.__stLock,live=api&&api.inst,beat=W.__stlkBeat;
var fresh=!!(beat&&live&&beat.inst===live&&Date.now()-beat.t<4500);
var prob=[];
for(var i=0;i<ovs.length;i++){
var o=ovs[i],shown=o.classList.contains('on')||o.style.display==='block';
if(!shown)continue;
var mine=live&&o.getAttribute('data-inst')===live;
var why=!mine?'orphan':!fresh?'dead':(api.isLocked&&!api.isLocked())?'stuck':'';
if(why)prob.push([o,why]);
}
var leftover=W.__stlkT&&W.__stlkTOwner&&W.__stlkTOwner!==live;
var clsStuck=!fresh&&/\bstlk-(paused|appon)\b/.test(D.documentElement.className);
if(!prob.length&&!leftover&&!clsStuck){bad=0;return;}
if(++bad<2)return;
bad=0;
prob.forEach(function(x){
if(x[1]==='stuck'){x[0].classList.remove('on','go','back','fade');x[0].style.display='';}
else x[0].remove();
});
if(prob.some(function(x){return x[1]!=='stuck';})||leftover||clsStuck){
if(clsStuck){['stlk-app','stlk-panel'].forEach(function(n){var e=D.getElementById(n);if(e)e.remove();});}
back(W);
var fl=D.querySelectorAll('iframe');
for(var j=0;j<fl.length;j++){try{var cw=fl[j].contentWindow;if(cw&&cw.__stlkTOwner&&cw.__stlkTOwner!==live)back(cw);}catch(e){}}
D.documentElement.classList.remove('stlk-paused','stlk-appon');
var hd=D.querySelectorAll('.stlk-hid,.stlk-cv,.stlk-fx');for(var k=0;k<hd.length;k++){if(/stlk-fx/.test(hd[k].className))hd[k].remove();else hd[k].classList.remove('stlk-hid','stlk-cv');}
}
note(prob.map(function(x){return x[1];}).join(',')+(leftover?' leftover':'')+(clsStuck?' class':'')+'（鎖屏畫面卡住，已自動收掉）');
if(!live&&W.__stlkSrc){try{(new Function('('+W.__stlkSrc+')()'))();}catch(e){}}
}catch(e){}
},2000);
W.__stlkWd={v:WDV,id:id};
}
try{(new P.Function('return '+watchdog.toString()))()(LS_LOG,LOG_MAX);}catch(e){}
var api={ver:VER,inst:INST,log:log,lock:lock,unlock:unlock,openPanel:openPanel,openApp:function(){if(locked)unlock();openApp();},destroy:destroy,cfg:cfg,logs:function(){return logs.slice();},isLocked:function(){return locked;}};
if(EXT){api.ext=true;api.destroy=function(){log('keep','有別的鎖屏想接手');};}
P.__stLock=api;
if(EXT){extUi();extIv=P.setInterval(extGuard,1500);stOff.push(function(){P.clearInterval(extIv);extEls.forEach(function(x){x.remove();});});}
window.addEventListener('pagehide',destroy);
window.addEventListener('unload',destroy);
log('START','v'+VER+(EXT?'（擴充）':REVIVED?'（自動恢復，酒館助手按鈕要重新整理後才會回來）':'')+' | '+memStr());
var sbT=P.setTimeout(function(){
sbT=null;
if(!cfg.onStartBg||locked||PD.hasFocus())return;
sbT=P.setTimeout(function(){sbT=null;if(!locked&&!PD.hasFocus()&&cfg.onStartBg)lock('startbg');},1500);
},4000);
})();
}
