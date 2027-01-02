'use strict';
const REPO='https://github.com/AniBrez/Bahubeejapala';
const FILES='https://raw.githubusercontent.com/AniBrez/Bahubeejapala/maps/';
const VERSION='2.1.0', BUILD=10;
let checkSerial=0;
function updates(){
 const link=`<a class="barrow" href="${REPO}/tree/maps">${icon('book')}<span>GitHub repository<small>AniBrez/Bahubeejapala Maps ↗</small></span></a>`;
 modal('App updates',`<div class="panel"><small>Installed on this device</small><h2>Bahubeejapala Maps ${VERSION}</h2><p id="updateStatus" aria-live="polite">Check GitHub for a newer signed Android package. Your study history stays on this device.</p><div id="updateAction"></div>${btn('Check for updates','checkVersion()','primary checkVersion')}</div>${link}<p class="muted">Android asks you to confirm installation. Choose Update to keep your study history. If Android rejects the signature, keep your current installation.</p>`)
}
async function checkVersion(){
 const ticket=++checkSerial,status=$('#updateStatus'),button=$('.checkVersion'),action=$('#updateAction');
 if(!status||button.disabled)return;
 button.disabled=true;status.textContent='Checking GitHub…';action.innerHTML='';
 const cancel=new AbortController(), timer=setTimeout(()=>cancel.abort(),11000);
 try{
  const result=await fetch(FILES+'version.json?t='+Date.now(),{cache:'no-store',credentials:'omit',signal:cancel.signal,referrerPolicy:'no-referrer'});
  if(!result.ok)throw Error('unavailable');
  const v=await result.json();
  if(ticket!==checkSerial||!status.isConnected)return;
  if(v.package!=='app.atlas.provinces'||!Number.isSafeInteger(v.versionCode)||v.versionCode<1||!/^\d+\.\d+\.\d+$/.test(v.versionName)||!/^[0-9a-f]{64}$/.test(v.sha256))throw Error('format');
  if(v.versionCode<=BUILD){status.textContent='You’re up to date. Installed version '+VERSION+'.';return}
  status.textContent='Version '+v.versionName+' is available. '+String(v.notes||'').slice(0,300);
  action.innerHTML=`<a class="primary" href="${REPO}/raw/refs/heads/maps/Bahubeejapala.apk">Download ${v.versionName} ↗</a><details><summary>SHA-256</summary><small class="digest">${v.sha256}</small></details>`;
 }catch(e){
  status.textContent='Couldn’t verify the latest version. Check your connection or open the repository to compare versions.';
  action.innerHTML=`<a href="${REPO}/blob/maps/version.json">View version on GitHub ↗</a>`
 }finally{clearTimeout(timer);button.disabled=false}
}
