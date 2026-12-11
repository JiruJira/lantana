const spaces = (() => {
 const catalog=desktop.catalog();
 const list=()=>Object.entries(catalog.spaces).map(([id,space])=>({id,...space})).sort((a,b)=>a.id.localeCompare(b.id));
 const colorOf=workspaceId=>catalog.spaces[workspaceId].color;
 const current=location.hash.slice(1)||catalog.last;
 const id=list().find(w=>w.id===current)?.id || '0';
 const name=()=>catalog.spaces[id].name;
 const viewportKey='lantana-view/'+id;
 function navigate(target) {
  catalog.last=target;desktop.storeCatalog(catalog);
  history.replaceState(null,'','#'+target);
  location.reload();
 }
 history.replaceState(null,'','#'+id);
 function draw() {
  const host=document.getElementById('spaceTabs');
  host.replaceChildren();
  for(const item of list()) {
   const btn=document.createElement('button');btn.type='button';btn.className='space-tab';btn.textContent=item.name;btn.style.setProperty('--space-color',colorOf(item.id));
   if(item.id===id)btn.setAttribute('aria-current','page');
   btn.onclick=()=>{if(item.id!==id)navigate(item.id)};
   host.append(btn);
  }
  host.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'});
  document.title=name()+' · Lantana';
 }
 const dialog=document.getElementById('spaceDialog'),input=document.getElementById('spaceName');
 let rename=false;
 function edit(existing) {
  rename=existing;document.getElementById('spaceTitle').textContent=existing?'Editar workspace':'Novo workspace';
  document.getElementById('spaceColor').value=existing?colorOf(id):'#688378';
  input.value=existing?name():'';input.setCustomValidity('');dialog.showModal();input.focus();input.select();
 }
 document.getElementById('addSpace').onclick=()=>edit(false);
 document.getElementById('renameSpace').onclick=()=>edit(true);
 document.getElementById('cancelSpace').onclick=()=>dialog.close();
 input.oninput=()=>input.setCustomValidity('');
 document.getElementById('spaceForm').onsubmit=e=>{
  e.preventDefault();const label=input.value.trim();
  if(!label || list().some(w=>(!rename||w.id!==id)&&w.name.localeCompare(label,'pt-BR',{sensitivity:'base'})===0)){
   input.setCustomValidity(label?'Já existe um workspace com esse nome.':'Digite um nome.');input.reportValidity();return;
  }
  const target=rename?id:Date.now()+'-'+crypto.randomUUID();
  catalog.spaces[target]={name:label,color:document.getElementById('spaceColor').value};desktop.storeCatalog(catalog);dialog.close();
  if(rename)draw();else navigate(target);
 };
 draw();
 return {name,viewportKey,load:desktop.load};
})();


(() => {
'use strict';
/*                                  Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright (C) 2013-present   SheetJS LLC

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
 */
/* cfb.js (C) 2013-present SheetJS -- http://sheetjs.com */
var Base64_map="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";function Base64_encode(e){var r="";var t=0,i=0,n=0,a=0,f=0,s=0,l=0;for(var h=0;h<e.length;){t=e.charCodeAt(h++);a=t>>2;i=e.charCodeAt(h++);f=(t&3)<<4|i>>4;n=e.charCodeAt(h++);s=(i&15)<<2|n>>6;l=n&63;if(isNaN(i))s=l=64;else if(isNaN(n))l=64;r+=Base64_map.charAt(a)+Base64_map.charAt(f)+Base64_map.charAt(s)+Base64_map.charAt(l)}return r}function Base64_decode(e){var r="";var t=0,i=0,n=0,a=0,f=0,s=0,l=0;e=e.replace(/[^\w\+\/\=]/g,"");for(var h=0;h<e.length;){a=Base64_map.indexOf(e.charAt(h++));f=Base64_map.indexOf(e.charAt(h++));t=a<<2|f>>4;r+=String.fromCharCode(t);s=Base64_map.indexOf(e.charAt(h++));i=(f&15)<<4|s>>2;if(s!==64)r+=String.fromCharCode(i);l=Base64_map.indexOf(e.charAt(h++));n=(s&3)<<6|l;if(l!==64)r+=String.fromCharCode(n)}return r}var has_buf=function(){return typeof Buffer!=="undefined"&&typeof process!=="undefined"&&typeof process.versions!=="undefined"&&!!process.versions.node}();var Buffer_from=function(){if(typeof Buffer!=="undefined"){var e=!Buffer.from;if(!e)try{Buffer.from("foo","utf8")}catch(r){e=true}return e?function(e,r){return r?new Buffer(e,r):new Buffer(e)}:Buffer.from.bind(Buffer)}return function(){}}();function new_raw_buf(e){if(has_buf){if(Buffer.alloc)return Buffer.alloc(e);var r=new Buffer(e);r.fill(0);return r}return typeof Uint8Array!="undefined"?new Uint8Array(e):new Array(e)}function new_unsafe_buf(e){if(has_buf)return Buffer.allocUnsafe?Buffer.allocUnsafe(e):new Buffer(e);return typeof Uint8Array!="undefined"?new Uint8Array(e):new Array(e)}var s2a=function e(r){if(has_buf)return Buffer_from(r,"binary");return r.split("").map(function(e){return e.charCodeAt(0)&255})};var chr0=/\u0000/g,chr1=/[\u0001-\u0006]/g;var __toBuffer=function(e){var r=[];for(var t=0;t<e[0].length;++t){r.push.apply(r,e[0][t])}return r};var ___toBuffer=__toBuffer;var __utf16le=function(e,r,t){var i=[];for(var n=r;n<t;n+=2)i.push(String.fromCharCode(__readUInt16LE(e,n)));return i.join("").replace(chr0,"")};var ___utf16le=__utf16le;var __hexlify=function(e,r,t){var i=[];for(var n=r;n<r+t;++n)i.push(("0"+e[n].toString(16)).slice(-2));return i.join("")};var ___hexlify=__hexlify;var __bconcat=function(e){if(Array.isArray(e[0]))return[].concat.apply([],e);var r=0,t=0;for(t=0;t<e.length;++t)r+=e[t].length;var i=new Uint8Array(r);for(t=0,r=0;t<e.length;r+=e[t].length,++t)i.set(e[t],r);return i};var bconcat=__bconcat;if(has_buf){__utf16le=function(e,r,t){if(!Buffer.isBuffer(e))return ___utf16le(e,r,t);return e.toString("utf16le",r,t).replace(chr0,"")};__hexlify=function(e,r,t){return Buffer.isBuffer(e)?e.toString("hex",r,r+t):___hexlify(e,r,t)};__toBuffer=function(e){return e[0].length>0&&Buffer.isBuffer(e[0][0])?Buffer.concat(e[0]):___toBuffer(e)};s2a=function(e){return Buffer_from(e,"binary")};bconcat=function(e){return Buffer.isBuffer(e[0])?Buffer.concat(e):__bconcat(e)}}var __readUInt8=function(e,r){return e[r]};var __readUInt16LE=function(e,r){return e[r+1]*(1<<8)+e[r]};var __readInt16LE=function(e,r){var t=e[r+1]*(1<<8)+e[r];return t<32768?t:(65535-t+1)*-1};var __readUInt32LE=function(e,r){return e[r+3]*(1<<24)+(e[r+2]<<16)+(e[r+1]<<8)+e[r]};var __readInt32LE=function(e,r){return(e[r+3]<<24)+(e[r+2]<<16)+(e[r+1]<<8)+e[r]};function ReadShift(e,r){var t,i,n=0;switch(e){case 1:t=__readUInt8(this,this.l);break;case 2:t=(r!=="i"?__readUInt16LE:__readInt16LE)(this,this.l);break;case 4:t=__readInt32LE(this,this.l);break;case 16:n=2;i=__hexlify(this,this.l,e);}this.l+=e;if(n===0)return t;return i}var __writeUInt32LE=function(e,r,t){e[t]=r&255;e[t+1]=r>>>8&255;e[t+2]=r>>>16&255;e[t+3]=r>>>24&255};var __writeInt32LE=function(e,r,t){e[t]=r&255;e[t+1]=r>>8&255;e[t+2]=r>>16&255;e[t+3]=r>>24&255};function WriteShift(e,r,t){var i=0,n=0;switch(t){case"hex":for(;n<e;++n){this[this.l++]=parseInt(r.slice(2*n,2*n+2),16)||0}return this;case"utf16le":var a=this.l+e;for(n=0;n<Math.min(r.length,e);++n){var f=r.charCodeAt(n);this[this.l++]=f&255;this[this.l++]=f>>8}while(this.l<a)this[this.l++]=0;return this;}switch(e){case 1:i=1;this[this.l]=r&255;break;case 2:i=2;this[this.l]=r&255;r>>>=8;this[this.l+1]=r&255;break;case 4:i=4;__writeUInt32LE(this,r,this.l);break;case-4:i=4;__writeInt32LE(this,r,this.l);break;}this.l+=i;return this}function CheckField(e,r){var t=__hexlify(this,this.l,e.length>>1);if(t!==e)throw new Error(r+"Expected "+e+" saw "+t);this.l+=e.length>>1}function prep_blob(e,r){e.l=r;e.read_shift=ReadShift;e.chk=CheckField;e.write_shift=WriteShift}function new_buf(e){var r=new_raw_buf(e);prep_blob(r,0);return r}var CRC32=function(){var e={};e.version="1.2.1";function r(){var e=0,r=new Array(256);for(var t=0;t!=256;++t){e=t;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;e=e&1?-306674912^e>>>1:e>>>1;r[t]=e}return typeof Int32Array!=="undefined"?new Int32Array(r):r}var t=r();function i(e){var r=0,t=0,i=0,n=typeof Int32Array!=="undefined"?new Int32Array(4096):new Array(4096);for(i=0;i!=256;++i)n[i]=e[i];for(i=0;i!=256;++i){t=e[i];for(r=256+i;r<4096;r+=256)t=n[r]=t>>>8^e[t&255]}var a=[];for(i=1;i!=16;++i)a[i-1]=typeof Int32Array!=="undefined"?n.subarray(i*256,i*256+256):n.slice(i*256,i*256+256);return a}var n=i(t);var a=n[0],f=n[1],s=n[2],l=n[3],h=n[4];var o=n[5],u=n[6],c=n[7],v=n[8],_=n[9];var d=n[10],w=n[11],p=n[12],g=n[13],b=n[14];function F(e,r){var i=r^-1;for(var n=0,a=e.length;n<a;)i=i>>>8^t[(i^e.charCodeAt(n++))&255];return~i}function y(e,r){var i=r^-1,n=e.length-15,F=0;for(;F<n;)i=b[e[F++]^i&255]^g[e[F++]^i>>8&255]^p[e[F++]^i>>16&255]^w[e[F++]^i>>>24]^d[e[F++]]^_[e[F++]]^v[e[F++]]^c[e[F++]]^u[e[F++]]^o[e[F++]]^h[e[F++]]^l[e[F++]]^s[e[F++]]^f[e[F++]]^a[e[F++]]^t[e[F++]];n+=15;while(F<n)i=i>>>8^t[(i^e[F++])&255];return~i}function m(e,r){var i=r^-1;for(var n=0,a=e.length,f=0,s=0;n<a;){f=e.charCodeAt(n++);if(f<128){i=i>>>8^t[(i^f)&255]}else if(f<2048){i=i>>>8^t[(i^(192|f>>6&31))&255];i=i>>>8^t[(i^(128|f&63))&255]}else if(f>=55296&&f<57344){f=(f&1023)+64;s=e.charCodeAt(n++)&1023;i=i>>>8^t[(i^(240|f>>8&7))&255];i=i>>>8^t[(i^(128|f>>2&63))&255];i=i>>>8^t[(i^(128|s>>6&15|(f&3)<<4))&255];i=i>>>8^t[(i^(128|s&63))&255]}else{i=i>>>8^t[(i^(224|f>>12&15))&255];i=i>>>8^t[(i^(128|f>>6&63))&255];i=i>>>8^t[(i^(128|f&63))&255]}}return~i}e.table=t;e.bstr=F;e.buf=y;e.str=m;return e}();var CFB=function r(){var e={};e.version="1.2.2";function r(e,r){var t=e.split("/"),i=r.split("/");for(var n=0,a=0,f=Math.min(t.length,i.length);n<f;++n){if(a=t[n].length-i[n].length)return a;if(t[n]!=i[n])return t[n]<i[n]?-1:1}return t.length-i.length}function t(e){if(e.charAt(e.length-1)=="/")return e.slice(0,-1).indexOf("/")===-1?e:t(e.slice(0,-1));var r=e.lastIndexOf("/");return r===-1?e:e.slice(0,r+1)}function i(e){if(e.charAt(e.length-1)=="/")return i(e.slice(0,-1));var r=e.lastIndexOf("/");return r===-1?e:e.slice(r+1)}function n(e,r){if(typeof r==="string")r=new Date(r);var t=r.getHours();t=t<<6|r.getMinutes();t=t<<5|r.getSeconds()>>>1;e.write_shift(2,t);var i=r.getFullYear()-1980;i=i<<4|r.getMonth()+1;i=i<<5|r.getDate();e.write_shift(2,i)}function a(e){var r=e.read_shift(2)&65535;var t=e.read_shift(2)&65535;var i=new Date;var n=t&31;t>>>=5;var a=t&15;t>>>=4;i.setMilliseconds(0);i.setFullYear(t+1980);i.setMonth(a-1);i.setDate(n);var f=r&31;r>>>=5;var s=r&63;r>>>=6;i.setHours(r);i.setMinutes(s);i.setSeconds(f<<1);return i}function f(e){prep_blob(e,0);var r={};var t=0;while(e.l<=e.length-4){var i=e.read_shift(2);var n=e.read_shift(2),a=e.l+n;var f={};switch(i){case 21589:{t=e.read_shift(1);if(t&1)f.mtime=e.read_shift(4);if(n>5){if(t&2)f.atime=e.read_shift(4);if(t&4)f.ctime=e.read_shift(4)}if(f.mtime)f.mt=new Date(f.mtime*1e3)}break;}e.l=a;r[i]=f}return r}var s;function l(){return s||(s=require("fs"))}function h(e,r){if(e[0]==80&&e[1]==75)return ye(e,r);if((e[0]|32)==109&&(e[1]|32)==105)return ke(e,r);if(e.length<512)throw new Error("CFB file size "+e.length+" < 512");var t=3;var i=512;var n=0;var a=0;var f=0;var s=0;var l=0;var h=[];var _=e.slice(0,512);prep_blob(_,0);var w=o(_);t=w[0];switch(t){case 3:i=512;break;case 4:i=4096;break;case 0:if(w[1]==0)return ye(e,r);default:throw new Error("Major Version: Expected 3 or 4 saw "+t);}if(i!==512){_=e.slice(0,i);prep_blob(_,28)}var b=e.slice(0,i);u(_,t);var F=_.read_shift(4,"i");if(t===3&&F!==0)throw new Error("# Directory Sectors: Expected 0 saw "+F);_.l+=4;f=_.read_shift(4,"i");_.l+=4;_.chk("00100000","Mini Stream Cutoff Size: ");s=_.read_shift(4,"i");n=_.read_shift(4,"i");l=_.read_shift(4,"i");a=_.read_shift(4,"i");for(var y=-1,m=0;m<109;++m){y=_.read_shift(4,"i");if(y<0)break;h[m]=y}var x=c(e,i);d(l,a,x,i,h);var I=p(x,f,h,i);I[f].name="!Directory";if(n>0&&s!==E)I[s].name="!MiniFAT";I[h[0]].name="!FAT";I.fat_addrs=h;I.ssz=i;var C={},A=[],B=[],S=[];g(f,I,x,A,n,C,B,s);v(B,S,A);A.shift();var k={FileIndex:B,FullPaths:S};if(r&&r.raw)k.raw={header:b,sectors:x};return k}function o(e){if(e[e.l]==80&&e[e.l+1]==75)return[0,0];e.chk(S,"Header Signature: ");e.l+=16;var r=e.read_shift(2,"u");return[e.read_shift(2,"u"),r]}function u(e,r){var t=9;e.l+=2;switch(t=e.read_shift(2)){case 9:if(r!=3)throw new Error("Sector Shift: Expected 9 saw "+t);break;case 12:if(r!=4)throw new Error("Sector Shift: Expected 12 saw "+t);break;default:throw new Error("Sector Shift: Expected 9 or 12 saw "+t);}e.chk("0600","Mini Sector Shift: ");e.chk("000000000000","Reserved: ")}function c(e,r){var t=Math.ceil(e.length/r)-1;var i=[];for(var n=1;n<t;++n)i[n-1]=e.slice(n*r,(n+1)*r);i[t-1]=e.slice(t*r);return i}function v(e,r,t){var i=0,n=0,a=0,f=0,s=0,l=t.length;var h=[],o=[];for(;i<l;++i){h[i]=o[i]=i;r[i]=t[i]}for(;s<o.length;++s){i=o[s];n=e[i].L;a=e[i].R;f=e[i].C;if(h[i]===i){if(n!==-1&&h[n]!==n)h[i]=h[n];if(a!==-1&&h[a]!==a)h[i]=h[a]}if(f!==-1)h[f]=i;if(n!==-1&&i!=h[i]){h[n]=h[i];if(o.lastIndexOf(n)<s)o.push(n)}if(a!==-1&&i!=h[i]){h[a]=h[i];if(o.lastIndexOf(a)<s)o.push(a)}}for(i=1;i<l;++i)if(h[i]===i){if(a!==-1&&h[a]!==a)h[i]=h[a];else if(n!==-1&&h[n]!==n)h[i]=h[n]}for(i=1;i<l;++i){if(e[i].type===0)continue;s=i;if(s!=h[s])do{s=h[s];r[i]=r[s]+"/"+r[i]}while(s!==0&&-1!==h[s]&&s!=h[s]);h[i]=-1}r[0]+="/";for(i=1;i<l;++i){if(e[i].type!==2)r[i]+="/"}}function _(e,r,t){var i=e.start,n=e.size;var a=[];var f=i;while(t&&n>0&&f>=0){a.push(r.slice(f*B,f*B+B));n-=B;f=__readInt32LE(t,f*4)}if(a.length===0)return new_buf(0);return bconcat(a).slice(0,e.size)}function d(e,r,t,i,n){var a=E;if(e===E){if(r!==0)throw new Error("DIFAT chain shorter than expected")}else if(e!==-1){var f=t[e],s=(i>>>2)-1;if(!f)return;for(var l=0;l<s;++l){if((a=__readInt32LE(f,l*4))===E)break;n.push(a)}if(r>=1)d(__readInt32LE(f,i-4),r-1,t,i,n)}}function w(e,r,t,i,n){var a=[],f=[];if(!n)n=[];var s=i-1,l=0,h=0;for(l=r;l>=0;){n[l]=true;a[a.length]=l;f.push(e[l]);var o=t[Math.floor(l*4/i)];h=l*4&s;if(i<4+h)throw new Error("FAT boundary crossed: "+l+" 4 "+i);if(!e[o])break;l=__readInt32LE(e[o],h)}return{nodes:a,data:__toBuffer([f])}}function p(e,r,t,i){var n=e.length,a=[];var f=[],s=[],l=[];var h=i-1,o=0,u=0,c=0,v=0;for(o=0;o<n;++o){s=[];c=o+r;if(c>=n)c-=n;if(f[c])continue;l=[];var _=[];for(u=c;u>=0;){_[u]=true;f[u]=true;s[s.length]=u;l.push(e[u]);var d=t[Math.floor(u*4/i)];v=u*4&h;if(i<4+v)throw new Error("FAT boundary crossed: "+u+" 4 "+i);if(!e[d])break;u=__readInt32LE(e[d],v);if(_[u])break}a[c]={nodes:s,data:__toBuffer([l])}}return a}function g(e,r,t,i,n,a,f,s){var l=0,h=i.length?2:0;var o=r[e].data;var u=0,c=0,v;for(;u<o.length;u+=128){var d=o.slice(u,u+128);prep_blob(d,64);c=d.read_shift(2);v=__utf16le(d,0,c-h);i.push(v);var p={name:v,type:d.read_shift(1),color:d.read_shift(1),L:d.read_shift(4,"i"),R:d.read_shift(4,"i"),C:d.read_shift(4,"i"),clsid:d.read_shift(16),state:d.read_shift(4,"i"),start:0,size:0};var g=d.read_shift(2)+d.read_shift(2)+d.read_shift(2)+d.read_shift(2);if(g!==0)p.ct=b(d,d.l-8);var F=d.read_shift(2)+d.read_shift(2)+d.read_shift(2)+d.read_shift(2);if(F!==0)p.mt=b(d,d.l-8);p.start=d.read_shift(4,"i");p.size=d.read_shift(4,"i");if(p.size<0&&p.start<0){p.size=p.type=0;p.start=E;p.name=""}if(p.type===5){l=p.start;if(n>0&&l!==E)r[l].name="!StreamData"}else if(p.size>=4096){p.storage="fat";if(r[p.start]===undefined)r[p.start]=w(t,p.start,r.fat_addrs,r.ssz);r[p.start].name=p.name;p.content=r[p.start].data.slice(0,p.size)}else{p.storage="minifat";if(p.size<0)p.size=0;else if(l!==E&&p.start!==E&&r[l]){p.content=_(p,r[l].data,(r[s]||{}).data)}}if(p.content)prep_blob(p.content,0);a[v]=p;f.push(p)}}function b(e,r){return new Date((__readUInt32LE(e,r+4)/1e7*Math.pow(2,32)+__readUInt32LE(e,r)/1e7-11644473600)*1e3)}function F(e,r){l();return h(s.readFileSync(e),r)}function y(e,r){var t=r&&r.type;if(!t){if(has_buf&&Buffer.isBuffer(e))t="buffer"}switch(t||"base64"){case"file":return F(e,r);case"base64":return h(s2a(Base64_decode(e)),r);case"binary":return h(s2a(e),r);}return h(e,r)}function m(e,r){var t=r||{},i=t.root||"Root Entry";if(!e.FullPaths)e.FullPaths=[];if(!e.FileIndex)e.FileIndex=[];if(e.FullPaths.length!==e.FileIndex.length)throw new Error("inconsistent CFB structure");if(e.FullPaths.length===0){e.FullPaths[0]=i+"/";e.FileIndex[0]={name:i,type:5}}if(t.CLSID)e.FileIndex[0].clsid=t.CLSID;x(e)}function x(e){var r="Sh33tJ5";if(CFB.find(e,"/"+r))return;var t=new_buf(4);t[0]=55;t[1]=t[3]=50;t[2]=54;e.FileIndex.push({name:r,type:2,content:t,size:4,L:69,R:69,C:69});e.FullPaths.push(e.FullPaths[0]+r);I(e)}function I(e,n){m(e);var a=false,f=false;for(var s=e.FullPaths.length-1;s>=0;--s){var l=e.FileIndex[s];switch(l.type){case 0:if(f)a=true;else{e.FileIndex.pop();e.FullPaths.pop()}break;case 1:;case 2:;case 5:f=true;if(isNaN(l.R*l.L*l.C))a=true;if(l.R>-1&&l.L>-1&&l.R==l.L)a=true;break;default:a=true;break;}}if(!a&&!n)return;var h=new Date(1987,1,19),o=0;var u=Object.create?Object.create(null):{};var c=[];for(s=0;s<e.FullPaths.length;++s){u[e.FullPaths[s]]=true;if(e.FileIndex[s].type===0)continue;c.push([e.FullPaths[s],e.FileIndex[s]])}for(s=0;s<c.length;++s){var v=t(c[s][0]);f=u[v];while(!f){while(t(v)&&!u[t(v)])v=t(v);c.push([v,{name:i(v).replace("/",""),type:1,clsid:U,ct:h,mt:h,content:null}]);u[v]=true;v=t(c[s][0]);f=u[v]}}c.sort(function(e,t){return r(e[0],t[0])});e.FullPaths=[];e.FileIndex=[];for(s=0;s<c.length;++s){e.FullPaths[s]=c[s][0];e.FileIndex[s]=c[s][1]}for(s=0;s<c.length;++s){var _=e.FileIndex[s];var d=e.FullPaths[s];_.name=i(d).replace("/","");_.L=_.R=_.C=-(_.color=1);_.size=_.content?_.content.length:0;_.start=0;_.clsid=_.clsid||U;if(s===0){_.C=c.length>1?1:-1;_.size=0;_.type=5}else if(d.slice(-1)=="/"){for(o=s+1;o<c.length;++o)if(t(e.FullPaths[o])==d)break;_.C=o>=c.length?-1:o;for(o=s+1;o<c.length;++o)if(t(e.FullPaths[o])==t(d))break;_.R=o>=c.length?-1:o;_.type=1}else{if(t(e.FullPaths[s+1]||"")==t(d))_.R=s+1;_.type=2}}}function C(e,r){var t=r||{};if(t.fileType=="mad")return Ue(e,t);I(e);switch(t.fileType){case"zip":return xe(e,t);}var i=function(e){var r=0,t=0;for(var i=0;i<e.FileIndex.length;++i){var n=e.FileIndex[i];if(!n.content)continue;var a=n.content.length;if(a>0){if(a<4096)r+=a+63>>6;else t+=a+511>>9}}var f=e.FullPaths.length+3>>2;var s=r+7>>3;var l=r+127>>7;var h=s+t+f+l;var o=h+127>>7;var u=o<=109?0:Math.ceil((o-109)/127);while(h+o+u+127>>7>o)u=++o<=109?0:Math.ceil((o-109)/127);var c=[1,u,o,l,f,t,r,0];e.FileIndex[0].size=r<<6;c[7]=(e.FileIndex[0].start=c[0]+c[1]+c[2]+c[3]+c[4]+c[5])+(c[6]+7>>3);return c}(e);var n=new_buf(i[7]<<9);var a=0,f=0;{for(a=0;a<8;++a)n.write_shift(1,k[a]);for(a=0;a<8;++a)n.write_shift(2,0);n.write_shift(2,62);n.write_shift(2,3);n.write_shift(2,65534);n.write_shift(2,9);n.write_shift(2,6);for(a=0;a<3;++a)n.write_shift(2,0);n.write_shift(4,0);n.write_shift(4,i[2]);n.write_shift(4,i[0]+i[1]+i[2]+i[3]-1);n.write_shift(4,0);n.write_shift(4,1<<12);n.write_shift(4,i[3]?i[0]+i[1]+i[2]-1:E);n.write_shift(4,i[3]);n.write_shift(-4,i[1]?i[0]-1:E);n.write_shift(4,i[1]);for(a=0;a<109;++a)n.write_shift(-4,a<i[2]?i[1]+a:-1)}if(i[1]){for(f=0;f<i[1];++f){for(;a<236+f*127;++a)n.write_shift(-4,a<i[2]?i[1]+a:-1);n.write_shift(-4,f===i[1]-1?E:f+1)}}var s=function(e){for(f+=e;a<f-1;++a)n.write_shift(-4,a+1);if(e){++a;n.write_shift(-4,E)}};f=a=0;for(f+=i[1];a<f;++a)n.write_shift(-4,R.DIFSECT);for(f+=i[2];a<f;++a)n.write_shift(-4,R.FATSECT);s(i[3]);s(i[4]);var l=0,h=0;var o=e.FileIndex[0];for(;l<e.FileIndex.length;++l){o=e.FileIndex[l];if(!o.content)continue;h=o.content.length;if(h<4096)continue;o.start=f;s(h+511>>9)}s(i[6]+7>>3);while(n.l&511)n.write_shift(-4,R.ENDOFCHAIN);f=a=0;for(l=0;l<e.FileIndex.length;++l){o=e.FileIndex[l];if(!o.content)continue;h=o.content.length;if(!h||h>=4096)continue;o.start=f;s(h+63>>6)}while(n.l&511)n.write_shift(-4,R.ENDOFCHAIN);for(a=0;a<i[4]<<2;++a){var u=e.FullPaths[a];if(!u||u.length===0){for(l=0;l<17;++l)n.write_shift(4,0);for(l=0;l<3;++l)n.write_shift(4,-1);for(l=0;l<12;++l)n.write_shift(4,0);continue}o=e.FileIndex[a];if(a===0)o.start=o.size?o.start-1:E;var c=a===0&&t.root||o.name;if(c.length>32){console.error("Name "+c+" will be truncated to "+c.slice(0,32));c=c.slice(0,32)}h=2*(c.length+1);n.write_shift(64,c,"utf16le");n.write_shift(2,h);n.write_shift(1,o.type);n.write_shift(1,o.color);n.write_shift(-4,o.L);n.write_shift(-4,o.R);n.write_shift(-4,o.C);if(!o.clsid)for(l=0;l<4;++l)n.write_shift(4,0);else n.write_shift(16,o.clsid,"hex");n.write_shift(4,o.state||0);n.write_shift(4,0);n.write_shift(4,0);n.write_shift(4,0);n.write_shift(4,0);n.write_shift(4,o.start);n.write_shift(4,o.size);n.write_shift(4,0)}for(a=1;a<e.FileIndex.length;++a){o=e.FileIndex[a];if(o.size>=4096){n.l=o.start+1<<9;if(has_buf&&Buffer.isBuffer(o.content)){o.content.copy(n,n.l,0,o.size);n.l+=o.size+511&-512}else{for(l=0;l<o.size;++l)n.write_shift(1,o.content[l]);for(;l&511;++l)n.write_shift(1,0)}}}for(a=1;a<e.FileIndex.length;++a){o=e.FileIndex[a];if(o.size>0&&o.size<4096){if(has_buf&&Buffer.isBuffer(o.content)){o.content.copy(n,n.l,0,o.size);n.l+=o.size+63&-64}else{for(l=0;l<o.size;++l)n.write_shift(1,o.content[l]);for(;l&63;++l)n.write_shift(1,0)}}}if(has_buf){n.l=n.length}else{while(n.l<n.length)n.write_shift(1,0)}return n}function A(e,r){var t=e.FullPaths.map(function(e){return e.toUpperCase()});var i=t.map(function(e){var r=e.split("/");return r[r.length-(e.slice(-1)=="/"?2:1)]});var n=false;if(r.charCodeAt(0)===47){n=true;r=t[0].slice(0,-1)+r}else n=r.indexOf("/")!==-1;var a=r.toUpperCase();var f=n===true?t.indexOf(a):i.indexOf(a);if(f!==-1)return e.FileIndex[f];var s=!a.match(chr1);a=a.replace(chr0,"");if(s)a=a.replace(chr1,"!");for(f=0;f<t.length;++f){if((s?t[f].replace(chr1,"!"):t[f]).replace(chr0,"")==a)return e.FileIndex[f];if((s?i[f].replace(chr1,"!"):i[f]).replace(chr0,"")==a)return e.FileIndex[f]}return null}var B=64;var E=-2;var S="d0cf11e0a1b11ae1";var k=[208,207,17,224,161,177,26,225];var U="00000000000000000000000000000000";var R={MAXREGSECT:-6,DIFSECT:-4,FATSECT:-3,ENDOFCHAIN:E,FREESECT:-1,HEADER_SIGNATURE:S,HEADER_MINOR_VERSION:"3e00",MAXREGSID:-6,NOSTREAM:-1,HEADER_CLSID:U,EntryTypes:["unknown","storage","stream","lockbytes","property","root"]};function z(e,r,t){l();var i=C(e,t);s.writeFileSync(r,i)}function L(e){var r=new Array(e.length);for(var t=0;t<e.length;++t)r[t]=String.fromCharCode(e[t]);return r.join("")}function P(e,r){var t=C(e,r);switch(r&&r.type||"buffer"){case"file":l();s.writeFileSync(r.filename,t);return t;case"binary":return typeof t=="string"?t:L(t);case"base64":return Base64_encode(typeof t=="string"?t:L(t));case"buffer":if(has_buf)return Buffer.isBuffer(t)?t:Buffer_from(t);case"array":return typeof t=="string"?s2a(t):t;}return t}var D;function M(e){try{var r=e.InflateRaw;var t=new r;t._processChunk(new Uint8Array([3,0]),t._finishFlushFlag);if(t.bytesRead)D=e;else throw new Error("zlib does not expose bytesRead")}catch(i){console.error("cannot use native zlib: "+(i.message||i))}}function O(e,r){if(!D)return be(e,r);var t=D.InflateRaw;var i=new t;var n=i._processChunk(e.slice(e.l),i._finishFlushFlag);e.l+=i.bytesRead;return n}function T(e){return D?D.deflateRawSync(e):ue(e)}var N=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];var j=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];var H=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];function $(e){var r=(e<<1|e<<11)&139536|(e<<5|e<<15)&558144;return(r>>16|r>>8|r)&255}var J=typeof Uint8Array!=="undefined";var q=J?new Uint8Array(1<<8):[];for(var G=0;G<1<<8;++G)q[G]=$(G);function V(e,r){var t=q[e&255];if(r<=8)return t>>>8-r;t=t<<8|q[e>>8&255];if(r<=16)return t>>>16-r;t=t<<8|q[e>>16&255];return t>>>24-r}function X(e,r){var t=r&7,i=r>>>3;return(e[i]|(t<=6?0:e[i+1]<<8))>>>t&3}function W(e,r){var t=r&7,i=r>>>3;return(e[i]|(t<=5?0:e[i+1]<<8))>>>t&7}function Y(e,r){var t=r&7,i=r>>>3;return(e[i]|(t<=4?0:e[i+1]<<8))>>>t&15}function Z(e,r){var t=r&7,i=r>>>3;return(e[i]|(t<=3?0:e[i+1]<<8))>>>t&31}function K(e,r){var t=r&7,i=r>>>3;return(e[i]|(t<=1?0:e[i+1]<<8))>>>t&127}function Q(e,r,t){var i=r&7,n=r>>>3,a=(1<<t)-1;var f=e[n]>>>i;if(t<8-i)return f&a;f|=e[n+1]<<8-i;if(t<16-i)return f&a;f|=e[n+2]<<16-i;if(t<24-i)return f&a;f|=e[n+3]<<24-i;return f&a}function ee(e,r,t){var i=r&7,n=r>>>3;if(i<=5)e[n]|=(t&7)<<i;else{e[n]|=t<<i&255;e[n+1]=(t&7)>>8-i}return r+3}function re(e,r,t){var i=r&7,n=r>>>3;t=(t&1)<<i;e[n]|=t;return r+1}function te(e,r,t){var i=r&7,n=r>>>3;t<<=i;e[n]|=t&255;t>>>=8;e[n+1]=t;return r+8}function ie(e,r,t){var i=r&7,n=r>>>3;t<<=i;e[n]|=t&255;t>>>=8;e[n+1]=t&255;e[n+2]=t>>>8;return r+16}function ne(e,r){var t=e.length,i=2*t>r?2*t:r+5,n=0;if(t>=r)return e;if(has_buf){var a=new_unsafe_buf(i);if(e.copy)e.copy(a);else for(;n<e.length;++n)a[n]=e[n];return a}else if(J){var f=new Uint8Array(i);if(f.set)f.set(e);else for(;n<t;++n)f[n]=e[n];return f}e.length=i;return e}function ae(e){var r=new Array(e);for(var t=0;t<e;++t)r[t]=0;return r}function fe(e,r,t){var i=1,n=0,a=0,f=0,s=0,l=e.length;var h=J?new Uint16Array(32):ae(32);for(a=0;a<32;++a)h[a]=0;for(a=l;a<t;++a)e[a]=0;l=e.length;var o=J?new Uint16Array(l):ae(l);for(a=0;a<l;++a){h[n=e[a]]++;if(i<n)i=n;o[a]=0}h[0]=0;for(a=1;a<=i;++a)h[a+16]=s=s+h[a-1]<<1;for(a=0;a<l;++a){s=e[a];if(s!=0)o[a]=h[s+16]++}var u=0;for(a=0;a<l;++a){u=e[a];if(u!=0){s=V(o[a],i)>>i-u;for(f=(1<<i+4-u)-1;f>=0;--f)r[s|f<<u]=u&15|a<<4}}return i}var se=J?new Uint16Array(512):ae(512);var le=J?new Uint16Array(32):ae(32);if(!J){for(var he=0;he<512;++he)se[he]=0;for(he=0;he<32;++he)le[he]=0}(function(){var e=[];var r=0;for(;r<32;r++)e.push(5);fe(e,le,32);var t=[];r=0;for(;r<=143;r++)t.push(8);for(;r<=255;r++)t.push(9);for(;r<=279;r++)t.push(7);for(;r<=287;r++)t.push(8);fe(t,se,288)})();var oe=function Me(){var e=J?new Uint8Array(32768):[];var r=0,t=0;for(;r<H.length-1;++r){for(;t<H[r+1];++t)e[t]=r}for(;t<32768;++t)e[t]=29;var i=J?new Uint8Array(259):[];for(r=0,t=0;r<j.length-1;++r){for(;t<j[r+1];++t)i[t]=r}function n(e,r){var t=0;while(t<e.length){var i=Math.min(65535,e.length-t);var n=t+i==e.length;r.write_shift(1,+n);r.write_shift(2,i);r.write_shift(2,~i&65535);while(i-- >0)r[r.l++]=e[t++]}return r.l}function a(r,t){var n=0;var a=0;var f=J?new Uint16Array(32768):[];while(a<r.length){var s=Math.min(65535,r.length-a);if(s<10){n=ee(t,n,+!!(a+s==r.length));if(n&7)n+=8-(n&7);t.l=n/8|0;t.write_shift(2,s);t.write_shift(2,~s&65535);while(s-- >0)t[t.l++]=r[a++];n=t.l*8;continue}n=ee(t,n,+!!(a+s==r.length)+2);var l=0;while(s-- >0){var h=r[a];l=(l<<5^h)&32767;var o=-1,u=0;if(o=f[l]){o|=a&~32767;if(o>a)o-=32768;if(o<a)while(r[o+u]==r[a+u]&&u<250)++u}if(u>2){h=i[u];if(h<=22)n=te(t,n,q[h+1]>>1)-1;else{te(t,n,3);n+=5;te(t,n,q[h-23]>>5);n+=3}var c=h<8?0:h-4>>2;if(c>0){ie(t,n,u-j[h]);n+=c}h=e[a-o];n=te(t,n,q[h]>>3);n-=3;var v=h<4?0:h-2>>1;if(v>0){ie(t,n,a-o-H[h]);n+=v}for(var _=0;_<u;++_){f[l]=a&32767;l=(l<<5^r[a])&32767;++a}s-=u-1}else{if(h<=143)h=h+48;else n=re(t,n,1);n=te(t,n,q[h]);f[l]=a&32767;++a}}n=te(t,n,0)-1}t.l=(n+7)/8|0;return t.l}return function f(e,r){if(e.length<8)return n(e,r);return a(e,r)}}();function ue(e){var r=new_buf(50+Math.floor(e.length*1.1));var t=oe(e,r);return r.slice(0,t)}var ce=J?new Uint16Array(32768):ae(32768);var ve=J?new Uint16Array(32768):ae(32768);var _e=J?new Uint16Array(128):ae(128);var de=1,we=1;function pe(e,r){var t=Z(e,r)+257;r+=5;var i=Z(e,r)+1;r+=5;var n=Y(e,r)+4;r+=4;var a=0;var f=J?new Uint8Array(19):ae(19);var s=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var l=1;var h=J?new Uint8Array(8):ae(8);var o=J?new Uint8Array(8):ae(8);var u=f.length;for(var c=0;c<n;++c){f[N[c]]=a=W(e,r);if(l<a)l=a;h[a]++;r+=3}var v=0;h[0]=0;for(c=1;c<=l;++c)o[c]=v=v+h[c-1]<<1;for(c=0;c<u;++c)if((v=f[c])!=0)s[c]=o[v]++;var _=0;for(c=0;c<u;++c){_=f[c];if(_!=0){v=q[s[c]]>>8-_;for(var d=(1<<7-_)-1;d>=0;--d)_e[v|d<<_]=_&7|c<<3}}var w=[];l=1;for(;w.length<t+i;){v=_e[K(e,r)];r+=v&7;switch(v>>>=3){case 16:a=3+X(e,r);r+=2;v=w[w.length-1];while(a-- >0)w.push(v);break;case 17:a=3+W(e,r);r+=3;while(a-- >0)w.push(0);break;case 18:a=11+K(e,r);r+=7;while(a-- >0)w.push(0);break;default:w.push(v);if(l<v)l=v;break;}}var p=w.slice(0,t),g=w.slice(t);for(c=t;c<286;++c)p[c]=0;for(c=i;c<30;++c)g[c]=0;de=fe(p,ce,286);we=fe(g,ve,30);return r}function ge(e,r){if(e[0]==3&&!(e[1]&3)){return[new_raw_buf(r),2]}var t=0;var i=0;var n=new_unsafe_buf(r?r:1<<18);var a=0;var f=n.length>>>0;var s=0,l=0;while((i&1)==0){i=W(e,t);t+=3;if(i>>>1==0){if(t&7)t+=8-(t&7);var h=e[t>>>3]|e[(t>>>3)+1]<<8;t+=32;if(h>0){if(!r&&f<a+h){n=ne(n,a+h);f=n.length}while(h-- >0){n[a++]=e[t>>>3];t+=8}}continue}else if(i>>1==1){s=9;l=5}else{t=pe(e,t);s=de;l=we}for(;;){if(!r&&f<a+32767){n=ne(n,a+32767);f=n.length}var o=Q(e,t,s);var u=i>>>1==1?se[o]:ce[o];t+=u&15;u>>>=4;if((u>>>8&255)===0)n[a++]=u;else if(u==256)break;else{u-=257;var c=u<8?0:u-4>>2;if(c>5)c=0;var v=a+j[u];if(c>0){v+=Q(e,t,c);t+=c}o=Q(e,t,l);u=i>>>1==1?le[o]:ve[o];t+=u&15;u>>>=4;var _=u<4?0:u-2>>1;var d=H[u];if(_>0){d+=Q(e,t,_);t+=_}if(!r&&f<v){n=ne(n,v+100);f=n.length}while(a<v){n[a]=n[a-d];++a}}}}if(r)return[n,t+7>>>3];return[n.slice(0,a),t+7>>>3]}function be(e,r){var t=e.slice(e.l||0);var i=ge(t,r);e.l+=i[1];return i[0]}function Fe(e,r){if(e){if(typeof console!=="undefined")console.error(r)}else throw new Error(r)}function ye(e,r){var t=e;prep_blob(t,0);var i=[],n=[];var a={FileIndex:i,FullPaths:n};m(a,{root:r.root});var s=t.length-4;while((t[s]!=80||t[s+1]!=75||t[s+2]!=5||t[s+3]!=6)&&s>=0)--s;t.l=s+4;t.l+=4;var l=t.read_shift(2);t.l+=6;var h=t.read_shift(4);t.l=h;for(s=0;s<l;++s){t.l+=20;var o=t.read_shift(4);var u=t.read_shift(4);var c=t.read_shift(2);var v=t.read_shift(2);var _=t.read_shift(2);t.l+=8;var d=t.read_shift(4);var w=f(t.slice(t.l+c,t.l+c+v));t.l+=c+v+_;var p=t.l;t.l=d+4;me(t,o,u,a,w);t.l=p}return a}function me(e,r,t,i,n){e.l+=2;var s=e.read_shift(2);var l=e.read_shift(2);var h=a(e);if(s&8257)throw new Error("Unsupported ZIP encryption");var o=e.read_shift(4);var u=e.read_shift(4);var c=e.read_shift(4);var v=e.read_shift(2);var _=e.read_shift(2);var d="";for(var w=0;w<v;++w)d+=String.fromCharCode(e[e.l++]);if(_){var p=f(e.slice(e.l,e.l+_));if((p[21589]||{}).mt)h=p[21589].mt;if(((n||{})[21589]||{}).mt)h=n[21589].mt}e.l+=_;var g=e.slice(e.l,e.l+u);switch(l){case 8:g=O(e,c);break;case 0:break;default:throw new Error("Unsupported ZIP Compression method "+l);}var b=false;if(s&8){o=e.read_shift(4);if(o==134695760){o=e.read_shift(4);b=true}u=e.read_shift(4);c=e.read_shift(4)}if(u!=r)Fe(b,"Bad compressed size: "+r+" != "+u);if(c!=t)Fe(b,"Bad uncompressed size: "+t+" != "+c);var F=CRC32.buf(g,0);if(o>>0!=F>>0)Fe(b,"Bad CRC32 checksum: "+o+" != "+F);ze(i,d,g,{unsafe:true,mt:h})}function xe(e,r){var t=r||{};var i=[],a=[];var f=new_buf(1);var s=t.compression?8:0,l=0;var h=false;if(h)l|=8;var o=0,u=0;var c=0,v=0;var _=e.FullPaths[0],d=_,w=e.FileIndex[0];var p=[];var g=0;for(o=1;o<e.FullPaths.length;++o){d=e.FullPaths[o].slice(_.length);w=e.FileIndex[o];if(!w.size||!w.content||d=="Sh33tJ5")continue;var b=c;var F=new_buf(d.length);for(u=0;u<d.length;++u)F.write_shift(1,d.charCodeAt(u)&127);F=F.slice(0,F.l);p[v]=CRC32.buf(w.content,0);var y=w.content;if(s==8)y=T(y);f=new_buf(30);f.write_shift(4,67324752);f.write_shift(2,20);f.write_shift(2,l);f.write_shift(2,s);if(w.mt)n(f,w.mt);else f.write_shift(4,0);f.write_shift(-4,l&8?0:p[v]);f.write_shift(4,l&8?0:y.length);f.write_shift(4,l&8?0:w.content.length);f.write_shift(2,F.length);f.write_shift(2,0);c+=f.length;i.push(f);c+=F.length;i.push(F);c+=y.length;i.push(y);if(l&8){f=new_buf(12);f.write_shift(-4,p[v]);f.write_shift(4,y.length);f.write_shift(4,w.content.length);c+=f.l;i.push(f)}f=new_buf(46);f.write_shift(4,33639248);f.write_shift(2,0);f.write_shift(2,20);f.write_shift(2,l);f.write_shift(2,s);f.write_shift(4,0);f.write_shift(-4,p[v]);f.write_shift(4,y.length);f.write_shift(4,w.content.length);f.write_shift(2,F.length);f.write_shift(2,0);f.write_shift(2,0);f.write_shift(2,0);f.write_shift(2,0);f.write_shift(4,0);f.write_shift(4,b);g+=f.l;a.push(f);g+=F.length;a.push(F);++v}f=new_buf(22);f.write_shift(4,101010256);f.write_shift(2,0);f.write_shift(2,0);f.write_shift(2,v);f.write_shift(2,v);f.write_shift(4,g);f.write_shift(4,c);f.write_shift(2,0);return bconcat([bconcat(i),bconcat(a),f])}var Ie={htm:"text/html",xml:"text/xml",gif:"image/gif",jpg:"image/jpeg",png:"image/png",mso:"application/x-mso",thmx:"application/vnd.ms-officetheme",sh33tj5:"application/octet-stream"};function Ce(e,r){if(e.ctype)return e.ctype;var t=e.name||"",i=t.match(/\.([^\.]+)$/);if(i&&Ie[i[1]])return Ie[i[1]];if(r){i=(t=r).match(/[\.\\]([^\.\\])+$/);if(i&&Ie[i[1]])return Ie[i[1]]}return"application/octet-stream"}function Ae(e){var r=Base64_encode(e);var t=[];for(var i=0;i<r.length;i+=76)t.push(r.slice(i,i+76));return t.join("\r\n")+"\r\n"}function Be(e){var r=e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g,function(e){var r=e.charCodeAt(0).toString(16).toUpperCase();return"="+(r.length==1?"0"+r:r)});r=r.replace(/ $/gm,"=20").replace(/\t$/gm,"=09");if(r.charAt(0)=="\n")r="=0D"+r.slice(1);r=r.replace(/\r(?!\n)/gm,"=0D").replace(/\n\n/gm,"\n=0A").replace(/([^\r\n])\n/gm,"$1=0A");var t=[],i=r.split("\r\n");for(var n=0;n<i.length;++n){var a=i[n];if(a.length==0){t.push("");continue}for(var f=0;f<a.length;){var s=76;var l=a.slice(f,f+s);if(l.charAt(s-1)=="=")s--;else if(l.charAt(s-2)=="=")s-=2;else if(l.charAt(s-3)=="=")s-=3;l=a.slice(f,f+s);f+=s;if(f<a.length)l+="=";t.push(l)}}return t.join("\r\n")}function Ee(e){var r=[];for(var t=0;t<e.length;++t){var i=e[t];while(t<=e.length&&i.charAt(i.length-1)=="=")i=i.slice(0,i.length-1)+e[++t];r.push(i)}for(var n=0;n<r.length;++n)r[n]=r[n].replace(/[=][0-9A-Fa-f]{2}/g,function(e){return String.fromCharCode(parseInt(e.slice(1),16))});return s2a(r.join("\r\n"))}function Se(e,r,t){var i="",n="",a="",f;var s=0;for(;s<10;++s){var l=r[s];if(!l||l.match(/^\s*$/))break;var h=l.match(/^(.*?):\s*([^\s].*)$/);if(h)switch(h[1].toLowerCase()){case"content-location":i=h[2].trim();break;case"content-type":a=h[2].trim();break;case"content-transfer-encoding":n=h[2].trim();break;}}++s;switch(n.toLowerCase()){case"base64":f=s2a(Base64_decode(r.slice(s).join("")));break;case"quoted-printable":f=Ee(r.slice(s));break;default:throw new Error("Unsupported Content-Transfer-Encoding "+n);}var o=ze(e,i.slice(t.length),f,{unsafe:true});if(a)o.ctype=a}function ke(e,r){if(L(e.slice(0,13)).toLowerCase()!="mime-version:")throw new Error("Unsupported MAD header");var t=r&&r.root||"";var i=(has_buf&&Buffer.isBuffer(e)?e.toString("binary"):L(e)).split("\r\n");var n=0,a="";for(n=0;n<i.length;++n){a=i[n];if(!/^Content-Location:/i.test(a))continue;a=a.slice(a.indexOf("file"));if(!t)t=a.slice(0,a.lastIndexOf("/")+1);if(a.slice(0,t.length)==t)continue;while(t.length>0){t=t.slice(0,t.length-1);t=t.slice(0,t.lastIndexOf("/")+1);if(a.slice(0,t.length)==t)break}}var f=(i[1]||"").match(/boundary="(.*?)"/);if(!f)throw new Error("MAD cannot find boundary");var s="--"+(f[1]||"");var l=[],h=[];var o={FileIndex:l,FullPaths:h};m(o);var u,c=0;for(n=0;n<i.length;++n){var v=i[n];if(v!==s&&v!==s+"--")continue;if(c++)Se(o,i.slice(u,n),t);u=n}return o}function Ue(e,r){
var t=r||{};var i=t.boundary||"SheetJS";i="------="+i;var n=["MIME-Version: 1.0",'Content-Type: multipart/related; boundary="'+i.slice(2)+'"',"","",""];var a=e.FullPaths[0],f=a,s=e.FileIndex[0];for(var l=1;l<e.FullPaths.length;++l){f=e.FullPaths[l].slice(a.length);s=e.FileIndex[l];if(!s.size||!s.content||f=="Sh33tJ5")continue;f=f.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g,function(e){return"_x"+e.charCodeAt(0).toString(16)+"_"}).replace(/[\u0080-\uFFFF]/g,function(e){return"_u"+e.charCodeAt(0).toString(16)+"_"});var h=s.content;var o=has_buf&&Buffer.isBuffer(h)?h.toString("binary"):L(h);var u=0,c=Math.min(1024,o.length),v=0;for(var _=0;_<=c;++_)if((v=o.charCodeAt(_))>=32&&v<128)++u;var d=u>=c*4/5;n.push(i);n.push("Content-Location: "+(t.root||"file:///C:/SheetJS/")+f);n.push("Content-Transfer-Encoding: "+(d?"quoted-printable":"base64"));n.push("Content-Type: "+Ce(s,f));n.push("");n.push(d?Be(o):Ae(o))}n.push(i+"--\r\n");return n.join("\r\n")}function Re(e){var r={};m(r,e);return r}function ze(e,r,t,n){var a=n&&n.unsafe;if(!a)m(e);var f=!a&&CFB.find(e,r);if(!f){var s=e.FullPaths[0];if(r.slice(0,s.length)==s)s=r;else{if(s.slice(-1)!="/")s+="/";s=(s+r).replace("//","/")}f={name:i(r),type:2};e.FileIndex.push(f);e.FullPaths.push(s);if(!a)CFB.utils.cfb_gc(e)}f.content=t;f.size=t?t.length:0;if(n){if(n.CLSID)f.clsid=n.CLSID;if(n.mt)f.mt=n.mt;if(n.ct)f.ct=n.ct}return f}function Le(e,r){m(e);var t=CFB.find(e,r);if(t)for(var i=0;i<e.FileIndex.length;++i)if(e.FileIndex[i]==t){e.FileIndex.splice(i,1);e.FullPaths.splice(i,1);return true}return false}function Pe(e,r,t){m(e);var n=CFB.find(e,r);if(n)for(var a=0;a<e.FileIndex.length;++a)if(e.FileIndex[a]==n){e.FileIndex[a].name=i(t);e.FullPaths[a]=t;return true}return false}function De(e){I(e,true)}e.find=A;e.read=y;e.parse=h;e.write=P;e.writeFile=z;e.utils={cfb_new:Re,cfb_add:ze,cfb_del:Le,cfb_mov:Pe,cfb_gc:De,ReadShift:ReadShift,CheckField:CheckField,prep_blob:prep_blob,bconcat:bconcat,use_zlib:M,_deflateRaw:ue,_inflateRaw:be,consts:R};return e}();if(typeof require!=="undefined"&&typeof module!=="undefined"&&typeof DO_NOT_EXPORT_CFB==="undefined"){module.exports=CFB}

const STORAGE_KEY='studioPlanner_2026_2027_v1';
const $=id=>document.getElementById(id);
const checkIcon='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6AAA4B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6"/></svg>';
const themeToggle=$('themeToggle');
function updateThemeButton(){
 const dark=document.documentElement.dataset.theme==='dark';
 themeToggle.removeAttribute('aria-pressed');themeToggle.setAttribute('aria-checked',String(dark));
 themeToggle.title=dark?'Ativar modo claro':'Ativar modo escuro';
}
themeToggle.onclick=()=>{
 const root=document.documentElement;
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 updateThemeButton();
 try{localStorage.setItem('lantana-theme',root.dataset.theme)}catch{}
};
updateThemeButton();
const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const stages=[{id:'todo',label:'To-do'},{id:'doing',label:'Doing'},{id:'done',label:'Done'}];
const stageLabel=id=>stages.find(x=>x.id===id)?.label||'To-do';
const approvals={
 none:{label:'Sem status',dot:'⚪'},
 pending:{label:'Aprovação',dot:'🟡'},
 changes:{label:'Alterações',dot:'🟠'},
 approved:{label:'Aprovado',dot:'🟢'},
 cancelled:{label:'Cancelado',dot:'🔴'},

};
const legacyTagNames={
 feed:'Feed',carrossel:'Carrossel',story:'Story',
 'reels-cover':'Capa de reels','reels-end':'Fechamento de reels',
 print:'Anúncio impresso','digital-social':'Anúncio digital',
 'banner-desktop':'Banner de site · Desktop','banner-mobile':'Banner de site · Mobile',
 email:'Email marketing',site:'Conteúdo do site'
};
const legacyMaterials={
 social:['feed','carrossel','story','reels-cover','reels-end'],
 banner:['banner-desktop','banner-mobile']
};
function clientGroups(){
 return [...state.ecosystems.map(g=>({id:g.id,label:g.name,color:g.color,predicate:c=>c.groups.includes(g.id)})),
  {id:'independent',label:'Sem grupo',predicate:c=>!c.groups.length}];
}
function seed(){return {version:4,itemLabels:{singular:'Item',plural:'Itens'},clients:[],materials:[],ecosystems:[],events:[],trash:[],notes:[]}}
function materialId(category,format=''){
 if(category==='social'){
  const types={'único':'feed','feed':'feed','carrossel':'carrossel','story':'story','capa de reels':'reels-cover','fechamento de reels':'reels-end'};
  const key=String(format).trim().toLowerCase();
  return Object.hasOwn(types,key)?types[key]:'feed';
 }
 if(category==='banner')return String(format).trim().toLowerCase()==='mobile'?'banner-mobile':'banner-desktop';
 return category||'';
}
function normalizeEvent(event,client){
 const {format,stageBeforeDone,...entry}=event;
 return {...entry,category:materialId(event.category??client?.categories?.[0],format)};
}
function upgradeMaterials(raw){
 const materials=Array.isArray(raw.materials)?raw.materials.filter(m=>m&&typeof m.id==='string'&&typeof m.name==='string'):[];
 if(!(raw.version>=4))for(const [id,name] of Object.entries(legacyTagNames)){if(!materials.some(m=>m.id===id))materials.push({id,name})}
 const clients=raw.clients.map(client=>({...client,categories:[...new Set((client.categories||[]).flatMap(cat=>Object.hasOwn(legacyMaterials,cat)?legacyMaterials[cat]:[cat]))]}));
 const convert=event=>{
  const client=clients.find(c=>c.id===event.clientId);
  const entry=normalizeEvent(event,client);
  if(!Object.hasOwn(entry,'ecosystemId'))entry.ecosystemId=client?.groups?.length===1?client.groups[0]:'';

  if(entry.category&&!materials.some(m=>m.id===entry.category)){
   materials.push({id:entry.category,name:legacyTagNames[entry.category]||String(entry.category)});
  }
  return entry;
 };
 const ecosystems=(Array.isArray(raw.ecosystems)?raw.ecosystems:[]).filter(g=>g&&typeof g.id==='string'&&typeof g.name==='string').map(g=>({...g}));
 for(const client of clients){
  if(client.cluster&&!ecosystems.some(g=>g.id===client.cluster))ecosystems.push({id:client.cluster,name:clients.find(c=>c.brand===client.cluster)?.name||String(client.cluster)});
 }
 for(const group of ecosystems)group.color ||= clients.find(c=>c.cluster===group.id)?.color||'#91b8b0';
 for(const c of clients){
  c.groups=(c.groups||[c.cluster]).filter(id=>ecosystems.some(g=>g.id===id));
  c.personalColor ||= c.color;
  applyGroupColor(c,ecosystems);
 }
 const labels=seed().itemLabels;
 for(const key of Object.keys(labels)){const value=raw.itemLabels?.[key];if(typeof value==="string"&&value.trim())labels[key]=value.trim().slice(0,40)}
 return {version:4,itemLabels:labels,clients,materials,ecosystems,events:raw.events.map(convert),trash:Array.isArray(raw.trash)?raw.trash.map(convert):[],notes:Array.isArray(raw.notes)?raw.notes.filter(n=>n&&typeof n.id==="string"&&typeof n.text==="string"):[]};
}
function applyGroupColor(c,groups=state.ecosystems){
 c.cluster=c.groups.at(-1);
 c.color=groups.find(g=>g.id===c.cluster)?.color||c.personalColor||'#91b8b0';
}
function materialChoices(includeArchived=false){
 return state.materials.filter(m=>includeArchived||!m.archived);
}
function formatLabel(ev){return materialChoices(true).find(m=>m.id===ev.category)?.name||ev.category||'Sem tag'}
function normalizeState(raw){
 if(!raw||!Array.isArray(raw.clients)||!Array.isArray(raw.events))return seed();
 if(raw.version>=2&&raw.clients.every(c=>Array.isArray(c.categories)))return upgradeMaterials(raw);
 return upgradeMaterials({...raw,clients:raw.clients.map(c=>({...c,categories:c.categories||(c.category?[c.category]:[])}))});
}
function writePlanner(next){
 const changes=[];
 for(const ev of [...next.events,...next.trash]){
  for(const file of ev.attachments||[]){
   if(typeof file.data==='string')changes.push([file,desktop.put(file.data)]);
  }
 }
 for(const [file,ref] of changes){file.ref=ref;delete file.data}
 desktop.save(next);
}
function attachmentData(file){return file.data??desktop.get(file.ref)}
function backupState(){
 const copy=structuredClone(state);
 for(const ev of [...copy.events,...copy.trash])for(const file of ev.attachments||[]){
  file.data=attachmentData(file);delete file.ref;
 }
 return copy;
}
let state=normalizeState(spaces.load());
let view='calendar',year=2026,month=10,selectedClientIds=null,draggedId=null;
const today=new Date(); if(today.getFullYear()>=2020&&today.getFullYear()<=2050){year=today.getFullYear();month=today.getMonth()}
try {
 const vp=JSON.parse(sessionStorage.getItem(spaces.viewportKey));
 if(vp && Number.isInteger(vp.year) && vp.year>=2020 && vp.year<=2050 && vp.month>=0 && vp.month<=11){year=vp.year;month=vp.month}
} catch {}
function save(){try{writePlanner(state);$('saveState').textContent='Salvo localmente';}catch(e){$('saveState').textContent='Não foi possível salvar';alert('Não foi possível salvar no disco. '+e.message);throw e}}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function extractLinks(text=''){
 const found=[];const pattern=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi;let match;
 while((match=pattern.exec(String(text)))!==null){let raw=match[0].replace(/[),.;!?\]}]+$/g,'');if(!raw)continue;const href=/^https?:\/\//i.test(raw)?raw:`https://${raw}`;try{const parsed=new URL(href);if(!['http:','https:'].includes(parsed.protocol))continue;const safe=parsed.href;if(!found.some(x=>x.href===safe))found.push({href:safe,label:raw});}catch(_){}}
 return found;
}
function cleanRich(html){
 const t=document.createElement('template');t.innerHTML=html;
 function walk(n,insideLink=false){
  if(n.nodeType===3){
   const text=n.textContent;if(insideLink)return esc(text);
   let result='',pos=0;
   for(const m of text.matchAll(/(?:https?:\/\/|www\.)[^\s<>"']+/gi)){
    const link=extractLinks(m[0])[0];if(!link)continue;
    result+=esc(text.slice(pos,m.index))+anchor(link.href,esc(link.label));pos=m.index+link.label.length;
   }
   return result+esc(text.slice(pos));
  }
  if(n.nodeType!==1||['SCRIPT','STYLE','OBJECT','IFRAME'].includes(n.tagName))return '';
  const tag=n.tagName.toLowerCase();const child=Array.from(n.childNodes,x=>walk(x,insideLink||tag==='a')).join('');
  if(tag==='br')return '<br>';
  if(tag==='a'){const h=n.getAttribute('href')||'';return /^https?:\/\//i.test(h)?anchor(h,child):child}
  if(['b','strong','i','em','u','ul','ol','li','p','div'].includes(tag))return '<'+tag+'>'+child+'</'+tag+'>';
  return child;
 }
 return Array.from(t.content.childNodes,n=>walk(n)).join('');
}
function anchor(url,label){return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'}
function description(ev={}){
 let html=ev.notesHtml?cleanRich(ev.notesHtml):cleanRich(esc(ev.notes||'').replace(/\n/g,'<br>'));
 const old=(ev.links||'').trim();if(old)html+=(html?'<br>':'')+cleanRich(esc(old).replace(/\n/g,'<br>'));
 return html;
}
const editor=$('richNotes');
for(const btn of $('richTools').querySelectorAll('[data-command]')){
 btn.onmousedown=e=>e.preventDefault();
 btn.onclick=()=>{editor.focus();document.execCommand(btn.dataset.command,false);editor.dispatchEvent(new Event('input',{bubbles:true}))};
}
editor.onpaste=e=>{e.preventDefault();const text=e.clipboardData.getData('text/plain');document.execCommand('insertHTML',false,cleanRich(esc(text).replace(/\r?\n/g,'<br>')))};
editor.ondrop=e=>e.preventDefault();
editor.onblur=()=>{const safe=cleanRich(editor.innerHTML);if(editor.innerHTML!==safe)editor.innerHTML=safe};
editor.onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();window.open(a.href,'_blank','noopener,noreferrer')}};
const insertLink=$('insertRichLink');
insertLink.onmousedown=e=>e.preventDefault();
insertLink.onclick=()=>{
 const sel=window.getSelection();
 const range=sel.rangeCount&&editor.contains(sel.anchorNode)?sel.getRangeAt(0).cloneRange():null;
 const url=prompt('Endereço do link (https://…)');
 if(!url)return;
 const value=url.trim(),links=extractLinks(value);
 if(links.length!==1||links[0].label!==value){alert('Informe um endereço completo começando com https://, http:// ou www.');return}
 editor.focus();
 if(range){sel.removeAllRanges();sel.addRange(range)}
 document.execCommand('insertHTML',false,anchor(links[0].href,esc(sel.toString()||value)));
};
function clientById(id){return state.clients.find(c=>c.id===id)}
function clientLabel(id,ev){return clientById(id)?.short||clientById(id)?.name||ev?.clientName||'Item removido'}
function clientCategories(client){return client?.categories|| (client?.category?[client.category]:[])}
function hexRgb(hex){let h=(hex||'#8ca2ab').replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');let n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255]}
function tint(hex,amount=.88){const [r,g,b]=hexRgb(hex);return `rgb(${Math.round(r+(247-r)*amount)},${Math.round(g+(246-g)*amount)},${Math.round(b+(240-b)*amount)})`}
function eventBrand(ev){return clientById(ev.clientId)?.brand||ev.brand||'other'}
function matchesItemFilter(e){return !selectedClientIds||selectedClientIds.has(JSON.stringify([e.ecosystemId||'independent',e.clientId]));}
let hideDone = false;
let importantOnly = false;
function visibleEvents(){
 return state.events.filter(event => matchesItemFilter(event) &&
  (!hideDone || event.stage !== 'done') && (!importantOnly || event.important === true));
}
function dateKey(y,m,d){return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function dateFromKey(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)}
function fmtDate(s){const d=dateFromKey(s);return `${String(d.getDate()).padStart(2,'0')} ${months[d.getMonth()].slice(0,3).toLowerCase()}`}
function updateMonthLabel(){$('monthName').textContent=months[month];$('yearSelect').value=String(year)}
function renderFilters(){
 const host=$('filterGroups');
 const group=(groupDef)=>{const clients=state.clients.filter(groupDef.predicate);if(!clients.length)return '';const ids=clients.map(c=>JSON.stringify([groupDef.id,c.id]));const groupActive=!!selectedClientIds&&ids.every(id=>selectedClientIds.has(id));return `<div class="filter-line"><div class="filter-group-heading"><button class="filter-chip group ${groupActive?'active':''}" data-group="${esc(groupDef.id)}" draggable="false"><span class="dot" style="background:${esc(groupDef.color||'#91b8b0')}"></span>${esc(groupDef.label)}</button></div><div class="filter-chips">${clients.map(c=>{const active=!selectedClientIds||selectedClientIds.has(JSON.stringify([groupDef.id,c.id]));return `<button class="filter-chip ${active?'active':''}" data-client-id="${esc(c.id)}" data-origin="${esc(groupDef.id)}" draggable="true" title="Arraste para uma data para criar um conteúdo de ${esc(c.name)}"><span class="dot" style="background:${esc(groupDef.color||c.personalColor||c.color||'#9aa')}"></span>${esc(c.short||c.name)}</button>`}).join('')}</div></div>`};
 host.innerHTML=`<div class="filter-line"><div class="filter-chips"><button class="filter-chip ${!selectedClientIds&&!importantOnly?'active':''}" data-all="1">Ver tudo</button></div></div>`+clientGroups().map(group).join('');
 host.querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{selectedClientIds=null;importantOnly=false;render()});
 host.querySelectorAll('[data-client-id]').forEach(b=>{
  if(view==='trash'){b.draggable=false;b.removeAttribute('title');}
  b.onclick=()=>{const id=JSON.stringify([b.dataset.origin,b.dataset.clientId]);if(!selectedClientIds)selectedClientIds=new Set([id]);else{const s=new Set(selectedClientIds);s.has(id)?s.delete(id):s.add(id);selectedClientIds=s.size?s:null}render()};
  b.addEventListener('dragstart',e=>{e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('application/x-studio-group',b.dataset.origin);e.dataTransfer.setData('application/x-studio-client',b.dataset.clientId);e.dataTransfer.setData('text/plain','client:'+b.dataset.clientId);b.classList.add('dragging')});
  b.addEventListener('dragend',()=>b.classList.remove('dragging'));
 });
 host.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const groupDef=clientGroups().find(g=>g.id===b.dataset.group);const ids=state.clients.filter(groupDef.predicate).map(c=>JSON.stringify([groupDef.id,c.id]));if(!selectedClientIds)selectedClientIds=new Set(ids);else{const s=new Set(selectedClientIds);const all=ids.every(x=>s.has(x));ids.forEach(x=>all?s.delete(x):s.add(x));selectedClientIds=s.size?s:null}render()});
}
const iconPaths={
 pencil:'<path d="m2 14 1-4 8-8 3 3-8 8zM9.5 3.5l3 3"/>',
 close:'<path d="m4 4 8 8m0-8-8 8"/>',
 select:'<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5 8 2 2 4-4"/>',
 hash:'<path d="M6 2 4 14M11 2 9 14M3 6h11M2 10h11"/>',
 list:'<path d="M6 4h8M6 8h8M6 12h8M2 4h.5M2 8h.5M2 12h.5"/>',
 clip:'<path d="m5 9 5-5a1.5 1.5 0 0 1 2 2l-6 6a3 3 0 0 1-4-4l7-7"/>',
 person:'<circle cx="8" cy="5" r="2.4"/><path d="M3 13v-.8a3.5 3.5 0 0 1 3.5-3.5h3a3.5 3.5 0 0 1 3.5 3.5v.8z"/>',
 info:'<circle cx="8" cy="8" r="5.8"/><path d="M8 7.4v3.1M8 5.1v.3"/>',
 calendar:'<rect x="2.5" y="4" width="11" height="9.5" rx="1.4"/><path d="M5 2.5v3M11 2.5v3M2.5 7h11"/>',
 alert:'<path d="M7 3a1.1 1.1 0 0 1 2 0l5.2 8.8a1.1 1.1 0 0 1-1 1.7H2.8a1.1 1.1 0 0 1-1-1.7zM8 6.2v3M8 11v.3"/>',
 link:'<path d="m6.2 9.8 3.6-3.6M5.9 10.2l-1 1a2 2 0 0 1-2.8-2.8l2.4-2.4a2 2 0 0 1 2.8 0m1.4 4a2 2 0 0 0 2.8 0l2.4-2.4a2 2 0 0 0-2.8-2.8l-1 1" transform="translate(0 -1)"/>'
};
function icon(name){return `<svg class="content-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`}
function approvalBadge(value){
 const id=Object.hasOwn(approvals,value)?value:'none';
 return `<span class="content-item"><i class="approval-dot ${id}" aria-hidden="true"></i>${approvals[id].label}</span>`;
}
function stageCheckbox(ev,showLabel=true){
 const stage=ev.stage||'todo';
 const next=nextStage(stage);
 const label=stageLabel(stage);
 const action=`${label}. Próximo status: ${stageLabel(next)}`;
 return `<label class="stage-toggle" title="${action}"><input type="checkbox" data-stage-toggle data-stage="${esc(stage)}" aria-label="${action}" ${stage==='done'?'checked':''}>${showLabel?`<span>${label}</span>`:''}</label>`;
}
function nextStage(stage){return stages[(stages.findIndex(item=>item.id===stage)+1)%stages.length].id}
function initStageCheckbox(root,change){
 const input=root.querySelector('[data-stage-toggle]');
 if(!input)return;
 input.indeterminate=input.dataset.stage==='doing';
 input.addEventListener('change',change);
}
function advanceStage(ev){
 setStage(ev,nextStage(ev.stage||'todo'));
 save();
 render();
}
function eventLinks(ev){return extractLinks(`${ev.links||''}\n${ev.notes||''}\n${ev.changes||''}`)}
function cardHtml(ev,kanban=false){const c=clientById(ev.clientId);const color=taskColor(ev);const bg=tint(color,.88);if(!kanban&&ev.stage==='done')return `<article class="event-card done-compact ${ev.important===true?'is-important':''}" draggable="true" data-event="${esc(ev.id)}" style="--client:${color};--client-bg:${bg}" title="${esc(ev.title)}"><div class="event-meta">${ev.attachments?.length?icon('clip'):''}${stageCheckbox(ev,false)}<span class="client-short">${esc(clientLabel(ev.clientId,ev))}</span></div></article>`;const flags=[];flags.push(`<span class="flag ${ev.stage||'todo'}">${stageLabel(ev.stage)}</span>`);if(ev.needsInfo)flags.push('<span class="flag info">Necessita info</span>');if(ev.approval&&ev.approval!=='none')flags.push(`<span class="flag ${ev.approval}">${esc(approvals[ev.approval]?.label||'')}</span>`);
const titleText=`<div class="event-title">${esc(ev.title)}</div>`;
const title=kanban?titleText:`<div class="event-title-row">${stageCheckbox(ev,false)}${titleText}</div>`;
return `<article class="event-card ${ev.important===true?'is-important':''}" draggable="true" data-event="${esc(ev.id)}" style="--client:${color};--client-bg:${bg}" title="${esc(ev.title)}"><div class="event-meta">${ev.attachments?.length?icon('clip'):''}<span class="client-short">${esc(clientLabel(ev.clientId,ev))}</span>${!ev.category?'':`<span class="format-mini">${esc(formatLabel(ev))}</span>`}</div>${title}${kanban?`<div class="event-flags">${flags.join('')}</div><div class="kanban-date">${fmtDate(ev.date)}${ev.needsInfo?' · informação pendente':''}</div>`:`<div class="event-flags">${flags.join('')}</div>`}</article>`}
function attachCardEvents(root){root.querySelectorAll('[data-event]').forEach(card=>{
 initStageCheckbox(card,()=>{
  const id=card.dataset.event;
  const ev=state.events.find(item=>item.id===id);
  if(!ev)return;
  advanceStage(ev);
  const updatedCard=[...root.querySelectorAll('[data-event]')].find(item=>item.dataset.event===id);
  updatedCard?.querySelector('[data-stage-toggle]')?.focus({preventScroll:true});
 });
 card.addEventListener('click',e=>{if(e.target.closest('[data-open-link], .stage-toggle'))return;openEventDetail(card.dataset.event)});card.addEventListener('dragstart',e=>{if(e.target.closest('[data-open-link], .stage-toggle')){e.preventDefault();return}draggedId=card.dataset.event;card.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('application/x-lantana-card',draggedId);e.dataTransfer.setData('text/plain',draggedId)});card.addEventListener('dragend',()=>{card.classList.remove('dragging');draggedId=null;document.querySelectorAll('.drag-over').forEach(x=>x.classList.remove('drag-over'))})})}
const weekdays=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
let weekStart=0;
try{weekStart=localStorage.getItem('lantana-week-start')==='1'?1:0}catch{}
function updateWeekHeader(){
 $('weekStartBtn').textContent=weekdays[weekStart];
 $('weekStartBtn').setAttribute('aria-label','Primeiro dia da semana: '+weekdays[weekStart]);
 document.querySelectorAll('.calendar-head .weekday').forEach((day,i)=>{
  const index=(weekStart+i)%7;day.textContent=weekdays[index];day.classList.toggle('sunday',index===0);
 });
}
$('weekStartBtn').onclick=()=>{
 weekStart=1-weekStart;
 try{localStorage.setItem('lantana-week-start',String(weekStart))}catch{}
 updateWeekHeader();if(view==='calendar')renderCalendar();
};
updateWeekHeader();
let pickerMonth,pickerYear;
$('deadlineMonth').replaceChildren(...months.map((m,i)=>new Option(m,i)));
$('deadlineYear').replaceChildren(...Array.from({length:31},(_,i)=>new Option(2020+i,2020+i)));
function drawDeadline(){
 const grid=$('deadlineGrid');grid.replaceChildren();
 $('deadlineMonth').value=pickerMonth;$('deadlineYear').value=pickerYear;
 $('deadlinePrev').disabled=pickerYear===2020&&pickerMonth===0;
 $('deadlineNext').disabled=pickerYear===2050&&pickerMonth===11;
 for(let i=0;i<7;i++){const label=document.createElement('span');label.textContent=weekdays[(weekStart+i)%7].slice(0,3);grid.append(label)}
 const offset=(new Date(pickerYear,pickerMonth,1).getDay()-weekStart+7)%7;
 for(let day=1;day<=new Date(pickerYear,pickerMonth+1,0).getDate();day++){
  const key=dateKey(pickerYear,pickerMonth,day),button=document.createElement('button');
  button.type='button';button.textContent=day;button.setAttribute('aria-label',day+' de '+months[pickerMonth]+' de '+pickerYear);
  if(day===1)button.style.gridColumnStart=offset+1;
  button.setAttribute('aria-pressed',String($('eventDate').value===key));
  button.onclick=()=>chooseDeadline(key);grid.append(button);
 }
}
function chooseDeadline(key){$('eventDate').value=key;$('eventDate').dispatchEvent(new Event('change',{bubbles:true}));$('deadlinePicker').hidePopover();$('openDeadline').focus()}
$('deadlinePicker').addEventListener('beforetoggle',e=>{if(e.newState==='open'){const date=$('eventDate').value?dateFromKey($('eventDate').value):new Date();pickerYear=Math.min(2050,Math.max(2020,date.getFullYear()));pickerMonth=date.getMonth();drawDeadline()}});
$('deadlineMonth').onchange=$('deadlineYear').onchange=()=>{pickerYear=+$('deadlineYear').value;pickerMonth=+$('deadlineMonth').value;drawDeadline()};
for(const [id,step] of [['deadlinePrev',-1],['deadlineNext',1]])$(id).onclick=()=>{const d=new Date(pickerYear,pickerMonth+step,1);pickerMonth=d.getMonth();pickerYear=d.getFullYear();drawDeadline()};
$('deadlineToday').onclick=()=>{const d=new Date();chooseDeadline(dateKey(d.getFullYear(),d.getMonth(),d.getDate()))};
$('eventDate').onkeydown=e=>{if(e.key==='ArrowDown'&&e.altKey){e.preventDefault();$('openDeadline').click()}};
const calendarCardRows=new ResizeObserver(entries=>{
 for(const {target} of entries)sizeCalendarCard(target);
});
function sizeCalendarCard(card){
 const rows=Math.ceil((card.getBoundingClientRect().height+5)/4);
 card.style.gridRowEnd="span "+Math.max(1,rows);
}
function renderCalendar(){
 calendarCardRows.disconnect();const grid=$('calendarGrid');const first=new Date(year,month,1);const last=new Date(year,month+1,0);const start=(first.getDay()-weekStart+7)%7;const count=Math.ceil((start+last.getDate())/7)*7;const visible=visibleEvents();let html='';for(let i=0;i<count;i++){const day=i-start+1;const inMonth=day>=1&&day<=last.getDate();const d=new Date(year,month,day);const key=dateKey(d.getFullYear(),d.getMonth(),d.getDate());const items=visible.filter(e=>e.date===key).sort(doneLast);const isToday=d.toDateString()===today.toDateString();html+=`<div class="day-cell ${inMonth?'':'other-month'} ${isToday?'today':''}" data-date="${key}"><div class="day-top"><div class="day-number-wrap"><span class="day-number">${d.getDate()}</span>${items.length?`<span class="day-count">${items.length} ${items.length===1?'item':'itens'}</span>`:''}</div>${inMonth?`<button class="add-day" data-add-date="${key}" title="Adicionar conteúdo">＋</button>`:''}</div><div class="event-list">${items.map(e=>cardHtml(e)).join('')}</div></div>`}grid.innerHTML=html;
 for(const card of grid.querySelectorAll(".event-list .event-card")){
  sizeCalendarCard(card);
  calendarCardRows.observe(card);
 }
 grid.querySelectorAll('[data-add-date]').forEach(b=>b.onclick=()=>openEvent(null,b.dataset.addDate));grid.querySelectorAll('.day-cell').forEach(cell=>{cell.addEventListener('dragenter',e=>e.preventDefault());cell.addEventListener('dragover',e=>{e.preventDefault();cell.classList.add('drag-over');if(e.dataTransfer)e.dataTransfer.dropEffect=e.dataTransfer.types.includes('application/x-studio-client')?'copy':'move'});cell.addEventListener('dragleave',()=>cell.classList.remove('drag-over'));cell.addEventListener('drop',e=>{e.preventDefault();cell.classList.remove('drag-over');const date=cell.dataset.date;const plain=e.dataTransfer.getData('text/plain');const clientId=e.dataTransfer.getData('application/x-studio-client')||(plain?.startsWith('client:')?plain.slice(7):'');if(clientId&&clientById(clientId)){const dt=dateFromKey(date);if(dt.getFullYear()>=2020&&dt.getFullYear()<=2050)openEvent(null,date,clientId,e.dataTransfer.getData('application/x-studio-group')||undefined);return}const raw=e.dataTransfer.getData('application/x-lantana-card')||draggedId||plain;const id=raw?.startsWith('client:')?'':raw;const ev=state.events.find(x=>x.id===id);if(ev&&date){const dt=dateFromKey(date);if(dt.getFullYear()>=2020&&dt.getFullYear()<=2050){ev.originalDate ||= ev.date;ev.date=date;save();render()}}})});attachCardEvents(grid)}
function renderKanban(){const board=$('kanbanBoard');const mode=$('kanbanGroup').value;const events=visibleEvents().filter(e=>e.date.startsWith(dateKey(year,month,1).slice(0,7))).sort(doneLast);let groups=[];if(mode==='stage'){groups=stages.map(s=>({key:s.id,label:s.label,items:events.filter(e=>(e.stage||'todo')===s.id)}))}else if(mode==='approval'){
 groups=Object.entries(approvals).map(([key,{label}])=>({key,label,items:events.filter(e=>(e.approval||'none')===key)}));
}else{
 groups=materialChoices(true).filter(m=>!m.archived||events.some(e=>e.category===m.id)).map(({id,name})=>({key:id,label:name,items:events.filter(e=>e.category===id)}));
 if(events.some(e=>!e.category))groups.push({key:'',label:'Sem tag',items:events.filter(e=>!e.category)});
}
 const positions=new Map([...board.querySelectorAll('[data-lane]')].map(col=>[col.dataset.lane,col.querySelector('.kanban-items').scrollTop]));
 $('kanbanSummary').textContent=`${events.length} ${events.length===1?'item':'itens'} no filtro atual`;board.innerHTML=groups.length?groups.map(g=>`<div class="kanban-column" data-lane="${esc(g.key)}"><div class="kanban-column-head"><span class="kanban-title">${esc(g.label)}</span><span class="kanban-count">${g.items.length}</span></div><div class="kanban-items">${g.items.length?g.items.map(e=>cardHtml(e,true)).join(''):'<div class="kanban-empty">Nenhum conteúdo</div>'}</div></div>`).join(''):'<div class="empty-state"><strong>Nenhum conteúdo</strong>Adicione um item para começar.</div>';
 board.querySelectorAll('.kanban-column').forEach(col=>{col.querySelector('.kanban-items').scrollTop=positions.get(col.dataset.lane)||0;col.addEventListener('dragover',e=>{e.preventDefault();col.classList.add('drag-over');if(e.dataTransfer)e.dataTransfer.dropEffect=e.dataTransfer.types.includes('application/x-studio-client')?'copy':'move'});col.addEventListener('dragleave',()=>col.classList.remove('drag-over'));col.addEventListener('drop',e=>{e.preventDefault();col.classList.remove('drag-over');const plain=e.dataTransfer.getData('text/plain');const clientId=e.dataTransfer.getData('application/x-studio-client')||(plain?.startsWith('client:')?plain.slice(7):'');if(clientId&&clientById(clientId)){const now=new Date();const date=(now.getFullYear()===year&&now.getMonth()===month)?dateKey(year,month,now.getDate()):dateKey(year,month,1);openEvent(null,date,clientId,e.dataTransfer.getData('application/x-studio-group')||undefined);return}const id=plain||draggedId;const ev=state.events.find(x=>x.id===id);if(!ev)return;const key=col.dataset.lane;if(mode==='stage'){setStage(ev,key)}else if(mode==='approval'){ev.approval=key}else{ev.category=key}save();render()})});attachCardEvents(board)}
function renderItemLabels(){
 const {singular,plural}=state.itemLabels;
 $('clientsTitle').textContent=plural;$('manageClients').title=$('manageClients').ariaLabel=plural;
 $('addClientBtn').textContent='＋';$('addClientBtn').title=$('addClientBtn').ariaLabel='Adicionar '+singular;
 $('quickItem').title='Adicionar '+singular;$('quickItem').setAttribute('aria-label',$('quickItem').title);
 $('newClientTitle').textContent='Adicionar '+singular;


 document.querySelector('label[for=eventClient]').textContent=singular;
 $('memberLabel').textContent=plural;$('chooseMembers').textContent='＋';$('chooseMembers').title=$('chooseMembers').ariaLabel='Adicionar '+singular;
 document.querySelector('label[for="newClientBrand"]').textContent='Vínculo';
 $('newClientBrand').options[0].textContent='Sem grupo';
 $('newClientName').placeholder=singular;
 document.querySelector('#clientsBackdrop .field-help').textContent='A cor identifica cada cadastro no calendário.';
}
$('editLabels').onclick=()=>{$('singularLabel').value=state.itemLabels.singular;$('pluralLabel').value=state.itemLabels.plural;openModal('labelDialog');$('singularLabel').focus()};
$('labelForm').onsubmit=e=>{
 e.preventDefault();
 const singular=$('singularLabel').value.trim(),plural=$('pluralLabel').value.trim();
 if(!singular||!plural)return;
 state.itemLabels={singular,plural};save();render();
 closeModal('labelDialog');
};
const importantDragType = 'application/x-lantana-important';
const importantButton = $('importantFilter');
const doneButton = $('toggleDone');
const itemsButton = $('toggleItems');
function updateTaskViewControls(){
 const trash = view === 'trash';
 const doneLabel = hideDone ? 'Mostrar concluídos' : 'Ocultar concluídos';
 doneButton.hidden = trash;
 doneButton.title = doneLabel;
 doneButton.setAttribute('aria-label', doneLabel);
 doneButton.setAttribute('aria-pressed', String(hideDone));
 doneButton.innerHTML = '<svg class="content-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
  (hideDone ? '<path d="m3 3 18 18M10 5c5-1 9 2 12 7a19 19 0 0 1-4 4M6 6a19 19 0 0 0-4 6c4 6 10 9 15 6"/>' : '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>') + '</svg>';
 importantButton.setAttribute('aria-pressed', String(importantOnly));
}
importantButton.innerHTML = icon('alert');
importantButton.title = 'Filtrar importantes ou arrastar para marcar um card';
importantButton.setAttribute('aria-label', 'Filtrar tarefas importantes');
importantButton.onclick = () => { importantOnly = !importantOnly; render(); };
importantButton.ondragstart = event => {
 event.dataTransfer.effectAllowed = 'copy';
 event.dataTransfer.setData(importantDragType, '1');
};
doneButton.onclick = () => { hideDone = !hideDone; render(); };
itemsButton.innerHTML = '<svg class="content-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
itemsButton.onclick = () => {
 const collapsed = itemsButton.closest('.items-panel').classList.toggle('collapsed');
 $('filterGroups').hidden = collapsed;
 itemsButton.setAttribute('aria-expanded', String(!collapsed));
 itemsButton.setAttribute('aria-label', collapsed ? 'Expandir itens' : 'Recolher itens');
};
function importantDropTarget(event){
 if (!event.dataTransfer?.types.includes(importantDragType)) return null;
 return event.target.closest('#calendarGrid .event-card, #kanbanBoard .event-card');
}
document.addEventListener('dragover', event => {
 if (!importantDropTarget(event)) return;
 event.preventDefault();
 event.stopPropagation();
 event.dataTransfer.dropEffect = 'copy';
}, true);
document.addEventListener('drop', event => {
 if (!event.dataTransfer?.types.includes(importantDragType)) return;
 event.preventDefault();
 event.stopPropagation();
 const card = importantDropTarget(event);
 const task = card && state.events.find(entry => entry.id === card.dataset.event);
 if (!task || task.important === true) return;
 task.important = true;
 save();
 render();
}, true);

function render(){updateTaskViewControls();sessionStorage.setItem(spaces.viewportKey,JSON.stringify({year,month}));$('weekStartBtn').hidden=view!=='calendar';$('todayBtn').parentElement.hidden=view==='trash';renderItemLabels();if(cleanup())save();renderWorkspaceNotes();updateMonthLabel();renderFilters();$('calendarView').classList.toggle('hidden',view!=='calendar');$('kanbanView').classList.toggle('hidden',view!=='kanban');$('kanbanControls').hidden=view!=='kanban';$('trashView').classList.toggle('hidden',view!=='trash');document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===view));if(view==='calendar')renderCalendar();else if(view==='kanban')renderKanban();else renderTrash()}
function openModal(id){const el=$(id);if(el instanceof HTMLDialogElement)el.showModal();else el.classList.add('open')}
function closeModal(id){const el=$(id);if(el instanceof HTMLDialogElement)el.close();else el.classList.remove('open')}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeModal(b.dataset.close));document.querySelectorAll('.modal-backdrop').forEach(b=>b.addEventListener('click',e=>{if(e.target===b)closeModal(b.id)}));
function fillClientSelect(selected,previous){
 const clients=[...state.clients];
 if(previous&&selected&&!clientById(selected))clients.push({id:selected,name:previous.clientName||'Item removido'});
 $('eventClient').innerHTML=clients.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
 if(clients.some(c=>c.id===selected))$('eventClient').value=selected;
}
function fillMaterials(selected){
 const choices=materialChoices(true).filter(m=>!m.archived||m.id===selected);
 $('eventCategory').innerHTML='<option value="">Sem tag</option>'+choices.map(m=>`<option value="${esc(m.id)}">${esc(m.name)}</option>`).join('');
 if(choices.some(m=>m.id===selected))$('eventCategory').value=selected;
}
function approvalOptions(){return Object.entries(approvals).map(([id,{label}])=>`<option value="${id}">${label}</option>`).join('');
}
function colorApproval(select){select.previousElementSibling.className='approval-dot '+select.value}
function syncChanges(){colorApproval($('eventApproval')); $('changesField').hidden=$('eventApproval').value!=='changes'; }
$('eventApproval').onchange=syncChanges;
function fillApprovals(selected){
 $('eventApproval').innerHTML=approvalOptions();
 $('eventApproval').value=Object.hasOwn(approvals,selected)?selected:'none';syncChanges();
}
const nameWidths=new ResizeObserver(entries=>{
 for(const {target} of entries)target.classList.toggle('clipped',target.scrollWidth>target.clientWidth);
});
function openEventDetail(id, deleted=false){
 nameWidths.disconnect();
 const ev=(deleted ? state.trash : state.events).find(item=>item.id===id);
 if(!ev)return;
 const client=clientById(ev.clientId);
 const meta=$('detailMeta');
 meta.style.setProperty('--detail-client',taskColor(ev));
 meta.innerHTML=`${deleted ? esc(stageLabel(ev.stage)) : stageCheckbox(ev)}
  ${deleted?approvalBadge(ev.approval):'<span class="approval-control"><i aria-hidden="true" class="approval-dot"></i><select aria-label="Status de aprovação" id="detailApproval">'+approvalOptions()+'</select></span>'}
  <span class="content-item">${icon('hash')}${esc(formatLabel(ev))}</span><span class="content-item" id="detailDate"></span>`;
 if(!deleted){
  const select=$('detailApproval');
  select.value=ev.approval||'none';colorApproval(select);
  select.onchange=()=>{colorApproval(select);ev.approval=select.value;save();render()};
 }
 initStageCheckbox(meta,()=>{
  advanceStage(ev);
  openEventDetail(id);
  meta.querySelector('[data-stage-toggle]').focus();
 });
 $('detailTitle').textContent=ev.title||'Conteúdo sem título';
 const context=state.ecosystems.find(g=>g.id===ev.ecosystemId)?.name||ev.ecosystemName;
 const eyebrow=$('detailEyebrow');
 const groupColor=state.ecosystems.find(g=>g.id===ev.ecosystemId)?.color;
 eyebrow.style.setProperty('--eyebrow-color',(ev.ecosystemId?groupColor:client?.personalColor)||taskColor(ev));
 eyebrow.textContent=[context,client?.name||ev.clientName||'Item removido'].filter(Boolean).join(' | ');
 eyebrow.title=eyebrow.textContent;

 for(const entry of meta.querySelectorAll('.content-item')){
  entry.title=entry.textContent;nameWidths.observe(entry);
 }
 const date=dateFromKey(ev.date);
 const day=`${String(date.getDate()).padStart(2,'0')}/${months[date.getMonth()].slice(0,3).toLowerCase()}/${String(date.getFullYear()).slice(-2)}`;
 $('detailDate').innerHTML=`${icon('calendar')}<time datetime="${esc(ev.date)}">${esc(day)}</time>`;
 $('detailMissing').innerHTML=ev.needsInfo?`${icon('alert')}Faltam informações ou arquivos`:'';
 $('detailChangesSection').hidden=!ev.changes;
 $('detailChanges').textContent=ev.changes||'';
 $('detailNotes').innerHTML=description(ev)||'Nenhuma descrição cadastrada.';
 $('detailLinksLabel').innerHTML=`${icon('link')}Links`;
 $('detailLinks').innerHTML=extractLinks(ev.changes||'').map(link=>`<a class="notes-link" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join('');
 $('detailLinks').parentElement.hidden=!$('detailLinks').childElementCount;renderAttachments(ev.attachments||[]);
 ['editDetailEvent','trashDetailEvent','duplicateDetailEvent'].forEach(button=>$(button).dataset.eventId=id);
 for(const key of ['editDetailEvent','duplicateDetailEvent','trashDetailEvent']) $(key).hidden=deleted;
 $('restoreDetail').hidden=$('purgeDetail').hidden=!deleted;
 $('restoreDetail').onclick=()=>changeTrashItem(id,true);
 $('purgeDetail').onclick=()=>changeTrashItem(id,false);
 openModal('eventDetailBackdrop');
}
$('editDetailEvent').onclick=()=>{const id=$('editDetailEvent').dataset.eventId;closeModal('eventDetailBackdrop');openEvent(id)};
$('duplicateDetailEvent').onclick=()=>{
 const id=$('duplicateDetailEvent').dataset.eventId;
 if(!state.events.some(x=>x.id===id))return;
 closeModal('eventDetailBackdrop');
 openEvent(id);
 draftFiles=[];showFiles();
 $('eventId').value='';
 $('eventStage').value='todo';
 $('eventChanges').value='';
 fillApprovals('none');
 $('eventModalTitle').textContent='Duplicar conteúdo';
 $('deleteEvent').classList.add('hidden');
};
function taskColor(ev){
 const c=clientById(ev.clientId);
 return state.ecosystems.find(g=>g.id===ev.ecosystemId)?.color||ev.clientColor||c?.personalColor||'#91b8b0';
}
function fillTaskGroups(selected,ev){
 const c=clientById($('eventClient').value);
 const ids=c?.groups||[];
 const groups=state.ecosystems;
 const input=$('taskGroup');
 input.innerHTML='<option value="">Sem grupo</option>'+groups.map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('');
 if(selected&&!groups.some(g=>g.id===selected)&&ev)input.add(new Option(ev.ecosystemName||'Grupo anterior',selected));
 input.value=selected==='independent'?'':selected??(ids.length===1?ids[0]:'');
}
$('eventClient').onchange=()=>fillTaskGroups($('taskGroup').value||undefined);
let itemFromCard=false;
$('quickItem').onclick=()=>startItemForm(true);
$('newListTag').onclick=$('quickTag').onclick=()=>{$('quickTagForm').reset();openModal('quickTagDialog')};
$('quickTagForm').onsubmit=e=>{
 e.preventDefault();
 const tag=writeMaterial($('quickTagName').value);
 if(!tag)return;
 closeModal('quickTagDialog');
 if($('materialsDialog').classList.contains('open')){
  if(!searchKey(tag.name).includes(searchKey($('materialSearch').value.trim())))$('materialSearch').value='';
  renderMaterials();
  Array.from($('materialList').children).find(row=>row.dataset.material===tag.id)?.scrollIntoView({block:'nearest'});
  $('newListTag').focus();
 }else{fillMaterials(tag.id);$('eventCategory').focus()}
};
function openEvent(id=null,date=null,preferredClientId=null,sourceGroup){
 const ev=state.events.find(item=>item.id===id);
 fileBatch++;$('filePicker').disabled=$('eventForm').querySelector('[type=submit]').disabled=false;
 $('eventForm').reset();
 document.querySelector('.editor-scroll').scrollTop=0;

 draftFiles=[...(ev?.attachments||[])];showFiles();
 $('eventId').value=ev?.id||'';
 const selected=preferredClientId||ev?.clientId||(selectedClientIds?.size===1?JSON.parse([...selectedClientIds][0])[1]:state.clients[0]?.id);
 fillClientSelect(selected,ev);
 fillMaterials(ev?.category);
 fillTaskGroups(ev?ev.ecosystemId:(sourceGroup??(selectedClientIds?.size===1?JSON.parse([...selectedClientIds][0])[0]:undefined)),ev);
 fillApprovals(ev?.approval);
 $('eventTitle').value=ev?.title||'';
 $('eventDate').value=ev?.date||date||dateKey(year,month,1);
 $('eventStage').value=ev?.stage||'todo';
 $('eventImportant').checked = ev?.important === true;
 $('eventNeedsInfo').value=ev?.needsInfo?'yes':'no';
 $('eventChanges').value=ev?.changes||'';
 editor.innerHTML=description(ev||{});
 $('eventModalTitle').textContent=ev?'Editar conteúdo':'Novo conteúdo';
 $('deleteEvent').classList.toggle('hidden',!ev);
 openModal('eventBackdrop');
}
let draftFiles=[];
const fileTypes={png:'image/png',jpeg:'image/jpeg',jpg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',avif:'image/avif',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',m4a:'audio/mp4',flac:'audio/flac',pdf:'application/pdf',txt:'text/plain',md:'text/plain',csv:'text/plain'};
function extension(file){return file.name.split('.').pop().toLowerCase()}
function fileType(file){return fileTypes[extension(file)]||file.type||'application/octet-stream'}
function wordText(bytes,ext){
 const compound=CFB.read(bytes,{type:'array'});
 const part=name=>{const file=CFB.find(compound,'/'+name);if(!file)throw Error();return new Uint8Array(file.content)};
 if(ext==='docx'){
  const xml=new DOMParser().parseFromString(new TextDecoder().decode(part('word/document.xml')),'application/xml');
  return Array.from(xml.getElementsByTagNameNS('*','p'),p=>Array.from(p.getElementsByTagNameNS('*','t'),t=>t.textContent).join('')).join('\n');
 }
 const word=part('WordDocument'),header=new DataView(word.buffer);
 if(header.getUint16(10,true)&0x100)throw Error();
 const table=part(header.getUint16(10,true)&0x200?'1Table':'0Table'),data=new DataView(table.buffer);
 let pos=header.getUint32(0x1a2,true);
 while(table[pos]===1)pos+=3+data.getUint16(pos+1,true);
 if(table[pos]!==2)throw Error();
 const pieces=(data.getUint32(pos+1,true)-4)/12;
 if(!Number.isSafeInteger(pieces)||pieces<0||pos+9+12*pieces>table.length)throw Error();
 const result=[];pos+=5;
 for(let i=0;i<pieces;i++){
  const length=data.getUint32(pos+4*i+4,true)-data.getUint32(pos+4*i,true);
  const offset=data.getUint32(pos+4*(pieces+1)+8*i+2,true);
  const compressed=Boolean(offset&0x40000000),start=(offset&0x3fffffff)/(compressed?2:1);
  result.push(new TextDecoder(compressed?'windows-1252':'utf-16le').decode(word.subarray(start,start+length*(compressed?1:2))));
 }
 return result.join('').replace(/\r/g,'\n').replace(/[\x00-\x08\x0e-\x1f]/g,'');
}
const preview=$('attachmentPreview');
let previewUrl;
preview.addEventListener('close',()=>{ $('previewBody').replaceChildren();$('previewDownload').removeAttribute('href');URL.revokeObjectURL(previewUrl) });
$('previewClose').onclick=()=>preview.close();
function previewFile(file){
 const bytes=Uint8Array.from(atob(attachmentData(file)),c=>c.charCodeAt(0)),type=fileType(file),ext=extension(file);
 previewUrl=URL.createObjectURL(new Blob([bytes],{type}));
 $('previewName').textContent=file.name;$('previewDownload').download=file.name;$('previewDownload').href=previewUrl;
 const host=$('previewBody');host.replaceChildren();
 let el;
 if(type.startsWith('image/')){el=document.createElement('img');el.alt=file.name;el.src=previewUrl}
 else if(type.startsWith('audio/')){el=document.createElement('audio');el.controls=true;el.src=previewUrl}
 else if(type==='application/pdf'){el=document.createElement('object');el.type=type;el.data=previewUrl;el.textContent='Use Baixar para abrir o PDF no seu leitor.'}
 else{
  el=document.createElement('pre');
  try{
   if(type.startsWith('text/'))el.textContent=new TextDecoder().decode(bytes);
   else if(['doc','docx'].includes(ext))el.textContent=wordText(bytes,ext);
   else throw Error();
  }catch{el.textContent='Prévia indisponível. Use Baixar para abrir o arquivo.'}
 }
 host.append(el);preview.showModal();
}
function renderAttachments(files){
 const host=$('detailAttachments');host.replaceChildren();host.hidden=!files.length;
 for(const file of files){
  const button=document.createElement('button');button.type='button';button.className='file-thumb';button.title=file.name;button.setAttribute('aria-label','Abrir '+file.name);
  if(fileType(file).startsWith('image/')){
   const image=document.createElement('img');image.alt='';image.src='data:'+fileType(file)+';base64,'+attachmentData(file);button.append(image);
  }else button.textContent=extension(file).slice(0,6).toUpperCase();
  button.onclick=()=>previewFile(file);host.append(button);
 }
}
let fileBatch=0;
$('filePicker').onchange=async function(){
 const batch=++fileBatch,files=Array.from(this.files),submit=$('eventForm').querySelector('[type=submit]');
 this.value='';this.disabled=submit.disabled=true;
 try{
  const added=await Promise.all(files.map(file=>new Promise((resolve,reject)=>{
   const reader=new FileReader();reader.onerror=reject;
   reader.onload=()=>resolve({name:file.name,type:file.type,data:reader.result.split(',')[1]});
   reader.readAsDataURL(file);
  })));
  if(batch===fileBatch){draftFiles.push(...added);showFiles()}
 }catch{alert('Não foi possível ler o arquivo.')}
 finally{if(batch===fileBatch)this.disabled=submit.disabled=false}
};

function showFiles(){
 const list=$('uploadList');
 list.hidden=!draftFiles.length;
 list.replaceChildren();
 draftFiles.forEach((file,index)=>{
  const row=document.createElement('div');
  row.textContent=file.name;
  const remove=document.createElement('button');
  remove.type='button';remove.className='btn';remove.innerHTML='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>';remove.title='Remover anexo';remove.setAttribute('aria-label','Remover '+file.name);
  remove.onclick=()=>{draftFiles.splice(index,1);showFiles()};
  row.append(remove);list.append(row);
 });
}
$('closeEditor').onclick=()=>{const id=$('eventId').value;closeModal('eventBackdrop');if(id)openEventDetail(id)};
$('eventForm').addEventListener('submit',e=>{
 e.preventDefault();
 const id=$('eventId').value||`ev-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
 const date=$('eventDate').value;
 const d=dateFromKey(date);
 if(d.getFullYear()<2020||d.getFullYear()>2050){alert('O planner está configurado de 2020 a 2050.');return}
 const title=$('eventTitle').value.trim();
 if(!title)return;
 const idx=state.events.findIndex(item=>item.id===id);
 const previous=state.events[idx];
 const client=clientById($('eventClient').value);
 const entry={
  ...previous,id,title,date,clientId:$('eventClient').value,
  clientName:client?.name||previous?.clientName||'Item removido',
  ecosystemId:$('taskGroup').value,
  ecosystemName:state.ecosystems.find(g=>g.id===$('taskGroup').value)?.name||'',
  clientColor:state.ecosystems.find(g=>g.id===$('taskGroup').value)?.color||(previous?.clientId===client?.id&&previous?.ecosystemId===$('taskGroup').value?previous?.clientColor:null)||client?.personalColor||'#91b8b0',
  brand:client?.brand||previous?.brand||'other',
  category:$('eventCategory').value,approval:$('eventApproval').value,
  changes:$('eventChanges').value.trim(),
  important: $('eventImportant').checked,
  needsInfo:$('eventNeedsInfo').value==='yes',notes:editor.innerText.trim(),notesHtml:cleanRich(editor.innerHTML),
  links:'',updatedAt:new Date().toISOString(),
  originalDate:previous?.originalDate||previous?.date||date
 };
 setStage(entry,$('eventStage').value);
 const dialog=$('eventBackdrop');
 if(dialog.inert)return;
 dialog.inert=true;
 try{
  if(draftFiles.length)entry.attachments=draftFiles.slice();
  else delete entry.attachments;
  const events=state.events.slice();
  if(idx>=0)events[idx]=entry;
  else events.push(entry);
  const groupId=entry.ecosystemId;
  const clients=client && groupId && state.ecosystems.some(g=>g.id===groupId) && !client.groups.includes(groupId)
   ? state.clients.map(c=>{if(c!==client)return c;const updated={...c,groups:[...c.groups,groupId]};applyGroupColor(updated);return updated})
   : state.clients;
  writePlanner({...state,events,clients});
  state.clients=clients;
  state.events=events;
 }catch(error){
  alert('Não foi possível salvar. Confira o espaço disponível no disco.');
  return;
 }finally{dialog.inert=false}
 year=d.getFullYear();
 month=d.getMonth();
 closeModal('eventBackdrop');
 render();
 if(previous)openEventDetail(id);
});
function doneLast(a,b){return Number(a.stage==='done')-Number(b.stage==='done')||a.date.localeCompare(b.date)}
const DAY=86400000;
function setStage(ev,stage){
 if(stage==='done'&&!ev.doneAt)ev.doneAt=new Date().toISOString();
 if(stage!=='done')delete ev.doneAt;
 ev.stage=stage;
}
function cleanup(){let changed=false;state.trash ||= [];const now=Date.now();for(const ev of [...state.events]){if(!ev.originalDate){ev.originalDate=ev.date;changed=true}if(ev.stage==='done'){if(!ev.doneAt){ev.doneAt=new Date(now).toISOString();changed=true}const t=Date.parse(ev.doneAt);if(now-t>=15*DAY){state.trash.push({...ev,deletedAt:new Date(t+15*DAY).toISOString()});state.events=state.events.filter(x=>x.id!==ev.id);changed=true}}}const before=state.trash.length;state.trash=state.trash.filter(e=>!(now-Date.parse(e.deletedAt)>=30*DAY));const noteCount=state.notes.length;state.notes=state.notes.filter(note=>!(now-Date.parse(note.deletedAt)>=30*DAY));return changed||before!==state.trash.length||noteCount!==state.notes.length}
function trashEvent(id){const ev=state.events.find(x=>x.id===id);if(!ev||!confirm('Mover este conteúdo para a lixeira?'))return;state.trash ||= [];state.trash.push({...ev,deletedAt:new Date().toISOString()});state.events=state.events.filter(x=>x.id!==id);closeModal('eventBackdrop');closeModal('eventDetailBackdrop');save();render()}
$('deleteEvent').onclick=()=>trashEvent($('eventId').value);$('trashDetailEvent').onclick=()=>trashEvent($('trashDetailEvent').dataset.eventId);
function changeTrashItem(id, restore){
 if(state.trash.some(item=>item.id===id))changeTrashSelection([id],[],restore);
}
function renderTrash(){
 const host=$('trashGrid');
 const items=state.trash.filter(matchesItemFilter).sort((a,b)=>(a.originalDate||a.date).localeCompare(b.originalDate||b.date));
 $('emptyTrash').disabled=!state.trash.length&&!state.notes.some(note=>note.deletedAt);
 host.innerHTML=items.length?'':'<div class="empty-state">A lixeira está vazia.</div>';
 for(const item of items){
  host.insertAdjacentHTML('beforeend',cardHtml({...item,date:item.originalDate||item.date},true));
  const card=host.lastElementChild;
  card.draggable=false;
  const title=card.querySelector('.event-title');
  const opener=document.createElement('button');
  opener.type='button';opener.className='trash-open';opener.textContent=title.textContent;
  title.replaceChildren(opener);
  card.insertAdjacentHTML('beforeend',`<div class="kanban-date">Excluído em ${new Date(item.deletedAt).toLocaleDateString('pt-BR')}</div><div class="trash-actions"><button type="button" class="detail-edit trash-tool" data-restore aria-label="Restaurar" title="Restaurar"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10a8 8 0 1 0-1 7M20 4v6h-6"/></svg></button><button type="button" class="detail-edit trash-tool danger" data-purge aria-label="Excluir permanentemente" title="Excluir permanentemente"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div>`);
  if(trashSelecting){
   card.querySelector('.trash-actions').hidden=true;
   opener.replaceWith(document.createTextNode(opener.textContent));
   addTrashCheckbox(card,'event',item.id);
   continue;
  }
  card.onclick=event=>{
   if(event.target.closest('[data-restore]'))changeTrashItem(item.id,true);
   else if(event.target.closest('[data-purge]'))changeTrashItem(item.id,false);
   else openEventDetail(item.id,true);
  };
 }
}
$('emptyTrash').onclick=()=>{if(confirm('Excluir definitivamente todos os itens da lixeira?')){state.trash=[];state.notes=state.notes.filter(note=>!note.deletedAt);save();render()}};
function actionIcon(id,label){
 const svg=$(id).innerHTML;
 return `<span aria-hidden="true">${svg}</span><span class="sr-only">${esc(label)}</span>`;
}
function checkedValues(root){
 return [...root.querySelectorAll('input:checked')].map(input=>input.value);
}
function writeMaterial(value,existing){
 const name=value.trim();
 if(!name)return;
 if(materialChoices().some(m=>m.id!==existing?.id&&m.name.localeCompare(name,'pt-BR',{sensitivity:'base'})===0)){alert('Essa tag já existe.');return}
 const item={id:existing?.id||'material-'+crypto.randomUUID(),name};
 state.materials=state.materials.filter(m=>m.id!==item.id).concat(item);
 save();render();return item;
}
const searchKey=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function setupSelection(button,host,boxes,onDelete,all){
 const inputs=[...host.querySelectorAll(boxes)];
 function sync(){const n=inputs.filter(x=>x.checked).length;all.checked=n>0;all.indeterminate=n>0&&n<inputs.length;button.disabled=!n}
 all.onchange=()=>{const select=!inputs.some(x=>x.checked);for(const x of inputs)x.checked=select;sync()};
 for(const x of inputs)x.onchange=sync;
 button.onclick=()=>{const ids=new Set(inputs.filter(x=>x.checked).map(x=>x.value));if(ids.size)onDelete(ids)};
 sync();
}
function showItems(clients){
 const host=$('clientManagementList'),button=$('editList'),all=$('allClients');
 $('removeSelected').hidden=true;all.parentElement.hidden=!editingList;
 $('cancelBulk').hidden=!editingList;
 button.classList.add('danger');button.innerHTML=actionIcon('trashDetailEvent','Excluir itens');
 button.title=button.ariaLabel=editingList?'Excluir seleção':'Selecionar itens para excluir';
 button.disabled=!clients.length;
 button.onclick=()=>{editingList=true;renderClientManagement()};
 $('cancelBulk').onclick=()=>{editingList=false;renderClientManagement()};
 host.innerHTML='<div class="client-tag-cloud">'+clients.map(c=>{
  const tag=editingList?'label':'div';
  return `<${tag} class="client-tag" data-client-row="${esc(c.id)}"><div class="client-tag-top">${editingList?`<input type="checkbox" value="${esc(c.id)}" data-select-client>`:`<input type="color" class="client-dot" aria-label="Cor de ${esc(c.name)}" value="${esc(c.color||'#91b8b0')}" ${c.groups.length?'disabled':''}>`}<span class="client-tag-name" ${editingList?'':'tabindex="0" title="Clique duas vezes para editar"'}>${esc(c.name)}</span></div></${tag}>`}).join('')+'</div>';
 if(editingList){
  setupSelection(button,host,'[data-select-client]',ids=>{
   if(!confirm('Excluir '+ids.size+' cadastro(s) de item? As tarefas serão preservadas.'))return;
   for(const ev of [...state.events,...state.trash])if(ids.has(ev.clientId)){ev.clientName=clientById(ev.clientId).name;ev.clientColor=taskColor(ev)}
   state.clients=state.clients.filter(c=>!ids.has(c.id));editingList=false;selectedClientIds=null;save();renderClientManagement();render();
  },all);return;
 }
 for(const row of host.querySelectorAll('[data-client-row]')){
  const c=clientById(row.dataset.clientRow),label=row.querySelector('.client-tag-name');
  row.querySelector('.client-dot').onchange=e=>{c.personalColor=c.color=e.target.value;save();render()};
  function edit(){
   if(label.querySelector('input')||!endInline())return;
   const check=document.createElement('button');check.className='inline-save';check.type='button';row.querySelector(".client-tag-top").append(check);
   beginInline(label,check,c.name,name=>{if(c.short===c.name)c.short=name;c.name=name;save();renderClientManagement();render()},renderClientManagement);
  }
  label.ondblclick=edit;label.onkeydown=e=>{if(e.key==='Enter'&&e.target===label)edit()};
 }
}
let inlineDraft=null;
function endInline(){
 if(!inlineDraft)return true;
 if(inlineDraft.input.value!==inlineDraft.start){warn(inlineDraft.label,[inlineDraft.input]);return false}
 const cancel=inlineDraft.cancel;inlineDraft=null;cancel();return true;
}
function beginInline(label,button,current,commit,cancel){
 const input=document.createElement('input');input.className='name-editor';input.maxLength=80;input.value=current;input.ariaLabel='Editar nome';
 label.replaceChildren(input);button.title=button.ariaLabel='Salvar nome';button.innerHTML=checkIcon;button.classList.add('inline-save');
 const size=()=>{const ctx=document.createElement('canvas').getContext('2d');ctx.font=getComputedStyle(input).font;input.style.width=Math.ceil(ctx.measureText(input.value||' ').width+10)+'px'};
 size();input.oninput=()=>{size();if(input.value===current)warningMarks.get(input)?.remove()};
 inlineDraft={input,label,start:current,cancel};
 button.onclick=()=>{if(!input.value.trim())return;inlineDraft=null;commit(input.value.trim())};
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();button.click()}};
 input.focus();input.select();
}
function deleteGroup(group){
 const d=$('deleteGroupDialog'), members=state.clients.filter(c=>c.groups.includes(group.id));
 const exclusive=new Set(members.filter(c=>c.groups.length===1).map(c=>c.id));
 const tasks=state.events.filter(e=>e.ecosystemId===group.id);
 $('delGroupTitle').textContent='Excluir '+group.name+'?';
 $('delItemText').textContent='Excluir itens exclusivos deste grupo ('+exclusive.size+')';
 $('delTaskText').textContent='Mover tarefas deste grupo para a lixeira ('+tasks.length+')';
 $('delItems').checked=$('delTasks').checked=false;
 $('delItems').disabled=!exclusive.size;$('delTasks').disabled=!tasks.length;
 $('confirmGroupDelete').onclick=()=>{
  const affected=new Set(tasks);
  if($('delTasks').checked){
   const deletedAt=new Date().toISOString();state.trash.push(...tasks.map(e=>({...e,deletedAt})));state.events=state.events.filter(e=>!affected.has(e));
  }
  for(const ev of [...state.events,...state.trash])if(ev.ecosystemId===group.id){ev.clientColor=group.color;ev.ecosystemName=group.name;ev.ecosystemId=''}
  if($('delItems').checked){for(const ev of [...state.events,...state.trash])if(exclusive.has(ev.clientId))ev.clientName=clientById(ev.clientId).name;state.clients=state.clients.filter(c=>!exclusive.has(c.id))}
  state.ecosystems=state.ecosystems.filter(g=>g.id!==group.id);setMembers(group,[]);
  activeGroup='all';selectedClientIds=null;save();d.close();renderClientManagement();render();
 };
 openModal('deleteGroupDialog');
}

let tagSelecting=false;
const tagOrder=new Intl.Collator('pt-BR',{sensitivity:'base',numeric:true});
function renderMaterials(){
 $('scrollLetter').hidden=true;
 const host=$('materialList');
 const term=searchKey($('materialSearch').value.trim());
 const tags=materialChoices().filter(m=>searchKey(m.name).includes(term)).sort((a,b)=>tagOrder.compare(a.name,b.name));
 let last=null;
 host.innerHTML=tags.map(m=>{
  const letter=Array.from(searchKey(m.name.trim()).toLocaleUpperCase('pt-BR'))[0]||'#';
  const heading=letter===last?'':`<li class="letter-heading"><span>${esc(letter)}</span></li>`;
  last=letter;
  return heading+`<li data-material="${esc(m.id)}"><span class="tag-name" tabindex="0" title="Clique duas vezes para editar">${esc(m.name)}</span><button class="tag-check inline-save" hidden type="button" data-edit></button><button class="tag-remove danger" type="button" data-remove title="Excluir tag" aria-label="Excluir ${esc(m.name)}">×</button></li>`;
 }).join('')||'<li>Nenhuma tag encontrada.</li>';
 const bulk=$('bulkTags'),all=$('allTags');
 bulk.innerHTML=actionIcon('trashDetailEvent','Excluir tags');bulk.disabled=false;all.parentElement.hidden=!tagSelecting;$('cancelTags').hidden=!tagSelecting;
 bulk.onclick=()=>{tagSelecting=true;renderMaterials()};$('cancelTags').onclick=()=>{tagSelecting=false;renderMaterials()};
 if(tagSelecting){
  for(const row of host.querySelectorAll('[data-material]')){
   const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.value=row.dataset.material;row.firstElementChild.removeAttribute('tabindex');row.firstElementChild.removeAttribute('title');label.append(box,row.firstElementChild);row.replaceChildren(label);
  }
  setupSelection(bulk,host,'input',ids=>{
   if(!confirm('Excluir '+ids.size+' tag(s) das opções de cadastro? As tarefas mantêm suas tags.'))return;
   for(const m of state.materials)if(ids.has(m.id))m.archived=true;
   for(const c of state.clients)c.categories=c.categories.filter(id=>!ids.has(id));
   tagSelecting=false;save();renderMaterials();render();
  },all);return;
 }
 host.querySelectorAll('[data-material]').forEach(row=>{
  const item=materialChoices().find(m=>m.id===row.dataset.material);
  const label=row.firstElementChild,edit=row.querySelector('[data-edit]');
  function rename(){
   if(label.querySelector('input')||!endInline())return;
   edit.hidden=false;row.querySelector('[data-remove]').hidden=true;
   beginInline(label,edit,item.name,name=>{if(writeMaterial(name,item))renderMaterials()},renderMaterials);
  }
  label.ondblclick=rename;label.onkeydown=e=>{if(e.key==='Enter'&&e.target===label)rename()};
  row.querySelector('[data-remove]').onclick=()=>{
   if(!confirm('Excluir esta tag das opções de cadastro? Os conteúdos existentes manterão sua tag.'))return;
   state.materials=state.materials.filter(m=>m.id!==item.id).concat({...item,archived:true});
   state.clients.forEach(c=>{c.categories=c.categories.filter(id=>id!==item.id)});
   save();renderMaterials();render();
  };
 });
}
$('manageMaterials').onclick=()=>{tagSelecting=false;$('materialSearch').value='';renderMaterials();openModal('materialsDialog')};
$('materialSearch').oninput=renderMaterials;
function ecosystemOptions(selected){
 return state.ecosystems.map(g=>`<option value="${esc(g.id)}" ${g.id===selected?'selected':''}>${esc(g.name)}</option>`).join('');
}
function updateEcoFields(){
 const enabled=$('newClientBrand').value==='eco';
 const creating=$('ecoAction').value==='new';
 $('ecoActionField').hidden=!enabled;
 $('ecoNameField').hidden=!enabled||!creating;
 $('ecoSelectField').hidden=!enabled||creating;
 const inherit=enabled&&!creating;
 $('newClientColor').disabled=inherit;
 if(inherit)$('newClientColor').value=state.ecosystems.find(g=>g.id===$('ecoSelect').value)?.color||'#91b8b0';
 $('ecoName').required=enabled&&creating;
 $('ecoSelect').required=enabled&&!creating;
}
$('newClientBrand').onchange=updateEcoFields;
$('ecoAction').onchange=updateEcoFields;$('ecoSelect').onchange=updateEcoFields;
function validGroupName(name,except){
 if(!name){alert('Informe o nome do grupo.');return false}
 if(state.ecosystems.some(g=>g.id!==except&&g.name.localeCompare(name,'pt-BR',{sensitivity:'base'})===0)){
  alert('Já existe um grupo com esse nome.');return false;
 }
 return true;
}
let editingList=false;
let activeGroup='all',editingGroup=null;
let draftMembers=new Set(),groupFromTask=false;
function memberButton(c,remove){
 const btn=document.createElement('button');btn.type='button';btn.className='category-pick';
 const dot=document.createElement('i');dot.className='dot';dot.style.backgroundColor=c.personalColor||c.color;
 btn.append(dot,document.createTextNode(c.name+(remove?' ×':'')));
 function mark(){
  const selected=draftMembers.has(c.id);
  btn.title=(selected?'Remover ':'Adicionar ')+c.name;
  if(!remove)btn.setAttribute('aria-pressed',String(selected));
 }
 mark();
 btn.onclick=()=>{
  if(draftMembers.has(c.id))draftMembers.delete(c.id);else draftMembers.add(c.id);
  mark();showMembers();
 };
 return btn;
}
function showMembers(){
 $('groupMembers').replaceChildren(...state.clients.filter(c=>draftMembers.has(c.id)).map(c=>memberButton(c,true)));
}
function showMemberResults(){
 const term=searchKey($('memberSearch').value.trim());
 const matches=state.clients.filter(c=>searchKey(c.name).includes(term));
 $('memberResults').replaceChildren(...matches.map(c=>memberButton(c,false)));
 if(!matches.length)$('memberResults').textContent='Nenhum resultado.';
}
$('chooseMembers').onclick=()=>{$('memberSearch').value='';showMemberResults();openModal('memberPicker')};
$('memberSearch').oninput=showMemberResults;
$('createTaskGroup').onclick=()=>editGroup(null,true);
function setMembers(group,ids){
 for(const c of state.clients){
  if(ids.includes(c.id)){if(!c.groups.includes(group.id))c.groups.push(group.id)}
  else c.groups=c.groups.filter(id=>id!==group.id);
  applyGroupColor(c);
 }
}
function editGroup(group,fromTask=false){
 groupFromTask=fromTask;
 editingGroup=group?.id;
 $('groupDialogTitle').textContent=group?'Editar grupo':'Criar grupo';
 $('groupName').value=group?.name||'';
 $('groupColor').value=group?.color||'#91b8b0';
 draftMembers=new Set(group?state.clients.filter(c=>c.groups.includes(group.id)).map(c=>c.id):[]);showMembers();
 openModal('groupDialog');
}
$('groupForm').onsubmit=e=>{
 e.preventDefault();
 const name=$('groupName').value.trim();
 if(!validGroupName(name,editingGroup))return;
 let group=state.ecosystems.find(g=>g.id===editingGroup);
 if(!group){group={id:'eco-'+crypto.randomUUID()};state.ecosystems.push(group)}
 group.name=name;group.color=$('groupColor').value;
 setMembers(group,[...draftMembers]);
 save();closeModal('groupDialog');if(groupFromTask){fillTaskGroups(group.id);$('taskGroup').focus()}else{activeGroup=group.id;renderClientManagement()}render();
};
function expandGroupRail(expanded){
 const button=$('toggleGroups');
 button.setAttribute('aria-expanded',String(expanded));
 button.title=expanded?'Recolher grupos':'Mostrar grupos';
 button.setAttribute('aria-label',button.title);
 $('ecoTabs').hidden=!expanded;
}
$('toggleGroups').onclick=()=>expandGroupRail($('ecoTabs').hidden);
$('cancelManagedGroup').onclick=()=>{
 editingList=false;renderClientManagement();$('ecoTools').querySelector('[data-edit]').focus();
};
$('newEco').onclick=()=>editGroup();
function renderManagedGroup(group){
 const tools=$('ecoTools'),host=$('clientManagementList');
 const color=group.color||'#91b8b0';
 tools.innerHTML=editingList
  ? `<input class="group-swatch" type="color" aria-label="Cor do grupo" value="${esc(color)}"><input id="managedName" aria-label="Nome do grupo" maxlength="80" value="${esc(group.name)}">`
  : `<i class="dot" style="background:${esc(color)}"></i><strong>${esc(group.name)}</strong><button class="detail-edit" data-edit title="Editar grupo" aria-label="Editar grupo">${actionIcon('editDetailEvent','Editar grupo')}</button><button class="detail-edit danger" data-delete title="Excluir grupo" aria-label="Excluir grupo">${actionIcon('trashDetailEvent','Excluir grupo')}</button>`;
 host.innerHTML='<div class="client-tag-cloud">'+state.clients.filter(c=>c.groups.includes(group.id)).map(c=>`<div class="client-tag"><span class="client-tag-name">${esc(c.name)}</span></div>`).join('')+'</div>';
 tools.querySelector('[data-edit]').onclick=()=>editGroup(group);
 tools.querySelector('[data-delete]').onclick=()=>deleteGroup(group);
}
function renderClientManagement(){
 $('clientManagementList').onclick=$('clientManagementList').onchange=null;
 const tabs=[{id:'all',label:'Todos'},{id:'independent',label:'Sem grupo'},...state.ecosystems.map(g=>({id:g.id,label:g.name,color:g.color||'#91b8b0'}))];
 if(!tabs.some(t=>t.id===activeGroup))activeGroup='all';
 const group=state.ecosystems.find(g=>g.id===activeGroup);
 $('ecoTabs').innerHTML=tabs.map(t=>`<button class="btn" data-group-tab="${esc(t.id)}" aria-pressed="${activeGroup===t.id}">${t.color?`<span class="dot" aria-hidden="true" style="background-color:${esc(t.color)}"></span>`:''}<span>${esc(t.label)}</span></button>`).join('');
 $('ecoTabs').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{editingList=false;activeGroup=btn.dataset.groupTab;renderClientManagement()});
 const tools=$('ecoTools');
 tools.replaceChildren();
 $('editList').parentElement.hidden=!!group;
 $('memberActions').hidden=!group||!editingList;
 if(group){editingList=false;$('memberActions').hidden=true;renderManagedGroup(group);return}
 const host=$('clientManagementList');
 const clients=state.clients.filter(c=>activeGroup==='all'||(activeGroup==='independent'?!c.groups.length:c.groups.includes(activeGroup)));
 showItems(clients);
}
$('manageClients').onclick=()=>{editingList=false;activeGroup='all';renderClientManagement();openModal('clientsBackdrop')};
$('addClientBtn').onclick=()=>startItemForm(false);
function startItemForm(fromCard){itemFromCard=fromCard;$('clientForm').reset();$('ecoSelect').innerHTML=ecosystemOptions();$('ecoAction').querySelector('option[value=existing]').disabled=!state.ecosystems.length;$('newClientColor').value='#91b8b0';const group=fromCard?$('taskGroup').value:activeGroup;if(state.ecosystems.some(g=>g.id===group)){$('newClientBrand').value='eco';$('ecoAction').value='existing';$('ecoSelect').value=group}updateEcoFields();openModal('newClientBackdrop')};
$('clientForm').addEventListener('submit',e=>{e.preventDefault();const name=$('newClientName').value.trim();if(!name)return;let cluster;
 if($('newClientBrand').value==='eco'){
  if($('ecoAction').value==='new'){
   const groupName=$('ecoName').value.trim();
   if(!validGroupName(groupName))return;
   cluster='eco-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
   const group={id:cluster,name:groupName,color:$('newClientColor').value};state.ecosystems.push(group);
  }else{
   cluster=$('ecoSelect').value;
   if(!state.ecosystems.some(g=>g.id===cluster)){alert('Selecione um grupo.');return}
  }
 }
 const id=`custom-${Date.now()}-${Math.random().toString(36).slice(2,5)}`;const brand=`custom-${Date.now()}`;state.clients.push({id,name,short:$('newClientShort').value.trim()||name,categories:[],brand,cluster,groups:cluster?[cluster]:[],personalColor:$('newClientColor').value,color:$('newClientColor').value});save();closeModal('newClientBackdrop');if(itemFromCard){fillClientSelect(id);fillTaskGroups(cluster);$('eventClient').focus()}else renderClientManagement();render()});
$('newEvent').onclick=()=>openEvent();$('prevMonth').onclick=()=>moveMonth(-1);$('nextMonth').onclick=()=>moveMonth(1);function moveMonth(n){let d=new Date(year,month+n,1);if(d.getFullYear()<2020||d.getFullYear()>2050)return;year=d.getFullYear();month=d.getMonth();render()}
$('yearSelect').onchange=()=>{year=Number($('yearSelect').value);render()};$('todayBtn').onclick=()=>{const d=new Date();if(d.getFullYear()<2020||d.getFullYear()>2050)return;year=d.getFullYear();month=d.getMonth();render()};document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{view=t.dataset.view;render()});$('kanbanGroup').onchange=renderKanban;
$('exportBtn').onclick=()=>{const payload={app:'Lantana',version:4,exportedAt:new Date().toISOString(),data:backupState()};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`Lantana-${spaces.name().replace(/[^\p{L}\p{N} _-]/gu,"_")}-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url)};
function prepareAgenda(events) {
 if (!Array.isArray(events) || !events.length) throw Error('O pacote precisa conter pelo menos uma tarefa.');
 const next = structuredClone(state);
 const created = {itens:[], tags:[], grupos:[]};
 const counts = {new:0, updated:0, trash:0};
 const seen = new Set();
 const aliases = new Map();
 const restored = [];
 const colors = new Map();
 function setImportColor(entity, field, value, label) {
  if (value == null || value === '') return;
  if (!entity || typeof value !== 'string' || !/^#[a-f0-9]{6}$/i.test(value)) throw Error('Cor inválida para '+label+'. Use #RRGGBB e informe o nome correspondente.');
  const color=value.toUpperCase();
  if (colors.has(entity) && colors.get(entity)!==color) throw Error('Duas cores diferentes para '+entity.name+'.');
  colors.set(entity,color);
  entity[field]=color;
 }
 const key = s => s.trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR');
 const clean = s => typeof s === 'string' ? s.trim() : '';
 function resolve(list, kind, id, name, defaults) {
  id = clean(id); name = clean(name);
  if (!id && !name) return null;
  const alias = kind + '/' + id;
  const exact = id && (aliases.get(alias) || list.find(e => e.id === id));
  let matches = list.filter(e => key(e.name) === key(name || exact?.name || id));
  if (kind==='tags') {
   const active=matches.filter(e=>!e.archived);
   matches=active.length ? active : matches.slice(-1);
  }
  if (exact && name && key(exact.name) !== key(name)) throw Error('ID e nome divergentes em '+kind+': '+name);
  if (!exact && matches.length > 1) throw Error('Nome ambíguo em '+kind+': '+name+'. Informe o ID local.');
  let item = kind==='tags' && exact?.archived ? (matches.find(e=>!e.archived) || exact) : (exact || matches[0]);
  if (!item) {
   item = {id:crypto.randomUUID(), name:name || id, ...defaults};
   if (kind==='itens') {item.short=item.name;item.brand='custom-'+item.id}
   list.push(item);created[kind].push(item.name);
  }
  if (id) aliases.set(alias,item);
  return item;
 }
 for (const [index, raw] of events.entries()) {
  const fail = msg => {throw Error('Tarefa '+(index+1)+': '+msg)};
  if (!raw || typeof raw !== 'object') fail('registro inválido.');
  const id = clean(raw.id), title = clean(raw.title), date = clean(raw.date);
  if (!/^[a-zA-Z0-9_.:-]+$/.test(id) || seen.has(id)) fail('informe um ID único com letras, números, ponto, dois-pontos, hífen ou sublinhado.');
  seen.add(id);
  const day = new Date(date+'T12:00:00Z');
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !(date >= '2020-01-01' && date <= '2050-12-31') || !Number.isFinite(+day) || day.toISOString().slice(0,10)!==date) fail('data inválida.');
  if (!title) fail('o título está vazio.');
  const old = next.events.find(e=>e.id===id);
  const stage = raw.stage ?? old?.stage ?? 'todo';
  if (!stages.some(s=>s.id===stage)) fail('etapa inválida.');
  if (next.trash.some(e=>e.id===id)) {counts.trash++;continue}
  const short = clean(raw.clientShort);
  const shortMatch = !raw.clientName && short && next.clients.find(c=>key(c.short||'')===key(short));
  const client = resolve(next.clients,'itens',raw.clientId || shortMatch?.id,raw.clientName || shortMatch?.name || short,
    {groups:[],categories:[],color:'#91b8b0',personalColor:'#91b8b0'});
  if (!client) fail('informe o nome do item em clientName.');
  const groupName = raw.groupName ?? raw.ecosystemName;
  const explicitGroup = groupName != null || raw.ecosystemId != null;
  const group = resolve(next.ecosystems,'grupos',raw.ecosystemId,groupName,{color:'#91b8b0'});
  if (group && !client.groups.includes(group.id)) {client.groups.push(group.id);applyGroupColor(client,next.ecosystems)}
  const ecosystemId = group?.id ?? (explicitGroup?'':(old?.clientId===client.id?old.ecosystemId:undefined) ?? (client.groups.length===1?client.groups[0]:''));
  const activeGroup = next.ecosystems.find(g=>g.id===ecosystemId);
  const cat = materialId(raw.category ?? (raw.categoryName||raw.tagName?'':old?.category ?? client.categories[0]),raw.format);
  const tag = resolve(next.materials,'tags',cat,raw.categoryName || raw.tagName || (!next.materials.some(t=>t.id===cat) && legacyTagNames[cat]) || '',{});
  if (tag?.archived) {delete tag.archived;restored.push(tag.name)}
  setImportColor(client,'personalColor',raw.clientColor,'o item');
  setImportColor(activeGroup,'color',raw.groupColor,'o grupo');
  const entry = {...old,id,title,date,stage,category:tag?.id||'',clientId:client.id,clientName:client.name,
    ecosystemId,ecosystemName:activeGroup?.name||'',clientColor:activeGroup?.color||client.personalColor,brand:client.brand,
    originalDate:old?.originalDate||old?.date||date};
  for (const field of ['notes','links','changes','approval']) if (raw[field]!==undefined) {
   if (typeof raw[field]!=='string') fail('campo '+field+' precisa ser texto.');
   entry[field]=raw[field];
  }
  if(raw.notes!==undefined)delete entry.notesHtml;
  if (typeof raw.important === 'boolean') entry.important = raw.important;
  if (typeof raw.needsInfo==='boolean') entry.needsInfo=raw.needsInfo;
  if (stage==='done') entry.doneAt=old?.doneAt||new Date().toISOString(); else delete entry.doneAt;
  if (old) {Object.assign(old,entry);if(stage!=='done')delete old.doneAt;counts.updated++}
  else {next.events.push(entry);counts.new++}
 }
 if (colors.size) {
  for (const client of next.clients) applyGroupColor(client,next.ecosystems);
  const clients=new Map(next.clients.map(c=>[c.id,c]));
  const groups=new Map(next.ecosystems.map(g=>[g.id,g]));
  for (const ev of [...next.events,...next.trash]) {
   const owner=groups.get(ev.ecosystemId) || clients.get(ev.clientId);
   if(colors.has(owner)) ev.clientColor=colors.get(owner);
  }
 }
 return {next,counts,created,restored,colors};
}

const agendaPrompt = `Converta o briefing ou calendário que eu enviar em um arquivo planejamento-lantana.json para importar no Lantana. Se o material ainda não estiver na conversa, peça que eu o envie.

Crie uma tarefa por entrega independente. Um carrossel inteiro é uma entrega. Use o nome do cliente ou projeto como item (clientName), o produto ou formato da entrega como tag (categoryName) e o nome do grupo como groupName quando o material indicar um agrupamento. Reutilize a mesma grafia ao longo do arquivo. O Lantana cria os cadastros novos durante a importação. Se a fonte só informar cliente e produto, deixe groupName vazio. Se não houver produto definido, deixe categoryName vazio.

Quando o usuário ou o material indicar uma cor de cliente ou grupo, inclua respectivamente clientColor ou groupColor como campo opcional da tarefa, em hexadecimal #RRGGBB. Converta nomes como lilás ou azul em um tom correspondente e mantenha o mesmo código para cada cadastro em todas as tarefas. Informe groupName ao usar groupColor. Omita campos de cor quando o material não indicar cores. A cor do grupo aparece nas tarefas desse grupo. Uma cor explícita também atualiza o cadastro existente. Tags arquivadas mencionadas no arquivo podem ser reativadas ao confirmar a importação.

Use o prazo de entrega como data. Se houver apenas data de publicação, use essa data. Se houver ambas, registre a publicação nas notas. Preserve instruções, textos aprovados e referências. Pergunte de uma só vez sobre clientes ou datas que não puder identificar. Só proponha datas ou novas entregas se eu pedir.

Use exatamente esta estrutura. Substitua os dados do exemplo por dados do material:
{
  "importType": "events",
  "events": [{
    "id": "0a50abe8-c9d4-430a-9089-3a80bdd358c7",
    "clientName": "Camile",
    "categoryName": "Carrossel",
    "groupName": "",
    "title": "Carrossel sobre leitura",
    "date": "2026-12-10",
    "stage": "todo",
    "notes": "",
    "links": ""
  }]
}

Gere um UUID único por tarefa nova. Em revisões, conserve os IDs das tarefas do JSON anterior para atualizar os cards correspondentes. Use datas reais entre 2020 e 2050, no formato AAAA-MM-DD. Para stage, use todo (a fazer), doing (em andamento) ou done (concluído). Use todo quando não houver indicação. Escreva notas e links como texto, com uma URL por linha no campo links.

Confira se o JSON é válido e contém todas as entregas. Gere o arquivo para download. Se isso não for possível, entregue o JSON completo em um único bloco de código.`;
$('agendaInfo').onclick=()=>{ $('agendaPrompt').value=agendaPrompt; $('copyAgendaStatus').textContent=''; $('agendaHelp').showModal() };
$('copyAgenda').onclick=async()=>{
 const field=$('agendaPrompt');field.focus();field.select();
 try {
  if (!document.execCommand('copy')) await navigator.clipboard.writeText(field.value);
  $('copyAgendaStatus').textContent='Copiado!';
 } catch { $('copyAgendaStatus').textContent='Pressione Ctrl+C para copiar' }
};
$('importTrigger').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const obj=JSON.parse(await f.text());if(obj.importType==='events'){const {next,counts,created,restored,colors}=prepareAgenda(obj.events);
 const lines=[`Workspace: ${spaces.name()}`,`Tarefas novas: ${counts.new}. Atualizações: ${counts.updated}.`];
 for(const [kind,names] of Object.entries(created)) if(names.length)lines.push(`Criar ${kind} (${names.length}): ${names.slice(0,6).join(', ')}${names.length>6?'…':''}`);
 if(restored.length)lines.push('Reativar tags: '+restored.join(', '));
 if(colors.size)lines.push('Cores indicadas: '+[...colors].map(([e,c])=>e.name+' '+c).join(', '));
 if(counts.trash)lines.push(`Ignoradas por estarem na lixeira: ${counts.trash}.`);
 if(!confirm(lines.join('\n')+'\n\nImportar este planejamento?'))return;
 writePlanner(next);state=next;selectedClientIds=null;
 const first=dateFromKey(obj.events[0].date);year=first.getFullYear();month=first.getMonth();render();alert('Planejamento importado.');
 }else{const incoming=obj.data||obj;if(!Array.isArray(incoming.clients)||!Array.isArray(incoming.events))throw new Error('Formato inválido');if(!confirm('Substituir os dados do workspace “'+spaces.name()+'” por este backup?'))return;const next=normalizeState(incoming);writePlanner(next);state=next;selectedClientIds=null;render();alert('Backup importado com sucesso.')}}catch(err){alert(`Não foi possível importar o arquivo. ${err.message||'Verifique o formato.'}`)}finally{e.target.value=''}};
const bases=new WeakMap(),stack=[];
function fields(el){
 const values=new Map();
 for(const f of el.querySelectorAll('form input:not([type=hidden]):not([type=file]),form select,form textarea,[contenteditable=true]')){
  if(f.type==='search'||f.readOnly)continue;
  values.set(f,f.isContentEditable?cleanRich(f.innerHTML):['checkbox','radio'].includes(f.type)?String(f.checked):f.value);
 }
 if(el.id==='eventBackdrop')values.set($('filePicker'),JSON.stringify(draftFiles.map(f=>[f.name,f.size,f.ref])));
 if(el.id==='groupDialog'||el.id==='memberPicker')values.set($(el.id==='groupDialog'?'groupMembers':'memberResults'),JSON.stringify([...draftMembers].sort()));
 return values;
}
function trackOpen(el){
 const i=stack.indexOf(el);if(i>=0)stack.splice(i,1);stack.push(el);bases.set(el,fields(el));
 if(el.id==='memberPicker')el.savedMembers=new Set(draftMembers);
}
const warningMarks=new WeakMap();
function warningLabel(f){
 const explicit=f.getAttribute('aria-labelledby');
 if(explicit)return $(explicit);
 if(f.id==='groupMembers')return $('memberLabel');
 if(f.id==='memberResults')return $('memberHeading');
 const label=f.labels?.[0];
 if(!label)return null;
 if(!label.contains(f))return label;
 const caption=label.querySelector(':scope > span:not(.unsaved-star)');
 if(caption)return caption;
 const text=[...label.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
 if(!text)return null;
 const span=document.createElement('span');text.replaceWith(span);span.append(text);return span;
}
function warn(el,changed){
 for(const f of changed){
  if(!f.isConnected||warningMarks.get(f)?.isConnected)continue;
  const star=document.createElement('span');star.className='unsaved-star';star.textContent='*';star.title='Alteração não salva';
  const label=warningLabel(f);if(label)label.append(star);else f.after(star);
  warningMarks.set(f,star);
 }
 const panel=el.querySelector('.modal')||el;panel.classList.remove('shake');void panel.offsetWidth;panel.classList.add('shake');
}
function requestExit(el,discard=false){
 if(!el)return;
 if(inlineDraft&&el.contains(inlineDraft.input)){
  if(!discard&&!endInline())return;
  if(inlineDraft){const cancel=inlineDraft.cancel;inlineDraft=null;cancel();return}
 }
 const base=bases.get(el),changed=[...fields(el)].filter(([f,v])=>base?.has(f)&&base.get(f)!==v).map(([f])=>f);
 if(changed.length&&!discard){warn(el,changed);return}
 if(el.id==='memberPicker'&&discard){draftMembers=new Set(el.savedMembers);showMembers()}
 if(el.id==='eventBackdrop'){$('closeEditor').click();return}
 closeModal(el.id);
}
function isOpen(el){return el.open||el.classList.contains('open')}
const observer=new MutationObserver(records=>{
 for(const {target:el} of records){
  if(isOpen(el)){if(!stack.includes(el))trackOpen(el)}
  else{const i=stack.indexOf(el);if(i>=0)stack.splice(i,1);el.querySelectorAll('.unsaved-star').forEach(s=>s.remove());if(inlineDraft&&el.contains(inlineDraft.input))inlineDraft=null}
 }
});
document.querySelectorAll('dialog,.modal-backdrop').forEach(el=>{
 observer.observe(el,{attributes:true,attributeFilter:['open','class']});
 el.addEventListener('cancel',e=>{e.preventDefault();requestExit(el,true)});
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector(':popover-open'))return;
 const top=stack.filter(isOpen).at(-1);if(!top)return;e.preventDefault();e.stopImmediatePropagation();requestExit(top,true);
},true);
document.addEventListener('click',e=>{
 const el=e.target;
 if(inlineDraft&&!inlineDraft.label.contains(el)&&!inlineDraft.input.closest('li,.client-tag')?.contains(el)&&!el.closest('[data-close]')&&!endInline()){e.preventDefault();e.stopImmediatePropagation();return}
 if(!el.matches('dialog,.modal-backdrop'))return;
 if(el.matches('dialog')){const r=el.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)return}
 e.preventDefault();e.stopImmediatePropagation();requestExit(el);
},true);
document.addEventListener('input',e=>{const el=e.target.closest('dialog,.modal-backdrop');if(!el)return;const base=bases.get(el);for(const [f,v] of fields(el))if(base?.get(f)===v)warningMarks.get(f)?.remove()});

let trashSelecting=false;
let editingNoteId=null;
function noteButton(label, glyph, action){
 const button=document.createElement('button');
 button.type='button';
 button.className='detail-edit trash-tool';
 button.title=label;
 button.setAttribute('aria-label',label);
 button.innerHTML=glyph;
 button.onclick=action;
 return button;
}
function openNote(note){
 editingNoteId=note?.id||null;
 $('noteText').value=note?.text||'';
 $('deleteNote').hidden=!note;
 openModal('noteDialog');
 $('noteText').focus();
}
$('addNote').onclick=()=>openNote();
$('noteForm').onsubmit=event=>{
 event.preventDefault();
 const text=$('noteText').value.trim();
 if(!text)return;
 const note=state.notes.find(n=>n.id===editingNoteId);
 if(note)note.text=text;
 else state.notes.unshift({id:crypto.randomUUID(),text});
 save();
 closeModal('noteDialog');
 render();
};
$('deleteNote').onclick=()=>{
 const note=state.notes.find(n=>n.id===editingNoteId);
 if(!note)return;
 note.deletedAt=new Date().toISOString();
 save();
 closeModal('noteDialog');
 render();
};
function renderWorkspaceNotes(){
 const host=$('workspaceNotes');
 const deleted=view==='trash';
 if(!deleted)trashSelecting=false;
 $('addNote').hidden=deleted;
 host.replaceChildren();
 for(const note of state.notes.filter(n=>Boolean(n.deletedAt)===deleted)){
  const card=document.createElement('article');
  const text=document.createElement('p');
  const actions=document.createElement('div');
  card.className='workspace-note';
  text.textContent=note.text;
  card.append(text,actions);
  if(deleted&&trashSelecting)addTrashCheckbox(card,'note',note.id);
  else if(deleted){
   actions.append(
    noteButton('Restaurar nota',$('restoreDetail').innerHTML,()=>changeTrashSelection([], [note.id],true)),
    noteButton('Excluir definitivamente',$('emptyTrash').innerHTML,()=>changeTrashSelection([], [note.id],false))
   );
  }else{
   actions.append(noteButton('Editar nota',icon('pencil'),()=>openNote(note)),
    noteButton('Mover nota para a lixeira',$('emptyTrash').innerHTML,()=>{
     note.deletedAt=new Date().toISOString();save();render();
    }));
  }
  host.append(card);
 }
 if(!host.childElementCount)host.textContent=deleted?'Nenhuma nota excluída.':'Nenhuma nota neste workspace.';
 const selectionLabel=trashSelecting?'Cancelar seleção':'Selecionar';
 setActionButton('selectTrash',selectionLabel,icon(trashSelecting?'close':'select'));
 $('selectTrash').setAttribute('aria-pressed',String(trashSelecting));
 $('emptyTrash').hidden=trashSelecting;
 for(const id of ['restoreSelectedTrash','purgeSelectedTrash']){
  $(id).hidden=!trashSelecting;
  $(id).disabled=true;
 }
}
function addTrashCheckbox(card,kind,id){
 const input=document.createElement('input');
 input.type='checkbox';
 input.value=id;
 input.dataset.trashKind=kind;
 input.setAttribute('aria-label',kind==='note'?'Selecionar nota':'Selecionar conteúdo');
 card.classList.add('selectable-trash-card');
 card.prepend(input);
 card.onclick=event=>{
  if(event.target===input)return;
  input.focus({preventScroll:true});
  input.click();
 };
 input.onchange=()=>{
  const active=!!document.querySelector('[data-trash-kind]:checked');
  $('restoreSelectedTrash').disabled=!active;
  $('purgeSelectedTrash').disabled=!active;
 };
}
function changeTrashSelection(eventIds,noteIds,restore){
 if(!eventIds.length&&!noteIds.length)return;
 if(!restore&&!confirm('Excluir definitivamente a seleção? Esta ação não pode ser desfeita.'))return;
 const contents=state.trash.filter(item=>eventIds.includes(item.id));
 if(restore&&contents.some(item=>state.events.some(event=>event.id===item.id))){
  alert('Já existe um conteúdo com um dos identificadores selecionados.');
  return;
 }
 if(restore){
  for(const item of contents){
   delete item.deletedAt;
   if(item.stage==='done')item.doneAt=new Date().toISOString();
   state.events.push(item);
  }
  for(const note of state.notes)if(noteIds.includes(note.id))delete note.deletedAt;
 }else state.notes=state.notes.filter(note=>!noteIds.includes(note.id));
 state.trash=state.trash.filter(item=>!eventIds.includes(item.id));
 closeModal('eventDetailBackdrop');
 trashSelecting=false;
 save();
 render();
}
$('selectTrash').onclick=()=>{trashSelecting=!trashSelecting;render()};
for(const [id,restore] of [['restoreSelectedTrash',true],['purgeSelectedTrash',false]]){
 $(id).onclick=()=>{
  const ids=kind=>[...document.querySelectorAll('[data-trash-kind="'+kind+'"]:checked')].map(input=>input.value);
  changeTrashSelection(ids('event'),ids('note'),restore);
 };
}
$('richTools').querySelector('[data-command="insertUnorderedList"]').innerHTML=icon('list');
$('insertRichLink').innerHTML=icon('link');
$('manageMaterials').innerHTML=icon('hash');
$('manageMaterials').title=$('manageMaterials').ariaLabel='Tags';
$('manageClients').innerHTML=icon('list');
function setActionButton(id,label,glyph){
 const button=$(id);
 button.innerHTML=glyph;
 button.title=label;
 button.setAttribute('aria-label',label);
}
for(const id of ['renameSpace','editDetailEvent','editLabels','editList'])$(id).innerHTML=icon('pencil');
setActionButton('copyAgenda','Copiar prompt',$('duplicateDetailEvent').innerHTML);
setActionButton('restoreSelectedTrash','Restaurar selecionados',$('restoreDetail').innerHTML);
setActionButton('purgeSelectedTrash','Excluir selecionados definitivamente',$('emptyTrash').innerHTML);
setActionButton('deleteNote','Excluir nota',$('emptyTrash').innerHTML);
setActionButton('confirmGroupDelete','Excluir grupo',$('emptyTrash').innerHTML);
for(const button of document.querySelectorAll('[data-close="deleteGroupDialog"],[data-close="memberPicker"]')){
 const label=button.textContent.trim();
 if(label==='Cancelar'||label==='Concluir'){
  button.title=button.ariaLabel=label;
  button.innerHTML=label==='Cancelar'?icon('close'):checkIcon;
  button.classList.add('symbol-action');
 }
}
render();save();setInterval(()=>{if(cleanup()){save();render()}},60000);window.addEventListener("focus",()=>{if(cleanup()){save();render()}});
})();
