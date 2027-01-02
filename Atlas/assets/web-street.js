'use strict';
// Optional website-restricted browser credential. No Android or server keys here.
const browserStreet=(()=>{
 const slot='maps.web.street.v1';
 const configured='';
 const origin=location.origin;
 const secure=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
 let value='';
 if(!window.Street&&secure)try{value=localStorage.getItem(slot)||''}catch{}
 return {
  origin,secure,
  ready:()=>secure&&!!(value||configured),
  builtIn:!!configured,
  storeKey(k){
   if(!secure)return false;
   try{if(k)localStorage.setItem(slot,k);else localStorage.removeItem(slot)}catch{return false}
   value=k;return true
  },
  url(query){
   if(!secure||!(value||configured))throw Error('Street View needs HTTPS and a website key.');
   return 'https://maps.googleapis.com/maps/api/streetview?size=640x480&return_error_code=true&'+query+'&key='+encodeURIComponent(value||configured)
  }
 }
})();
