/* ---- licencia: SHA-256 + HMAC sincrónico, sin dependencias ---- */
/* Licencias firmadas (ECDSA P-256): este archivo solo trae la llave PÚBLICA. Sirve para comprobar, no para crear. */
const PUBKEY={"kty":"EC","crv":"P-256","x":"ZHUnwYZ63AREvrjKnA20xLqjNSj5j_yGO5D_QMiow5Y","y":"SdeN_FLv7khqq-eZDV6jN0GMvvLziBpDV_l6g4l96W4"};
const K=[],H0=[];(function(){let n=2,c=0;const fr=x=>((x-Math.floor(x))*4294967296)|0;while(c<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(c<8)H0.push(fr(Math.sqrt(n)));K.push(fr(Math.cbrt(n)));c++}n++}})();
function sha256(by){const l=by.length,n=((l+9+63)>>6)<<6,buf=new Uint8Array(n);buf.set(by);buf[l]=0x80;const dv=new DataView(buf.buffer);dv.setUint32(n-4,(l*8)>>>0);dv.setUint32(n-8,Math.floor(l*8/4294967296));
 const h=H0.slice(),w=new Int32Array(64),ror=(x,k)=>(x>>>k)|(x<<(32-k));
 for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)w[i]=dv.getInt32(o+i*4);
  for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(ror(a,7)^ror(a,18)^(a>>>3))+w[i-7]+(ror(c,17)^ror(c,19)^(c>>>10)))|0}
  let a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],q=h[7];
  for(let i=0;i<64;i++){const t1=(q+(ror(e,6)^ror(e,11)^ror(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((ror(a,2)^ror(a,13)^ror(a,22))+((a&b)^(a&c)^(b&c)))|0;q=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}
  h[0]=(h[0]+a)|0;h[1]=(h[1]+b)|0;h[2]=(h[2]+c)|0;h[3]=(h[3]+d)|0;h[4]=(h[4]+e)|0;h[5]=(h[5]+f)|0;h[6]=(h[6]+g)|0;h[7]=(h[7]+q)|0}
 const out=new Uint8Array(32),ov=new DataView(out.buffer);h.forEach((x,i)=>ov.setInt32(i*4,x));return out}
function hmac(key,msg){const e=s=>new TextEncoder().encode(s);const k=e(key),m=e(msg),ik=new Uint8Array(64+m.length),ok=new Uint8Array(96);for(let i=0;i<64;i++){const c=k[i]||0;ik[i]=c^0x36;ok[i]=c^0x5c}ik.set(m,64);ok.set(sha256(ik),64);return sha256(ok)}
const B32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function b32(by,n){let bits=0,v=0,o='';for(const x of by){v=((v<<8)|x)&0xFFFFF;bits+=8;while(bits>=5){o+=B32[(v>>>(bits-5))&31];bits-=5}}return o.slice(0,n)}
const nid=s=>String(s==null?'':s).toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');
const SIGB32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function sigEnc(by){let bits=0,v=0,o='';for(const x of by){v=(v<<8)|x;bits+=8;while(bits>=5){o+=SIGB32[(v>>>(bits-5))&31];bits-=5;v&=(1<<bits)-1}}if(bits>0)o+=SIGB32[(v<<(5-bits))&31];return o}
function sigDec(s){let bits=0,v=0;const o=[];for(const ch of s){const i=SIGB32.indexOf(ch);if(i<0)return null;v=(v<<5)|i;bits+=5;if(bits>=8){bits-=8;o.push((v>>>bits)&255);v&=(1<<bits)-1}}return new Uint8Array(o)}
const sigMsg=did=>new TextEncoder().encode('EMP2|'+nid(did));
async function licVerify(did,code){try{let c=nid(code);if(c.length===106&&c.indexOf('EMP')===0)c=c.slice(3);if(c.length!==103)return false;const sig=sigDec(c);if(!sig||sig.length!==64||!(window.crypto&&crypto.subtle))return false;const k=await crypto.subtle.importKey('jwk',PUBKEY,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,sig,sigMsg(did))}catch(e){return false}}
const licFmt=c=>c.match(/.{1,6}/g).join('-');
function newDid(){const a=new Uint8Array(5);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<5;i++)a[i]=Math.floor(Math.random()*256)}return b32(a,8)}
