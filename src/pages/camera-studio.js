import {esc, shellPage} from '../ui.js';
const EFFECTS = Object.freeze({
 original: ['Original', 'none'],
 chrome: ['Chrome Contrast', 'contrast(1.18) saturate(.8)'],
 afterHours: ['After Hours', 'contrast(1.15) saturate(1.45) hue-rotate(-12deg)'],
 goldenHour: ['Golden Hour', 'sepia(.24) saturate(1.22)'],
 coolWave: ['Cool Wave', 'hue-rotate(18deg) saturate(1.15)'],
 noir: ['Black & White', 'grayscale(1) contrast(1.15)'],
 softSkin: ['Soft Skin · even light', 'brightness(1.07) contrast(.88) saturate(.92)'],
 matteFilm: ['Matte Film', 'contrast(.83) saturate(.72) sepia(.17)'],
 roseDust: ['Rose Dust', 'sepia(.2) hue-rotate(315deg) saturate(1.14)'],
 electricInk: ['Electric Ink', 'contrast(1.42) saturate(.62) hue-rotate(45deg)'],
 silverMist: ['Silver Mist', 'grayscale(.72) brightness(1.14) contrast(.86)'],
 copperPrint: ['Copper Print', 'sepia(.66) contrast(1.12) saturate(1.18)'],
 daylightPop: ['Daylight Pop', 'brightness(1.12) contrast(1.08) saturate(1.32)'],
 violetFlash: ['Violet Flash', 'hue-rotate(55deg) saturate(1.45) contrast(1.1)'],
 fadedSummer: ['Faded Summer', 'sepia(.35) brightness(1.15) contrast(.79)'],
 inkPaper: ['Ink on Paper', 'grayscale(1) brightness(1.12) contrast(1.55)'],
 graphiteWash: ['Graphite Wash', 'grayscale(1) contrast(.78) brightness(.92)'],
 silverNegative: ['Silver Negative', 'grayscale(1) invert(1) contrast(1.18)'],
 tidalGlass: ['Tidal Glass', 'sepia(.35) hue-rotate(130deg) saturate(.82) contrast(1.08)'],
 orchardSlide: ['Orchard Slide', 'hue-rotate(-24deg) saturate(1.24) brightness(1.05)'],
 amberNegative: ['Amber Negative', 'invert(1) grayscale(1) sepia(.76) contrast(1.23)'],
 windowBounce: ['Window Bounce', 'brightness(1.06) saturate(1.03)'],
 shadeLift: ['Shade Lift', 'contrast(.94) brightness(1.11) saturate(.98)'],
 studioNeutral: ['Studio Neutral', 'brightness(1.02) contrast(1.06) saturate(.85)'],
 warmReflector: ['Warm Reflector', 'sepia(.08) brightness(1.04) saturate(1.04)'],
});
const filterFor = mode => EFFECTS[mode]?.[1] || 'none';
const effectOptions = Object.entries(EFFECTS).map(([id, [label]]) =>
 `<option value="${id}">${esc(label)}</option>`
).join('');
export const MAX_RECORD_MS=30000;
export function renderCameraStudio(){
 return shellPage('PIKK Camera Studio',`<section class="card"><p class="kicker">Original PIKK effects · local camera studio</p><p>Nothing is recorded, uploaded or streamed automatically. You decide when to start your camera. Local video is silent and limited to 30 seconds.</p><div style="position:relative"><video id="pikkCameraPreview" muted playsinline autoplay style="width:100%;max-height:55vh;background:#111;border-radius:12px"></video><div id="pikkCameraOverlay" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:12px"></div></div><div class="row wrap"><button class="btn primary" id="pikkCameraStart">Start camera</button><button class="btn ghost" id="pikkCameraStop" disabled>Stop camera</button></div><label for="pikkCameraEffect">PIKK color effects</label><select id="pikkCameraEffect">${effectOptions}</select><label for="pikkCameraFrame">Original PIKK frames</label><select id="pikkCameraFrame"><option value="none">No frame</option><option value="chrome">Chrome rails</option><option value="neon">Night pulse</option><option value="film">Cinema bars</option></select><div class="row wrap"><button class="btn" id="pikkCameraCapture" disabled>Capture photo</button><button class="btn" id="pikkCameraRecord" disabled>Record video</button><button class="btn ghost" id="pikkCameraEndRecord" disabled>Finish video</button></div><p id="pikkCameraStatus" role="status">Camera off</p><canvas id="pikkCameraPhoto" hidden style="width:100%;border-radius:12px"></canvas><a id="pikkCameraSavePhoto" class="btn" hidden download="PIKK-photo.png">Save photo locally</a><video id="pikkCameraClip" hidden controls playsinline style="width:100%;border-radius:12px"></video><a id="pikkCameraSaveVideo" class="btn" hidden>Save video locally</a><p class="muted">Color effects and graphic frames are applied locally; no face tracking or background replacement. Hosted uploads and live streaming require separate integration.</p></section>`,{badge:'LOCAL CAMERA'});
}
function drawFrame(ctx,w,h,frame){
 ctx.save();ctx.filter='none';
 if(frame==='chrome'){ctx.strokeStyle='#c0c6cf';ctx.lineWidth=Math.max(4,w*.015);ctx.strokeRect(w*.025,h*.025,w*.95,h*.95);}
 if(frame==='neon'){ctx.strokeStyle='#ff3137';ctx.lineWidth=Math.max(4,w*.013);ctx.strokeRect(w*.018,h*.018,w*.964,h*.964);ctx.strokeStyle='#2f6bff';ctx.strokeRect(w*.035,h*.035,w*.93,h*.93);}
 if(frame==='film'){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h*.09);ctx.fillRect(0,h*.91,w,h*.09);}
 ctx.restore();
}
function drawCamera(ctx,video,mode,frame,w,h){
 ctx.filter=filterFor(mode);ctx.drawImage(video,0,0,w,h);drawFrame(ctx,w,h,frame);
}
export function bindCameraStudio(root){
 const q=id=>root.querySelector('#'+id);
 const v=q('pikkCameraPreview'),start=q('pikkCameraStart'),stop=q('pikkCameraStop'),capture=q('pikkCameraCapture'),effect=q('pikkCameraEffect'),status=q('pikkCameraStatus'),canvas=q('pikkCameraPhoto'),frame=q('pikkCameraFrame'),overlay=q('pikkCameraOverlay'),record=q('pikkCameraRecord'),endRecord=q('pikkCameraEndRecord'),clip=q('pikkCameraClip'),savePhoto=q('pikkCameraSavePhoto'),saveVideo=q('pikkCameraSaveVideo');
 if(!v||!start)return;let stream=null,epoch=0,recorder=null,renderFrame=0,recordTimer=0,recordStream=null,photoUrl=null,videoUrl=null,disposed=false;
 const recordCleanup=()=>{clearTimeout(recordTimer);cancelAnimationFrame(renderFrame);recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;};
 const finish=()=>{if(recorder?.state==='recording')recorder.stop();recordCleanup();endRecord.disabled=true;};
 const stopAll=()=>{epoch++;finish();stream?.getTracks().forEach(t=>t.stop());stream=null;v.srcObject=null;start.disabled=false;stop.disabled=true;capture.disabled=true;record.disabled=true;status.textContent='Camera off';};
 const revoke=url=>{if(url)URL.revokeObjectURL(url);};
 const leave=()=>{disposed=true;stopAll();revoke(photoUrl);revoke(videoUrl);window.removeEventListener('hashchange',leave);window.removeEventListener('pagehide',leave);};
 window.addEventListener('hashchange',leave,{once:true});window.addEventListener('pagehide',leave,{once:true});
 start.addEventListener('click',async()=>{const e=++epoch;start.disabled=true;status.textContent='Requesting camera permission…';try{if(!navigator.mediaDevices?.getUserMedia)throw Error('unavailable');const acquired=await navigator.mediaDevices.getUserMedia({video:true,audio:false});if(e!==epoch||!v.isConnected){acquired.getTracks().forEach(t=>t.stop());return;}stream=acquired;v.srcObject=stream;stop.disabled=false;capture.disabled=false;record.disabled=typeof MediaRecorder==='undefined'||typeof canvas.captureStream!=='function';status.textContent='Camera active · local only';}catch{if(e===epoch){start.disabled=false;status.textContent='Camera unavailable or permission denied.';}}});
 stop.addEventListener('click',stopAll);
 effect.addEventListener('change',()=>{v.style.filter=filterFor(effect.value);});
 frame.addEventListener('change',()=>{overlay.style.boxShadow=({chrome:'inset 0 0 0 5px #c0c6cf',neon:'inset 0 0 0 4px #ff3137,inset 0 0 0 9px #2f6bff',film:'inset 0 18px #000,inset 0 -18px #000'})[frame.value]||'none';});
 const size=()=>{const scale=Math.min(1,1280/v.videoWidth,720/v.videoHeight);return [Math.max(1,Math.round(v.videoWidth*scale)),Math.max(1,Math.round(v.videoHeight*scale))];};
 capture.addEventListener('click',()=>{if(!stream||!v.videoWidth)return;[canvas.width,canvas.height]=size();const ctx=canvas.getContext('2d');if(!ctx)return;drawCamera(ctx,v,effect.value,frame.value,canvas.width,canvas.height);canvas.hidden=false;canvas.toBlob(b=>{if(!b||disposed)return;revoke(photoUrl);photoUrl=URL.createObjectURL(b);savePhoto.href=photoUrl;savePhoto.hidden=false;},'image/png');status.textContent='Photo captured locally; not uploaded.';});
 record.addEventListener('click',()=>{if(!stream||!v.videoWidth||recorder)return;try{
 const target=document.createElement('canvas');[target.width,target.height]=size();const ctx=target.getContext('2d');if(!ctx)throw Error('no canvas');
 recordStream=target.captureStream(24);const chunks=[];let bytes=0,invalid=false;const r=new MediaRecorder(recordStream,{videoBitsPerSecond:1800000});recorder=r;
 const draw=()=>{if(r.state!=='recording')return;drawCamera(ctx,v,effect.value,frame.value,target.width,target.height);renderFrame=requestAnimationFrame(draw);};
 r.ondataavailable=e=>{if(!e.data.size||invalid)return;bytes+=e.data.size;if(bytes>12*1024*1024){invalid=true;chunks.length=0;finish();return;}chunks.push(e.data);};
 r.onerror=()=>{invalid=true;finish();if(!disposed)status.textContent='Recording unavailable.';};
 r.onstop=()=>{recordCleanup();recorder=null;record.disabled=!stream;endRecord.disabled=true;if(disposed||invalid||!chunks.length)return;const mime=r.mimeType||chunks[0].type||'video/webm';const blob=new Blob(chunks,{type:mime});revoke(videoUrl);videoUrl=URL.createObjectURL(blob);clip.src=videoUrl;clip.hidden=false;saveVideo.href=videoUrl;saveVideo.download='PIKK-video.'+(mime.includes('mp4')?'mp4':'webm');saveVideo.hidden=false;status.textContent='Video captured locally; not uploaded.';};
 r.start(500);record.disabled=true;endRecord.disabled=false;status.textContent='Recording silent video · max 30 seconds';draw();recordTimer=setTimeout(finish,MAX_RECORD_MS);
 }catch{recordCleanup();recorder=null;record.disabled=true;status.textContent='Video recording is not supported on this device.';}});
 endRecord.addEventListener('click',finish);
}
