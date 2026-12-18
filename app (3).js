/* مكتبة Supabase JS 2.120.0 (مدمجة) */
var supabase=(function(e){function t(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}function n(e,t,n,r){function i(e){return e instanceof n?e:new n(function(t){t(e)})}return new(n||=Promise)(function(n,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){e.done?n(e.value):i(e.value).then(o,s)}c((r=r.apply(e,t||[])).next())})}let r=e=>e?(...t)=>e(...t):(...e)=>fetch(...e);var i=class extends Error{constructor(e,t=`FunctionsError`,n){super(e),this.name=t,this.context=n}toJSON(){return{name:this.name,message:this.message,context:this.context}}},a=class extends i{constructor(e){super(`Failed to send a request to the Edge Function`,`FunctionsFetchError`,e)}},o=class extends i{constructor(e){super(`Relay Error invoking the Edge Function`,`FunctionsRelayError`,e)}},s=class extends i{constructor(e){super(`Edge Function returned a non-2xx status code`,`FunctionsHttpError`,e)}},c;(function(e){e.Any=`any`,e.ApNortheast1=`ap-northeast-1`,e.ApNortheast2=`ap-northeast-2`,e.ApSouth1=`ap-south-1`,e.ApSoutheast1=`ap-southeast-1`,e.ApSoutheast2=`ap-southeast-2`,e.CaCentral1=`ca-central-1`,e.EuCentral1=`eu-central-1`,e.EuWest1=`eu-west-1`,e.EuWest2=`eu-west-2`,e.EuWest3=`eu-west-3`,e.SaEast1=`sa-east-1`,e.UsEast1=`us-east-1`,e.UsWest1=`us-west-1`,e.UsWest2=`us-west-2`})(c||={});var l=class{constructor(e,{headers:t={},customFetch:n,region:i=c.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=r(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return n(this,arguments,void 0,function*(e,t={}){var n;let r,i,c;try{let{headers:n,method:l,body:u,signal:d,timeout:f}=t,p={},{region:m}=t;m||=this.region;let h=new URL(`${this.url}/${e}`);m&&m!==`any`&&(p[`x-region`]=m,h.searchParams.set(`forceFunctionRegion`,m));let g,ee=!!n&&Object.keys(n).some(e=>e.toLowerCase()===`content-type`);u&&!ee?typeof Blob<`u`&&u instanceof Blob||u instanceof ArrayBuffer?(p[`Content-Type`]=u.type||`application/octet-stream`,g=u):typeof u==`string`?(p[`Content-Type`]=`text/plain`,g=u):typeof FormData<`u`&&u instanceof FormData?g=u:(p[`Content-Type`]=`application/json`,g=JSON.stringify(u)):g=u&&typeof u!=`string`&&!(typeof Blob<`u`&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<`u`&&u instanceof FormData)?JSON.stringify(u):u;let te=d;f&&(i=new AbortController,r=setTimeout(()=>i.abort(),f),d?(te=i.signal,c=()=>i.abort(),d.addEventListener(`abort`,c)):te=i.signal);let _=yield this.fetch(h.toString(),{method:l||`POST`,headers:Object.assign(Object.assign(Object.assign({},p),this.headers),n),body:g,signal:te}).catch(e=>{throw new a(e)}),ne=_.headers.get(`x-relay-error`);if(ne&&ne===`true`)throw new o(_);if(!_.ok)throw new s(_);let v=(_.headers.get(`Content-Type`)??`text/plain`).split(`;`)[0].trim().toLowerCase(),re;return re=v===`application/json`?yield _.json():v===`application/octet-stream`||v===`application/pdf`?yield _.blob():v===`text/event-stream`?_:v===`multipart/form-data`?yield _.formData():yield _.text(),{data:re,error:null,response:_}}catch(e){return{data:null,error:e,response:e instanceof s||e instanceof o?e.context:void 0}}finally{r&&clearTimeout(r),c&&((n=t.signal)==null||n.removeEventListener(`abort`,c))}})}},u=class extends Error{constructor(e){super(e.message),this.name=`PostgrestError`,this.details=e.details,this.hint=e.hint,this.code=e.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};let d=e=>Math.min(1e3*2**e,3e4),f=[520,503],p=[`GET`,`HEAD`,`OPTIONS`];function m(e){"@babel/helpers - typeof";return m=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},m(e)}function h(e,t){if(m(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(m(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function g(e){var t=h(e,`string`);return m(t)==`symbol`?t:t+``}function ee(e,t,n){return(t=g(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function te(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function _(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?te(Object(n),!0).forEach(function(t){ee(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):te(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function ne(e,t){return new Promise(n=>{if(t?.aborted){n();return}let r=setTimeout(()=>{t?.removeEventListener(`abort`,i),n()},e);function i(){clearTimeout(r),n()}t?.addEventListener(`abort`,i)})}function v(e,t,n,r){return!(!r||n>=3||!p.includes(e)||!f.includes(t))}async function re(e,t,n,r){let i=0;for(;;){let a=_({},n.headers);i>0&&(a[`X-Retry-Count`]=String(i));let o;try{o=await e(t,{method:n.method,headers:a,body:n.body,signal:n.signal})}catch(e){if(e?.name===`AbortError`||e?.code===`ABORT_ERR`||e?.name===`TimeoutError`&&n.signal?.aborted||!p.includes(n.method))throw e;if(r&&i<3){let e=d(i);i++,await ne(e,n.signal);continue}throw e}if(v(n.method,o.status,i,r)){let e=o.headers?.get(`Retry-After`)??null,t=e===null?d(i):Math.max(0,parseInt(e,10)||0)*1e3;await o.text(),i++,await ne(t,n.signal);continue}return o}}var ie=class{constructor(e){this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=e.method,this.url=e.url,this.headers=new Headers(e.headers),this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError??!1,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle??!1,this.shouldStripNulls=e.shouldStripNulls??!1,this.urlLengthLimit=e.urlLengthLimit??8e3,this.retryEnabled=e.retry??!0,e.fetch?this.fetch=e.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get(`Accept`)===`text/csv`)throw Error(`stripNulls() cannot be used with csv()`);return this.shouldStripNulls=!0,this}setHeader(e,t){return this.headers=new Headers(this.headers),this.headers.set(e,t),this}retry(e){return this.retryEnabled=e,this}then(e,t){var n=this;if(this.schema===void 0||([`GET`,`HEAD`].includes(this.method)?this.headers.set(`Accept-Profile`,this.schema):this.headers.set(`Content-Profile`,this.schema)),this.method!==`GET`&&this.method!==`HEAD`&&this.headers.set(`Content-Type`,`application/json`),this.shouldStripNulls){let e=this.headers.get(`Accept`);e===`application/vnd.pgrst.object+json`?this.headers.set(`Accept`,`application/vnd.pgrst.object+json;nulls=stripped`):(!e||e===`application/json`)&&this.headers.set(`Accept`,`application/vnd.pgrst.array+json;nulls=stripped`)}let r=this.fetch,i=(async()=>{let e={};n.headers.forEach((t,n)=>{e[n]=t});let t=await re(r,n.url.toString(),{method:n.method,headers:e,body:JSON.stringify(n.body,(e,t)=>typeof t==`bigint`?t.toString():t),signal:n.signal},n.retryEnabled);return await n.processResponse(t)})();return this.shouldThrowOnError||(i=i.catch(e=>{let t=``,n=``,r=``,i=e?.cause;if(i){let n=i?.message??``,r=i?.code??``;t=`${e?.name??`FetchError`}: ${e?.message}`,t+=`\n\nCaused by: ${i?.name??`Error`}: ${n}`,r&&(t+=` (${r})`),i?.stack&&(t+=`\n${i.stack}`)}else t=e?.stack??``;let a=this.url.toString().length;return e?.name===`AbortError`||e?.code===`ABORT_ERR`?(r=``,n=`Request was aborted (timeout or manual cancellation)`,a>this.urlLengthLimit&&(n+=`. Note: Your request URL is ${a} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(i?.name===`HeadersOverflowError`||i?.code===`UND_ERR_HEADERS_OVERFLOW`)&&(r=``,n=`HTTP headers exceeded server limits (typically 16KB)`,a>this.urlLengthLimit&&(n+=`. Your request URL is ${a} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${e?.name??`FetchError`}: ${e?.message}`,details:t,hint:n,code:r},data:null,count:null,status:0,statusText:``}})),i.then(e,t)}async processResponse(e){var t=this;let n=null,r=null,i=null,a=e.status,o=e.statusText;if(e.ok){if(t.method!==`HEAD`){let i=await e.text();if(i!==``)if(t.headers.get(`Accept`)===`text/csv`)r=i;else if(t.headers.get(`Accept`)&&t.headers.get(`Accept`)?.includes(`application/vnd.pgrst.plan+text`))r=i;else try{r=JSON.parse(i)}catch{if(n={message:i},r=null,t.shouldThrowOnError)throw new u({message:i,details:``,hint:``,code:``})}}let s=t.headers.get(`Prefer`)?.match(/count=(exact|planned|estimated)/),c=e.headers.get(`content-range`)?.split(`/`);if(s&&c&&c.length>1&&(i=parseInt(c[1])),t.isMaybeSingle&&Array.isArray(r))if(r.length>1){if(n={code:`PGRST116`,details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:`JSON object requested, multiple (or no) rows returned`},r=null,i=null,a=406,o=`Not Acceptable`,t.shouldThrowOnError)throw new u(_(_({},n),{},{hint:n.hint??``}))}else r=r.length===1?r[0]:null}else{let i=await e.text();try{n=JSON.parse(i),Array.isArray(n)&&e.status===404&&(r=[],n=null,a=200,o=`OK`)}catch{e.status===404&&i===``?(a=204,o=`No Content`):n={message:i}}if(n&&t.shouldThrowOnError)throw new u(n)}return{success:n===null,error:n,data:r,count:i,status:a,statusText:o}}returns(){return this}overrideTypes(){return this}},ae=class extends ie{throwOnError(){return super.throwOnError()}select(e){let t=!1,n=(e??`*`).split(``).map(e=>/\s/.test(e)&&!t?``:(e===`"`&&(t=!t),e)).join(``);return this.url.searchParams.set(`select`,n),this.headers.append(`Prefer`,`return=representation`),this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:r,referencedTable:i=r}={}){let a=i?`${i}.order`:`order`,o=this.url.searchParams.get(a);return this.url.searchParams.set(a,`${o?`${o},`:``}${e}.${t?`asc`:`desc`}${n===void 0?``:n?`.nullsfirst`:`.nullslast`}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let r=n===void 0?`limit`:`${n}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:r=n}={}){let i=r===void 0?`offset`:`${r}.offset`,a=r===void 0?`limit`:`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(a,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.set(`Accept`,`application/vnd.pgrst.object+json`),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set(`Accept`,`text/csv`),this}geojson(){return this.headers.set(`Accept`,`application/geo+json`),this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:r=!1,wal:i=!1,format:a=`text`}={}){let o=[e?`analyze`:null,t?`verbose`:null,n?`settings`:null,r?`buffers`:null,i?`wal`:null].filter(Boolean).join(`|`),s=this.headers.get(`Accept`)??`application/json`;return this.headers.set(`Accept`,`application/vnd.pgrst.plan+${a}; for="${s}"; options=${o};`),this}rollback(){return this.headers.append(`Prefer`,`tx=rollback`),this}returns(){return this}maxAffected(e){return this.headers.append(`Prefer`,`handling=strict`),this.headers.append(`Prefer`,`max-affected=${e}`),this}};let oe=RegExp(`[,()]`);var se=class extends ae{throwOnError(){return super.throwOnError()}eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(`,`)}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(`,`)}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(`,`)}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(`,`)}}`),this}regexMatch(e,t){return this.url.searchParams.append(e,`match.${t}`),this}regexIMatch(e,t){return this.url.searchParams.append(e,`imatch.${t}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}isDistinct(e,t){return this.url.searchParams.append(e,`isdistinct.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&oe.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`in.(${n})`),this}notIn(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&oe.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`not.in.(${n})`),this}contains(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t==`string`?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(`,`)}}`),this}textSearch(e,t,{config:n,type:r}={}){let i=``;r===`plain`?i=`pl`:r===`phrase`?i=`ph`:r===`websearch`&&(i=`w`);let a=n===void 0?``:`(${n})`;return this.url.searchParams.append(e,`${i}fts${a}.${t}`),this}match(e){return Object.entries(e).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let r=n?`${n}.or`:`or`;return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}},ce=class{constructor(e,{headers:t={},schema:n,fetch:r,urlLengthLimit:i=8e3,retry:a}){this.url=e,this.headers=new Headers(t),this.schema=n,this.fetch=r,this.urlLengthLimit=i,this.retry=a}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(e,t){let{head:n=!1,count:r}=t??{},i=n?`HEAD`:`GET`,a=!1,o=(e??`*`).split(``).map(e=>/\s/.test(e)&&!a?``:(e===`"`&&(a=!a),e)).join(``),{url:s,headers:c}=this.cloneRequestState();return s.searchParams.set(`select`,o),r&&c.append(`Prefer`,`count=${r}`),new se({method:i,url:s,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(e,{count:t,defaultToNull:n=!0}={}){let{url:r,headers:i}=this.cloneRequestState();if(t&&i.append(`Prefer`,`count=${t}`),n||i.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);r.searchParams.set(`columns`,e.join(`,`))}}return new se({method:`POST`,url:r,headers:i,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:r,defaultToNull:i=!0}={}){let{url:a,headers:o}=this.cloneRequestState();if(o.append(`Prefer`,`resolution=${n?`ignore`:`merge`}-duplicates`),t!==void 0&&a.searchParams.set(`on_conflict`,t),r&&o.append(`Prefer`,`count=${r}`),i||o.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);a.searchParams.set(`columns`,e.join(`,`))}}return new se({method:`POST`,url:a,headers:o,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(e,{count:t}={}){let{url:n,headers:r}=this.cloneRequestState();return t&&r.append(`Prefer`,`count=${t}`),new se({method:`PATCH`,url:n,headers:r,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:e}={}){let{url:t,headers:n}=this.cloneRequestState();return e&&n.append(`Prefer`,`count=${e}`),new se({method:`DELETE`,url:t,headers:n,schema:this.schema,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function le(e,t){try{let t=JSON.parse(e);if(t&&typeof t==`object`&&!Array.isArray(t))return new u({message:String(t.message??e),details:t.details??``,hint:t.hint??``,code:t.code??``})}catch{}return new u({message:e||t,details:``,hint:``,code:``})}function ue(e,t,n){let r=e;return{success:!1,error:new u({message:`${r?.name??`FetchError`}: ${r?.message}`,details:``,hint:``,code:``}),data:null,count:null,status:t,statusText:n}}function de(e,t){return t===void 0||t<=0?e:(n,r)=>{let i=new AbortController,a=setTimeout(()=>i.abort(),t),o=r?.signal;if(o){if(o.aborted)return clearTimeout(a),e(n,r);let t=()=>{clearTimeout(a),i.abort()};return o.addEventListener(`abort`,t,{once:!0}),e(n,_(_({},r),{},{signal:i.signal})).finally(()=>{clearTimeout(a),o.removeEventListener(`abort`,t)})}return e(n,_(_({},r),{},{signal:i.signal})).finally(()=>clearTimeout(a))}}var fe=class e{constructor(e,{headers:t={},schema:n,fetch:r,timeout:i,urlLengthLimit:a=8e3,retry:o,wrapFetch:s}={}){this.url=e,this.headers=new Headers(t),this.schemaName=n,this.urlLengthLimit=a,this.timeout=i,this.wrapFetch=s,this.baseFetch=r??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return de(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){if(!e||typeof e!=`string`||e.trim()===``)throw Error(`Invalid relation name: relation must be a non-empty string.`);return new ce(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:t?.urlLengthLimit??this.urlLengthLimit,retry:t?.retry??this.retry})}schema(t){return new e(this.url,{headers:this.headers,schema:t,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this;let t=new Headers(e.headers);t.set(`Accept`,`application/openapi+json`),e.schemaName&&t.set(`Accept-Profile`,e.schemaName);let n={};t.forEach((e,t)=>{n[t]=e});let r=e.fetch??globalThis.fetch,i;try{i=await re(r,`${e.url}/`,{method:`GET`,headers:n},e.retry??!0)}catch(e){return ue(e,0,``)}let a;try{a=await i.text()}catch(e){return ue(e,i.status,i.statusText)}if(i.ok)try{return{success:!0,error:null,data:JSON.parse(a),count:null,status:i.status,statusText:i.statusText}}catch{}return{success:!1,error:le(a,i.statusText),data:null,count:null,status:i.status,statusText:i.statusText}}rpc(e,t={},{head:n=!1,get:r=!1,count:i}={}){let a,o=new URL(`${this.url}/rpc/${e}`),s,c=e=>typeof e==`object`&&!!e&&(!Array.isArray(e)||e.some(c)),l=n&&Object.values(t).some(c);l?(a=`POST`,s=t):n||r?(a=n?`HEAD`:`GET`,Object.entries(t).filter(([e,t])=>t!==void 0).map(([e,t])=>[e,Array.isArray(t)?`{${t.join(`,`)}}`:`${t}`]).forEach(([e,t])=>{o.searchParams.append(e,t)})):(a=`POST`,s=t);let u=new Headers(this.headers);return l?u.set(`Prefer`,i?`count=${i},return=minimal`:`return=minimal`):i&&u.set(`Prefer`,`count=${i}`),new se({method:a,url:o,headers:u,schema:this.schemaName,body:s,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}},pe=class{constructor(){}static detectEnvironment(){if(typeof WebSocket<`u`)return{type:`native`,wsConstructor:WebSocket};let e=globalThis;if(typeof globalThis<`u`&&e.WebSocket!==void 0)return{type:`native`,wsConstructor:e.WebSocket};let t=typeof global<`u`?global:void 0;if(t&&t.WebSocket!==void 0)return{type:`native`,wsConstructor:t.WebSocket};if(typeof globalThis<`u`&&e.WebSocketPair!==void 0&&globalThis.WebSocket===void 0)return{type:`cloudflare`,error:`Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.`,workaround:`Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.`};if(typeof globalThis<`u`&&e.EdgeRuntime||typeof navigator<`u`&&navigator.userAgent?.includes(`Vercel-Edge`))return{type:`unsupported`,error:`Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.`,workaround:`Use serverless functions or a different deployment target for WebSocket functionality.`};let n=globalThis.process;if(n){let e=n.versions;if(e&&e.node)return{type:`unsupported`,error:`Node.js detected but native WebSocket not found.`,workaround:`Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option.`}}return{type:`unsupported`,error:`Unknown JavaScript runtime without WebSocket support.`,workaround:`Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.`}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||`WebSocket not supported in this environment.`;throw e.workaround&&(t+=`\n\nSuggested solution: ${e.workaround}`),Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type===`native`}catch{return!1}}};let me=`1.0.0`,y={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},he={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`,access_token:`access_token`},ge={connecting:`connecting`,open:`open`,closing:`closing`,closed:`closed`};var _e=class e{constructor(t){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT=`broadcast`,this.allowedMetadataKeys=e.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=t??e.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event==`string`)return t(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){return this._isArrayBuffer(e.payload?.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){let t=e.payload?.payload??new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,t)}_encodeJsonUserBroadcastPush(e){let t=e.payload?.payload??{},n=new TextEncoder().encode(JSON.stringify(t)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,n){let r=new TextEncoder,i=r.encode(e.topic),a=r.encode(e.ref??``),o=r.encode(e.join_ref??``),s=r.encode(e.payload.event),c=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},l=r.encode(Object.keys(c).length===0?``:JSON.stringify(c));if(o.length>255)throw Error(`joinRef length ${o.length} exceeds maximum of 255`);if(a.length>255)throw Error(`ref length ${a.length} exceeds maximum of 255`);if(i.length>255)throw Error(`topic length ${i.length} exceeds maximum of 255`);if(s.length>255)throw Error(`userEvent length ${s.length} exceeds maximum of 255`);if(l.length>255)throw Error(`metadata length ${l.length} exceeds maximum of 255`);let u=this.USER_BROADCAST_PUSH_META_LENGTH+o.length+a.length+i.length+s.length+l.length,d=new ArrayBuffer(this.HEADER_LENGTH+u),f=new DataView(d),p=new Uint8Array(d),m=0;f.setUint8(m++,this.KINDS.userBroadcastPush),f.setUint8(m++,o.length),f.setUint8(m++,a.length),f.setUint8(m++,i.length),f.setUint8(m++,s.length),f.setUint8(m++,l.length),f.setUint8(m++,t),p.set(o,m),m+=o.length,p.set(a,m),m+=a.length,p.set(i,m),m+=i.length,p.set(s,m),m+=s.length,p.set(l,m),m+=l.length;var h=new Uint8Array(d.byteLength+n.byteLength);return h.set(new Uint8Array(d),0),h.set(new Uint8Array(n),d.byteLength),h.buffer}decode(e,t){if(this._isArrayBuffer(e))return t(this._binaryDecode(e));if(typeof e==`string`){let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}return t({})}_binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,r)}}_decodeUserBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+4,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=e.slice(s,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(n.decode(d)):d,p={type:this.BROADCAST_EVENT,event:l,payload:f};return a>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){return e instanceof ArrayBuffer||e?.constructor?.name===`ArrayBuffer`}_pick(e,t){return!e||typeof e!=`object`?{}:Object.fromEntries(Object.entries(e).filter(([e])=>t.includes(e)))}};_e.DEFAULT_METADATA_KEYS=[`persist`];var ve=_e,b;(function(e){e.abstime=`abstime`,e.bool=`bool`,e.date=`date`,e.daterange=`daterange`,e.float4=`float4`,e.float8=`float8`,e.int2=`int2`,e.int4=`int4`,e.int4range=`int4range`,e.int8=`int8`,e.int8range=`int8range`,e.json=`json`,e.jsonb=`jsonb`,e.money=`money`,e.numeric=`numeric`,e.oid=`oid`,e.reltime=`reltime`,e.text=`text`,e.time=`time`,e.timestamp=`timestamp`,e.timestamptz=`timestamptz`,e.timetz=`timetz`,e.tsrange=`tsrange`,e.tstzrange=`tstzrange`})(b||={});let ye=(e,t,n={})=>{let r=n.skipTypes??[];return t?Object.keys(t).reduce((n,i)=>(n[i]=be(i,e,t,r),n),{}):{}},be=(e,t,n,r)=>{let i=t.find(t=>t.name===e)?.type,a=n[e];return i&&!r.includes(i)?xe(i,a):Se(a)},xe=(e,t)=>{if(e.charAt(0)===`_`)return Ee(t,e.slice(1,e.length));switch(e){case b.bool:return Ce(t);case b.float4:case b.float8:case b.int2:case b.int4:case b.int8:case b.numeric:case b.oid:return we(t);case b.json:case b.jsonb:return Te(t);case b.timestamp:return De(t);case b.abstime:case b.date:case b.daterange:case b.int4range:case b.int8range:case b.money:case b.reltime:case b.text:case b.time:case b.timestamptz:case b.timetz:case b.tsrange:case b.tstzrange:return Se(t);default:return Se(t)}},Se=e=>e,Ce=e=>{switch(e){case`t`:return!0;case`f`:return!1;default:return e}},we=e=>{if(typeof e==`string`){let t=parseFloat(e);if(!Number.isNaN(t))return t}return e},Te=e=>{if(typeof e==`string`)try{return JSON.parse(e)}catch{return e}return e},Ee=(e,t)=>{if(typeof e!=`string`)return e;let n=e.length-1,r=e[n];if(e[0]===`{`&&r===`}`){let r,i=e.slice(1,n);try{r=JSON.parse(`[`+i+`]`)}catch{r=i?i.split(`,`):[]}return r.map(e=>xe(t,e))}return e},De=e=>typeof e==`string`?e.replace(` `,`T`):e,Oe=e=>{let t=new URL(e);return t.protocol=t.protocol.replace(/^ws/i,`http`),t.pathname=t.pathname.replace(/\/+$/,``).replace(/\/socket\/websocket$/i,``).replace(/\/socket$/i,``).replace(/\/websocket$/i,``),t.pathname===``||t.pathname===`/`?t.pathname=`/api/broadcast`:t.pathname+=`/api/broadcast`,t.href};var ke=e=>typeof e==`function`?e:function(){return e},Ae=typeof self<`u`?self:null,x=typeof window<`u`?window:null,S=Ae||x||globalThis,je=`2.0.0`,Me=1e4,Ne=1e3,Pe=100,C={connecting:0,open:1,closing:2,closed:3},w={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},T={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`},Fe={longpoll:`longpoll`,websocket:`websocket`},Ie={complete:4},Le=`base64url.bearer.phx.`,Re=class{constructor(e,t,n,r){this.channel=e,this.event=t,this.payload=n||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(e){this.timeout=e,this.reset(),this.send()}send(){this.hasReceived(`timeout`)||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(e,t){return this.hasReceived(e)&&t(this.receivedResp.response),this.recHooks.push({status:e,callback:t}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:e,response:t,_ref:n}){this.recHooks.filter(t=>t.status===e).forEach(e=>e.callback(t))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,e=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=e,this.matchReceive(e)}),this.timeoutTimer=setTimeout(()=>{this.trigger(`timeout`,{})},this.timeout)}hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}trigger(e,t){this.channel.trigger(this.refEvent,{status:e,response:t})}},ze=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries+=1,this.callback()},this.timerCalc(this.tries+1))}},Be=class{constructor(e,t,n){this.state=w.closed,this.topic=e,this.params=ke(t||{}),this.socket=n,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Re(this,T.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new ze(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive(`ok`,()=>{this.state=w.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(e=>e.send()),this.pushBuffer=[]}),this.joinPush.receive(`error`,e=>{this.state=w.errored,this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log(`channel`,`close ${this.topic}`),this.state=w.closed,this.socket.remove(this)}),this.onError(e=>{this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.isJoining()&&this.joinPush.reset(),this.state=w.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive(`timeout`,()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`timeout ${this.topic}`,this.joinPush.timeout),new Re(this,T.leave,ke({}),this.timeout).send(),this.state=w.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(T.reply,(e,t)=>{this.trigger(this.replyEventName(t),e)})}join(e=this.timeout){if(this.joinedOnce)throw Error(`tried to join multiple times. 'join' can only be called a single time per channel instance`);return this.timeout=e,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=w.closed,this.bindings=[]}onClose(e){this.on(T.close,e)}onError(e){return this.on(T.error,t=>e(t))}on(e,t){let n=this.bindingRef++;return this.bindings.push({event:e,ref:n,callback:t}),n}off(e,t){this.bindings=this.bindings.filter(n=>!(n.event===e&&(t===void 0||t===n.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(e,t,n=this.timeout){if(t||={},!this.joinedOnce)throw Error(`tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new Re(this,e,function(){return t},n);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(e=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=w.leaving;let t=()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`leave ${this.topic}`),this.trigger(T.close,`leave`)},n=new Re(this,T.leave,ke({}),e);return n.receive(`ok`,()=>t()).receive(`timeout`,()=>t()),n.send(),this.canPush()||n.trigger(`ok`,{}),n}onMessage(e,t,n){return t}filterBindings(e,t,n){return!0}isMember(e,t,n,r){return this.topic===e?r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log(`channel`,`dropping outdated message`,{topic:e,event:t,payload:n,joinRef:r}),!1):!0:!1}joinRef(){return this.joinPush.ref}rejoin(e=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=w.joining,this.joinPush.resend(e))}trigger(e,t,n,r){let i=this.onMessage(e,t,n,r);if(t&&!i)throw Error(`channel onMessage callbacks must return the payload, modified or unmodified`);let a=this.bindings.filter(r=>r.event===e&&this.filterBindings(r,t,n));for(let e=0;e<a.length;e++)a[e].callback(i,n,r||this.joinRef())}replyEventName(e){return`chan_reply_${e}`}isClosed(){return this.state===w.closed}isErrored(){return this.state===w.errored}isJoined(){return this.state===w.joined}isJoining(){return this.state===w.joining}isLeaving(){return this.state===w.leaving}},Ve=class{static request(e,t,n,r,i,a,o){if(S.XDomainRequest){let n=new S.XDomainRequest;return this.xdomainRequest(n,e,t,r,i,a,o)}else if(S.XMLHttpRequest){let s=new S.XMLHttpRequest;return this.xhrRequest(s,e,t,n,r,i,a,o)}else if(S.fetch&&S.AbortController)return this.fetchRequest(e,t,n,r,i,a,o);else throw Error(`No suitable XMLHttpRequest implementation found`)}static fetchRequest(e,t,n,r,i,a,o){let s={method:e,headers:n,body:r},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),s.signal=c.signal),S.fetch(t,s).then(e=>e.text()).then(e=>this.parseJSON(e)).then(e=>o&&o(e)).catch(e=>{e.name===`AbortError`&&a?a():o&&o(null)}),c}static xdomainRequest(e,t,n,r,i,a,o){return e.timeout=i,e.open(t,n),e.onload=()=>{let t=this.parseJSON(e.responseText);o&&o(t)},a&&(e.ontimeout=a),e.onprogress=()=>{},e.send(r),e}static xhrRequest(e,t,n,r,i,a,o,s){e.open(t,n,!0),e.timeout=a;for(let[t,n]of Object.entries(r))e.setRequestHeader(t,n);return e.onerror=()=>s&&s(null),e.onreadystatechange=()=>{e.readyState===Ie.complete&&s&&s(this.parseJSON(e.responseText))},o&&(e.ontimeout=o),e.send(i),e}static parseJSON(e){if(!e||e===``)return null;try{return JSON.parse(e)}catch{return console&&console.log(`failed to parse JSON response`,e),null}}static serialize(e,t){let n=[];for(var r in e){if(!Object.prototype.hasOwnProperty.call(e,r))continue;let i=t?`${t}[${r}]`:r,a=e[r];typeof a==`object`?n.push(this.serialize(a,i)):n.push(encodeURIComponent(i)+`=`+encodeURIComponent(a))}return n.join(`&`)}static appendParams(e,t){return Object.keys(t).length===0?e:`${e}${e.match(/\?/)?`&`:`?`}${this.serialize(t)}`}},He=e=>{let t=``,n=new Uint8Array(e),r=n.byteLength;for(let e=0;e<r;e++)t+=String.fromCharCode(n[e]);return btoa(t)},Ue=class{constructor(e,t){t&&t.length===2&&t[1].startsWith(Le)&&(this.authToken=atob(t[1].slice(Le.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(e),this.readyState=C.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(e){return e.replace(`ws://`,`http://`).replace(`wss://`,`https://`).replace(RegExp(`(.*)/`+Fe.websocket),`$1/`+Fe.longpoll)}endpointURL(){return Ve.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(e,t,n){this.close(e,t,n),this.readyState=C.connecting}ontimeout(){this.onerror(`timeout`),this.closeAndRetry(1005,`timeout`,!1)}isActive(){return this.readyState===C.open||this.readyState===C.connecting}poll(){let e={Accept:`application/json`};this.authToken&&(e[`X-Phoenix-AuthToken`]=this.authToken),this.ajax(`GET`,e,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:n,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,`session_gone`,!1);return}this.token=n}else t=0;switch(t){case 200:r.forEach(e=>{setTimeout(()=>this.onmessage({data:e}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=C.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,`forbidden`,!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,`internal server error`,500);break;default:throw Error(`unhandled poll status ${t}`)}})}send(e){typeof e!=`string`&&(e=He(e)),this.currentBatch?this.currentBatch.push(e):this.awaitingBatchAck?this.batchBuffer.push(e):(this.currentBatch=[e],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(e,t=0){this.awaitingBatchAck=!0;let n=t+Pe,r=e.slice(t,n);this.ajax(`POST`,{"Content-Type":`application/x-ndjson`},r.join(`
`),()=>this.onerror(`timeout`),t=>{!t||t.status!==200?(this.awaitingBatchAck=!1,this.onerror(t&&t.status),this.closeAndRetry(1011,`internal server error`,!1)):n<e.length?this.batchSend(e,n):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(e,t,n){for(let e of this.reqs)e.abort();this.readyState=C.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:e,reason:t,wasClean:n});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<`u`?this.onclose(new CloseEvent(`close`,r)):this.onclose(r)}ajax(e,t,n,r,i){let a;a=Ve.request(e,this.endpointURL(),t,n,this.timeout,()=>{this.reqs.delete(a),r()},e=>{this.reqs.delete(a),this.isActive()&&i(e)}),this.reqs.add(a)}},We=class e{constructor(t,n={}){let r=n.events||{state:`presence_state`,diff:`presence_diff`};this.state=Object.create(null),this.pendingDiffs=[],this.channel=t,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.joinRef=this.channel.joinRef(),this.state=e.syncState(this.state,t,n,r),this.pendingDiffs.forEach(t=>{this.state=e.syncDiff(this.state,t,n,r)}),this.pendingDiffs=[],i()}),this.channel.on(r.diff,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(t):(this.state=e.syncDiff(this.state,t,n,r),i())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(t){return e.list(this.state,t)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,n,r){let i=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(i,(e,n)=>{t[e]||(o[e]=n)}),this.map(t,(e,t)=>{let n=i[e];if(n){let r=t.metas.map(e=>e.phx_ref),i=n.metas.map(e=>e.phx_ref),s=t.metas.filter(e=>i.indexOf(e.phx_ref)<0),c=n.metas.filter(e=>r.indexOf(e.phx_ref)<0);s.length>0&&(a[e]=t,a[e].metas=s),c.length>0&&(o[e]=this.clone(n),o[e].metas=c)}else a[e]=t}),this.syncDiff(i,{joins:a,leaves:o},n,r)}static syncDiff(e,t,n,r){e=this.toNullProtoObj(e);let{joins:i,leaves:a}=this.clone(t);return n||=function(){},r||=function(){},this.map(i,(t,r)=>{let i=e[t];if(e[t]=this.clone(r),i){let n=e[t].metas.map(e=>e.phx_ref),r=i.metas.filter(e=>n.indexOf(e.phx_ref)<0);e[t].metas.unshift(...r)}n(t,i,r)}),this.map(a,(t,n)=>{let i=e[t];if(!i)return;let a=n.metas.map(e=>e.phx_ref);i.metas=i.metas.filter(e=>a.indexOf(e.phx_ref)<0),r(t,i,n),i.metas.length===0&&delete e[t]}),e}static list(e,t){return t||=function(e,t){return t},this.map(e,(e,n)=>t(e,n))}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(n=>{t[n]=e[n]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Ge={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(e,t){if(e.payload.constructor===ArrayBuffer)return t(this.binaryEncode(e));{let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}},decode(e,t){if(e.constructor===ArrayBuffer)return t(this.binaryDecode(e));{let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}},binaryEncode(e){let{join_ref:t,ref:n,event:r,topic:i,payload:a}=e,o=new TextEncoder,s=o.encode(t),c=o.encode(n),l=o.encode(i),u=o.encode(r);this.assertFieldSize(s.byteLength,`join_ref`),this.assertFieldSize(c.byteLength,`ref`),this.assertFieldSize(l.byteLength,`topic`),this.assertFieldSize(u.byteLength,`event`);let d=this.META_LENGTH+s.byteLength+c.byteLength+l.byteLength+u.byteLength,f=new ArrayBuffer(this.HEADER_LENGTH+d),p=new Uint8Array(f),m=new DataView(f),h=0;m.setUint8(h++,this.KINDS.push),m.setUint8(h++,s.byteLength),m.setUint8(h++,c.byteLength),m.setUint8(h++,l.byteLength),m.setUint8(h++,u.byteLength),p.set(s,h),h+=s.byteLength,p.set(c,h),h+=c.byteLength,p.set(l,h),h+=l.byteLength,p.set(u,h),h+=u.byteLength;var g=new Uint8Array(f.byteLength+a.byteLength);return g.set(p,0),g.set(new Uint8Array(a),f.byteLength),g.buffer},assertFieldSize(e,t){if(e>255)throw Error(`unable to convert ${t} to binary: must be less than or equal to 255 bytes, but is ${e} bytes`)},binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.push:return this.decodePush(e,t,r);case this.KINDS.reply:return this.decodeReply(e,t,r);case this.KINDS.broadcast:return this.decodeBroadcast(e,t,r)}},decodePush(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=this.HEADER_LENGTH+this.META_LENGTH-1,s=n.decode(e.slice(o,o+r));o+=r;let c=n.decode(e.slice(o,o+i));o+=i;let l=n.decode(e.slice(o,o+a));return o+=a,{join_ref:s,ref:null,topic:c,event:l,payload:e.slice(o,e.byteLength)}},decodeReply(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+this.META_LENGTH,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=n.decode(e.slice(s,s+o));s+=o;let f={status:d,response:e.slice(s,e.byteLength)};return{join_ref:c,ref:l,topic:u,event:T.reply,payload:f}},decodeBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=this.HEADER_LENGTH+2,o=n.decode(e.slice(a,a+r));a+=r;let s=n.decode(e.slice(a,a+i));return a+=i,{join_ref:null,ref:null,topic:o,event:s,payload:e.slice(a,e.byteLength)}}},Ke=class{constructor(e,t={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=t.timeout||Me,this.transport=t.transport||S.WebSocket||Ue,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=t.longPollFallbackMs,this.fallbackTimer=null;let n=null;try{n=S&&S.sessionStorage}catch{}this.sessionStore=t.sessionStorage||n,this.establishedConnections=0,this.defaultEncoder=Ge.encode.bind(Ge),this.defaultDecoder=Ge.decode.bind(Ge),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=t.binaryType||`arraybuffer`,this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport===Ue?(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder):(this.encode=t.encode||this.defaultEncoder,this.decode=t.decode||this.defaultDecoder);let r=null;x&&x.addEventListener&&(x.addEventListener(`pagehide`,e=>{this.conn&&(this.disconnect(),r=this.connectClock)}),x.addEventListener(`pageshow`,e=>{r===this.connectClock&&(r=null,this.connect())}),x.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=t.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=t.autoSendHeartbeat??!0,this.heartbeatCallback=t.heartbeatCallback??(()=>{}),this.rejoinAfterMs=e=>t.rejoinAfterMs?t.rejoinAfterMs(e):[1e3,2e3,5e3][e-1]||1e4,this.reconnectAfterMs=e=>t.reconnectAfterMs?t.reconnectAfterMs(e):[10,50,100,150,200,250,500,1e3,2e3][e-1]||5e3,this.logger=t.logger||null,!this.logger&&t.debug&&(this.logger=(e,t,n)=>{console.log(`${e}: ${t}`,n)}),this.longpollerTimeout=t.longpollerTimeout||2e4,this.params=ke(t.params||{}),this.endPoint=`${e}/${Fe.websocket}`,this.vsn=t.vsn||je,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new ze(()=>{if(this.pageHidden){this.log(`Not reconnecting as page is hidden!`),this.teardown();return}this.teardown(async()=>{t.beforeReconnect&&await t.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=t.authToken&&ke(t.authToken)}getLongPollTransport(){return Ue}replaceTransport(e){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&=(this.conn.close(),null),this.transport=e}protocol(){return location.protocol.match(/^https/)?`wss`:`ws`}endPointURL(){let e=Ve.appendParams(Ve.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return e.charAt(0)===`/`?e.charAt(1)===`/`?`${this.protocol()}:${e}`:`${this.protocol()}://${location.host}${e}`:e}disconnect(e,t,n){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,e&&e()},t,n)}connect(e){e&&(console&&console.log(`passing params to connect is deprecated. Instead pass :params to the Socket constructor`),this.params=ke(e)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==Ue?this.connectWithFallback(Ue,this.longPollFallbackMs):this.transportConnect())}log(e,t,n){this.logger&&this.logger(e,t,n)}hasLogger(){return this.logger!==null}onOpen(e){let t=this.makeRef();return this.stateChangeCallbacks.open.push([t,e]),t}onClose(e){let t=this.makeRef();return this.stateChangeCallbacks.close.push([t,e]),t}onError(e){let t=this.makeRef();return this.stateChangeCallbacks.error.push([t,e]),t}onMessage(e){let t=this.makeRef();return this.stateChangeCallbacks.message.push([t,e]),t}onHeartbeat(e){this.heartbeatCallback=e}ping(e){if(!this.isConnected())return!1;let t=this.makeRef(),n=Date.now();this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:t});let r=this.onMessage(i=>{i.ref===t&&(this.off([r]),e(Date.now()-n))});return!0}transportName(e){switch(e){case Ue:return`LongPoll`;default:return e.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let e;this.authToken&&(e=[`phoenix`,`${Le}${btoa(this.authToken()).replace(/=/g,``)}`]),this.conn=new this.transport(this.endPointURL(),e),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(e){return this.sessionStore&&this.sessionStore.getItem(e)}storeSession(e,t){this.sessionStore&&this.sessionStore.setItem(e,t)}connectWithFallback(e,t=2500){clearTimeout(this.fallbackTimer);let n=!1,r=!0,i,a=this.transportName(e),o=t=>{this.log(`transport`,`falling back to ${a}...`,t),this.off([void 0,i]),r=!1,this.replaceTransport(e),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o(`memorized`);this.fallbackTimer=setTimeout(o,t),i=this.onError(e=>{this.log(`transport`,`error`,e),r&&!n&&(clearTimeout(this.fallbackTimer),o(e))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(n=!0,!r){let t=this.transportName(e);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${t}`,`true`),this.log(`transport`,`established ${t} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,t),this.ping(e=>{this.log(`transport`,`connected to primary after`,e),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log(`transport`,`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks(`open`)}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log(`transport`,`heartbeat timeout. Attempting to re-establish connection`);try{this.heartbeatCallback(`timeout`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.triggerChanError(Error(`heartbeat timeout`)),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Ne,`heartbeat timeout`)}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(e,t,n){if(!this.conn)return e&&e();let r=this.conn;this.waitForBufferDone(r,()=>{t?r.close(t,n||``):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),e&&e()})})}waitForBufferDone(e,t,n=1){if(n===5||!e.bufferedAmount){t();return}setTimeout(()=>{this.waitForBufferDone(e,t,n+1)},150*n)}waitForSocketClosed(e,t,n=1){if(n===5||e.readyState===C.closed){t();return}setTimeout(()=>{this.waitForSocketClosed(e,t,n+1)},150*n)}onConnClose(e){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log(`transport`,`close`,e),this.triggerChanError(e),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks(`close`,e)}onConnError(e){this.hasLogger()&&this.log(`transport`,`error`,e);let t=this.transport,n=this.establishedConnections;this.triggerStateCallbacks(`error`,e,t,n),(t===this.transport||n>0)&&this.triggerChanError(e)}triggerChanError(e){this.channels.forEach(t=>{t.isErrored()||t.isLeaving()||t.isClosed()||t.trigger(T.error,e)})}connectionState(){switch(this.conn&&this.conn.readyState){case C.connecting:return`connecting`;case C.open:return`open`;case C.closing:return`closing`;default:return`closed`}}isConnected(){return this.connectionState()===`open`}remove(e){this.off(e.stateChangeRefs),this.channels=this.channels.filter(t=>t!==e)}off(e){for(let t in this.stateChangeCallbacks)this.stateChangeCallbacks[t]=this.stateChangeCallbacks[t].filter(([t])=>e.indexOf(t)===-1)}channel(e,t={}){let n=new Be(e,t,this);return this.channels.push(n),n}push(e){if(this.hasLogger()){let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;this.log(`push`,`${t} ${n} (${a}, ${i})`,r)}this.isConnected()?this.encode(e,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(e,e=>this.conn.send(e)))}makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback(`disconnected`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback(`sent`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}onConnMessage(e){this.decode(e.data,e=>{let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;if(i&&i===this.pendingHeartbeatRef){let e=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status===`ok`?`ok`:`error`,e)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log(`receive`,`${r.status||``} ${t} ${n} ${i&&`(`+i+`)`||``}`.trim(),r);for(let e=0;e<this.channels.length;e++){let o=this.channels[e];o.isMember(t,n,r,a)&&o.trigger(n,r,i,a)}this.triggerStateCallbacks(`message`,e)})}triggerStateCallbacks(e,...t){try{this.stateChangeCallbacks[e].forEach(([n,r])=>{try{r(...t)}catch(t){this.log(`error`,`error in ${e} callback`,t)}})}catch(t){this.log(`error`,`error triggering ${e} callbacks`,t)}}leaveOpenTopic(e){let t=this.channels.find(t=>t.topic===e&&(t.isJoined()||t.isJoining()));t&&(this.hasLogger()&&this.log(`transport`,`leaving duplicate topic "${e}"`),t.leave())}},qe=class e{constructor(t,n){let r=Xe(n);this.presence=new We(t.getChannel(),r),this.presence.onJoin((n,r,i)=>{let a=e.onJoinPayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onLeave((n,r,i)=>{let a=e.onLeavePayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onSync(()=>{t.getChannel().trigger(`presence`,{event:`sync`})})}get state(){return e.transformState(this.presence.state)}static transformState(e){return e=Ye(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let r=e[n];return t[n]=Je(r),t},{})}static onJoinPayload(e,t,n){return{event:`join`,key:e,currentPresences:Ze(t),newPresences:Je(n)}}static onLeavePayload(e,t,n){return{event:`leave`,key:e,currentPresences:Ze(t),leftPresences:Je(n)}}};function Je(e){return e.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),n=Object.defineProperties({},t);return n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n})}function Ye(e){return JSON.parse(JSON.stringify(e))}function Xe(e){return e?.events&&{events:e.events}}function Ze(e){return e?.metas?Je(e):[]}var Qe;(function(e){e.SYNC=`sync`,e.JOIN=`join`,e.LEAVE=`leave`})(Qe||={});var $e=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new qe(this.channel.channelAdapter,t)}};function et(e){if(e instanceof Error)return e;if(typeof e==`string`)return Error(e);if(e&&typeof e==`object`){let t=e;if(typeof t.code==`number`){let n=typeof t.reason==`string`&&t.reason?` (${t.reason})`:``;return Error(`socket closed: ${t.code}${n}`,{cause:e})}return Error(`channel error: transport failure`,{cause:e})}return Error(`channel error: connection lost`)}var tt=class{constructor(e,t,n){let r=nt(n);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,n){let r;try{r=this.channel.push(e,t,n)}catch{throw Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>100){let e=this.channel.pushBuffer.shift();e.cancelTimeout(),this.socket.log(`channel`,`discarded push due to buffer overflow: ${e.event}`,e.payload())}return r}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===y.joined}isJoined(){return this.state===y.joined}isJoining(){return this.state===y.joining}isClosed(){return this.state===y.closed}isLeaving(){return this.state===y.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function nt(e){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},e.config)}}let rt=/[,()"\\]/,it=e=>rt.test(e)||e!==e.trim(),at=e=>`"${e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}"`,ot=e=>{let t=e===null?`null`:String(e);return it(t)?at(t):t},st=e=>e===null?`null`:String(e),ct=(e,t)=>{if(e===`in`){let e=Array.isArray(t)?t:[t];if(e.length===0)throw Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(e)).map(e=>ot(e)).join(`,`)})`}return e===`is`?`is.${st(t)}`:`${e}.${ot(t)}`};var lt=class{constructor(){this.filters=[]}add(e,t,n,r=!1){let i=r?`not.`:``;return this.filters.push(`${e}=${i}${ct(t,n)}`),this}eq(e,t){return this.add(e,`eq`,t)}neq(e,t){return this.add(e,`neq`,t)}gt(e,t){return this.add(e,`gt`,t)}gte(e,t){return this.add(e,`gte`,t)}lt(e,t){return this.add(e,`lt`,t)}lte(e,t){return this.add(e,`lte`,t)}in(e,t){return this.add(e,`in`,t)}like(e,t){return this.add(e,`like`,t)}ilike(e,t){return this.add(e,`ilike`,t)}match(e,t){return this.add(e,`match`,t)}imatch(e,t){return this.add(e,`imatch`,t)}is(e,t){return this.add(e,`is`,t)}isDistinct(e,t){return this.add(e,`isdistinct`,t)}not(e,t,n){return this.add(e,t,n,!0)}build(){return this.filters.join(`,`)}toString(){return this.build()}};let ut=()=>new lt;var dt;(function(e){e.ALL=`*`,e.INSERT=`INSERT`,e.UPDATE=`UPDATE`,e.DELETE=`DELETE`})(dt||={});var E;(function(e){e.BROADCAST=`broadcast`,e.PRESENCE=`presence`,e.POSTGRES_CHANGES=`postgres_changes`,e.SYSTEM=`system`})(E||={});var D;(function(e){e.SUBSCRIBED=`SUBSCRIBED`,e.TIMED_OUT=`TIMED_OUT`,e.CLOSED=`CLOSED`,e.CHANNEL_ERROR=`CHANNEL_ERROR`})(D||={});let ft=y;var pt=class e{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},n){if(this.topic=e,this.params=t,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,``),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},t.config),this.channelAdapter=new tt(this.socket.socketAdapter,e,this.params),this.presence=new $e(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Oe(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&this.params.config?.broadcast?.replay)throw Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:n,presence:r,private:i,postgres_changes_options:a}}=this.params,o=this.bindings.postgres_changes?.map(e=>e.filter)??[],s=!!this.bindings[E.PRESENCE]&&this.bindings[E.PRESENCE].length>0||this.params.config.presence?.enabled===!0,c={},l=Object.assign({broadcast:n,presence:Object.assign(Object.assign({},r),{enabled:s}),postgres_changes:o,private:i},a?{postgres_changes_options:a}:{});this.socket.accessTokenValue&&(c.access_token=this.socket.accessTokenValue),this._onError(t=>{e?.(D.CHANNEL_ERROR,et(t))}),this._onClose(()=>e?.(D.CLOSED)),this.updateJoinPayload(Object.assign({config:l},c)),this._updateFilterMessage();let u=a?.wait&&o.length>0?Math.max(t,(a.timeout??15e3)+1e4):t;this.channelAdapter.subscribe(u).receive(`ok`,async({postgres_changes:t})=>{if(this.socket._isManualToken()||this.socket.setAuth(),t===void 0){e?.(D.SUBSCRIBED);return}this._updatePostgresBindings(t,e)}).receive(`error`,t=>{this.state=y.errored;let n=Object.values(t).join(`, `)||`error`;e?.(D.CHANNEL_ERROR,Error(n,{cause:t}))}).receive(`timeout`,()=>{e?.(D.TIMED_OUT)})}return this}_updatePostgresBindings(t,n){let r=this.bindings.postgres_changes,i=r?.length??0,a=[];for(let o=0;o<i;o++){let i=r[o],{filter:{event:s,schema:c,table:l,filter:u}}=i,d=t&&t[o];if(d&&d.event===s&&e.isFilterValueEqual(d.schema,c)&&e.isFilterValueEqual(d.table,l)&&e.isFilterValueEqual(d.filter,u))a.push(Object.assign(Object.assign({},i),{id:d.id}));else{this.unsubscribe(),this.state=y.errored,n?.(D.CHANNEL_ERROR,Error(`mismatch between server and client bindings for postgres changes`));return}}this.bindings.postgres_changes=a,this.state!=y.errored&&n&&n(D.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:`presence`,event:`track`,payload:e},t)}async untrack(e={}){return await this.send({type:`presence`,event:`untrack`},e)}on(e,t,n){let r=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===E.PRESENCE||e===E.POSTGRES_CHANGES;if(r&&i)throw this.socket.log(`channel`,`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,n)}async httpSend(e,t,n={}){if(t==null)return Promise.reject(Error(`Payload is required for httpSend()`));let r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),i={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":r?`application/octet-stream`:`application/json`};this.socket.accessTokenValue&&(i.Authorization=`Bearer ${this.socket.accessTokenValue}`);let a=new URL(this.broadcastEndpointURL);if(a.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&a.searchParams.set(`private`,`true`),n.persist){if(!this.private)return Promise.reject(Error(`Realtime httpSend() cannot store a message on a public channel.`));let e=typeof n.persist==`object`?n.persist.ttl:void 0;e===void 0?a.searchParams.set(`persist`,`true`):a.searchParams.set(`persist[ttl]`,String(e))}let o={method:`POST`,headers:i,body:r?t:JSON.stringify(t)},s=await this._fetchWithTimeout(a.toString(),o,n.timeout??this.timeout);if(s.status===202)return{success:!0};if(s.status===404)return Promise.reject(Error(`httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md`));let c=s.statusText;try{let e=await s.json();c=e.error||e.message||c}catch{}return Promise.reject(Error(c))}async send(e,t={}){if(e.type===`broadcast`&&e.persist&&(!this.private||this.socket.vsn===me)){let e=this.private?`Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.`:`Realtime send() cannot store a message on a public channel.`;return this.socket.hasLogger()?this.socket.log(`channel`,e):console.error(e),`error`}if(!this.channelAdapter.canPush()&&e.type===`broadcast`){let n=`Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.`;this.socket.hasLogger()?this.socket.log(`channel`,n):console.warn(n);let{event:r,payload:i}=e;if(e.persist){let e=`Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.`;return this.socket.hasLogger()?this.socket.log(`channel`,e):console.error(e),`error`}let a={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":`application/json`};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);let o={method:`POST`,headers:a,body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:i,private:this.private}]})};try{let e=await this._fetchWithTimeout(this.broadcastEndpointURL,o,t.timeout??this.timeout);return await e.body?.cancel(),e.ok?`ok`:`error`}catch(e){return e instanceof Error&&e.name===`AbortError`?`timed out`:`error`}}else return new Promise(n=>{let r=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type===`broadcast`&&!this.params?.config?.broadcast?.ack&&n(`ok`),r.receive(`ok`,()=>n(`ok`)),r.receive(`error`,t=>n(e.persist&&typeof t?.error==`string`?t.error:`error`)),r.receive(`timeout`,()=>n(`timed out`))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive(`ok`,()=>t(`ok`)).receive(`timeout`,()=>t(`timed out`)).receive(`error`,()=>t(`error`))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),a}_on(t,n,r){let i=t.toLocaleLowerCase(),a=n?.filter;if((a instanceof lt||typeof a==`object`&&a&&typeof a.build==`function`)&&(n=Object.assign(Object.assign({},n),{filter:a.build()})),i===E.POSTGRES_CHANGES&&this.bindings[i]?.find(t=>e.isSamePostgresFilter(t.filter,n)))return this.socket.log(`error`,`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,n),this;let o=this.channelAdapter.on(t,r),s={type:i,filter:n,callback:r,ref:o};return this.bindings[i]?this.bindings[i].push(s):this.bindings[i]=[s],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,n)=>{let r=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(r,n))return!1;let i=this.bindings[r]?.find(t=>t.ref===e.ref);if(!i)return!0;if([`broadcast`,`presence`,`postgres_changes`].includes(r))if(`id`in i){let e=i.id,n=i.filter?.event;return e&&t.ids?.includes(e)&&(n===`*`||n?.toLocaleLowerCase()===t.data?.type.toLocaleLowerCase())}else{let e=(i?.filter?.event)?.toLocaleLowerCase();return e===`*`||e===(t?.event)?.toLocaleLowerCase()}else return i.type.toLocaleLowerCase()===r})}_notThisChannelEvent(e,t){let{close:n,error:r,leave:i,join:a}=he;return t&&[n,r,i,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,n)=>{if(typeof t==`object`&&`ids`in t){let e=t.data,{schema:n,table:r,commit_timestamp:i,type:a,errors:o}=e,s={schema:n,table:r,commit_timestamp:i,eventType:a,new:{},old:{},errors:o};return Object.assign(Object.assign({},s),this._getPayloadRecords(e))}return t})}copyBindings(e){if(this.joinedOnce)throw Error(`cannot copy bindings into joined channel`);for(let t in e.bindings)for(let n of e.bindings[t])this._on(n.type,n.filter,n.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(t,n){let r=(t?.select)?.join()??void 0,i=(n?.select)?.join()??void 0;return t?.event===n?.event&&e.isFilterValueEqual(t?.schema,n?.schema)&&e.isFilterValueEqual(t?.table,n?.table)&&e.isFilterValueEqual(t?.filter,n?.filter)&&r===i}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type===`INSERT`||e.type===`UPDATE`)&&(t.new=ye(e.columns,e.record)),(e.type===`UPDATE`||e.type===`DELETE`)&&(t.old=ye(e.columns,e.old_record)),t}},mt=class{constructor(e,t){this.socket=new Ke(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,n,r=1e4){return new Promise(i=>{setTimeout(()=>i(`timeout`),r),this.socket.disconnect(()=>{e(),i(`ok`)},t,n)})}push(e){this.socket.push(e)}log(e,t,n){this.socket.log(e,t,n)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==ge.connecting}isDisconnecting(){return this.socket.connectionState()==ge.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};let ht={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},gt=[1e3,2e3,5e3,1e4];function _t(){let e=new Map;return{get length(){return e.size},clear(){e.clear()},getItem(t){return e.has(t)?e.get(t):null},key(t){return Array.from(e.keys())[t]??null},removeItem(t){e.delete(t)},setItem(t,n){e.set(t,String(n))}}}function vt(){try{if(typeof globalThis<`u`&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return _t()}var yt=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){if(this.channels=[],this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint=``,this.headers={},this.params={},this.ref=0,this.serializer=new ve,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),!t?.params?.apikey)throw Error(`API key is required to connect to Realtime`);this.apiKey=t.params.apikey,this.socketAdapter=new mt(e,this._initializeOptions(t)),this.httpEndpoint=Oe(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely(`connect`),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?`ok`:await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t===`ok`&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async e=>{let t=await e.unsubscribe();return e.teardown(),t}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,n){this.socketAdapter.log(e,t,n)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||ge.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let n=`realtime:${e}`,r=this.getChannels().find(e=>e.topic===n);if(r)return r;{let n=new pt(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(n),n}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,n=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=n);try{await n}finally{this._authPromise===n&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log(`transport`,`no channels remaining, scheduling disconnect`),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log(`transport`,`disconnecting immediately - no channels`),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log(`transport`,`deferred disconnect fired - no channels, disconnecting`),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log(`transport`,`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log(`transport`,`pending disconnect cancelled - channel activity detected`),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let n,r=!1;if(e)n=e,r=!0;else if(this.accessToken)try{n=await this.accessToken()}catch(e){this.log(`error`,`Error fetching access token from callback`,e),n=this.accessTokenValue}else n=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:r&&(this._manuallySetToken=!0),this.accessTokenValue!=n&&(this.accessTokenValue=n,this.channels.forEach(e=>{let t={access_token:n,version:`realtime-js/2.120.0`};e.updateJoinPayload(t),e.joinedOnce&&e.channelAdapter.isJoined()&&e.channelAdapter.push(he.access_token,{access_token:n})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e=`general`){this._isManualToken()||this.setAuth().catch(t=>{this.log(`error`,`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(e=>{this.log(`error`,`error waiting for auth on connect`,e)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,n)=>{t!==`disconnected`&&(t==`sent`&&this._setAuthSafely(),e&&e(t,n))}}_startWorkerHeartbeat(){this.workerUrl?this.log(`worker`,`starting worker for from ${this.workerUrl}`):this.log(`worker`,`starting default worker`);let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=e=>{this.log(`worker`,`worker error`,e.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=e=>{e.data.event===`keepAlive`&&this.sendHeartbeat()},this.workerRef.postMessage({event:`start`,interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&=(this.log(`worker`,`terminating worker`),this.workerRef.terminate(),void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let e=new Blob([`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`],{type:`application/javascript`});t=URL.createObjectURL(e)}return t}_initializeOptions(e){this.worker=e?.worker??!1,this.accessToken=e?.accessToken??null;let t={};t.timeout=e?.timeout??1e4,t.heartbeatIntervalMs=e?.heartbeatIntervalMs??ht.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=e?.disconnectOnEmptyChannelsAfterMs??2*(e?.heartbeatIntervalMs??ht.HEARTBEAT_INTERVAL),t.transport=e?.transport??pe.getWebSocketConstructor(),t.params=e?.params,t.logger=e?.logger,t.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),t.sessionStorage=e?.sessionStorage??vt(),t.reconnectAfterMs=e?.reconnectAfterMs??(e=>gt[e-1]||1e4);let n,r,i=e?.vsn??`2.0.0`;switch(i){case me:n=(e,t)=>t(JSON.stringify(e)),r=(e,t)=>t(JSON.parse(e));break;case`2.0.0`:n=this.serializer.encode.bind(this.serializer),r=this.serializer.decode.bind(this.serializer);break;default:throw Error(`Unsupported serializer version: ${i}`)}if(t.vsn=i,t.encode=e?.encode??n,t.decode=e?.decode??r,t.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,t.params=Object.assign(Object.assign({},t.params),{log_level:this.logLevel})),this.worker){if(typeof window<`u`&&!window.Worker)throw Error(`Web Worker is not supported`);this.workerUrl=e?.workerUrl,t.autoSendHeartbeat=!this.worker}return t}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}},bt=class extends Error{constructor(e,t){super(e),this.name=`IcebergError`,this.status=t.status,this.icebergType=t.icebergType,this.icebergCode=t.icebergCode,this.details=t.details,this.isCommitStateUnknown=t.icebergType===`CommitStateUnknownException`||[500,502,504].includes(t.status)&&t.icebergType?.includes(`CommitState`)===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function xt(e,t,n){let r=new URL(t,e);if(n)for(let[e,t]of Object.entries(n))t!==void 0&&r.searchParams.set(e,t);return r.toString()}async function St(e){return!e||e.type===`none`?{}:e.type===`bearer`?{Authorization:`Bearer ${e.token}`}:e.type===`header`?{[e.name]:e.value}:e.type===`custom`?await e.getHeaders():{}}function Ct(e){let t=e.fetchImpl??globalThis.fetch;return{async request({method:n,path:r,query:i,body:a,headers:o}){let s=xt(e.baseUrl,r,i),c=await St(e.auth),l=await t(s,{method:n,headers:{...a?{"Content-Type":`application/json`}:{},...c,...o},body:a?JSON.stringify(a):void 0}),u=await l.text(),d=(l.headers.get(`content-type`)||``).includes(`application/json`),f=d&&u?JSON.parse(u):u;if(!l.ok){let e=d?f:void 0,t=e?.error;throw new bt(t?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:t?.type,icebergCode:t?.code,details:e})}return{status:l.status,headers:l.headers,data:f}}}}function wt(e){return e.join(``)}var Tt=class{constructor(e,t=``){this.client=e,this.prefix=t}async listNamespaces(e){let t=e?{parent:wt(e.namespace)}:void 0;return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces`,query:t})).data.namespaces.map(e=>({namespace:e}))}async createNamespace(e,t){let n={namespace:e.namespace,properties:t?.properties};return(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces`,body:n})).data}async dropNamespace(e){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${wt(e.namespace)}`})}async loadNamespaceMetadata(e){return{properties:(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${wt(e.namespace)}`})).data.properties}}async namespaceExists(e){try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${wt(e.namespace)}`}),!0}catch(e){if(e instanceof bt&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(e,t){try{return await this.createNamespace(e,t)}catch(e){if(e instanceof bt&&e.status===409)return;throw e}}};function Et(e){return e.join(``)}var Dt=class{constructor(e,t=``,n){this.client=e,this.prefix=t,this.accessDelegation=n}async listTables(e){return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables`})).data.identifiers}async createTable(e,t){let n={};return this.accessDelegation&&(n[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables`,body:t,headers:n})).data.metadata}async updateTable(e,t){let n=await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables/${e.name}`,body:t});return{"metadata-location":n.data[`metadata-location`],metadata:n.data.metadata}}async dropTable(e,t){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables/${e.name}`,query:{purgeRequested:String(t?.purge??!1)}})}async loadTable(e){let t={};return this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables/${e.name}`,headers:t})).data.metadata}async tableExists(e){let t={};this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation);try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${Et(e.namespace)}/tables/${e.name}`,headers:t}),!0}catch(e){if(e instanceof bt&&e.status===404)return!1;throw e}}async createTableIfNotExists(e,t){try{return await this.createTable(e,t)}catch(n){if(n instanceof bt&&n.status===409)return await this.loadTable({namespace:e.namespace,name:t.name});throw n}}},Ot=class{constructor(e){let t=`v1`;e.catalogName&&(t+=`/${e.catalogName}`),this.client=Ct({baseUrl:e.baseUrl.endsWith(`/`)?e.baseUrl:`${e.baseUrl}/`,auth:e.auth,fetchImpl:e.fetch}),this.accessDelegation=e.accessDelegation?.join(`,`),this.namespaceOps=new Tt(this.client,t),this.tableOps=new Dt(this.client,t,this.accessDelegation)}async listNamespaces(e){return this.namespaceOps.listNamespaces(e)}async createNamespace(e,t){return this.namespaceOps.createNamespace(e,t)}async dropNamespace(e){await this.namespaceOps.dropNamespace(e)}async loadNamespaceMetadata(e){return this.namespaceOps.loadNamespaceMetadata(e)}async listTables(e){return this.tableOps.listTables(e)}async createTable(e,t){return this.tableOps.createTable(e,t)}async updateTable(e,t){return this.tableOps.updateTable(e,t)}async dropTable(e,t){await this.tableOps.dropTable(e,t)}async loadTable(e){return this.tableOps.loadTable(e)}async namespaceExists(e){return this.namespaceOps.namespaceExists(e)}async tableExists(e){return this.tableOps.tableExists(e)}async createNamespaceIfNotExists(e,t){return this.namespaceOps.createNamespaceIfNotExists(e,t)}async createTableIfNotExists(e,t){return this.tableOps.createTableIfNotExists(e,t)}};function kt(e){"@babel/helpers - typeof";return kt=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},kt(e)}function At(e,t){if(kt(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(kt(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function jt(e){var t=At(e,`string`);return kt(t)==`symbol`?t:t+``}function Mt(e,t,n){return(t=jt(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Nt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function O(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Nt(Object(n),!0).forEach(function(t){Mt(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Nt(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var Pt=class extends Error{constructor(e,t=`storage`,n,r){super(e),this.__isStorageError=!0,this.namespace=t,this.name=t===`vectors`?`StorageVectorsError`:`StorageError`,this.status=n,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function Ft(e){return typeof e==`object`&&!!e&&`__isStorageError`in e}var It=class extends Pt{constructor(e,t,n,r=`storage`,i){super(e,r,t,n),this.name=r===`vectors`?`StorageVectorsApiError`:`StorageApiError`,this.status=t,this.statusCode=n,this.code=i}toJSON(){return O(O({},super.toJSON()),{},{code:this.code})}},Lt=class extends Pt{constructor(e,t,n=`storage`){super(e,n),this.name=n===`vectors`?`StorageVectorsUnknownError`:`StorageUnknownError`,this.originalError=t}};function Rt(e,t,n){let r=O({},e),i=t.toLowerCase();for(let e of Object.keys(r))e.toLowerCase()===i&&delete r[e];return r[i]=n,r}function zt(e){let t={};for(let[n,r]of Object.entries(e))t[n.toLowerCase()]=r;return t}let Bt=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),Vt=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},Ht=e=>{if(Array.isArray(e))return e.map(e=>Ht(e));if(typeof e==`function`||e!==Object(e))return e;let t={};return Object.entries(e).forEach(([e,n])=>{let r=e.replace(/([-_][a-z])/gi,e=>e.toUpperCase().replace(/[-_]/g,``));t[r]=Ht(n)}),t},Ut=e=>!e||typeof e!=`string`||e.length===0||e.length>100||e.trim()!==e||e.includes(`/`)||e.includes(`\\`)?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(e),Wt=e=>e.split(`/`).map(encodeURIComponent).join(`/`),Gt=e=>{if(typeof e==`object`&&e){let t=e;if(typeof t.msg==`string`)return t.msg;if(typeof t.message==`string`)return t.message;if(typeof t.error_description==`string`)return t.error_description;if(typeof t.error==`string`)return t.error;if(typeof t.error==`object`&&t.error!==null){let e=t.error;if(typeof e.message==`string`)return e.message}}return JSON.stringify(e)},Kt=async(e,t,n,r)=>{if(typeof e==`object`&&e&&`json`in e&&typeof e.json==`function`){let n=e,i=parseInt(String(n.status),10);Number.isFinite(i)||(i=500),n.json().then(e=>{let n=e?.statusCode||e?.code||i+``;t(new It(Gt(e),i,n,r,e?.code))}).catch(()=>{let e=i+``;t(new It(n.statusText||`HTTP ${i} error`,i,e,r))})}else t(new Lt(Gt(e),e,r))},qt=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};if(e===`GET`||e===`HEAD`||!r)return O(O({},i),n);if(Vt(r)){let e=t?.headers||{},n;for(let[t,r]of Object.entries(e))t.toLowerCase()===`content-type`&&(n=r);i.headers=Rt(e,`Content-Type`,n??`application/json`),i.body=JSON.stringify(r)}else i.body=r;return t?.duplex&&(i.duplex=t.duplex),O(O({},i),n)};async function Jt(e,t,n,r,i,a,o){return new Promise((s,c)=>{e(n,qt(t,r,i,a)).then(e=>{if(!e.ok)throw e;if(r?.noResolveJson)return e;if(o===`vectors`){let t=e.headers.get(`content-type`);if(e.headers.get(`content-length`)===`0`||e.status===204||!t||!t.includes(`application/json`))return{}}return e.json()}).then(e=>s(e)).catch(e=>Kt(e,c,r,o))})}function Yt(e=`storage`){return{get:async(t,n,r,i)=>Jt(t,`GET`,n,r,i,void 0,e),post:async(t,n,r,i,a)=>Jt(t,`POST`,n,i,a,r,e),put:async(t,n,r,i,a)=>Jt(t,`PUT`,n,i,a,r,e),head:async(t,n,r,i)=>Jt(t,`HEAD`,n,O(O({},r),{},{noResolveJson:!0}),i,void 0,e),remove:async(t,n,r,i,a)=>Jt(t,`DELETE`,n,i,a,r,e)}}let{get:k,post:A,put:Xt,head:Zt,remove:j}=Yt(`storage`),M=Yt(`vectors`);var Qt=class{constructor(e,t={},n,r=`storage`){this.shouldThrowOnError=!1,this.url=e,this.headers=zt(t),this.fetch=Bt(n),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Rt(this.headers,e,t),this}async handleOperation(e){var t=this;try{return{data:await e(),error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(Ft(e))return{data:null,error:e};throw e}}};let $t;$t=Symbol.toStringTag;var en=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t,this[$t]=`StreamDownloadBuilder`,this.promise=null}then(e,t){return this.getPromise().then(e,t)}catch(e){return this.getPromise().catch(e)}finally(e){return this.getPromise().finally(e)}getPromise(){return this.promise||=this.execute(),this.promise}async execute(){var e=this;try{return{data:(await e.downloadFn()).body,error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(Ft(t))return{data:null,error:t};throw t}}};let tn;tn=Symbol.toStringTag;var nn=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t,this[tn]=`BlobDownloadBuilder`,this.promise=null}asStream(){return new en(this.downloadFn,this.shouldThrowOnError)}then(e,t){return this.getPromise().then(e,t)}catch(e){return this.getPromise().catch(e)}finally(e){return this.getPromise().finally(e)}getPromise(){return this.promise||=this.execute(),this.promise}async execute(){var e=this;try{return{data:await(await e.downloadFn()).blob(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(Ft(t))return{data:null,error:t};throw t}}};function rn(e,t){let n=new URL(e),r=t.pathname.endsWith(`/`)?t.pathname:`${t.pathname}/`;if(n.origin!==t.origin||!n.pathname.startsWith(r))throw new Pt(`Object path escapes the intended bucket endpoint`);return n.href}let an={limit:100,offset:0,sortBy:{column:`name`,order:`asc`}},on={cacheControl:`3600`,contentType:`text/plain;charset=UTF-8`,upsert:!1};function sn(e){let t=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!==void 0));return O(O({},on),t)}var cn=class extends Qt{constructor(e,t={},n,r){super(e,t,r,`storage`),this.bucketId=n}async uploadOrUpdate(e,t,n,r){var i=this;return i.handleOperation(async()=>{let a,o=sn(r),s=O(O({},i.headers),e===`POST`&&{"x-upsert":String(o.upsert)}),c=o.metadata;if(typeof Blob<`u`&&n instanceof Blob||typeof FormData<`u`&&n instanceof FormData?a=i.prepareUploadFormData(n,o):(a=n,s[`cache-control`]=`max-age=${o.cacheControl}`,s[`content-type`]=o.contentType,o.contentEncoding&&(s[`content-encoding`]=o.contentEncoding),c&&(s[`x-metadata`]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<`u`&&a instanceof ReadableStream||a&&typeof a==`object`&&`pipe`in a&&typeof a.pipe==`function`)&&!o.duplex&&(o.duplex=`half`)),r?.headers)for(let[e,t]of Object.entries(r.headers))s=Rt(s,e,t);let l=i._removeEmptyFolders(t),u=await(e==`PUT`?Xt:A)(i.fetch,i._getRequestUrl(`object`,l),a,O({headers:s},o?.duplex?{duplex:o.duplex}:{}));return{path:l,id:u.Id,fullPath:u.Key}})}async upload(e,t,n){return this.uploadOrUpdate(`POST`,e,t,n)}async uploadToSignedUrl(e,t,n,r){var i=this;let a=i._removeEmptyFolders(e);return i.handleOperation(async()=>{let e=new URL(i._getRequestUrl(`object/upload/sign`,a));e.searchParams.set(`token`,t);let o,s=sn(r),c=O(O({},i.headers),{"x-upsert":String(s.upsert)}),l=s.metadata;if(typeof Blob<`u`&&n instanceof Blob||typeof FormData<`u`&&n instanceof FormData?o=i.prepareUploadFormData(n,s):(o=n,c[`cache-control`]=`max-age=${s.cacheControl}`,c[`content-type`]=s.contentType,s.contentEncoding&&(c[`content-encoding`]=s.contentEncoding),l&&(c[`x-metadata`]=i.toBase64(i.encodeMetadata(l))),(typeof ReadableStream<`u`&&o instanceof ReadableStream||o&&typeof o==`object`&&`pipe`in o&&typeof o.pipe==`function`)&&!s.duplex&&(s.duplex=`half`)),r?.headers)for(let[e,t]of Object.entries(r.headers))c=Rt(c,e,t);return{path:a,fullPath:(await Xt(i.fetch,e.toString(),o,O({headers:c},s?.duplex?{duplex:s.duplex}:{}))).Key}})}async createSignedUploadUrl(e,t){var n=this;return n.handleOperation(async()=>{let r=O({},n.headers);t?.upsert&&(r[`x-upsert`]=`true`);let i=await A(n.fetch,n._getRequestUrl(`object/upload/sign`,e),{},{headers:r}),a=new URL(n.url+i.url),o=a.searchParams.get(`token`);if(!o)throw new Pt(`No token returned by API`);return{signedUrl:a.toString(),path:e,token:o}})}async update(e,t,n){return this.uploadOrUpdate(`PUT`,e,t,n)}async move(e,t,n){var r=this;return r.handleOperation(async()=>await A(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket,sourceVersionId:n?.sourceVersionId},{headers:r.headers}))}async copy(e,t,n){var r=this;return r.handleOperation(async()=>{let i=n;return{path:(await A(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket,sourceVersionId:n?.sourceVersionId,copyMetadata:typeof i?.copyMetadata==`boolean`?i.copyMetadata:void 0,metadata:i?.copyMetadata===!1?i.metadata:void 0},{headers:r.headers})).Key}})}async createSignedUrl(e,t,n){var r=this;return r.handleOperation(async()=>{let i=typeof n?.transform==`object`&&n.transform!==null&&Object.keys(n.transform).length>0,a=await A(r.fetch,r._getRequestUrl(`object/sign`,e),O(O({expiresIn:t},i?{transform:n.transform}:{}),n?.versionId==null?{}:{versionId:n.versionId}),{headers:r.headers}),o=new URLSearchParams;n?.download&&o.set(`download`,n.download===!0?``:n.download),n?.cacheNonce!=null&&o.set(`cacheNonce`,String(n.cacheNonce));let s=o.toString();return{signedUrl:encodeURI(`${r.url}${a.signedURL}${s?`&${s}`:``}`)}})}async createSignedUrls(e,t,n){var r=this;return r.handleOperation(async()=>{let i=await A(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:t,paths:e},{headers:r.headers}),a=new URLSearchParams;n?.download&&a.set(`download`,n.download===!0?``:n.download),n?.cacheNonce!=null&&a.set(`cacheNonce`,String(n.cacheNonce));let o=a.toString();return i.map(e=>O(O({},e),{},{signedUrl:e.signedURL?encodeURI(`${r.url}${e.signedURL}${o?`&${o}`:``}`):null}))})}download(e,t,n){let r=typeof t?.transform==`object`&&t.transform!==null&&Object.keys(t.transform).length>0?`render/image/authenticated`:`object`,i=new URLSearchParams;t?.transform&&this.applyTransformOptsToQuery(i,t.transform),t?.cacheNonce!=null&&i.set(`cacheNonce`,String(t.cacheNonce)),t?.versionId!=null&&i.set(`versionId`,String(t.versionId));let a=i.toString();return new nn(()=>k(this.fetch,this._getRequestUrl(r,e,{queryString:a}),{headers:this.headers,noResolveJson:!0},n),this.shouldThrowOnError)}async info(e,t){var n=this;let r=new URLSearchParams;t?.versionId!=null&&r.set(`versionId`,String(t.versionId));let i=r.toString();return n.handleOperation(async()=>Ht(await k(n.fetch,n._getRequestUrl(`object/info`,e,{queryString:i}),{headers:n.headers})))}async exists(e){let{error:t}=await this.info(e);if(!t)return{data:!0,error:null};if(t instanceof It&&(t.code===`NoSuchKey`||t.status===404&&t.code===void 0))return{data:!1,error:t};throw t}getPublicUrl(e,t){let n=this._getFinalPath(e),r=new URLSearchParams;t?.download&&r.set(`download`,t.download===!0?``:t.download),t?.transform&&this.applyTransformOptsToQuery(r,t.transform),t?.cacheNonce!=null&&r.set(`cacheNonce`,String(t.cacheNonce)),t?.versionId!=null&&r.set(`versionId`,String(t.versionId));let i=r.toString(),a=typeof t?.transform==`object`&&t.transform!==null&&Object.keys(t.transform).length>0?`render/image`:`object`;return{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}`)+(i?`?${i}`:``)}}}async remove(e){var t=this;return t.handleOperation(async()=>await j(t.fetch,`${t.url}/object/${t.bucketId}`,{prefixes:e},{headers:t.headers}))}async purgeCache(e,t,n){var r=this;return r.handleOperation(async()=>{let i=new URLSearchParams;t?.transformations&&i.set(`transformations`,`true`);let a=i.toString();return await j(r.fetch,r._getRequestUrl(`cdn`,e,{encodePath:!0,queryString:a}),{},{headers:r.headers},n)})}async list(e,t,n){var r=this;return r.handleOperation(async()=>{let i=t?.sortBy?O(O({},an.sortBy),t.sortBy):an.sortBy,a=O(O(O({},an),t),{},{sortBy:i,prefix:e||``});return await A(r.fetch,`${r.url}/object/list/${r.bucketId}`,a,{headers:r.headers},n)})}async listV2(e,t){var n=this;return n.handleOperation(async()=>{let r=O({},e);return await A(n.fetch,`${n.url}/object/list-v2/${n.bucketId}`,r,{headers:n.headers},t)})}prepareUploadFormData(e,t){let n=new FormData,r=[];e instanceof FormData?e.forEach((e,t)=>{typeof e==`string`?n.append(t,e):r.push([t,e])}):r.push([``,e]),n.has(`cacheControl`)||n.append(`cacheControl`,t.cacheControl),t.metadata&&!n.has(`metadata`)&&n.append(`metadata`,this.encodeMetadata(t.metadata)),t.contentEncoding&&!n.has(`contentEncoding`)&&n.append(`contentEncoding`,t.contentEncoding);for(let[e,t]of r)n.append(e,t);return n}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<`u`?Buffer.from(e).toString(`base64`):btoa(e)}_getRequestUrl(e,t,{encodePath:n=!1,queryString:r=``}={}){let i=this._getFinalPath(t),a=n?Wt(String(this.bucketId)):this.bucketId,o=`${this.url}/${e}/${n?Wt(i):i}${r?`?${r}`:``}`,s=new URL(`${this.url}/${e}/`),c=rn(o,s),l=new URL(`${this.url}/${e}/${a}/`);if(l.pathname.startsWith(s.pathname)){let e=l.pathname.slice(s.pathname.length).split(`/`)[0];e&&(l.pathname=`${s.pathname}${e}/`)}return rn(c,l)}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,``)}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,``).replace(/\/+/g,`/`)}applyTransformOptsToQuery(e,t){return t.width&&e.set(`width`,t.width.toString()),t.height&&e.set(`height`,t.height.toString()),t.resize&&e.set(`resize`,t.resize),t.format&&e.set(`format`,t.format),t.quality&&e.set(`quality`,t.quality.toString()),e}};let ln={"X-Client-Info":`storage-js/2.120.0`};var un=class extends Qt{constructor(e,t={},n,r){let i=new URL(e);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes(`storage.supabase.`)&&(i.hostname=i.hostname.replace(`supabase.`,`storage.supabase.`));let a=i.href.replace(/\/$/,``),o=O(O({},ln),t);super(a,o,n,`storage`)}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=t.listBucketOptionsToQueryString(e);return await k(t.fetch,`${t.url}/bucket${n}`,{headers:t.headers})})}async getBucket(e){var t=this;return t.handleOperation(async()=>await k(t.fetch,`${t.url}/bucket/${e}`,{headers:t.headers}))}async createBucket(e,t={public:!1}){var n=this;return n.handleOperation(async()=>await A(n.fetch,`${n.url}/bucket`,{id:e,name:e,type:t.type,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes,versioning_status:t.versioningStatus},{headers:n.headers}))}async updateBucket(e,t){var n=this;return n.handleOperation(async()=>await Xt(n.fetch,`${n.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes,versioning_status:t.versioningStatus},{headers:n.headers}))}async emptyBucket(e){var t=this;return t.handleOperation(async()=>await A(t.fetch,`${t.url}/bucket/${e}/empty`,{},{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await j(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}async getBucketLifecycle(e){var t=this;return t.handleOperation(async()=>await k(t.fetch,t.bucketLifecycleUrl(e),{headers:t.headers}))}async updateBucketLifecycle(e,t){var n=this;return n.handleOperation(async()=>await Xt(n.fetch,n.bucketLifecycleUrl(e),t,{headers:n.headers}))}async deleteBucketLifecycle(e){var t=this;return t.handleOperation(async()=>await j(t.fetch,t.bucketLifecycleUrl(e),{},{headers:t.headers}))}async purgeBucketCache(e,t,n){var r=this;return r.handleOperation(async()=>{let i=new URLSearchParams;t?.transformations&&i.set(`transformations`,`true`);let a=i.toString();return await j(r.fetch,`${r.url}/cdn/${Wt(e)}${a?`?${a}`:``}`,{},{headers:r.headers},n)})}bucketLifecycleUrl(e){return`${this.url}/bucket/${Wt(e)}/lifecycle`}listBucketOptionsToQueryString(e){let t={};return e&&(`limit`in e&&(t.limit=String(e.limit)),`offset`in e&&(t.offset=String(e.offset)),e.search&&(t.search=e.search),e.sortColumn&&(t.sortColumn=e.sortColumn),e.sortOrder&&(t.sortOrder=e.sortOrder)),Object.keys(t).length>0?`?`+new URLSearchParams(t).toString():``}},dn=class extends Qt{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=O(O({},ln),t);super(r,i,n,`storage`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await A(t.fetch,`${t.url}/bucket`,{name:e},{headers:t.headers}))}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=new URLSearchParams;e?.limit!==void 0&&n.set(`limit`,e.limit.toString()),e?.offset!==void 0&&n.set(`offset`,e.offset.toString()),e?.sortColumn&&n.set(`sortColumn`,e.sortColumn),e?.sortOrder&&n.set(`sortOrder`,e.sortOrder),e?.search&&n.set(`search`,e.search);let r=n.toString(),i=r?`${t.url}/bucket?${r}`:`${t.url}/bucket`;return await k(t.fetch,i,{headers:t.headers})})}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await j(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}from(e){var t=this;if(!Ut(e))throw new Pt(`Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.`);let n=new Ot({baseUrl:this.url,catalogName:e,auth:{type:`custom`,getHeaders:async()=>t.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(n,{get(e,t){let n=e[t];return typeof n==`function`?async(...t)=>{try{return{data:await n.apply(e,t),error:null}}catch(e){if(r)throw e;return{data:null,error:e}}}:n}})}},fn=class extends Qt{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=O(O({},ln),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createIndex(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/CreateIndex`,e,{headers:t.headers})||{})}async getIndex(e,t){var n=this;return n.handleOperation(async()=>await M.post(n.fetch,`${n.url}/GetIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers}))}async listIndexes(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/ListIndexes`,e,{headers:t.headers}))}async deleteIndex(e,t){var n=this;return n.handleOperation(async()=>await M.post(n.fetch,`${n.url}/DeleteIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers})||{})}},pn=class extends Qt{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=O(O({},ln),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async putVectors(e){var t=this;if(e.vectors.length<1||e.vectors.length>500)throw Error(`Vector batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/PutVectors`,e,{headers:t.headers})||{})}async getVectors(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/GetVectors`,e,{headers:t.headers}))}async listVectors(e){var t=this;if(e.segmentCount!==void 0){if(e.segmentCount<1||e.segmentCount>16)throw Error(`segmentCount must be between 1 and 16`);if(e.segmentIndex!==void 0&&(e.segmentIndex<0||e.segmentIndex>=e.segmentCount))throw Error(`segmentIndex must be between 0 and ${e.segmentCount-1}`)}return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/ListVectors`,e,{headers:t.headers}))}async queryVectors(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/QueryVectors`,e,{headers:t.headers}))}async deleteVectors(e){var t=this;if(e.keys.length<1||e.keys.length>500)throw Error(`Keys batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/DeleteVectors`,e,{headers:t.headers})||{})}},mn=class extends Qt{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=O(O({},ln),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/CreateVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}async getBucket(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/GetVectorBucket`,{vectorBucketName:e},{headers:t.headers}))}async listBuckets(e={}){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/ListVectorBuckets`,e,{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await M.post(t.fetch,`${t.url}/DeleteVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}},hn=class extends mn{constructor(e,t={}){super(e,t.headers||{},t.fetch)}from(e){return new gn(this.url,this.headers,e,this.fetch)}async createBucket(e){var t=()=>super.createBucket,n=this;return t().call(n,e)}async getBucket(e){var t=()=>super.getBucket,n=this;return t().call(n,e)}async listBuckets(e={}){var t=()=>super.listBuckets,n=this;return t().call(n,e)}async deleteBucket(e){var t=()=>super.deleteBucket,n=this;return t().call(n,e)}},gn=class extends fn{constructor(e,t,n,r){super(e,t,r),this.vectorBucketName=n}async createIndex(e){var t=()=>super.createIndex,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName}))}async listIndexes(e={}){var t=()=>super.listIndexes,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName}))}async getIndex(e){var t=()=>super.getIndex,n=this;return t().call(n,n.vectorBucketName,e)}async deleteIndex(e){var t=()=>super.deleteIndex,n=this;return t().call(n,n.vectorBucketName,e)}index(e){return new _n(this.url,this.headers,this.vectorBucketName,e,this.fetch)}},_n=class extends pn{constructor(e,t,n,r,i){super(e,t,i),this.vectorBucketName=n,this.indexName=r}async putVectors(e){var t=()=>super.putVectors,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async getVectors(e){var t=()=>super.getVectors,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async listVectors(e={}){var t=()=>super.listVectors,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async queryVectors(e){var t=()=>super.queryVectors,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async deleteVectors(e){var t=()=>super.deleteVectors,n=this;return t().call(n,O(O({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}},vn=class extends un{constructor(e,t={},n,r){super(e,t,n,r)}from(e){return new cn(this.url,this.headers,e,this.fetch)}get vectors(){return new hn(this.url+`/vector`,{headers:this.headers,fetch:this.fetch})}get analytics(){return new dn(this.url+`/iceberg`,this.headers,this.fetch)}};function yn(e){return typeof e==`string`&&e.length>0?e:void 0}function bn(e){return typeof e.EdgeRuntime==`object`&&e.EdgeRuntime!==null?{platform:`edge-runtime`,platformVersion:yn(e.SUPABASE_VERSION)}:e.Netlify===void 0?{}:{platform:`netlify-edge`}}function xn(e){let t=e?.match(/\bElectron\/([\w.-]+)/)?.[1];return t?{framework:`electron`,frameworkVersion:t}:{}}function Sn(e=globalThis){let t=yn(e.navigator?.userAgent);if(t===`Cloudflare-Workers`)return{platform:`cloudflare-workers`};if(e.Deno!==void 0)return{...bn(e),runtime:`deno`,runtimeVersion:yn(e.Deno.version?.deno)};if(e.Bun!==void 0)return{runtime:`bun`,runtimeVersion:yn(e.Bun.version)};if(typeof e.EdgeRuntime==`string`)return{platform:`vercel-edge-runtime`};if(e.navigator?.product===`ReactNative`)return{framework:`react-native`};if(e.document!==void 0||e.WorkerGlobalScope!==void 0)return{platform:`browser`,...xn(t)};let n=e.process?.versions,r=yn(n?.electron);return{runtime:`node`,runtimeVersion:yn(e.process?.version)?.replace(/^v/,``),...r?{framework:`electron`,frameworkVersion:r}:{}}}function Cn(e){return[[`platform`,e.platform],[`platform-version`,e.platformVersion],[`runtime`,e.runtime],[`runtime-version`,e.runtimeVersion],[`framework`,e.framework],[`framework-version`,e.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}let wn=`X-Client-Info`,Tn={headers:{[wn]:[`supabase-js/2.120.0`,...Cn(Sn())].join(`; `)}},En={schema:`public`},Dn={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:`implicit`},On={},kn={enabled:!1,respectSamplingDecision:!0};function An(e){if(!e||typeof e!=`string`)return null;let t=e.split(`-`);if(t.length!==4)return null;let[n,r,i,a]=t;if(n.length!==2||r.length!==32||i.length!==16||a.length!==2)return null;let o=/^[0-9a-f]+$/i;return!o.test(n)||!o.test(r)||!o.test(i)||!o.test(a)||r===`00000000000000000000000000000000`||i===`0000000000000000`?null:{version:n,traceId:r,parentId:i,traceFlags:a,isSampled:(parseInt(a,16)&1)==1}}function jn(e,t){if(!e||!t||t.length===0)return!1;let n;if(e instanceof URL)n=e;else try{n=new URL(e)}catch{return!1}for(let e of t)try{if(typeof e==`string`){if(Mn(n.hostname,e))return!0}else if(e instanceof RegExp){if(e.test(n.hostname))return!0}else if(typeof e==`function`&&e(n))return!0}catch{continue}return!1}function Mn(e,t){if(t===e)return!0;if(t.startsWith(`*.`)){let n=t.slice(2);if(e.endsWith(n)&&(e===n||e.endsWith(`.`+n)))return!0}return!1}function Nn(e){let t=[];try{let n=new URL(e);t.push(n.hostname)}catch{}return t.push(`*.supabase.co`,`*.supabase.in`),t.push(`localhost`,`127.0.0.1`,`[::1]`),t}let Pn=Symbol.for(`@supabase/supabase-js.traceContextExtractor`);function Fn(){return globalThis[Pn]}let In=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),Ln=()=>Headers,Rn=e=>e.startsWith(`sb_publishable_`)||e.startsWith(`sb_secret_`),zn=new Set,Bn=e=>{if(!e.startsWith(`sb_`)||Rn(e)||e.startsWith(`sb_temp_`))return;let t=e.match(/^sb_[a-zA-Z0-9]+_/)?.[0]??`unknown`;zn.has(t)||(zn.add(t),console.warn(`@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type.`))},Vn=(e,t,n,r,i,a)=>{let o=In(r),s=Ln(),c=i?.enabled===!0,l=i?.respectSamplingDecision!==!1,u=c?Nn(t):null,d=!(a?.omitApiKeyAsBearer&&Rn(e));return async(t,r)=>{let i=await n(),a=new s(r?.headers);if(a.has(`apikey`)||a.set(`apikey`,e),!a.has(`Authorization`)){let t=i??(d?e:null);t&&a.set(`Authorization`,`Bearer ${t}`)}if(u){let e=Wn(t,u,l);e&&(e.traceparent&&!a.has(`traceparent`)&&a.set(`traceparent`,e.traceparent),e.tracestate&&!a.has(`tracestate`)&&a.set(`tracestate`,e.tracestate),e.baggage&&!a.has(`baggage`)&&a.set(`baggage`,e.baggage))}return o(t,{...r,headers:a})}},Hn=!1,Un=!1;function Wn(e,t,n){let r=Fn();if(!r)return Hn||(Hn=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!jn(typeof e==`string`||e instanceof URL?e:e.url,t))return null;let i=r();if(!i||!i.traceparent){if(i?.carrierKeys?.length&&!Un){Un=!0;let e=i.carrierKeys.includes(`sentry-trace`)?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":` Configure your tracing SDK to emit W3C trace context on outgoing requests.`;console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(`, `)}] and no W3C traceparent header, so trace headers will not be attached.`+e)}return null}if(n){let e=An(i.traceparent);if(e&&!e.isSampled)return{traceparent:i.traceparent}}return i}function Gn(e){return typeof e==`boolean`?{enabled:e}:e}function Kn(e){return e.endsWith(`/`)?e:e+`/`}let qn=!1;function Jn(e){qn||typeof e!=`object`||!e||!(`schema`in e)||e.schema===void 0||(qn=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}let Yn=e=>e.toLowerCase()===`x-client-info`,Xn=new Set([`platform`,`platform-version`,`platform-architecture`,`runtime`,`runtime-version`,`framework`,`framework-version`,`features`]);function Zn(e){return e.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),e=>`%`+e.toString(16).toUpperCase().padStart(2,`0`)).join(``))}function Qn(e){let t=new Set;for(let n of e.split(`;`).slice(1)){let e=n.split(`=`)[0].trim().toLowerCase();e&&t.add(e)}return t}function $n(e,t,n){let r=Object.entries(n);if(r.length===0)return e;let i=Object.keys(t??{}).reverse().find(Yn),a=Object.keys(e).reverse().find(Yn),o=String((i===void 0?void 0:t?.[i])??(a===void 0?void 0:e[a])??``),s=Qn(o);for(let[e,t]of r){if(!/^[A-Za-z0-9_-]+$/.test(e))throw Error(`Invalid global.clientInfo key "${e}": expected only letters, numbers, underscores or hyphens.`);if(Xn.has(e.toLowerCase()))throw Error(`Invalid global.clientInfo key "${e}": this parameter is reserved by the SDK.`);if(s.has(e.toLowerCase()))throw Error(`Invalid global.clientInfo key "${e}": the X-Client-Info header already has this parameter.`);if(typeof t!=`string`||t.trim()===``)throw Error(`Invalid global.clientInfo value for "${e}": must be a non-empty string.`);s.add(e.toLowerCase()),o+=`; ${e}=${Zn(t.trim())}`}let c={};for(let[t,n]of Object.entries(e))Yn(t)||(c[t]=n);return c[wn]=o,c}function er(e,t){let{db:n,auth:r,realtime:i,global:a}=e,{db:o,auth:s,realtime:c,global:l}=t,u=Gn(e.tracePropagation),d=Gn(t.tracePropagation),f={db:{...o,...n},auth:{...s,...r},realtime:{...c,...i},storage:{},global:{...l,...a,headers:$n({...l?.headers??{},...a?.headers??{}},a?.headers,a?.clientInfo??{})},tracePropagation:{enabled:u?.enabled??d?.enabled??!1,respectSamplingDecision:u?.respectSamplingDecision??d?.respectSamplingDecision??!0},accessToken:async()=>``};return e.accessToken?f.accessToken=e.accessToken:delete f.accessToken,f}function tr(e){let t=e?.trim();if(!t)throw Error(`supabaseUrl is required.`);if(!t.match(/^https?:\/\//i))throw Error(`Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.`);try{return new URL(Kn(t))}catch{throw Error(`Invalid supabaseUrl: Provided URL is malformed.`)}}let nr=`2.120.0`,N=30*1e3,rr=3*N;2*N;let ir={"X-Client-Info":`gotrue-js/${nr}`},ar=`X-Supabase-Api-Version`,or={"2024-01-01":{timestamp:Date.parse(`2024-01-01T00:00:00.0Z`),name:`2024-01-01`}},sr=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,P=`sb_flow_id`;var cr=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name=`AuthError`,this.status=t,this.code=n}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}};function F(e){return typeof e==`object`&&!!e&&`__isAuthError`in e}var lr=class extends cr{constructor(e,t,n){super(e,t,n),this.name=`AuthApiError`,this.status=t,this.code=n}};function ur(e){return F(e)&&e.name===`AuthApiError`}var I=class extends cr{constructor(e,t){super(e),this.name=`AuthUnknownError`,this.originalError=t}},L=class extends cr{constructor(e,t,n,r){super(e,n,r),this.name=t,this.status=n}},R=class extends L{constructor(){super(`Auth session missing!`,`AuthSessionMissingError`,400,void 0)}};function dr(e){return F(e)&&e.name===`AuthSessionMissingError`}var z=class extends L{constructor(){super(`Auth session or user missing`,`AuthInvalidTokenResponseError`,500,void 0)}},fr=class extends L{constructor(e){super(e,`AuthInvalidCredentialsError`,400,void 0)}},pr=class extends L{constructor(e,t=null){super(e,`AuthImplicitGrantRedirectError`,500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}};function mr(e){return F(e)&&e.name===`AuthImplicitGrantRedirectError`}var hr=class extends L{constructor(e,t=null){super(e,`AuthPKCEGrantCodeExchangeError`,500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}},gr=class extends L{constructor(){super(`PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.`,`AuthPKCECodeVerifierMissingError`,400,`pkce_code_verifier_not_found`)}};function _r(e){return F(e)&&e.name===`AuthPKCECodeVerifierMissingError`}var vr=class extends L{constructor(e,t){super(e,`AuthRetryableFetchError`,t,void 0)}};function yr(e){return F(e)&&e.name===`AuthRetryableFetchError`}var br=class extends L{constructor(e=`Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)`){super(e,`AuthRefreshDiscardedError`,409,void 0)}};function xr(e){return F(e)&&e.name===`AuthRefreshDiscardedError`}var Sr=class extends L{constructor(e,t,n){super(e,`AuthWeakPasswordError`,t,`weak_password`),this.reasons=n}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}};function Cr(e){return F(e)&&e.name===`AuthWeakPasswordError`}var wr=class extends L{constructor(e){super(e,`AuthInvalidJwtError`,400,`invalid_jwt`)}};let Tr=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`.split(``),Er=` 	
\r=`.split(``),Dr=(()=>{let e=Array(128);for(let t=0;t<e.length;t+=1)e[t]=-1;for(let t=0;t<Er.length;t+=1)e[Er[t].charCodeAt(0)]=-2;for(let t=0;t<Tr.length;t+=1)e[Tr[t].charCodeAt(0)]=t;return e})();function Or(e,t,n){if(e!==null)for(t.queue=t.queue<<8|e,t.queuedBits+=8;t.queuedBits>=6;)n(Tr[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6;else if(t.queuedBits>0)for(t.queue<<=6-t.queuedBits,t.queuedBits=6;t.queuedBits>=6;)n(Tr[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6}function kr(e,t,n){let r=Dr[e];if(r>-1)for(t.queue=t.queue<<6|r,t.queuedBits+=6;t.queuedBits>=8;)n(t.queue>>t.queuedBits-8&255),t.queuedBits-=8;else if(r===-2)return;else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`)}function Ar(e){let t=[],n=e=>{t.push(String.fromCodePoint(e))},r={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},a=e=>{Nr(e,r,n)};for(let t=0;t<e.length;t+=1)kr(e.charCodeAt(t),i,a);return t.join(``)}function jr(e,t){if(e<=127){t(e);return}else if(e<=2047){t(192|e>>6),t(128|e&63);return}else if(e<=65535){t(224|e>>12),t(128|e>>6&63),t(128|e&63);return}else if(e<=1114111){t(240|e>>18),t(128|e>>12&63),t(128|e>>6&63),t(128|e&63);return}throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`)}function Mr(e,t){for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);if(r>55295&&r<=56319){let t=(r-55296)*1024&65535;r=(e.charCodeAt(n+1)-56320&65535|t)+65536,n+=1}jr(r,t)}}function Nr(e,t,n){if(t.utf8seq===0){if(e<=127){n(e);return}for(let n=1;n<6;n+=1)if(!(e>>7-n&1)){t.utf8seq=n;break}if(t.utf8seq===2)t.codepoint=e&31;else if(t.utf8seq===3)t.codepoint=e&15;else if(t.utf8seq===4)t.codepoint=e&7;else throw Error(`Invalid UTF-8 sequence`);--t.utf8seq}else if(t.utf8seq>0){if(e<=127)throw Error(`Invalid UTF-8 sequence`);t.codepoint=t.codepoint<<6|e&63,--t.utf8seq,t.utf8seq===0&&n(t.codepoint)}}function Pr(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};for(let t=0;t<e.length;t+=1)kr(e.charCodeAt(t),n,r);return new Uint8Array(t)}function Fr(e){let t=[];return Mr(e,e=>t.push(e)),new Uint8Array(t)}function B(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};return e.forEach(e=>Or(e,n,r)),Or(null,n,r),t.join(``)}function Ir(e){return Math.round(Date.now()/1e3)+e}function Lr(){return Symbol(`auth-callback`)}let V=()=>typeof window<`u`&&typeof document<`u`,H={tested:!1,writable:!1},Rr=()=>{if(!V())return!1;try{if(typeof globalThis.localStorage!=`object`)return!1}catch{return!1}if(H.tested)return H.writable;let e=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.localStorage.removeItem(e),H.tested=!0,H.writable=!0}catch{H.tested=!0,H.writable=!1}return H.writable};function zr(e){let t={},n=new URL(e);if(n.hash&&n.hash[0]===`#`)try{new URLSearchParams(n.hash.substring(1)).forEach((e,n)=>{t[n]=e})}catch{}return n.searchParams.forEach((e,n)=>{t[n]=e}),t}let Br=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),Vr=e=>typeof e==`object`&&!!e&&`status`in e&&`ok`in e&&`json`in e&&typeof e.json==`function`,U=async(e,t,n)=>{await e.setItem(t,JSON.stringify(n))},W=async(e,t)=>{let n=await e.getItem(t);if(!n)return null;try{return JSON.parse(n)}catch{return null}},G=async(e,t)=>{await e.removeItem(t)};var Hr=class e{constructor(){this.promise=new e.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};Hr.promiseConstructor=Promise;function Ur(e){let t=e.split(`.`);if(t.length!==3)throw new wr(`Invalid JWT structure`);for(let e=0;e<t.length;e++)if(!sr.test(t[e]))throw new wr(`JWT not in base64url format`);return{header:JSON.parse(Ar(t[0])),payload:JSON.parse(Ar(t[1])),signature:Pr(t[2]),raw:{header:t[0],payload:t[1]}}}async function Wr(e){return await new Promise(t=>{setTimeout(()=>t(null),e)})}function Gr(e,t){return new Promise((n,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{let r=await e(i);if(!t(i,null,r)){n(r);return}}catch(e){if(!t(i,e)){r(e);return}}})()})}function Kr(e){return(`0`+e.toString(16)).substr(-2)}function qr(){let e=new Uint32Array(56);if(typeof crypto>`u`){let e=``;for(let t=0;t<56;t++)e+=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~`.charAt(Math.floor(Math.random()*66));return e}return crypto.getRandomValues(e),Array.from(e,Kr).join(``)}async function Jr(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t),r=new Uint8Array(n);return Array.from(r).map(e=>String.fromCharCode(e)).join(``)}async function Yr(e){if(!(typeof crypto<`u`&&crypto.subtle!==void 0&&typeof TextEncoder<`u`))return console.warn(`WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.`),e;let t=await Jr(e);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}let Xr=/^[a-zA-Z0-9_-]{8,64}$/;function Zr(e){return typeof e==`string`&&Xr.test(e)?e:null}function Qr(){if(typeof crypto<`u`&&typeof crypto.getRandomValues==`function`){let e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,Kr).join(``)}let e=``;for(let t=0;t<32;t++)e+=Math.floor(Math.random()*16).toString(16);return e}let $r=(e,t)=>`${e}-flow-${t}-code-verifier`,ei=e=>`${e}-flows-code-verifier`;async function ti(e,t){let n=await W(e,ei(t));return Array.isArray(n)?n.filter(e=>Zr(e)!==null):[]}async function ni(e,t,n,r,i){await U(e,$r(t,n),r);let a=(await ti(e,t)).filter(e=>e!==n);for(a.push(n);a.length>5;){let n=a.shift();await G(e,$r(t,n)),i?.(n)}await U(e,ei(t),a),await U(e,`${t}-code-verifier`,r)}async function ri(e,t,n){if(n){let r=await W(e,$r(t,n));return{verifier:typeof r==`string`?r:null,flowId:n}}let r=await W(e,`${t}-code-verifier`);return{verifier:typeof r==`string`?r:null,flowId:null}}async function K(e,t,n){let r=`${t}-code-verifier`;if(!n){await G(e,r);return}let i=$r(t,n),a=await W(e,i);await G(e,i);let o=await ti(e,t),s=o.filter(e=>e!==n);s.length!==o.length&&(s.length>0?await U(e,ei(t),s):await G(e,ei(t))),a!=null&&a===await W(e,r)&&await G(e,r)}async function ii(e,t){let n=await ti(e,t);for(let r of n)await G(e,$r(t,r));await G(e,ei(t)),await G(e,`${t}-code-verifier`)}function ai(e,t){let n=e.indexOf(`#`),r=n===-1?e:e.slice(0,n),i=n===-1?``:e.slice(n),a=r.indexOf(`?`);if(a!==-1){let e=r.slice(0,a),t=r.slice(a+1).split(`&`).filter(e=>e!==``&&e!==P&&!e.startsWith(`${P}=`));r=t.length>0?`${e}?${t.join(`&`)}`:e}let o=r.includes(`?`)?`&`:`?`;return`${r}${o}${P}=${encodeURIComponent(t)}${i}`}async function oi(e,t,n=!1,r){let i=qr(),a=i;n&&(a+=`/recovery`);let o=Qr();await ni(e,t,o,a,r);let s=await Yr(i);return[s,i===s?`plain`:`s256`,o]}let si=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function ci(e){let t=e.headers.get(ar);if(!t||!t.match(si))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch{return null}}function li(e){if(!e)throw Error(`Missing exp claim`);if(e<=Math.floor(Date.now()/1e3))throw Error(`JWT has expired`)}function ui(e){switch(e){case`RS256`:return{name:`RSASSA-PKCS1-v1_5`,hash:{name:`SHA-256`}};case`ES256`:return{name:`ECDSA`,namedCurve:`P-256`,hash:{name:`SHA-256`}};default:throw Error(`Invalid alg claim`)}}let di=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function q(e){if(!di.test(e))throw Error(`@supabase/auth-js: Expected parameter to be UUID but is not`)}function fi(e){if(!e.recoveryCodes)throw Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function pi(){return new Proxy({},{get:(e,t)=>{if(t===`__isUserNotAvailableProxy`)return!0;if(typeof t==`symbol`){let e=t.toString();if(e===`Symbol(Symbol.toPrimitive)`||e===`Symbol(Symbol.toStringTag)`||e===`Symbol(util.inspect.custom)`)return}throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function mi(e,t){return new Proxy(e,{get:(e,n,r)=>{if(n===`__isInsecureUserWarningProxy`)return!0;if(typeof n==`symbol`){let t=n.toString();if(t===`Symbol(Symbol.toPrimitive)`||t===`Symbol(Symbol.toStringTag)`||t===`Symbol(util.inspect.custom)`||t===`Symbol(nodejs.util.inspect.custom)`)return Reflect.get(e,n,r)}return!t.value&&typeof n==`string`&&(console.warn(`Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.`),t.value=!0),Reflect.get(e,n,r)}})}function hi(e){return JSON.parse(JSON.stringify(e))}let J=e=>{if(typeof e==`object`&&e){let t=e;if(typeof t.msg==`string`)return t.msg;if(typeof t.message==`string`)return t.message;if(typeof t.error_description==`string`)return t.error_description;if(typeof t.error==`string`)return t.error}return JSON.stringify(e)},gi=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function _i(e){if(!Vr(e))throw new vr(J(e),0);let t;try{t=await e.json()}catch(t){throw gi.includes(e.status)?new vr(e.statusText||`HTTP ${e.status}`,e.status):new I(J(t),t)}if(gi.includes(e.status))throw new vr(J(t),e.status);let n,r=ci(e);if(r&&r.getTime()>=or[`2024-01-01`].timestamp&&typeof t==`object`&&t&&typeof t.code==`string`?n=t.code:typeof t==`object`&&t&&typeof t.error_code==`string`&&(n=t.error_code),n){if(n===`weak_password`)throw new Sr(J(t),e.status,t.weak_password?.reasons||[]);if(n===`session_not_found`)throw new R}else if(typeof t==`object`&&t&&typeof t.weak_password==`object`&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0))throw new Sr(J(t),e.status,t.weak_password.reasons);throw new lr(J(t),e.status||500,n)}let vi=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};return e===`GET`?i:(i.headers=Object.assign({"Content-Type":`application/json;charset=UTF-8`},t?.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),n))};async function Y(e,t,n,r){let i=Object.assign({},r?.headers);i[ar]||(i[ar]=or[`2024-01-01`].name),r?.jwt&&(i.Authorization=`Bearer ${r.jwt}`);let a=r?.query??{};r?.redirectTo&&(a.redirect_to=r.redirectTo);let o=await yi(e,t,n+(Object.keys(a).length?`?`+new URLSearchParams(a).toString():``),{headers:i,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(o):{data:Object.assign({},o),error:null}}async function yi(e,t,n,r,i,a){let o=vi(t,r,i,a),s;try{s=await e(n,Object.assign({},o))}catch(e){throw new vr(J(e),0)}if(s.ok||await _i(s),r?.noResolveJson)return s;try{return await s.json()}catch(e){await _i(e)}}function X(e){let t=null;wi(e)&&(t=Object.assign({},e),e.expires_at||(t.expires_at=Ir(e.expires_in)));let n=e.user??(typeof e?.id==`string`?e:null);return{data:{session:t,user:n},error:null}}function bi(e){let t=X(e);return!t.error&&e.weak_password&&typeof e.weak_password==`object`&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.message&&typeof e.weak_password.message==`string`&&e.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0)&&(t.data.weak_password=e.weak_password),t}function Z(e){return{data:{user:e.user??e},error:null}}function xi(e){return{data:e,error:null}}function Si(e){let{action_link:n,email_otp:r,hashed_token:i,redirect_to:a,verification_type:o}=e,s=t(e,[`action_link`,`email_otp`,`hashed_token`,`redirect_to`,`verification_type`]);return{data:{properties:{action_link:n,email_otp:r,hashed_token:i,redirect_to:a,verification_type:o},user:Object.assign({},s)},error:null}}function Ci(e){return e}function wi(e){return!!e.access_token&&!!e.refresh_token&&!!e.expires_in}let Ti=[`global`,`local`,`others`];var Ei=class{constructor({url:e=``,headers:t={},fetch:n,experimental:r}){this.url=e,this.headers=t,this.fetch=Br(n),this.experimental=r??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ti[0]){if(Ti.indexOf(t)<0)throw Error(`@supabase/auth-js: Parameter scope must be one of ${Ti.join(`, `)}`);try{return await Y(this.fetch,`POST`,`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(e){if(F(e))return{data:null,error:e};throw e}}async inviteUserByEmail(e,t={}){try{return await Y(this.fetch,`POST`,`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Z})}catch(e){if(F(e))return{data:{user:null},error:e};throw e}}async generateLink(e){try{let{options:n}=e,r=t(e,[`options`]),i=Object.assign(Object.assign({},r),n);return`newEmail`in r&&(i.new_email=r?.newEmail,delete i.newEmail),await Y(this.fetch,`POST`,`${this.url}/admin/generate_link`,{body:i,headers:this.headers,xform:Si,redirectTo:n?.redirectTo})}catch(e){if(F(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(e){try{return await Y(this.fetch,`POST`,`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Z})}catch(e){if(F(e))return{data:{user:null},error:e};throw e}}async listUsers(e){try{let t={nextPage:null,lastPage:0,total:0},n=await Y(this.fetch,`GET`,`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:Ci});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(F(e))return{data:{users:[]},error:e};throw e}}async getUserById(e){q(e);try{return await Y(this.fetch,`GET`,`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Z})}catch(e){if(F(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t){q(e);try{return await Y(this.fetch,`PUT`,`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Z})}catch(e){if(F(e))return{data:{user:null},error:e};throw e}}async deleteUser(e,t=!1){q(e);try{let{data:n,error:r}=await this.getUserById(e);return r?{data:{user:null},error:r}:(await Y(this.fetch,`DELETE`,`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:n,error:null})}catch(e){if(F(e))return{data:{user:null},error:e};throw e}}async _listFactors(e){q(e.userId);try{let{data:t,error:n}=await Y(this.fetch,`GET`,`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:e=>({data:{factors:e},error:null})});return{data:t,error:n}}catch(e){if(F(e))return{data:null,error:e};throw e}}async _deleteFactor(e){q(e.userId),q(e.id);try{return{data:await Y(this.fetch,`DELETE`,`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(F(e))return{data:null,error:e};throw e}}async _listOAuthClients(e){try{let t={nextPage:null,lastPage:0,total:0},n=await Y(this.fetch,`GET`,`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:Ci});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(F(e))return{data:{clients:[]},error:e};throw e}}async _createOAuthClient(e){try{return await Y(this.fetch,`POST`,`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _getOAuthClient(e){try{return await Y(this.fetch,`GET`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _updateOAuthClient(e,t){try{return await Y(this.fetch,`PUT`,`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _deleteOAuthClient(e){try{return await Y(this.fetch,`DELETE`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(F(e))return{data:null,error:e};throw e}}async _regenerateOAuthClientSecret(e){try{return await Y(this.fetch,`POST`,`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _listCustomProviders(e){try{let t={};return e?.type&&(t.type=e.type),await Y(this.fetch,`GET`,`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:e=>({data:{providers:e?.providers??[]},error:null})})}catch(e){if(F(e))return{data:{providers:[]},error:e};throw e}}async _createCustomProvider(e){try{return await Y(this.fetch,`POST`,`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _getCustomProvider(e){try{return await Y(this.fetch,`GET`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _updateCustomProvider(e,t){try{return await Y(this.fetch,`PUT`,`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _deleteCustomProvider(e){try{return await Y(this.fetch,`DELETE`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(F(e))return{data:null,error:e};throw e}}async _adminListPasskeys(e){q(e.userId);try{return await Y(this.fetch,`GET`,`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(F(e))return{data:null,error:e};throw e}}async _adminDeletePasskey(e){q(e.userId),q(e.passkeyId);try{return await Y(this.fetch,`DELETE`,`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(F(e))return{data:null,error:e};throw e}}};function Di(e={}){return{getItem:t=>e[t]||null,setItem:(t,n)=>{e[t]=n},removeItem:t=>{delete e[t]}}}let Q={debug:!!(globalThis&&Rr()&&globalThis.localStorage&&globalThis.localStorage.getItem(`supabase.gotrue-js.locks.debug`)===`true`)};var Oi=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}},ki=class extends Oi{},Ai=class extends Oi{};async function ji(e,t,n){Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquire lock`,e,t);let r=new globalThis.AbortController,i;t>0&&(i=setTimeout(()=>{r.abort(),Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock acquire timed out`,e)},t)),await Promise.resolve();try{return await globalThis.navigator.locks.request(e,t===0?{mode:`exclusive`,ifAvailable:!0}:{mode:`exclusive`,signal:r.signal},async r=>{if(r){clearTimeout(i),Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquired`,e,r.name);try{return await n()}finally{Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: released`,e,r.name)}}else if(t===0)throw Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: not immediately available`,e),new ki(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);else{if(Q.debug)try{let e=await globalThis.navigator.locks.query();console.log(`@supabase/gotrue-js: Navigator LockManager state`,JSON.stringify(e,null,`  `))}catch(e){console.warn(`@supabase/gotrue-js: Error when querying Navigator LockManager state`,e)}return console.warn(`@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request`),clearTimeout(i),await n()}})}catch(a){if(clearTimeout(i),typeof a==`object`&&a&&`name`in a&&a.name===`AbortError`){if(r.signal.aborted)return Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquire timeout, recovering by stealing lock`,e),console.warn(`@supabase/gotrue-js: Lock "${e}" was not released within ${t}ms. This may indicate an orphaned lock from a component unmount (e.g., React Strict Mode). Forcefully acquiring the lock to recover.`),await Promise.resolve().then(()=>globalThis.navigator.locks.request(e,{mode:`exclusive`,steal:!0},async t=>{if(t){Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: recovered (stolen)`,e,t.name);try{return await n()}finally{Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: released (stolen)`,e,t.name)}}else return console.warn(`@supabase/gotrue-js: Navigator LockManager returned null lock even with steal: true`),await n()}));throw Q.debug&&console.log(`@supabase/gotrue-js: navigatorLock: lock was stolen by another request`,e),new ki(`Lock "${e}" was released because another request stole it`)}throw a}}let Mi={};async function Ni(e,t,n){let r=Mi[e]??Promise.resolve(),i=(async()=>{try{return await r,null}catch{return null}})(),a=(async()=>{let r=null;try{let n=t>=0?new Promise((n,i)=>{r=setTimeout(()=>{console.warn(`@supabase/gotrue-js: Lock "${e}" acquisition timed out after ${t}ms. This may be caused by another operation holding the lock. Consider increasing lockAcquireTimeout or checking for stuck operations.`),i(new Ai(`Acquiring process lock with name "${e}" timed out`))},t)}):null;await Promise.race([i,n].filter(e=>e)),r!==null&&clearTimeout(r)}catch(e){if(r!==null&&clearTimeout(r),e instanceof Oi)throw e}return await n()})();return Mi[e]=(async()=>{try{return await a}catch(e){if(e instanceof Oi){try{await r}catch{}return null}throw e}})(),await a}function Pi(){if(typeof globalThis!=`object`)try{Object.defineProperty(Object.prototype,`__magic__`,{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<`u`&&(self.globalThis=self)}}function Fi(e){if(!/^0x[a-fA-F0-9]{40}$/.test(e))throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);return e.toLowerCase()}function Ii(e){return parseInt(e,16)}function Li(e){let t=new TextEncoder().encode(e);return`0x`+Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)}function Ri(e){let{chainId:t,domain:n,expirationTime:r,issuedAt:i=new Date,nonce:a,notBefore:o,requestId:s,resources:c,scheme:l,uri:u,version:d}=e;if(!Number.isInteger(t))throw Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!n)throw Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);if(a&&a.length<8)throw Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);if(d!==`1`)throw Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${d}`);if(e.statement?.includes(`
`))throw Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`);let f=Fi(e.address),p=`${l?`${l}://${n}`:n} wants you to sign in with your Ethereum account:\n${f}\n\n${e.statement?`${e.statement}\n`:``}`,m=`URI: ${u}\nVersion: ${d}\nChain ID: ${t}${a?`\nNonce: ${a}`:``}\nIssued At: ${i.toISOString()}`;if(r&&(m+=`\nExpiration Time: ${r.toISOString()}`),o&&(m+=`\nNot Before: ${o.toISOString()}`),s&&(m+=`\nRequest ID: ${s}`),c){let e=`
Resources:`;for(let t of c){if(!t||typeof t!=`string`)throw Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`);e+=`\n- ${t}`}m+=e}return`${p}\n${m}`}var $=class extends Error{constructor({message:e,code:t,cause:n,name:r}){super(e,{cause:n}),this.__isWebAuthnError=!0,this.name=r??(n instanceof Error?n.name:void 0)??`Unknown Error`,this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}},zi=class extends ${constructor(e,t){super({code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:t,message:e}),this.name=`WebAuthnUnknownError`,this.originalError=t}};function Bi({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new $({message:`Registration ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`ConstraintError`){if(n.authenticatorSelection?.requireResidentKey===!0)return new $({message:`Discoverable credentials were required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT`,cause:e});if(t.mediation===`conditional`&&n.authenticatorSelection?.userVerification===`required`)return new $({message:`User verification was required during automatic registration but it could not be performed`,code:`ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE`,cause:e});if(n.authenticatorSelection?.userVerification===`required`)return new $({message:`User verification was required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT`,cause:e})}else if(e.name===`InvalidStateError`)return new $({message:`The authenticator was previously registered`,code:`ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED`,cause:e});else if(e.name===`NotAllowedError`)return new $({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`NotSupportedError`)return n.pubKeyCredParams.filter(e=>e.type===`public-key`).length===0?new $({message:`No entry in pubKeyCredParams was of type "public-key"`,code:`ERROR_MALFORMED_PUBKEYCREDPARAMS`,cause:e}):new $({message:`No available authenticator supported any of the specified pubKeyCredParams algorithms`,code:`ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(qi(t)){if(n.rp.id!==t)return new $({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else return new $({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e})}else if(e.name===`TypeError`){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new $({message:`User ID was not between 1 and 64 characters`,code:`ERROR_INVALID_USER_ID_LENGTH`,cause:e})}else if(e.name===`UnknownError`)return new $({message:`The authenticator was unable to process the specified options, or could not create a new credential`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new $({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}function Vi({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new $({message:`Authentication ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`NotAllowedError`)return new $({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(qi(t)){if(n.rpId!==t)return new $({message:`The RP ID "${n.rpId}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else return new $({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e})}else if(e.name===`UnknownError`)return new $({message:`The authenticator was unable to process the specified options, or could not create a new assertion signature`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new $({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}let Hi=new class{createNewAbortSignal(){if(this.controller){let e=Error(`Cancelling existing WebAuthn API call for new one`);e.name=`AbortError`,this.controller.abort(e)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=Error(`Manually cancelling existing WebAuthn API call`);e.name=`AbortError`,this.controller.abort(e),this.controller=void 0}}};function Ui(e){if(!e)throw Error(`Credential creation options are required`);if(typeof PublicKeyCredential<`u`&&`parseCreationOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON==`function`)return PublicKeyCredential.parseCreationOptionsFromJSON(e);let{challenge:n,user:r,excludeCredentials:i}=e,a=t(e,[`challenge`,`user`,`excludeCredentials`]),o=Pr(n).buffer,s=Object.assign(Object.assign({},r),{id:Pr(r.id).buffer}),c=Object.assign(Object.assign({},a),{challenge:o,user:s});if(i&&i.length>0){c.excludeCredentials=Array(i.length);for(let e=0;e<i.length;e++){let t=i[e];c.excludeCredentials[e]=Object.assign(Object.assign({},t),{id:Pr(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return c}function Wi(e){if(!e)throw Error(`Credential request options are required`);if(typeof PublicKeyCredential<`u`&&`parseRequestOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON==`function`)return PublicKeyCredential.parseRequestOptionsFromJSON(e);let{challenge:n,allowCredentials:r}=e,i=t(e,[`challenge`,`allowCredentials`]),a=Pr(n).buffer,o=Object.assign(Object.assign({},i),{challenge:a});if(r&&r.length>0){o.allowCredentials=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];o.allowCredentials[e]=Object.assign(Object.assign({},t),{id:Pr(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return o}function Gi(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e;return{id:e.id,rawId:e.id,response:{attestationObject:B(new Uint8Array(e.response.attestationObject)),clientDataJSON:B(new Uint8Array(e.response.clientDataJSON))},type:`public-key`,clientExtensionResults:e.getClientExtensionResults(),authenticatorAttachment:t.authenticatorAttachment??void 0}}function Ki(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e,n=e.getClientExtensionResults(),r=e.response;return{id:e.id,rawId:e.id,response:{authenticatorData:B(new Uint8Array(r.authenticatorData)),clientDataJSON:B(new Uint8Array(r.clientDataJSON)),signature:B(new Uint8Array(r.signature)),userHandle:r.userHandle?B(new Uint8Array(r.userHandle)):void 0},type:`public-key`,clientExtensionResults:n,authenticatorAttachment:t.authenticatorAttachment??void 0}}function qi(e){return e===`localhost`||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e)}function Ji(){return!!(V()&&`PublicKeyCredential`in window&&window.PublicKeyCredential&&`credentials`in navigator&&typeof(navigator==null?void 0:navigator.credentials)?.create==`function`&&typeof(navigator==null?void 0:navigator.credentials)?.get==`function`)}async function Yi(e){try{let t=await navigator.credentials.create(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new zi(`Browser returned unexpected credential type`,t)}:{data:null,error:new zi(`Empty credential response`,t)}}catch(t){return{data:null,error:Bi({error:t,options:e})}}}async function Xi(e){try{let t=await navigator.credentials.get(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new zi(`Browser returned unexpected credential type`,t)}:{data:null,error:new zi(`Empty credential response`,t)}}catch(t){return{data:null,error:Vi({error:t,options:e})}}}let Zi={hints:[`security-key`],authenticatorSelection:{authenticatorAttachment:`cross-platform`,requireResidentKey:!1,userVerification:`preferred`,residentKey:`discouraged`},attestation:`direct`},Qi={userVerification:`preferred`,hints:[`security-key`],attestation:`direct`};function $i(...e){let t=e=>typeof e==`object`&&!!e&&!Array.isArray(e),n=e=>e instanceof ArrayBuffer||ArrayBuffer.isView(e),r={};for(let i of e)if(i)for(let e in i){let a=i[e];if(a!==void 0)if(Array.isArray(a))r[e]=a;else if(n(a))r[e]=a;else if(t(a)){let n=r[e];t(n)?r[e]=$i(n,a):r[e]=$i(a)}else r[e]=a}return r}function ea(e,t){return $i(Zi,e,t||{})}function ta(e,t){return $i(Qi,e,t||{})}var na=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:`webauthn`}))}async _challenge({factorId:e,webauthn:t,friendlyName:n,signal:r},i){try{let{data:a,error:o}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!a)return{data:null,error:o};let s=r??Hi.createNewAbortSignal();if(a.webauthn.type===`create`){let{user:e}=a.webauthn.credential_options.publicKey;if(!e.name){let t=n;if(t)e.name=`${e.id}:${t}`;else{let t=(await this.client.getUser()).data.user,n=t?.user_metadata?.name||t?.email||t?.id||`User`;e.name=`${e.id}:${n}`}}e.displayName||=e.name}switch(a.webauthn.type){case`create`:{let{data:t,error:n}=await Yi({publicKey:ea(a.webauthn.credential_options.publicKey,i?.create),signal:s});return t?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:t}},error:null}:{data:null,error:n}}case`request`:{let t=ta(a.webauthn.credential_options.publicKey,i?.request),{data:n,error:r}=await Xi(Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:t,signal:s}));return n?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:n}},error:null}:{data:null,error:r}}}}catch(e){return F(e)?{data:null,error:e}:{data:null,error:new I(`Unexpected error in challenge`,e)}}}async _verify({challengeId:e,factorId:t,webauthn:n}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:n})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new cr(`rpId is required for WebAuthn authentication`)};try{if(!Ji())return{data:null,error:new I(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:n},signal:r},{request:i});if(!a)return{data:null,error:o};let{webauthn:s}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:s.type,rpId:t,rpOrigins:n,credential_response:s.credential_response}})}catch(e){return F(e)?{data:null,error:e}:{data:null,error:new I(`Unexpected error in authenticate`,e)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new cr(`rpId is required for WebAuthn registration`)};try{if(!Ji())return{data:null,error:new I(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(t=>t.data?.all.find(t=>t.factor_type===`webauthn`&&t.friendly_name===e&&t.status===`unverified`)).then(e=>e?this.client.mfa.unenroll({factorId:e?.id}):void 0),{data:null,error:o};let{data:s,error:c}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:n},signal:r},{create:i});return s?this._verify({factorId:a.id,challengeId:s.challengeId,webauthn:{rpId:t,rpOrigins:n,type:s.webauthn.type,credential_response:s.webauthn.credential_response}}):{data:null,error:c}}catch(e){return F(e)?{data:null,error:e}:{data:null,error:new I(`Unexpected error in register`,e)}}}};Pi();let ra={url:`http://localhost:9999`,storageKey:`supabase.auth.token`,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:ir,flowType:`implicit`,debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},ia={},aa=!1;var oa=class e{get jwks(){return ia[this.storageKey]?.jwks??{keys:[]}}set jwks(e){ia[this.storageKey]=Object.assign(Object.assign({},ia[this.storageKey]),{jwks:e})}get jwks_cached_at(){return ia[this.storageKey]?.cachedAt??-(2**53-1)}set jwks_cached_at(e){ia[this.storageKey]=Object.assign(Object.assign({},ia[this.storageKey]),{cachedAt:e})}constructor(t){var n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let r=Object.assign(Object.assign({},ra),t);if(this.storageKey=r.storageKey,this.instanceID=e.nextInstanceID[this.storageKey]??0,e.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!r.debug,typeof r.debug==`function`&&(this.logger=r.debug),this.instanceID>0&&V()){let e=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(e),this.logDebugMessages&&console.trace(e)}if(this.persistSession=r.persistSession,this.autoRefreshToken=r.autoRefreshToken,this.experimental=r.experimental??{},this.admin=new Ei({url:r.url,headers:r.headers,fetch:r.fetch,experimental:this.experimental}),this.url=r.url,this.headers=r.headers,this.fetch=Br(r.fetch),this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,this.throwOnError=r.throwOnError,this.lockAcquireTimeout=r.lockAcquireTimeout,r.lock!=null&&(this.lock=r.lock,aa||(aa=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=-(2**53-1)),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new na(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:Rr()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=Di(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=Di(this.memoryStorage)),V()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(e){console.error(`Failed to create a new BroadcastChannel, multi-tab state changes will not be available`,e)}(n=this.broadcastChannel)==null||n.addEventListener(`message`,async e=>{this._debug(`received broadcast notification from other tab or client`,e),(e.data.event===`TOKEN_REFRESHED`||e.data.event===`SIGNED_IN`)&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(e.data.event,e.data.session,!1)}catch(e){this._debug(`#broadcastChannel`,`error`,e)}})}r.skipAutoInitialize||this.initialize().catch(e=>{this._debug(`#initialize()`,`error`,e)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${nr}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock==null?await this._initialize():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()))();let e=await this.initializePromise,t=this._pendingInitNotifications??[];this._pendingInitNotifications=null;for(let e of t)await this._notifyAllSubscribers(e.event,e.session,e.broadcast);return e}async _initialize(){try{let e={},t=`none`;if(V()&&(e=zr(window.location.href),this._isImplicitGrantCallback(e)?t=`implicit`:await this._isPKCECallback(e)&&(t=`pkce`)),V()&&this.detectSessionInUrl&&t!==`none`){let{data:n,error:r}=await this._getSessionFromURL(e,t);if(r){if(this._debug(`#_initialize()`,`error detecting session from URL`,r),mr(r)){let e=r.details?.code;if(e===`identity_already_exists`||e===`identity_not_found`||e===`single_identity_not_deletable`)return{error:r}}return{error:r}}let{session:i,redirectType:a}=n;return this._debug(`#_initialize()`,`detected session in URL`,i,`redirect type`,a),await this._saveSession(i),setTimeout(async()=>{a===`recovery`?await this._notifyAllSubscribers(`PASSWORD_RECOVERY`,i):await this._notifyAllSubscribers(`SIGNED_IN`,i)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return F(e)?this._returnResult({error:e}):this._returnResult({error:new I(`Unexpected error during initialization`,e)})}finally{await this._handleVisibilityChange(),this._debug(`#_initialize()`,`end`)}}async signInAnonymously(e){try{let{data:t,error:n}=await Y(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{data:e?.options?.data??{},gotrue_meta_security:{captcha_token:e?.options?.captchaToken}},xform:X});if(n||!t)return this._returnResult({data:{user:null,session:null},error:n});let r=t.session,i=t.user;return t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(`SIGNED_IN`,r)),this._returnResult({data:{user:i,session:r},error:null})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signUp(e){let t=null;try{let n;if(`email`in e){let{email:r,password:i,options:a}=e,o=null,s=null;this.flowType===`pkce`&&([o,s,t]=await this._getCodeChallengeAndMethod()),n=await Y(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t),body:{email:r,password:i,data:a?.data??{},gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:s},xform:X})}else if(`phone`in e){let{phone:t,password:r,options:i}=e;n=await Y(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{phone:t,password:r,data:i?.data??{},channel:i?.channel??`sms`,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:X})}else throw new fr(`You must provide either an email or phone number and a password`);let{data:r,error:i}=n;if(i||!r)return await K(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:i});let a=r.session,o=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,a)),this._returnResult({data:{user:o,session:a},error:null})}catch(e){if(await K(this.storage,this.storageKey,t),F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithPassword(e){try{let t;if(`email`in e){let{email:n,password:r,options:i}=e;t=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:bi})}else if(`phone`in e){let{phone:n,password:r,options:i}=e;t=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:bi})}else throw new fr(`You must provide either an email or phone number and a password`);let{data:n,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!n||!n.session||!n.user){let e=new z;return this._returnResult({data:{user:null,session:null},error:e})}return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers(`SIGNED_IN`,n.session)),this._returnResult({data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:r})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOAuth(e){return await this._handleProviderSignIn(e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:e.options?.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock==null?this._exchangeCodeForSession(e,t):this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t))}async signInWithWeb3(e){let{chain:t}=e;switch(t){case`ethereum`:return await this.signInWithEthereum(e);case`solana`:return await this.signInWithSolana(e);default:throw Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(V())if(typeof i==`object`)s=i;else{let e=window;if(`ethereum`in e&&typeof e.ethereum==`object`&&`request`in e.ethereum&&typeof e.ethereum.request==`function`)s=e.ethereum;else throw Error(`@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`)}else{if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}let c=new URL(o?.url??window.location.href),l=await s.request({method:`eth_requestAccounts`}).then(e=>e).catch(()=>{throw Error(`@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`)});if(!l||l.length===0)throw Error(`@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`);let u=Fi(l[0]),d=o?.signInWithEthereum?.chainId;d||=Ii(await s.request({method:`eth_chainId`})),t=Ri({domain:c.host,address:u,statement:a,uri:c.href,version:`1`,chainId:d,nonce:o?.signInWithEthereum?.nonce,issuedAt:o?.signInWithEthereum?.issuedAt??new Date,expirationTime:o?.signInWithEthereum?.expirationTime,notBefore:o?.signInWithEthereum?.notBefore,requestId:o?.signInWithEthereum?.requestId,resources:o?.signInWithEthereum?.resources}),n=await s.request({method:`personal_sign`,params:[Li(t),u]})}try{let{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`ethereum`,message:t,signature:n},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:X});if(i)throw i;if(!r||!r.session||!r.user){let e=new z;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSolana(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(V())if(typeof i==`object`)s=i;else{let e=window;if(`solana`in e&&typeof e.solana==`object`&&(`signIn`in e.solana&&typeof e.solana.signIn==`function`||`signMessage`in e.solana&&typeof e.solana.signMessage==`function`))s=e.solana;else throw Error(`@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`)}else{if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}let c=new URL(o?.url??window.location.href);if(`signIn`in s&&s.signIn){let e=await s.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},o?.signInWithSolana),{version:`1`,domain:c.host,uri:c.href}),a?{statement:a}:null)),r;if(Array.isArray(e)&&e[0]&&typeof e[0]==`object`)r=e[0];else if(e&&typeof e==`object`&&`signedMessage`in e&&`signature`in e)r=e;else throw Error(`@supabase/auth-js: Wallet method signIn() returned unrecognized value`);if(`signedMessage`in r&&`signature`in r&&(typeof r.signedMessage==`string`||r.signedMessage instanceof Uint8Array)&&r.signature instanceof Uint8Array)t=typeof r.signedMessage==`string`?r.signedMessage:new TextDecoder().decode(r.signedMessage),n=r.signature;else throw Error(`@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields`)}else{if(!(`signMessage`in s)||typeof s.signMessage!=`function`||!(`publicKey`in s)||typeof s!=`object`||!s.publicKey||!(`toBase58`in s.publicKey)||typeof s.publicKey.toBase58!=`function`)throw Error(`@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API`);t=[`${c.host} wants you to sign in with your Solana account:`,s.publicKey.toBase58(),...a?[``,a,``]:[``],`Version: 1`,`URI: ${c.href}`,`Issued At: ${o?.signInWithSolana?.issuedAt??new Date().toISOString()}`,...o?.signInWithSolana?.notBefore?[`Not Before: ${o.signInWithSolana.notBefore}`]:[],...o?.signInWithSolana?.expirationTime?[`Expiration Time: ${o.signInWithSolana.expirationTime}`]:[],...o?.signInWithSolana?.chainId?[`Chain ID: ${o.signInWithSolana.chainId}`]:[],...o?.signInWithSolana?.nonce?[`Nonce: ${o.signInWithSolana.nonce}`]:[],...o?.signInWithSolana?.requestId?[`Request ID: ${o.signInWithSolana.requestId}`]:[],...o?.signInWithSolana?.resources?.length?[`Resources:`,...o.signInWithSolana.resources.map(e=>`- ${e}`)]:[]].join(`
`);let e=await s.signMessage(new TextEncoder().encode(t),`utf8`);if(!e||!(e instanceof Uint8Array))throw Error(`@supabase/auth-js: Wallet signMessage() API returned an recognized value`);n=e}}try{let{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`solana`,message:t,signature:B(n)},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:X});if(i)throw i;if(!r||!r.session||!r.user){let e=new z;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _exchangeCodeForSession(e,t){let n=t?.flowId!=null,r=n?Zr(t?.flowId):V()?Zr(zr(window.location.href)[P]):null;n&&!r&&this._debug(`#_exchangeCodeForSession()`,`provided flowId is not a valid flow id`,t?.flowId);let{verifier:i,flowId:a}=n&&!r?{verifier:null,flowId:null}:await ri(this.storage,this.storageKey,r),[o,s]=(i??``).split(`/`);try{if(!o&&this.flowType===`pkce`)throw new gr;let{data:t,error:n}=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:X});if(await K(this.storage,this.storageKey,a),n)throw n;if(!t||!t.session||!t.user){let e=new z;return this._returnResult({data:{user:null,session:null,redirectType:null},error:e})}return t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(s===`recovery`?`PASSWORD_RECOVERY`:`SIGNED_IN`,t.session)),this._returnResult({data:Object.assign(Object.assign({},t),{redirectType:s??null}),error:n})}catch(e){if(await K(this.storage,this.storageKey,a),F(e))return this._returnResult({data:{user:null,session:null,redirectType:null},error:e});throw e}}async signInWithIdToken(e){try{let{options:t,provider:n,token:r,access_token:i,nonce:a}=e,{data:o,error:s}=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:r,access_token:i,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:X});if(s)return this._returnResult({data:{user:null,session:null},error:s});if(!o||!o.session||!o.user){let e=new z;return this._returnResult({data:{user:null,session:null},error:e})}return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers(`SIGNED_IN`,o.session)),this._returnResult({data:o,error:s})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOtp(e){let t=null;try{if(`email`in e){let{email:n,options:r}=e,i=null,a=null;this.flowType===`pkce`&&([i,a,t]=await this._getCodeChallengeAndMethod());let{error:o}=await Y(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{email:n,data:r?.data??{},create_user:r?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:r?.captchaToken},code_challenge:i,code_challenge_method:a},redirectTo:this._maybeAppendFlowIdToRedirect(r?.emailRedirectTo,t)});return this._returnResult({data:{user:null,session:null},error:o})}if(`phone`in e){let{phone:t,options:n}=e,{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{phone:t,data:n?.data??{},create_user:n?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:n?.captchaToken},channel:n?.channel??`sms`}});return this._returnResult({data:{user:null,session:null,messageId:r?.message_id},error:i})}throw new fr(`You must provide either an email or phone number.`)}catch(e){if(await K(this.storage,this.storageKey,t),F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async verifyOtp(e){try{let t,n;`options`in e&&(t=e.options?.redirectTo,n=e.options?.captchaToken);let{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:t,xform:X});if(i)throw i;if(!r)throw Error(`An error occurred on token verification.`);let a=r.session,o=r.user;return a?.access_token&&(await this._saveSession(a),await this._notifyAllSubscribers(e.type==`recovery`?`PASSWORD_RECOVERY`:`SIGNED_IN`,a)),this._returnResult({data:{user:o,session:a},error:null})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSSO(e){let t=null;try{let n=null,r=null;this.flowType===`pkce`&&([n,r,t]=await this._getCodeChallengeAndMethod());let i=await Y(this.fetch,`POST`,`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},`providerId`in e?{provider_id:e.providerId}:null),`domain`in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect(e.options?.redirectTo,t)}),e?.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:n,code_challenge_method:r}),headers:this.headers,xform:xi});return i.data?.url&&V()&&!e.options?.skipBrowserRedirect&&window.location.assign(i.data.url),this._returnResult(i)}catch(e){if(await K(this.storage,this.storageKey,t),F(e))return this._returnResult({data:null,error:e});throw e}}async reauthenticate(){return await this.initializePromise,this.lock==null?await this._reauthenticate():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new R;let{error:r}=await Y(this.fetch,`GET`,`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{let n=`${this.url}/resend`;if(`email`in e){let{email:r,type:i,options:a}=e,o=null,s=null;this.flowType===`pkce`&&([o,s,t]=await this._getCodeChallengeAndMethod());let{error:c}=await Y(this.fetch,`POST`,n,{headers:this.headers,body:{email:r,type:i,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:s},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return c&&await K(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:c})}else if(`phone`in e){let{phone:t,type:r,options:i}=e,{data:a,error:o}=await Y(this.fetch,`POST`,n,{headers:this.headers,body:{phone:t,type:r,gotrue_meta_security:{captcha_token:i?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:a?.message_id},error:o})}throw new fr(`You must provide either an email or phone number and a type`)}catch(e){if(await K(this.storage,this.storageKey,t),F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async getSession(){return await this.initializePromise,this.lock==null?await this._useSession(async e=>e):await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e))}async _acquireLock(e,t){this._debug(`#_acquireLock`,`begin`,e);try{if(this.lockAcquired){let e=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await e,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug(`#_acquireLock`,`lock acquired for storage key`,this.storageKey);try{this.lockAcquired=!0;let e=t();for(this.pendingInLock.push((async()=>{try{await e}catch{}})()),await e;this.pendingInLock.length;){let e=[...this.pendingInLock];await Promise.all(e),this.pendingInLock.splice(0,e.length)}return await e}finally{this._debug(`#_acquireLock`,`lock released for storage key`,this.storageKey),this.lockAcquired=!1}})}finally{this._debug(`#_acquireLock`,`end`)}}async _useSession(e){this._debug(`#_useSession`,`begin`);try{return await e(await this.__loadSession())}finally{this._debug(`#_useSession`,`end`)}}async __loadSession(){this._debug(`#__loadSession()`,`begin`),this.lock!=null&&!this.lockAcquired&&this._debug(`#__loadSession()`,`used outside of an acquired lock!`,Error().stack);try{let e=null,t=await W(this.storage,this.storageKey);if(this._debug(`#getSession()`,`session from storage`,t),t!==null&&(this._isValidSession(t)?e=t:(this._debug(`#getSession()`,`session from storage is not valid`),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at*1e3-Date.now()<rr:!1;if(this._debug(`#__loadSession()`,`session has${n?``:` not`} expired`,`expires_at`,e.expires_at),!n)return{data:{session:await this._hydrateSessionUser(e)},error:null};let{data:r,error:i}=await this._callRefreshToken(e.refresh_token);if(i){let e=await W(this.storage,this.storageKey);return e&&this._isValidSession(e)&&e.expires_at&&e.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(e)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:r},error:null})}finally{this._debug(`#__loadSession()`,`end`)}}async _hydrateSessionUser(e){if(this.userStorage){let t=await W(this.userStorage,this.storageKey+`-user`);e.user=t?.user?t.user:pi()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let t={value:this.suppressGetSessionWarning};e.user=mi(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return t=this.lock==null?await this._getUser():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await Y(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:e,xform:Z}):await this._useSession(async e=>{let{data:t,error:n}=e;if(n)throw n;return!t.session?.access_token&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new R}:await Y(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:t.session?.access_token??void 0,xform:Z})})}catch(e){if(F(e))return dr(e)&&await this._removeSession(),this._returnResult({data:{user:null},error:e});throw e}}async updateUser(e,t={}){return await this.initializePromise,this.lock==null?await this._updateUser(e,t):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){let n=null;try{return await this._useSession(async r=>{let{data:i,error:a}=r;if(a)throw a;if(!i.session)throw new R;let o=i.session,s=null,c=null;this.flowType===`pkce`&&e.email!=null&&([s,c,n]=await this._getCodeChallengeAndMethod());let{data:l,error:u}=await Y(this.fetch,`PUT`,`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,n),body:Object.assign(Object.assign({},e),{code_challenge:s,code_challenge_method:c}),jwt:o.access_token,xform:Z});if(u)throw u;return o.user=l.user,await this._saveSession(o),await this._notifyAllSubscribers(`USER_UPDATED`,o),this._returnResult({data:{user:o.user},error:null})})}catch(e){if(await K(this.storage,this.storageKey,n),F(e))return this._returnResult({data:{user:null},error:e});throw e}}async setSession(e){return await this.initializePromise,this.lock==null?await this._setSession(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new R;let t=Date.now()/1e3,n=t,r=!0,i=null,{payload:a}=Ur(e.access_token);if(a.exp&&(n=a.exp,r=n<=t),r){let{data:t,error:n}=await this._callRefreshToken(e.refresh_token);if(n)return this._returnResult({data:{user:null,session:null},error:n});if(!t)return{data:{user:null,session:null},error:null};i=t}else{let{data:r,error:a}=await this._getUser(e.access_token);if(a)return this._returnResult({data:{user:null,session:null},error:a});i={access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,token_type:`bearer`,expires_in:n-t,expires_at:n},await this._saveSession(i),await this._notifyAllSubscribers(`SIGNED_IN`,i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(e){if(F(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}}async refreshSession(e){return await this.initializePromise,this.lock==null?await this._refreshSession(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{if(!e){let{data:n,error:r}=t;if(r)throw r;e=n.session??void 0}if(!e?.refresh_token)throw new R;let{data:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?this._returnResult({data:{user:null,session:null},error:r}):n?this._returnResult({data:{user:n.user,session:n},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(e){if(F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _getSessionFromURL(e,t){try{if(!V())throw new pr(`No browser detected.`);if(e.error||e.error_description||e.error_code)throw new pr(e.error_description||`Error in URL with unspecified error_description`,{error:e.error||`unspecified_error`,code:e.error_code||`unspecified_code`});switch(t){case`implicit`:if(this.flowType===`pkce`)throw new hr(`Not a valid PKCE flow url.`);break;case`pkce`:if(this.flowType===`implicit`)throw new pr(`Not a valid implicit grant flow url.`);break;default:}if(t===`pkce`){if(this._debug(`#_initialize()`,`begin`,`is PKCE flow`,!0),!e.code)throw new hr(`No code detected.`);let{data:t,error:n}=await this._exchangeCodeForSession(e.code,{flowId:e[P]});if(n)throw n;let r=new URL(window.location.href);return r.searchParams.delete(`code`),r.searchParams.delete(P),window.history.replaceState(window.history.state,``,r.toString()),{data:{session:t.session,redirectType:t.redirectType??null},error:null}}let{provider_token:n,provider_refresh_token:r,access_token:i,refresh_token:a,expires_in:o,expires_at:s,token_type:c}=e;if(!i||!o||!a||!c)throw new pr(`No session defined in URL`);let l=Math.round(Date.now()/1e3),u=parseInt(o),d=l+u;s&&(d=parseInt(s));let f=d-l;f*1e3<=N&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);let p=d-u;l-p>=120?console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale`,p,d,l):l-p<0&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew`,p,d,l);let{data:m,error:h}=await this._getUser(i);if(h)throw h;let g={provider_token:n,provider_refresh_token:r,access_token:i,expires_in:u,expires_at:d,refresh_token:a,token_type:c,user:m.user};return window.location.hash=``,this._debug(`#_getSessionFromURL()`,`clearing window.location.hash`),this._returnResult({data:{session:g,redirectType:e.type},error:null})}catch(e){if(F(e))return this._returnResult({data:{session:null,redirectType:null},error:e});throw e}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl==`function`?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;let t=Zr(e[P]);return t&&await W(this.storage,$r(this.storageKey,t))?!0:!!await W(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:`global`}){return await this.initializePromise,this.lock==null?await this._signOut(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e))}async _signOut({scope:e=`global`}={}){return await this._useSession(async t=>{let n=async()=>{await this._removeSession()},{data:r,error:i}=t;if(i&&!dr(i))return e===`local`&&yr(i)&&await n(),this._returnResult({error:i});let a=r.session?.access_token,o=null,s=e=>{if(o)throw o.thrown;return e};if(e===`local`)try{await n()}catch(e){o={thrown:e}}if(a){let{error:t}=await this.admin.signOut(a,e);if(t&&!(ur(t)&&(t.status===404||t.status===401||t.status===403)||dr(t)))return s(this._returnResult({error:t}))}return e===`global`&&await n(),s(this._returnResult({error:null}))})}onAuthStateChange(e){let t=Lr(),n={id:t,callback:e,unsubscribe:()=>{this._debug(`#unsubscribe()`,`state change callback with id removed`,t),this.stateChangeEmitters.delete(t)}};return this._debug(`#onAuthStateChange()`,`registered callback with id`,t),this.stateChangeEmitters.set(t,n),(async()=>{await this.initializePromise,this.lock==null?await this._emitInitialSession(t):await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)})})(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{try{let{data:{session:n},error:r}=t;if(r)throw r;await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,n),this._debug(`INITIAL_SESSION`,`callback id`,e,`session`,n)}catch(t){if(await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,null),this._debug(`INITIAL_SESSION`,`callback id`,e,`error`,t),xr(t))return;dr(t)||yr(t)||ur(t)&&(t.code===`refresh_token_not_found`||t.code===`refresh_token_already_used`||t.code===`session_expired`)?console.warn(t):console.error(t)}})}async resetPasswordForEmail(e,t={}){let n=null,r=null,i=null;this.flowType===`pkce`&&([n,r,i]=await this._getCodeChallengeAndMethod(!0));try{return await Y(this.fetch,`POST`,`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,i)})}catch(e){if(await K(this.storage,this.storageKey,i),F(e))return this._returnResult({data:null,error:e});throw e}}async getUserIdentities(){try{let{data:e,error:t}=await this.getUser();if(t)throw t;return this._returnResult({data:{identities:e.user.identities??[]},error:null})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async linkIdentity(e){return`token`in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){let t=null;try{let{data:n,error:r}=await this._useSession(async n=>{let{data:r,error:i}=n;if(i)throw i;let{url:a,flowId:o}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:!0});return t=o,await Y(this.fetch,`GET`,a,{headers:this.headers,jwt:r.session?.access_token??void 0})});if(r)throw r;return V()&&!e.options?.skipBrowserRedirect&&window.location.assign(n?.url),this._returnResult({data:{provider:e.provider,url:n?.url,flowId:t},error:null})}catch(n){if(F(n))return this._returnResult({data:{provider:e.provider,url:null,flowId:t},error:n});throw n}}async linkIdentityIdToken(e){return await this._useSession(async t=>{try{let{error:n,data:{session:r}}=t;if(n)throw n;let{options:i,provider:a,token:o,access_token:s,nonce:c}=e,{data:l,error:u}=await Y(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:r?.access_token??void 0,body:{provider:a,id_token:o,access_token:s,nonce:c,link_identity:!0,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:X});return u?this._returnResult({data:{user:null,session:null},error:u}):!l||!l.session||!l.user?this._returnResult({data:{user:null,session:null},error:new z}):(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(`USER_UPDATED`,l.session)),this._returnResult({data:l,error:u}))}catch(e){if(await K(this.storage,this.storageKey,null),F(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)throw r;return await Y(this.fetch,`DELETE`,`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:n.session?.access_token??void 0})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _refreshAccessToken(e){let t=`#_refreshAccessToken()`;this._debug(t,`begin`);try{let n=Date.now();return await Gr(async n=>(n>0&&await Wr(200*2**(n-1)),this._debug(t,`refreshing attempt`,n),await Y(this.fetch,`POST`,`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:X})),(e,t)=>{let r=200*2**e;return t&&yr(t)&&Date.now()+r-n<N})}catch(e){if(this._debug(t,`error`,e),F(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}finally{this._debug(t,`end`)}}_isValidSession(e){return typeof e==`object`&&!!e&&`access_token`in e&&`refresh_token`in e&&`expires_at`in e}async _handleProviderSignIn(e,t){let{url:n,flowId:r}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug(`#_handleProviderSignIn()`,`provider`,e,`options`,t,`url`,n),V()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n,flowId:r},error:null}}async _recoverAndRefresh(){let e=`#_recoverAndRefresh()`;this._debug(e,`begin`);try{let t=await W(this.storage,this.storageKey);if(t&&this.userStorage){let e=await W(this.userStorage,this.storageKey+`-user`);!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!e&&(e={user:t.user},await U(this.userStorage,this.storageKey+`-user`,e)),t.user=e?.user??pi()}else if(t&&!t.user&&!t.user){let e=await W(this.storage,this.storageKey+`-user`);e&&e?.user?(t.user=e.user,await G(this.storage,this.storageKey+`-user`),await U(this.storage,this.storageKey,t)):t.user=pi()}if(this._debug(e,`session from storage`,t),!this._isValidSession(t)){this._debug(e,`session is not valid`),t!==null&&await this._removeSession();return}let n=(t.expires_at??1/0)*1e3-Date.now()<rr;if(this._debug(e,`session has${n?``:` not`} expired with margin of ${rr}s`),n){if(this.autoRefreshToken&&t.refresh_token){let{error:n}=await this._callRefreshToken(t.refresh_token);n&&(xr(n)?this._debug(e,`refresh discarded by commit guard`,n):this._debug(e,`refresh failed`,n))}}else if(t.user&&t.user.__isUserNotAvailableProxy===!0)try{let{data:n,error:r}=await this._getUser(t.access_token);!r&&n?.user?(t.user=n.user,await this._saveSession(t),await this._notifyAllSubscribers(`SIGNED_IN`,t)):this._debug(e,`could not get user data, skipping SIGNED_IN notification`)}catch(t){console.error(`Error getting user data:`,t),this._debug(e,`error getting user data, skipping SIGNED_IN notification`,t)}else await this._notifyAllSubscribers(`SIGNED_IN`,t)}catch(t){this._debug(e,`error`,t),yr(t)?console.warn(t):console.error(t);return}finally{this._debug(e,`end`)}}async _callRefreshToken(e){var t,n;if(!e)throw new R;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug(`#_callRefreshToken()`,`returning cached failure (cooldown active)`),this.lastRefreshFailure.result;let r=`#_callRefreshToken()`;this._debug(r,`begin`);try{this.refreshingDeferred=new Hr,this.refreshingDeferred.promise.then(void 0,()=>{});let t=await W(this.storage,this.storageKey),{data:n,error:i}=await this._refreshAccessToken(e);if(i)throw i;if(!n.session)throw new R;let a=await W(this.storage,this.storageKey);if(t!==null&&(a===null||a.refresh_token!==t.refresh_token)){this._debug(r,`commit guard: storage changed since refresh started, discarding rotated tokens`,{startedWith:`present`,nowHolds:a?`replaced`:`cleared`});let e={data:null,error:new br};return this.refreshingDeferred.resolve(e),e}let o=this._sessionRemovalEpoch;if(await this._saveSession(n.session),this._sessionRemovalEpoch!==o){this._debug(r,`commit guard (post-save): _removeSession ran during _saveSession, undoing write`),await G(this.storage,this.storageKey),this.userStorage&&await G(this.userStorage,this.storageKey+`-user`);let e={data:null,error:new br};return this.refreshingDeferred.resolve(e),e}await this._notifyAllSubscribers(`TOKEN_REFRESHED`,n.session);let s={data:n.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(s),s}catch(i){if(this._debug(r,`error`,i),F(i)){let n={data:null,error:i};if(!yr(i)){let e=await W(this.storage,this.storageKey);e?.expires_at&&e.expires_at*1e3>Date.now()?this._debug(r,`proactive refresh failed, access token still valid — preserving session`):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:n,expiresAt:Date.now()+6e4},(t=this.refreshingDeferred)==null||t.resolve(n),n}throw(n=this.refreshingDeferred)==null||n.reject(i),i}finally{this.refreshingDeferred=null,this._debug(r,`end`)}}async _notifyAllSubscribers(e,t,n=!0){if(this._pendingInitNotifications!==null&&n){this._pendingInitNotifications.push({event:e,session:t,broadcast:n});return}let r=`#_notifyAllSubscribers(${e})`;this._debug(r,`begin`,t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],i=Array.from(this.stateChangeEmitters.values()).map(async n=>{try{await n.callback(e,t)}catch(e){r.push(e)}});if(await Promise.all(i),r.length>0){for(let e=0;e<r.length;e+=1)console.error(r[e]);throw r[0]}}finally{this._debug(r,`end`)}}async _saveSession(e){this._debug(`#_saveSession()`,e),this.suppressGetSessionWarning=!0;let t=Object.assign({},e),n=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!n&&t.user&&await U(this.userStorage,this.storageKey+`-user`,{user:t.user});let e=Object.assign({},t);delete e.user;let r=hi(e);await U(this.storage,this.storageKey,r)}else{let e=hi(t);await U(this.storage,this.storageKey,e)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug(`#_removeSession()`),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await G(this.storage,this.storageKey),await ii(this.storage,this.storageKey),await G(this.storage,this.storageKey+`-user`),this.userStorage&&await G(this.userStorage,this.storageKey+`-user`),await this._notifyAllSubscribers(`SIGNED_OUT`,null)}_removeVisibilityChangedCallback(){this._debug(`#_removeVisibilityChangedCallback()`);let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&V()&&window!=null&&window.removeEventListener&&window.removeEventListener(`visibilitychange`,e)}catch(e){console.error(`removing visibilitychange callback failed`,e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug(`#_startAutoRefresh()`);let e=setInterval(()=>this._autoRefreshTokenTick(),N);this.autoRefreshTicker=e,e&&typeof e==`object`&&typeof e.unref==`function`?e.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(e);let t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t==`object`&&typeof t.unref==`function`?t.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug(`#_stopAutoRefresh()`);let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)==null||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug(`#_autoRefreshTokenTick()`,`begin`),this.lock!=null){try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug(`#_autoRefreshTokenTick()`,`no session`);return}let r=Math.floor((n.expires_at*1e3-e)/N);this._debug(`#_autoRefreshTokenTick()`,`access token expires in ${r} ticks, a tick lasts ${N}ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error(`Auto refresh tick failed with error. This is likely a transient error.`,e)}}finally{this._debug(`#_autoRefreshTokenTick()`,`end`)}})}catch(e){if(e instanceof Oi)this._debug(`auto refresh token tick lock not available`);else throw e}return}if(this.refreshingDeferred!==null){this._debug(`#_autoRefreshTokenTick()`,`refresh already in flight, skipping`);return}try{let e=Date.now();try{await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug(`#_autoRefreshTokenTick()`,`no session`);return}let r=Math.floor((n.expires_at*1e3-e)/N);this._debug(`#_autoRefreshTokenTick()`,`access token expires in ${r} ticks, a tick lasts ${N}ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error(`Auto refresh tick failed with error. This is likely a transient error.`,e)}}finally{this._debug(`#_autoRefreshTokenTick()`,`end`)}}async _handleVisibilityChange(){if(this._debug(`#_handleVisibilityChange()`),!V()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug(`#visibilityChangedCallback`,`error`,e)}},window==null||window.addEventListener(`visibilitychange`,this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error(`_handleVisibilityChange`,e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;if(this._debug(t,`visibilityState`,document.visibilityState),document.visibilityState===`visible`){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!==`visible`){this._debug(t,`acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting`);return}await this._recoverAndRefresh()});else{if(document.visibilityState!==`visible`){this._debug(t,`visibilityState is no longer visible, skipping recovery`);return}await this._recoverAndRefresh()}}else document.visibilityState===`hidden`&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let r=n?.redirectTo,i=null,a=null,o=null;this.flowType===`pkce`&&([i,a,o]=await this._getCodeChallengeAndMethod(),r=this._maybeAppendFlowIdToRedirect(r,o));let s=[`provider=${encodeURIComponent(t)}`];if(r&&s.push(`redirect_to=${encodeURIComponent(r)}`),n?.scopes&&s.push(`scopes=${encodeURIComponent(n.scopes)}`),i!=null&&a!=null){let e=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(a)}`});s.push(e.toString())}if(n?.queryParams){let e=new URLSearchParams(n.queryParams);s.push(e.toString())}return n?.skipBrowserRedirect&&s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),{url:`${e}?${s.join(`&`)}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:ai(e,t)}async _getCodeChallengeAndMethod(e=!1){return oi(this.storage,this.storageKey,e,e=>this._debug(`#_getCodeChallengeAndMethod()`,`evicted oldest pending PKCE verifier slot`,e))}async _unenroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;return r?this._returnResult({data:null,error:r}):await Y(this.fetch,`DELETE`,`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:n?.session?.access_token})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _enroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType===`phone`?{phone:e.phone}:e.factorType===`totp`?{issuer:e.issuer}:{}),{data:a,error:o}=await Y(this.fetch,`POST`,`${this.url}/factors`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(e.factorType===`totp`&&a.type===`totp`&&a?.totp?.qr_code&&(a.totp.qr_code=`data:image/svg+xml;utf-8,${a.totp.qr_code}`),this._returnResult({data:a,error:null}))})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _verify(e){let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({challenge_id:e.challengeId},`webauthn`in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type===`create`?Gi(e.webauthn.credential_response):Ki(e.webauthn.credential_response)})}:{code:e.code}),{data:a,error:o}=await Y(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/verify`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`,a),this._returnResult({data:a,error:o}))})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _challenge(e){let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=await Y(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:n?.session?.access_token});if(i.error)return i;let{data:a}=i;if(a.type!==`webauthn`)return{data:a,error:null};switch(a.webauthn.type){case`create`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:Ui(a.webauthn.credential_options.publicKey)})})}),error:null};case`request`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:Wi(a.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?this._returnResult({data:null,error:n}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(let t of e?.factors??[])n.all.push(t),t.status===`verified`&&t.factor_type in n&&Array.isArray(n[t.factor_type])&&n[t.factor_type].push(t);return{data:n,error:null}}async _getAuthenticatorAssuranceLevel(e){if(e)try{let{payload:t}=Ur(e),n=null;t.aal&&(n=t.aal);let r=n,{data:{user:i},error:a}=await this.getUser(e);if(a)return this._returnResult({data:null,error:a});((i?.factors)?.filter(e=>e.status===`verified`)??[]).length>0&&(r=`aal2`);let o=t.amr||[];return{data:{currentLevel:n,nextLevel:r,currentAuthenticationMethods:o},error:null}}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}let{data:{session:t},error:n}=await this.getSession();if(n)return this._returnResult({data:null,error:n});if(!t)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:r}=Ur(t.access_token),i=null;r.aal&&(i=r.aal);let a=i;(t.user.factors?.filter(e=>e.status===`verified`)??[]).length>0&&(a=`aal2`);let o=r.amr||[];return{data:{currentLevel:i,nextLevel:a,currentAuthenticationMethods:o},error:null}}async _getRecoveryCodesStatus(){fi(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Y(this.fetch,`GET`,`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){fi(this.experimental);try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let{data:i,error:a}=await Y(this.fetch,`POST`,`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:n?.session?.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _verifyRecoveryCode(e){fi(this.experimental);let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let{data:i,error:a}=await Y(this.fetch,`POST`,`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:n?.session?.access_token});if(a)return this._returnResult({data:null,error:a});let o=Object.assign({expires_at:Ir(i.expires_in)},i);return await this._saveSession(o),await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`,o),this._returnResult({data:i,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _regenerateRecoveryCodes(){fi(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){fi(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Y(this.fetch,`DELETE`,`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?await Y(this.fetch,`GET`,`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:n.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new R})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _approveAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new R});let a=await Y(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`approve`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&V()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _denyAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new R});let a=await Y(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`deny`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&V()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;return n?this._returnResult({data:null,error:n}):t?await Y(this.fetch,`GET`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new R})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?(await Y(this.fetch,`DELETE`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:n.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new R})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async fetchJwk(e,t={keys:[]}){let n=t.keys.find(t=>t.kid===e);if(n)return n;let r=Date.now();if(n=this.jwks.keys.find(t=>t.kid===e),n&&this.jwks_cached_at+6e5>r)return n;let{data:i,error:a}=await Y(this.fetch,`GET`,`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,n=i.keys.find(t=>t.kid===e),!n)?null:n}async getClaims(e,t={}){try{let n=e;if(!n){let{data:e,error:t}=await this.getSession();if(t||!e.session)return this._returnResult({data:null,error:t});n=e.session.access_token}let{header:r,payload:i,signature:a,raw:{header:o,payload:s}}=Ur(n);if(!t?.allowExpired)try{li(i.exp)}catch(e){throw new wr(e instanceof Error?e.message:`JWT validation failed`)}let c=!r.alg||r.alg.startsWith(`HS`)||!r.kid||!(`crypto`in globalThis&&`subtle`in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!c){let{error:e}=await this.getUser(n);if(e)throw e;return{data:{claims:i,header:r,signature:a},error:null}}let l=ui(r.alg),u=await crypto.subtle.importKey(`jwk`,c,l,!0,[`verify`]);if(!await crypto.subtle.verify(l,u,a,Fr(`${o}.${s}`)))throw new wr(`Invalid JWT signature`);return{data:{claims:i,header:r,signature:a},error:null}}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async signInWithPasskey(e){try{if(!Ji())return this._returnResult({data:null,error:new I(`Browser does not support WebAuthn`,null)});let{data:t,error:n}=await this._startPasskeyAuthentication({options:{captchaToken:e?.options?.captchaToken}});if(n||!t)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Xi({publicKey:Wi(t.options),signal:e?.options?.signal??Hi.createNewAbortSignal(),mediation:e?.options?.mediation});if(i||!r)return this._returnResult({data:null,error:i??new I(`WebAuthn ceremony failed`,null)});let a=Ki(r);return this._verifyPasskeyAuthentication({challengeId:t.challenge_id,credential:a})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async registerPasskey(e){try{if(!Ji())return this._returnResult({data:null,error:new I(`Browser does not support WebAuthn`,null)});let{data:t,error:n}=await this._startPasskeyRegistration();if(n||!t)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Yi({publicKey:Ui(t.options),signal:e?.options?.signal??Hi.createNewAbortSignal()});if(i||!r)return this._returnResult({data:null,error:i??new I(`WebAuthn ceremony failed`,null)});let a=Gi(r);return this._verifyPasskeyRegistration({challengeId:t.challenge_id,credential:a})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!t)return this._returnResult({data:null,error:new R});let{data:r,error:i}=await Y(this.fetch,`POST`,`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new R});let{data:i,error:a}=await Y(this.fetch,`POST`,`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:n.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _startPasskeyAuthentication(e){try{let{data:t,error:n}=await Y(this.fetch,`POST`,`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:e?.options?.captchaToken}}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:t,error:null})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyAuthentication(e){try{let{data:t,error:n}=await Y(this.fetch,`POST`,`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:X});return n?this._returnResult({data:null,error:n}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(`SIGNED_IN`,t.session)),this._returnResult({data:t,error:null}))}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _listPasskeys(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!t)return this._returnResult({data:null,error:new R});let{data:r,error:i}=await Y(this.fetch,`GET`,`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:e=>({data:e,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new R});let{data:i,error:a}=await Y(this.fetch,`PATCH`,`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}async _deletePasskey(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new R});let{error:i}=await Y(this.fetch,`DELETE`,`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(e){if(F(e))return this._returnResult({data:null,error:e});throw e}}};oa.nextInstanceID={};var sa=oa,ca=Ei,la=sa,ua=class extends la{constructor(e){super(e)}},da=class{constructor(e,t,n){this.supabaseUrl=e,this.supabaseKey=t;let r=tr(e);if(!t)throw Error(`supabaseKey is required.`);Bn(t),Jn(n),this.realtimeUrl=new URL(`realtime/v1`,r),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace(`http`,`ws`),this.authUrl=new URL(`auth/v1`,r),this.storageUrl=new URL(`storage/v1`,r),this.functionsUrl=new URL(`functions/v1`,r);let i=`sb-${r.hostname.split(`.`)[0]}-auth-token`,a={db:En,realtime:On,auth:{...Dn,storageKey:i},global:Tn,tracePropagation:kn},o=er(n??{},a);this.settings=o,this.storageKey=o.auth.storageKey??``,this.headers=o.global.headers??{},o.accessToken?(this.accessToken=o.accessToken,this.auth=new Proxy({},{get:(e,t)=>{throw Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)}})):this.auth=this._initSupabaseAuthClient(o.auth??{},this.headers,o.global.fetch),this.fetch=Vn(t,e,this._getSessionToken.bind(this),o.global.fetch,o.tracePropagation),this.functionsFetch=Vn(t,e,this._getSessionToken.bind(this),o.global.fetch,o.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch,...o.realtime}),this.accessToken&&Promise.resolve(this.accessToken()).then(e=>this.realtime.setAuth(e)).catch(e=>console.warn(`Failed to set initial Realtime auth token:`,e)),this.rest=new fe(new URL(`rest/v1`,r).href,{headers:this.headers,schema:o.db.schema,fetch:In(o.global.fetch),wrapFetch:n=>Vn(t,e,this._getSessionToken.bind(this),n,o.tracePropagation),timeout:o.db.timeout,urlLengthLimit:o.db.urlLengthLimit,retry:o.db.retry}),this.storage=new vn(this.storageUrl.href,this.headers,this.fetch,n?.storage),o.accessToken||this._listenForAuthEvents()}get functions(){return new l(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(e,t){return this.rest.from(e,t)}schema(e){return this.rest.schema(e)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(e,t={},n={head:!1,get:!1,count:void 0}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){if(this.accessToken)return await this.accessToken();let{data:e}=await this.auth.getSession();return e.session?.access_token??null}async _getAccessToken(){return await this._getSessionToken()??this.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,storageKey:a,flowType:o,lock:s,debug:c,throwOnError:l,experimental:u,lockAcquireTimeout:d,skipAutoInitialize:f},p,m){let h={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new ua({url:this.authUrl.href,headers:{...h,...p},storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,flowType:o,lock:s,debug:c,throwOnError:l,experimental:u,fetch:m,lockAcquireTimeout:d,skipAutoInitialize:f,hasCustomAuthorizationHeader:Object.keys(this.headers).some(e=>e.toLowerCase()===`authorization`)})}_initRealtimeClient(e){return new yt(this.realtimeUrl.href,{...e,params:{apikey:this.supabaseKey,...e?.params}})}_listenForAuthEvents(){return this.auth.onAuthStateChange((e,t)=>{this._handleTokenChanged(e,`CLIENT`,t?.access_token)})}_handleTokenChanged(e,t,n){(e===`TOKEN_REFRESHED`||e===`SIGNED_IN`||e===`INITIAL_SESSION`)&&this.changedAccessToken!==n?(this.changedAccessToken=n,this.realtime.setAuth(n)):e===`SIGNED_OUT`&&(this.realtime.setAuth(),t==`STORAGE`&&this.auth.signOut(),this.changedAccessToken=void 0)}};let fa=(e,t,n)=>new da(e,t,n);function pa(){if(typeof window<`u`||globalThis.Deno!==void 0)return!1;let e=globalThis.process;if(!e)return!1;let t=e.version;if(t==null)return!1;let n=t.match(/^v(\d+)\./);return n?parseInt(n[1],10)<=20:!1}return pa()&&console.warn(`⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715`),e.AuthAdminApi=ca,e.AuthApiError=lr,e.AuthClient=la,e.AuthError=cr,e.AuthImplicitGrantRedirectError=pr,e.AuthInvalidCredentialsError=fr,e.AuthInvalidJwtError=wr,e.AuthInvalidTokenResponseError=z,e.AuthPKCECodeVerifierMissingError=gr,e.AuthPKCEGrantCodeExchangeError=hr,e.AuthRefreshDiscardedError=br,e.AuthRetryableFetchError=vr,e.AuthSessionMissingError=R,e.AuthUnknownError=I,e.AuthWeakPasswordError=Sr,e.CustomAuthError=L,Object.defineProperty(e,`FunctionRegion`,{enumerable:!0,get:function(){return c}}),e.FunctionsError=i,e.FunctionsFetchError=a,e.FunctionsHttpError=s,e.FunctionsRelayError=o,e.GoTrueAdminApi=Ei,e.GoTrueClient=sa,e.NavigatorLockAcquireTimeoutError=ki,e.PostgrestError=u,e.REALTIME_CHANNEL_STATES=ft,Object.defineProperty(e,`REALTIME_LISTEN_TYPES`,{enumerable:!0,get:function(){return E}}),Object.defineProperty(e,`REALTIME_POSTGRES_CHANGES_LISTEN_EVENT`,{enumerable:!0,get:function(){return dt}}),Object.defineProperty(e,`REALTIME_PRESENCE_LISTEN_EVENTS`,{enumerable:!0,get:function(){return Qe}}),Object.defineProperty(e,`REALTIME_SUBSCRIBE_STATES`,{enumerable:!0,get:function(){return D}}),e.RealtimeChannel=pt,e.RealtimeClient=yt,e.RealtimePostgresFilterBuilder=lt,e.RealtimePresence=$e,e.SIGN_OUT_SCOPES=Ti,e.StorageApiError=It,e.SupabaseClient=da,e.WebSocketFactory=pe,e.createClient=fa,e.isAuthApiError=ur,e.isAuthError=F,e.isAuthImplicitGrantRedirectError=mr,e.isAuthPKCECodeVerifierMissingError=_r,e.isAuthRefreshDiscardedError=xr,e.isAuthRetryableFetchError=yr,e.isAuthSessionMissingError=dr,e.isAuthWeakPasswordError=Cr,e.lockInternals=Q,e.navigatorLock=ji,e.postgresChangesFilter=ut,e.processLock=Ni,e})({});
;window.supabase = window.supabase || supabase;
/* ===== السيستم ===== */
/* نظام عمليات الموارد البشرية — جامعة العاصمة — الواجهة (الخطوة 6)
   الدخول، القائمة حسب الدور، دليل العاملين، ملف الموظف الكامل، تغيير كلمة المرور. */
(function () {
  "use strict";
  // الإعدادات مدمجة هنا (المفتاح العام مصمم ليكون في الصفحات). config.js إن وُجد وصحيح يغلبها.
  const DEFAULTS = {
    url: "https://yebccnderfevkgihvahm.supabase.co",
    key: "sb_publishable_zG4XEdMV2XtCM6Jr8MFbqg_9_YgZTtj",
    emailDomain: "hr.local",
    idleMinutes: 30,
  };
  const ext = window.HR_CONFIG || {};
  const CFG = Object.assign({}, DEFAULTS, ext.url ? ext : {});
  if (!CFG.key || String(CFG.key).includes("PASTE_")) CFG.key = DEFAULTS.key;
  const app = document.getElementById("app");

  // ---------------------------------------------------------------- أدوات
  const esc = (v) => String(v ?? "").replace(/_x000D_/g, "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const AR = "٠١٢٣٤٥٦٧٨٩";
  const toEn = (s) => String(s ?? "").replace(/[٠-٩]/g, (d) => AR.indexOf(d));
  const norm = (s) => String(s ?? "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[ً-ْـ]/g, "").replace(/عبد\s+/g, "عبد").replace(/\s+/g, " ").trim();
  const dmy = (d) => { if (!d) return ""; const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : esc(d); };
  const today = () => new Date().toISOString().slice(0, 10);
  const $ = (sel, root = document) => root.querySelector(sel);

  if (!window.supabase || !window.supabase.createClient) {
    app.innerHTML = `<div class="boot">ملف assets/supabase.js غير موجود على الموقع. ارفع مجلد assets كاملًا ثم أعد تحميل الصفحة (Ctrl+F5).</div>`;
    return;
  }
  // الجلسة في sessionStorage: إغلاق المتصفح = خروج (أجهزة مشتركة)
  const sb = window.supabase.createClient(CFG.url, CFG.key, {
    auth: { persistSession: true, storage: window.sessionStorage, autoRefreshToken: true },
  });

  const ROLE_LABEL = { admin: "مدير النظام", leaves: "الإجازات", terminations: "إنهاء الخدمة", penalties: "الجزاءات",
    promotions: "الترقيات", secondments: "الندب", correspondence: "الصادر والوارد", service_docs: "وثائق الخدمة", leadership: "القيادات والإشرافية", academic: "المناصب الأكاديمية", faculty: "هيئة التدريس (كل الشاشات + تعديل)", faculty_view: "هيئة التدريس (كل الشاشات اطلاع فقط)", viewer: "اطلاع فقط", entity: "جهة / كلية (تقديم الطلبات)", leave_balance: "رصيد الإجازات السابقة",
    admin_hr: "مدير نظام الموارد البشرية", admin_fac: "مدير نظام هيئة التدريس", admin_docs: "مدير نظام وثائق الخدمة", hire_hr: "التعيينات (إضافة موظف)", hire_fac: "إضافة عضو هيئة تدريس", fac_correspondence: "الصادر والوارد (هيئة التدريس)", hr_stats: "إحصائيات الموارد البشرية", hr_dq: "جودة البيانات (موارد بشرية)", hr_monthly: "التقرير الشهري (موارد بشرية)", hr_cards: "الكارنيهات (موارد بشرية)", hr_scans: "القرارات الممسوحة (موارد بشرية)",
    fac_stats: "إحصائيات هيئة التدريس", fac_dq: "جودة بيانات هيئة التدريس", fac_leaves: "الإجازات والإعارات والانتدابات (هيئة التدريس)", fac_balance: "رصيد الإجازات (هيئة التدريس)", fac_vac: "الوظائف (هيئة التدريس)",
    fac_req: "الطلبات الإلكترونية (هيئة التدريس)", fac_penalties: "الجزاءات (هيئة التدريس)", fac_terminations: "إنهاء الخدمة (هيئة التدريس)", fac_promotions: "الترقيات (هيئة التدريس)",
    fac_cards: "الكارنيهات (هيئة التدريس)", fac_monthly: "التقرير الشهري (هيئة التدريس)", fac_scans: "القرارات الممسوحة (هيئة التدريس)" };
  const state = { session: null, profile: null };
  const SETTINGS = {};  // إعدادات مشتركة من قاعدة البيانات
  async function loadSettings() {
    const { data } = await sb.from("app_settings").select("key,value");
    (data || []).forEach((r) => { SETTINGS[r.key] = r.value; });
  }
  const has = (r) => !!state.profile && (state.profile.roles.includes("admin") || state.profile.roles.includes(r));
  const isAdmin = () => has("admin");
  // مديرو الأنظمة: كل مدير إدارة بيتخزّن له «حزمة» أدوار إدارته (بتتضاف أوتوماتيك عند الحفظ). مدير النظام (admin) فوق الكل.
  const HR_BUNDLE = ["leaves", "terminations", "penalties", "promotions", "secondments", "correspondence", "leadership", "leave_balance", "hire_hr", "hr_stats", "hr_dq", "hr_monthly", "hr_cards", "hr_scans"];
  const FAC_BUNDLE = ["faculty", "fac_correspondence", "hire_fac", "academic", "fac_stats", "fac_dq", "fac_leaves", "fac_balance", "fac_vac", "fac_req", "fac_penalties", "fac_terminations", "fac_promotions", "fac_cards", "fac_monthly", "fac_scans"];
  const DOCS_BUNDLE = ["service_docs", "hire_hr", "hire_fac"];
  const MGR_BUNDLE = { admin_hr: HR_BUNDLE, admin_fac: FAC_BUNDLE, admin_docs: DOCS_BUNDLE };
  const expandRoles = (rs) => { const o = new Set(rs); rs.forEach((r) => (MGR_BUNDLE[r] || []).forEach((x) => o.add(x))); return [...o]; };
  const hrAdm = () => has("admin_hr"), facAdm = () => has("admin_fac"), docsAdm = () => has("admin_docs");
  const hrView = () => hrAdm() || has("viewer");
  const myRoles = () => (state.profile && state.profile.roles) || [];
  const hrScr = () => myRoles().some((r) => ["hr_stats", "hr_dq", "hr_monthly", "hr_cards", "hr_scans"].includes(r));
  const hrScope = () => isAdmin() || myRoles().some((r) => ["admin_hr", "leaves", "terminations", "penalties", "promotions", "secondments", "correspondence", "leadership", "leave_balance", "viewer", "entity"].includes(r)) || (myRoles().includes("hire_hr") && !myRoles().some((r) => ["service_docs", "admin_docs"].includes(r)));
  const docsScope = () => isAdmin() || myRoles().some((r) => ["service_docs", "admin_docs"].includes(r));
  const can = (r) => has(r) || has("viewer");  // يشوف (صاحب الدور أو اطلاع فقط)
  const canRead = { leaves: () => can("leaves"), secondments: () => can("secondments"), terminations: () => can("terminations"),
    promotions: () => can("promotions"), penalties: () => can("penalties") || has("promotions"), correspondence: () => can("correspondence"), leadership: () => can("leadership"), academic: () => can("academic") };

  // ---------------------------------------------------------------- الخروج التلقائي
  let idleTimer;
  function resetIdle() {
    clearTimeout(idleTimer);
    if (state.session) idleTimer = setTimeout(() => logout("تم الخروج تلقائيًا بعد فترة عدم استخدام."), (CFG.idleMinutes || 30) * 60000);
  }
  ["click", "keydown", "mousemove", "touchstart"].forEach((ev) => document.addEventListener(ev, resetIdle, { passive: true }));

  async function logout(note) {
    await sb.auth.signOut().catch(() => {});
    state.session = null; state.profile = null;
    location.hash = "";
    renderLogin(note);
  }

  // ---------------------------------------------------------------- الدخول
  const FOOTER = () => `<footer class="site-foot">جميع الحقوق محفوظة © ${new Date().getFullYear()} — الإدارة العامة لعمليات الموارد البشرية — جامعة العاصمة<br><span>تم تطوير النظام بجهود ذاتية تحت رعاية الإدارة العامة لعمليات الموارد البشرية</span></footer>`;
  function renderLogin(note, isErr) {
    document.title = "تسجيل الدخول — نظام عمليات الموارد البشرية";
    app.innerHTML = `
    <div class="login-wrap"><div class="login-card">
      <div class="top"><img src="logo.png" alt="جامعة العاصمة"><h1>نظام عمليات الموارد البشرية</h1><p>جامعة العاصمة</p></div>
      <form id="loginForm" autocomplete="on">
        ${note ? `<div class="msg ${isErr ? "err" : "info"}">${esc(note)}</div>` : ""}
        <div id="loginMsg"></div>
        <label>الرقم القومي<input id="nid" class="ltr" inputmode="numeric" maxlength="14" autocomplete="username" required placeholder="14 رقم"></label>
        <label>كلمة المرور<input id="pw" type="password" autocomplete="current-password" required></label>
        <button class="btn block" id="loginBtn">دخول</button>
        <p class="hint" style="margin:12px 0 0">نسيت كلمة المرور؟ تواصل مع مدير النظام لإعادة تعيينها.</p>
      </form>
      ${loginIntro()}
    </div>${FOOTER()}</div>`;
    const nid = $("#nid");
    nid.addEventListener("input", () => { nid.value = toEn(nid.value).replace(/\D/g, "").slice(0, 14); });
    nid.focus();
    $("#loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = $("#loginMsg"), btn = $("#loginBtn");
      if (!/^[23]\d{13}$/.test(nid.value)) { msg.innerHTML = `<div class="msg err">الرقم القومي يجب أن يكون 14 رقمًا.</div>`; return; }
      btn.disabled = true; btn.textContent = "جاري الدخول…";
      const { error } = await sb.auth.signInWithPassword({ email: `${nid.value}@${CFG.emailDomain}`, password: $("#pw").value });
      btn.disabled = false; btn.textContent = "دخول";
      if (error) {
        msg.innerHTML = `<div class="msg err">${/invalid/i.test(error.message) ? "الرقم القومي أو كلمة المرور غير صحيحة." : "تعذّر الدخول: " + esc(error.message)}</div>`;
        return;
      }
      await afterLogin();
    });
  }

  async function afterLogin() {
    const { data: s } = await sb.auth.getSession();
    state.session = s.session;
    if (!state.session) return renderLogin();
    if (!(await mfaGate())) return;
    const { data: prof, error } = await sb.from("profiles").select("id,display_name,national_id,roles,active").eq("id", state.session.user.id).maybeSingle();
    if (error || !prof) { await sb.auth.signOut(); return renderLogin("هذا الحساب غير مفعّل في السيستم. تواصل مع مدير النظام.", true); }
    if (!prof.active) { await sb.auth.signOut(); return renderLogin("هذا الحساب موقوف. تواصل مع مدير النظام.", true); }
    state.profile = prof;
    // العمود ده بييجي من ملف 107؛ بنقراه لوحده عشان لو الملف لسه ما اتشغلش ما يقفلش الدخول
    try { const r = await sb.from("profiles").select("must_change_pw").eq("id", prof.id).maybeSingle(); prof.must_change_pw = !!(r.data && r.data.must_change_pw); } catch (e) { prof.must_change_pw = false; }
    sb.from("login_log").insert({ user_id: prof.id, device: navigator.userAgent.slice(0, 200) }).then(() => {});
    // قرارات إنهاء الخدمة اللي تاريخها جه: الموظف يبقى «منتهية خدمته» من يومها
    sb.rpc("refresh_service_status").then(() => {}, () => {}); sb.rpc("refresh_current_posts").then(() => {}, () => {});
    await loadSettings().catch(() => {});
    if (mfaNeeded()) { const f = await mfaFactors(); state.mfaEnrolled = f === null ? true : f.length > 0; }
    resetIdle();
    route();
  }

  // ---------------------------------------------------------------- الإطار والقائمة
  const MENU = [
    { href: "#/home", label: "الرئيسية", show: () => true },
    { href: "#/employees", label: "دليل العاملين", show: () => hrScope() || hrScr() || docsScope() || has("academic") },
    { href: "#/employee/new", label: "+ إضافة موظف", show: () => has("hire_hr") || has("service_docs") },
    { href: "#/facadd", label: "+ إضافة عضو هيئة تدريس", show: () => has("hire_fac") && !canFac() },
    { href: "#/employee/new?ext=1", label: "+ إضافة منتدب من الخارج", show: () => has("secondments") && !has("hire_hr") && !has("service_docs") },
    { href: "#/dash", label: "لوحة الإحصائيات", show: () => hrAdm() || has("viewer") || has("hr_stats") },
    { href: "#/dq", label: "جودة البيانات", show: () => hrView() || has("hr_dq") },
    { href: "#/monthly", label: "التقرير الشهري", show: () => hrView() || has("hr_monthly") },
    { href: "#/cards", label: "الكارنيهات", show: () => hrAdm() || has("hr_cards") },
    { href: "#/leaves", label: "الإجازات", show: () => can("leaves") },
    { href: "#/leavebal", label: "رصيد الإجازات السابقة", show: () => can("leave_balance") },
    { href: "#/secondments", label: "الندب", show: () => can("secondments") },
    { href: "#/penalties", label: "الجزاءات", show: () => can("penalties") },
    { href: "#/promotions", label: "الترقيات", show: () => can("promotions") },
    { href: "#/terminations", label: "إنهاء الخدمة", show: () => can("terminations") },
    { href: "#/sadir", label: "الصادر والوارد", show: () => can("correspondence") || has("fac_correspondence") },
    { href: "#/docs", label: "وثائق الخدمة", show: () => can("service_docs") },
    { href: "#/lead", label: "القيادات والإشرافية", show: () => can("leadership") },
    { href: "#/acad", label: "المناصب الأكاديمية", show: () => can("academic") && !canFac() },
    { href: "#/fac", label: "هيئة التدريس", show: () => canFac() },
    { href: "#/hrrep", label: "تقارير وبيانات", show: () => ["leaves", "secondments", "penalties", "terminations"].some((k) => can(k)) },
    { href: "#/scans", label: "القرارات الممسوحة", show: () => myCats().length > 0 || has("viewer") },
    { href: "#/wages", label: "الأجور", show: () => hrView() },
    { href: "#/budget", label: "استمارة 5", show: () => hrView() },
    { href: "#/admin/titles", label: "الثوابت (المسميات الوظيفية)", show: () => hrAdm() && !isAdmin() },
    { href: "#/rules", label: "محرك القواعد", show: () => hrView() },
    { href: "#/req", label: "الطلبات الإلكترونية", show: () => hrScope() },
    { href: "#/inbox", label: "موضوعاتي", show: () => true },
    { href: "#/msgs", label: "الرسائل", show: () => true },
    { href: "#/legal", label: "السند القانوني", show: () => hrScope() || hrScr() || canFac() || docsScope() },
    { href: "#/activity", label: "نشاط المستخدمين", show: () => actAllowed() },
    { href: "#/help", label: "شرح الاستخدام", show: () => true },
    { href: "#/bin", label: "سلة المحذوفات", show: () => binSources().length > 0 },
    { href: "#/admin", label: "إدارة النظام", show: () => isAdmin() },
  ];

  const ENTITY_MENU = ["#/home", "#/req", "#/msgs"];
  function shell(active, inner) {
    const p = state.profile;
    const menuShow = (m) => m.show() && (!entityOnly() || ENTITY_MENU.includes(m.href)) && (!facOnly() || FAC_MENU.includes(m.href));
    app.innerHTML = `
      <div class="banner"><img src="banner.jpg" alt="جامعة العاصمة — الإدارة العامة لعمليات الموارد البشرية"></div>
      <nav class="topbar">
        ${MENU.filter(menuShow).map((m) => `<a class="nav ${m.href === active ? "on" : ""} ${m.soon ? "soon" : ""}" href="${m.href}">${m.label}</a>`).join("")}
        <span class="spacer"></span>
        <form id="gsf" class="no-print" style="display:inline"><input id="gsq" placeholder="🔎 بحث شامل…" style="width:170px;padding:5px 10px;border-radius:8px;border:0"></form>
        <span class="who"><span class="me-ph" id="mePh">${esc((p.display_name || "؟").trim().charAt(0))}</span>${esc(p.display_name)} — ${p.roles.filter((r) => !p.roles.some((m) => MGR_BUNDLE[m] && MGR_BUNDLE[m].includes(r))).map((r) => ROLE_LABEL[r] || r).join("، ")}</span>
        <a class="nav" href="#/password">كلمة المرور</a>
        <a class="nav" href="#/security">الأمان</a>${pwaButton()}
        <a class="nav" href="#" id="logoutBtn">خروج</a> <span class="ver">الإصدار 50</span>
      </nav>
      <main id="main">${inner}</main>${FOOTER()}`;
    photoUrl(p.national_id).then((u) => { const m = $("#mePh"); if (m && u) { m.style.backgroundImage = `url("${u}")`; m.textContent = ""; } });
    $("#logoutBtn").addEventListener("click", (e) => { e.preventDefault(); logout("تم تسجيل الخروج."); });
    inboxBadge(); msgBadge().catch(() => {}); reqBadge().catch(() => {});
    if (entityOnly()) { const g = $("#gsf"); if (g) g.style.display = "none"; }
    $("#gsf").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#gsq").value.trim(); if (v) location.hash = "#/search?q=" + encodeURIComponent(v); });
    return $("#main");
  }

  let inboxCache = { t: 0, n: 0, late: 0 };
  async function inboxBadge() {
    if (Date.now() - inboxCache.t > 60000) {
      const { data } = await sb.from("v_my_topics").select("status,days_with_me");
      const rows = (data || []).filter((r) => r.status === "ref");
      inboxCache = { t: Date.now(), n: rows.length, late: rows.filter((r) => r.days_with_me >= 7).length };
    }
    const a = document.querySelector('.topbar a[href="#/inbox"]');
    if (a && inboxCache.n && !a.querySelector(".badge")) a.insertAdjacentHTML("beforeend", ` <span class="badge" style="background:${inboxCache.late ? "#b42318" : "#d4b56a"};color:#fff">${inboxCache.n}</span>`);
  }

  // ---------------------------------------------------------------- الرئيسية
  async function countOf(table, build) {
    let q = sb.from(table).select("id", { count: "exact", head: true });
    if (build) q = build(q);
    const { count, error } = await q;
    return error ? "—" : (count ?? 0).toLocaleString("ar-EG");
  }

  async function pageHome() {
    document.title = "الرئيسية — نظام عمليات الموارد البشرية";
    const p = state.profile;
    const main = shell("#/home", `
      <div class="hero">
        <h2>مرحبًا، ${esc(p.display_name)}</h2>
        <div>${p.roles.map((r) => `<span class="badge">${ROLE_LABEL[r] || r}</span>`).join("")}</div>
        <form id="quickSearch"><input id="qs" placeholder="ابحث عن موظف بالاسم أو الرقم القومي أو الكود…"><button class="btn gold">بحث</button></form>
      </div>
      <div id="homeVid"></div>
      <div id="homeAlert"></div>
      <div id="homeDept"></div>
      <div class="stats" id="stats"><div class="stat"><span>جاري حساب الإحصائيات…</span></div></div>
      <div class="card" id="todo" style="display:none"><h3 style="margin-top:0">محتاج إجراء</h3><div class="todo-list" id="todoL"></div></div>
      <div class="tiles" id="tiles"></div>`);
    $("#quickSearch").addEventListener("submit", (e) => { e.preventDefault(); location.hash = "#/employees?q=" + encodeURIComponent($("#qs").value.trim()); });
    homeDept(main).catch(() => {}); homeVideo(main);

    const t = today();
    const cards = [
      ["العاملون الإداريون بالخدمة", countOf("employees", (q) => q.eq("service_status", "بالخدمة").eq("archived", false).eq("is_faculty", false)), "#/employees?status=" + encodeURIComponent("بالخدمة") + "&kind=adm"],
      ["منتهية خدمتهم (إداريين)", countOf("employees", (q) => q.eq("service_status", "منتهية خدمته").eq("archived", false).eq("is_faculty", false)), "#/employees?status=" + encodeURIComponent("منتهية خدمته") + "&kind=adm"],
    ];
    if (canRead.leaves()) cards.push(["إجازات سارية اليوم", countOf("leaves", (q) => q.eq("archived", false).lte("start_date", t).gte("end_date", t).or(`return_date.is.null,return_date.gt.${t}`)), "#/leaves"]);
    if (canRead.secondments()) cards.push(["ندب ساري اليوم", countOf("secondments", (q) => q.eq("archived", false).lte("start_date", t).gte("end_date", t)), "#/secondments"]);
    if (canRead.penalties()) cards.push(["جزاءات سارية", countOf("penalties", (q) => q.eq("archived", false).eq("status", "ساري")), "#/penalties"]);
    if (canRead.terminations()) cards.push(["قرارات إنهاء خدمة", countOf("terminations", (q) => q.eq("archived", false)), "#/terminations"]);
    if (canRead.leadership()) cards.push(["وظائف قيادية وإشرافية تنتهي خلال 60 يومًا أو منتهية", countOf("posts", (q) => q.eq("archived", false).lte("end_date", addDays(60))), "#/lead?t=alerts"]);
    msgBadge(true).then((n) => { const h = $("#homeAlert"); if (n && h) h.insertAdjacentHTML("beforeend", `<a class="msg" href="#/msgs" style="display:block;text-decoration:none;background:#eef4ff;border:1px solid #84adff;color:#0a2a6b;margin-bottom:8px">✉️ عندك <b>${n}</b> رسالة جديدة لم تُقرأ. اضغط هنا لعرضها.</a>`); }).catch(() => {});
    inboxCache.t = 0; inboxBadge().then(() => {
      const el = $("#homeAlert"); if (!el || !inboxCache.n) return;
      el.insertAdjacentHTML("afterbegin", `<a class="msg" href="#/inbox" style="display:block;text-decoration:none;background:${inboxCache.late ? "#fff1f0" : "#fffaeb"};border:1px solid ${inboxCache.late ? "#f04438" : "#f5b971"};color:#5a1d00">
        📨 عندك <b>${inboxCache.n}</b> موضوع محال ليك مستني إجراء${inboxCache.late ? ` — منهم <b>${inboxCache.late}</b> بقالهم أكتر من 7 أيام ⚠` : ""}. اضغط هنا لعرضهم.</a>`);
    });
    // «محتاج إجراء»: كل حاجة متأخرة أو قربت، في مكان واحد ومع رابط للقائمة نفسها
    const todo = [];
    const lateQ = (q) => q.eq("archived", false).lt("end_date", t).is("return_date", null).not("stage", "in", "(تم التجديد,منتهٍ)");
    if (canRead.leaves()) todo.push(["إجازات خلصت ومتسجلش عودة أو تجديد", countOf("leaves", lateQ), "#/leaves?t=list&f=late", "#b42318"]);
    if (canRead.secondments()) todo.push(["ندب خلص ومتسجلش عودة أو تجديد", countOf("secondments", lateQ), "#/secondments?t=list&f=late", "#b42318"]);
    if (canRead.leaves()) todo.push(["إجازات بتخلص خلال 30 يوم", countOf("leaves", (q) => q.eq("archived", false).gte("end_date", t).lte("end_date", addDays(30)).is("return_date", null)), "#/leaves?t=list&f=soon", "#b54708"]);
    if (canRead.terminations()) { const b60 = new Date(); b60.setUTCFullYear(b60.getUTCFullYear() - 60); const b = b60.toISOString().slice(0, 10), b2 = new Date(Date.parse(b) + 90 * 864e5).toISOString().slice(0, 10);
      todo.push(["هيبلغوا سن المعاش خلال 90 يوم", countOf("employees", (q) => q.eq("archived", false).eq("service_status", "بالخدمة").gt("birth_date", b).lte("birth_date", b2)), "#/terminations?t=alerts", "#b54708"]); }
    if (canRead.leadership()) todo.push(["وظائف قيادية وإشرافية متسجلة من غير ما تتربط بموظف", countOf("posts", (q) => q.eq("archived", false).is("employee_id", null)), "#/lead", "#475467"]);
    if (hrAdm() || has("hr_dq")) todo.push(["مشاكل في جودة البيانات", countOf("v_data_quality", (q) => q), "#/dq", "#475467"]);
    Promise.all(todo.map((x) => Promise.resolve(x[1]).catch(() => 0))).then((ns) => {
      const box = $("#todoL"); if (!box) return;
      const items = todo.map((x, i) => [x, +toEn(String(ns[i])).replace(/[^\d]/g, "") || 0]).filter(([, n]) => n > 0);
      if (!items.length) return;
      $("#todo").style.display = "";
      box.innerHTML = items.map(([x, n]) => `<a href="${x[2]}" class="todo-it" style="border-inline-start:5px solid ${x[3]}"><b>${n.toLocaleString("ar-EG")}</b><span>${x[0]}</span></a>`).join("");
    });
    const vals = await Promise.all(cards.map((c) => c[1]));
    if (!document.body.contains(main)) return;
    $("#stats").innerHTML = cards.map((c, i) => `<a class="stat" href="${c[2]}"><b>${vals[i]}</b><span>${c[0]}</span></a>`).join("");
    $("#tiles").innerHTML = MENU.filter((m) => m.show() && m.href !== "#/home" && (!entityOnly() || ENTITY_MENU.includes(m.href))).map((m) =>
      `<a class="tile" href="${m.href}"><strong>${m.label}</strong><span>${m.href === "#/employees" ? "بحث في كل العاملين وفتح ملف أي موظف كامل" : m.href === "#/admin" ? "الحسابات والصلاحيات وسجل التدقيق" : m.href === "#/sadir" ? "قيد الوارد والصادر وخط سير الموضوعات وكشوف التسليم" : m.href === "#/inbox" ? "الموضوعات المحالة ليك وتسجيل اللي اتعمل فيها" : m.href === "#/msgs" ? "رسائل وطلبات داخلية بين الأفراد والأقسام" : m.href === "#/employee/new" ? "تسجيل موظف جديد في قاعدة البيانات" : m.href === "#/monthly" ? "ملخص أرقام أي شهر وطباعته" : m.href === "#/cards" ? "طباعة كارنيه لموظف أو لجهة عمل كاملة" : m.href === "#/dash" ? "رسوم بيانية ملونة للعاملين والمعاش والتعيينات والتحركات" : m.href === "#/dq" ? "كشف المشاكل في البيانات وتصليحها" : m.href === "#/docs" ? "الإفادات وبيانات الحالة والعلاقات الثقافية وإقرار الذمة المالية" : m.href === "#/lead" ? "مدد الوظائف القيادية والإشرافية والتنبيهات ومكاتبة الوزير ومحضر اللجنة" : m.href === "#/acad" ? "العمداء والوكلاء ورؤساء الأقسام ومدد شغلهم" : m.href === "#/scans" ? "رفع القرارات وقراءتها وربطها بملفات الموظفين" : m.href === "#/wages" ? "صحيفة تدرج المرتب ونوع التعيين والعلاوة الدورية" : m.href === "#/leavebal" ? "استمارة بحث رصيد أجازات سنوات سابقة وحساب المستحق للمقابل النقدي" : m.href === "#/rules" ? "قواعد قانون الخدمة المدنية ودليل الإجراءات والمخالفات الموجودة في البيانات" : m.href === "#/budget" ? "الوظائف الممولة والمشغولة والخالية محسوبة من بيانات العاملين" : m.href === "#/req" ? "تقديم الطلبات ورفع المستندات ومتابعتها لحد صدور القرار" : (has(m.href.slice(2)) ? "تسجيل وتعديل وأرشفة " : "اطلاع على ") + m.label}</span></a>`).join("");
  }

  // ---------------------------------------------------------------- دليل العاملين
  let entityCache = null;
  async function workEntities() {
    if (entityCache) return entityCache;
    const { data, error } = await sb.from("v_work_entities").select("work_entity").limit(1000);
    if (error || !data) return [];
    return (entityCache = data.map((d) => d.work_entity).sort((a, b) => a.localeCompare(b, "ar")));
  }

  const PAGE = 50;
  async function pageEmployees(params) {
    document.title = "دليل العاملين — نظام عمليات الموارد البشرية";
    const q0 = params.get("q") || "", ent0 = params.get("entity") || "", st0 = params.get("status") || "", kind0 = params.get("kind") || "", pg = Math.max(0, +params.get("p") || 0);
    const main = shell("#/employees", `
      <div class="card">
        <div class="emp-head"><h2>دليل العاملين</h2>${has("hire_hr") || has("service_docs") ? `<a class="btn gold no-print" href="#/employee/new">+ إضافة موظف جديد</a>` : ""}</div>
        <form class="filters" id="f">
          <label>بحث<input id="q" value="${esc(q0)}" placeholder="الاسم أو جزء منه، الرقم القومي، أو الكود"></label>
          <label>جهة العمل<select id="ent"><option value="">الكل</option></select></label>
          <label>الحالة<select id="st">
            <option value="">الكل</option>
            <option ${st0 === "بالخدمة" ? "selected" : ""}>بالخدمة</option>
            <option ${st0 === "منتهية خدمته" ? "selected" : ""}>منتهية خدمته</option></select></label>
          <label>الفئة<select id="kd"><option value="">الكل</option><option value="adm" ${kind0 === "adm" ? "selected" : ""}>الإداريين</option></select></label>
          <button class="btn">بحث</button>
        </form>
        <div id="res"><div class="empty">جاري البحث…</div></div>
      </div>`);
    workEntities().then((list) => {
      const sel = $("#ent"); if (!sel) return;
      sel.insertAdjacentHTML("beforeend", list.map((v) => `<option ${v === ent0 ? "selected" : ""}>${esc(v)}</option>`).join(""));
    });
    $("#f").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = new URLSearchParams();
      const q = $("#q").value.trim(); if (q) u.set("q", q);
      if ($("#ent").value) u.set("entity", $("#ent").value);
      if ($("#st").value) u.set("status", $("#st").value);
      if ($("#kd").value) u.set("kind", $("#kd").value);
      location.hash = "#/employees" + (u.toString() ? "?" + u : "");
    });

    let qb = sb.from("employees").select("id,employee_code,full_name,national_id,job_title,current_post,job_level,work_entity,service_status", { count: "exact" })
      .eq("archived", false);
    if (kind0) qb = qb.eq("is_faculty", kind0 === "fac");
    const q = toEn(q0).trim();
    if (/^\d+$/.test(q)) qb = q.length >= 6 ? qb.like("national_id", `%${q}%`) : qb.or(`employee_code.eq.${q},id.eq.${q}`);
    else if (q) {
      const words = norm(q).split(" ").filter(Boolean);
      words.forEach((w) => { qb = qb.ilike("full_name_norm", `%${w.replace(/[%_,()]/g, "")}%`); });
    }
    if (ent0) qb = qb.eq("work_entity", ent0);
    if (st0) qb = qb.eq("service_status", st0);
    const { data, error, count } = await qb.order("full_name").range(pg * PAGE, pg * PAGE + PAGE - 1);
    if (!document.body.contains(main)) return;
    const res = $("#res");
    if (error) {
      res.innerHTML = `<div class="msg err">${/full_name_norm/.test(error.message) ? "البحث بالاسم يحتاج تشغيل ملف 03_search.sql في Supabase." : "تعذّر البحث: " + esc(error.message)}</div>`;
      return;
    }
    if (!data.length) { res.innerHTML = `<div class="empty">لا توجد نتائج.</div>`; return; }
    const pages = Math.ceil(count / PAGE);
    const link = (p) => { const u = new URLSearchParams(params); u.set("p", p); return "#/employees?" + u; };
    res.innerHTML = `
      <div class="table-wrap"><table>
        <thead><tr><th>الاسم</th><th>الرقم القومي</th><th>الوظيفة</th><th>المستوى</th><th>جهة العمل</th><th>الحالة</th></tr></thead>
        <tbody>${data.map((e) => `<tr class="click" data-id="${e.id}">
          <td><a href="#/employee/${e.id}">${esc(e.full_name)}</a></td><td class="num">${esc(e.national_id || "—")}</td>
          <td>${jobCell(e)}</td><td>${esc(e.job_level || "")}</td><td>${esc(e.work_entity || "")}</td>
          <td><span class="badge ${e.service_status === "بالخدمة" ? "ok" : "bad"}">${esc(e.service_status)}</span></td></tr>`).join("")}</tbody>
      </table></div>
      <div class="pager"><span class="hint">${count.toLocaleString("ar-EG")} موظف — صفحة ${(pg + 1).toLocaleString("ar-EG")} من ${pages.toLocaleString("ar-EG")}</span>
        <span>${pg > 0 ? `<a class="btn light" href="${link(pg - 1)}">السابق</a>` : ""} ${pg + 1 < pages ? `<a class="btn light" href="${link(pg + 1)}">التالي</a>` : ""}</span></div>`;
    res.querySelectorAll("tr.click").forEach((tr) => tr.addEventListener("click", (e) => { if (e.target.tagName !== "A") location.hash = "#/employee/" + tr.dataset.id; }));
  }

  // ---------------------------------------------------------------- ملف الموظف
  const EMP_FIELDS = [
    ["الرقم القومي", "national_id", "num"], ["كود الموظف", "employee_code"], ["الرقم الداخلي", "id"],
    ["تاريخ الميلاد", "birth_date", "date"], ["النوع", "gender"], ["محافظة الميلاد", "birth_governorate"], ["الديانة", "religion"], ["رقم الكارت الصحي", "health_card_no", "num"], ["الحالة الاجتماعية", "marital_status"],
    ["جهة الميلاد", "birth_place"], ["المحافظة / القسم", "governorate_section"], ["العنوان", "address"],
    ["التليفون", "phone", "num"], ["المحمول", "mobile", "num"],
    ["المؤهل", "qualification"], ["مستوى المؤهل", "education_level"], ["سنة المؤهل", "qualification_year"],
    ["تاريخ التعيين", "appointment_date", "date"], ["تاريخ التعيين الاعتباري (بعد ضم المدد)", "appointment_date_virtual", "date"], ["الوضع الحالي", "work_state"], ["الحالة الوظيفية", "employment_status"], ["نوع التعاقد", "contract_kind"], ["بداية التعاقد", "contract_start", "date"], ["نهاية التعاقد", "contract_end", "date"], ["نوع التعيين", "funding"],
    ["الكادر", "cadre"], ["المجموعة الوظيفية", "job_group"], ["المجموعة النوعية", "job_type_group"],
    ["المسمى الوظيفي", "job_title"], ["المستوى الوظيفي", "job_level"], ["تاريخ المستوى", "grade_date", "date"],
    ["جهة العمل", "work_entity"], ["الإدارة / القسم", "department"], ["الوحدة التنظيمية", "_unit"],
    ["الوظيفة القيادية / الإشرافية الحالية", "current_post"], ["جهتها", "current_post_place"], ["طريقة شغلها", "current_post_mode"], ["من", "current_post_start", "date"], ["حتى", "current_post_end", "date"],
    ["منصب مدير إدارة", "department_manager_position"], ["وظائف قيادية", "leadership_positions"],
    ["الرقم التأميني", "insurance_no", "num"], ["رقم الملف", "file_no"], ["ملاحظات", "notes"],
  ];
  const LEGACY_LABEL = { hire_text: "بيانات التعيين", grade_hist: "تاريخ الدرجات", superv_text: "الوظائف الإشرافية", courses_text: "الدورات",
    qual_text: "المؤهلات", penalties_text: "الجزاءات (نص قديم)", leaves_text: "الإجازات (نص قديم)", secondments_text: "الندب (نص قديم)",
    incentives_text: "الحوافز", eff_text: "تقارير الكفاية", seconded: "منتدب", loaned: "معار", special_leaves: "إجازات خاصة",
    appointment_date_year: "سنة التعيين", grade_date_year: "سنة المستوى", birth_date_year: "سنة الميلاد",
    loans_text: "الإعارات", contract_job: "الوظيفة في العقد", contract_note: "ملاحظة على العقد", pre_contract_title: "المسمى اللي كان مكتوب قبل التعاقد", pre_contract_level: "المستوى اللي كان مكتوب قبل التعاقد", pre_contract_type_group: "المجموعة النوعية اللي كانت مكتوبة", pre_contract_group: "المجموعة الوظيفية اللي كانت مكتوبة", pre_contract_grade_date: "تاريخ المستوى اللي كان مكتوب", pre_contract_appointment: "تاريخ التعيين اللي كان مكتوب", pre_contract_appointment_virtual: "تاريخ التعيين الاعتباري اللي كان مكتوب", contract_reward: "المكافأة الشهرية في العقد", time_license: "الترخيص بالعمل بعض الوقت", work_entity3: "جهة العمل الفعلية", grade_text: "الدرجة المالية كما بالملف",
    import_review_status: "حالة الاستيراد القديمة", source_excel_row: "رقم الصف في ملف المصدر", created_at: "تاريخ الإضافة القديم" };
  const ORG_LABEL = { sector: "القطاع", general_admin: "الإدارة العامة", sub_admin: "الإدارة الفرعية", section: "القسم", title: "المسمى", job: "الوظيفة", job_with_grade: "الوظيفة بالدرجة",
    grade_text: "الدرجة", level_text: "المستوى" };

  const SECTIONS = [
    { key: "leaves", title: "الإجازات", order: "start_date", cols: [["النوع", "leave_type"], ["الاتجاه", "direction"], ["الدولة / المكان", "destination_country"],
      ["من", "start_date", "date"], ["إلى", "end_date", "date"], ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["المرحلة", "stage"], ["ملاحظات", "notes"]] },
    { key: "secondments", title: "الندب", order: "start_date", cols: [["النوع", "secondment_type"], ["الاتجاه", "direction"], ["من جهة", "source_entity"],
      ["إلى جهة", "destination_entity"], ["من", "start_date", "date"], ["إلى", "end_date", "date"], ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["ملاحظات", "notes"]] },
    { key: "penalties", title: "الجزاءات", order: "decision_date", cols: [["الجزاء", "penalty_type"], ["أيام الخصم", "deduction_days"], ["السبب", "reason"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["المعتمد", "authority_signed_by"], ["الحالة", "status"], ["تاريخ المحو", "erasure_date", "date"]] },
    { key: "promotions", title: "الترقيات", order: "effective_date", cols: [["من", "from_level"], ["إلى", "to_level"], ["تاريخ السريان", "effective_date", "date"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["السلطة", "authority"]] },
    { key: "terminations", title: "إنهاء الخدمة", order: "termination_date", cols: [["السبب", "termination_type"], ["تاريخ الإنهاء", "termination_date", "date"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["السلطة", "authority"], ["ملاحظات", "notes"]] },
    { key: "topics", read: "correspondence", title: "الصادر والوارد الخاص بالموظف", order: "reg_date", link: (r) => `#/topic/${r.id}`, cols: [["النوع", "direction"], ["الرقم", "reg_no"], ["التاريخ", "reg_date", "date"],
      ["الموضوع", "subject"], ["الجهة", "party"], ["الحالة", "status", "tstat"], ["عند", "current_target"]] },
    { key: "posts", read: "leadership", title: "الوظائف القيادية والإشرافية", order: "end_date", cols: [["الوظيفة", "title"], ["الجهة", "place"], ["المستوى", "level"],
      ["طريقة الشغل", "mode"], ["من", "start_date", "date"], ["إلى", "end_date", "date"], ["ترك الوظيفة", "left_date", "date"], ["السبب", "left_reason"]] },
  ];

  function cell(v, kind) {
    if (v === null || v === undefined || v === "") return "";
    if (kind === "tstat") return stBadge(v);
    if (kind === "sdir") return `<span class="badge" style="background:${v === "إلى الجامعة" ? "#2e8b57" : v === "داخلي" ? "#7a5c00" : "#1f4e79"};color:#fff">${esc((SEC_DIR[v] || v).replace(/ \(.*$/, ""))}</span>`;
    if (kind === "date") return `<span class="num">${dmy(v)}</span>`;
    if (kind === "num") return `<span class="num">${esc(v)}</span>`;
    return esc(v);
  }

  async function pageEmployee(id) {
    document.title = "ملف موظف — نظام عمليات الموارد البشرية";
    const main = shell("#/employees", `<div class="card"><div class="empty">جاري تحميل ملف الموظف…</div></div>`);
    const { data: e, error } = await sb.from("employees").select("*, org_units(name)").eq("id", id).maybeSingle();
    if (!document.body.contains(main)) return;
    if (error || !e) { main.innerHTML = `<div class="card"><div class="msg err">لم يتم العثور على الموظف.</div><a class="btn light" href="#/employees">العودة لدليل العاملين</a></div>`; return; }
    document.title = e.full_name + " — ملف موظف";
    e._unit = e.org_units ? e.org_units.name : "";
    const legacy = e.legacy || {};
    const legacyRows = Object.entries(legacy).filter(([k, v]) => k !== "org" && v);
    const org = legacy.org || {};

    main.innerHTML = `
      <div class="card">
        <div class="emp-head">
          <div style="display:flex;gap:14px;align-items:center"><div id="empPh" style="width:86px;height:104px;border:2px solid #d0d7e2;border-radius:8px;background:#f3f5f8 center/cover no-repeat;flex:none;display:flex;align-items:center;justify-content:center;color:#98a2b3;font-size:12px">صورة</div>
           <div><h2>${esc(e.full_name)}</h2>
            <span class="badge ${e.service_status === "بالخدمة" ? "ok" : "bad"}">${esc(e.service_status)}</span>
            ${e.current_post ? `<span class="badge" style="background:#7a5c00;color:#fff">${esc(e.current_post)}</span>` : e.job_title ? `<span class="badge">${esc(e.job_title)}</span>` : ""}${e.job_level ? `<span class="badge">${esc(e.job_level)}</span>` : ""}
            ${e.work_entity ? `<span class="badge">${esc(e.work_entity)}</span>` : ""}
            ${e.current_post ? `<div style="margin-top:6px"><span class="hint">يشغل حاليًا: ${esc(curPostTxt(e))}${e.job_title ? ` — المسمى الوظيفي: ${esc(e.job_title)}` : ""}</span></div>` : ""}</div></div>
          <div class="no-print"><a class="btn light" href="#/employees">→ دليل العاملين</a> ${has("service_docs") && !hrAdm() ? `<a class="btn light" href="#/employee/${e.id}/edit">تعديل البيانات</a> ` : ""}${hrAdm() ? `<a class="btn light" href="#/employee/${e.id}/edit">تعديل البيانات</a> <a class="btn light" href="#/cards?e=${e.id}">كارنيه</a> ${e.service_status === "بالخدمة" ? `<button class="btn light" id="endSvc">إنهاء خدمة (بدون قرار)</button> ` : ""}` : ""}<a class="btn light" href="#/msgs?t=new&e=${e.id}">رسالة بخصوصه</a> ${can("admin") ? `<a class="btn light" href="#/wages?t=ledger&e=${e.id}">صحيفة المرتب</a> ` : ""}${can("leave_balance") ? `<a class="btn light" href="#/leavebal?e=${e.id}">رصيد الإجازات السابقة</a> ` : ""}${can("service_docs") ? `<a class="btn gold" href="#/docs?t=afada&e=${e.id}">إفادة</a> <a class="btn gold" href="#/docs?t=status&e=${e.id}">بيان حالة</a> ` : ""}<button class="btn" onclick="window.print()">طباعة الملف</button></div>
        </div>
      </div>
      <div class="card"><h3>البيانات الأساسية</h3><div class="grid">
        ${EMP_FIELDS.filter(([, k]) => e[k] !== null && e[k] !== undefined && e[k] !== "").map(([label, k, kind]) =>
          `<div class="field"><span class="k">${label}</span><span class="v">${cell(e[k], kind)}</span></div>`).join("")}
      </div>
      ${Object.keys(org).length || legacyRows.length ? `<details class="legacy" style="margin-top:12px"><summary>بيانات من الملف القديم (متفككة بالتواريخ والحركات)</summary><div class="grid" style="margin-top:8px">
        ${Object.entries(org).map(([k, v]) => `<div class="field"><span class="k">${ORG_LABEL[k] || esc(k)} (الهيكل)</span><span class="v">${esc(v)}</span></div>`).join("")}
        ${legacyRows.filter(([k]) => !LEG_EVENT_FIELDS.includes(k)).map(([k, v]) => `<div class="field"><span class="k">${LEGACY_LABEL[k] || esc(k)}</span><span class="v" style="white-space:pre-wrap;font-weight:400">${esc(typeof v === "object" ? JSON.stringify(v) : v)}</span></div>`).join("")}
      </div>
      ${legacyRows.filter(([k]) => LEG_EVENT_FIELDS.includes(k)).map(([k, v]) => { const evs = legacyEvents(k, v); if (!evs.length) return "";
        return `<div style="margin-top:10px"><b>${LEGACY_LABEL[k] || esc(k)}</b><ul class="legev" style="margin:4px 0 0;padding-inline-start:20px;line-height:1.9">${evs.map((x) =>
          `<li><b class="num">${x.date ? dmy(x.date) : x.year || "—"}</b> <span class="badge" style="background:${x.color};color:#fff">${esc(x.kind)}</span> ${esc(x.desc)}${x.end ? ` <span class="hint">حتى ${dmy(x.end)}</span>` : ""}${x.no ? ` <span class="hint">— قرار ${esc(x.no)}${x.decDate ? " في " + dmy(x.decDate) : ""}</span>` : ""}</li>`).join("")}</ul>
          <details class="hint" style="margin-top:2px"><summary>النص الأصلي</summary><div style="white-space:pre-wrap">${esc(v)}</div></details></div>`; }).join("")}
      </details>` : ""}
      </div>
      <div id="sections"></div>`;

    photoUrl(e.national_id).then((u) => { const ph = $("#empPh"); if (ph && u) { ph.style.backgroundImage = `url("${u}")`; ph.textContent = ""; } });
    const visible = SECTIONS.filter((s) => canRead[s.read || s.key]());
    const results = await Promise.all(visible.map((s) =>
      sb.from(s.key).select("*").eq("employee_id", id).eq("archived", false).order(s.order, { ascending: false, nullsFirst: false })));
    const decs = await sb.from("decision_employees").select("decision_id, decisions(id,category,title,decision_number,decision_date,file_path)").eq("employee_id", id);
    if (!document.body.contains(main)) return;
    let html = visible.map((s, i) => {
      const { data, error: err } = results[i];
      const rows = data || [];
      return `<div class="card"><h3 class="section-title">${s.title} <span class="count">${rows.length.toLocaleString("ar-EG")}</span></h3>
        ${err ? `<div class="msg err">تعذّر التحميل: ${esc(err.message)}</div>` : rows.length ? `<div class="table-wrap"><table>
          <thead><tr>${s.cols.map((c) => `<th>${c[0]}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((r) => `<tr${s.link ? ` class="click" onclick="location.hash='${s.link(r)}'"` : ""}>${s.cols.map(([, k, kind]) => `<td>${cell(r[k], kind)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
          : `<div class="empty">لا توجد سجلات.</div>`}</div>`;
    }).join("");
    const drows = (decs.data || []).filter((d) => d.decisions);
    html += `<div class="card"><h3 class="section-title">القرارات الممسوحة <span class="count">${drows.length.toLocaleString("ar-EG")}</span></h3>
      ${drows.length ? `<div class="table-wrap"><table><thead><tr><th>القرار</th><th>رقم</th><th>تاريخ</th><th>الفئة</th><th class="no-print"></th></tr></thead><tbody>
        ${drows.map((d) => `<tr><td>${esc(d.decisions.title || "")}</td><td>${esc(d.decisions.decision_number || "")}</td><td>${cell(d.decisions.decision_date, "date")}</td>
          <td>${ROLE_LABEL[d.decisions.category] || esc(d.decisions.category)}</td>
          <td class="no-print"><button class="btn light" data-file="${esc(d.decisions.file_path)}">فتح</button></td></tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">لا توجد قرارات مرفوعة لهذا الموظف بعد.</div>`}</div>`;
    html += timelineHtml(e, visible.map((s, i) => [s.key, (results[i] && results[i].data) || []]));
    $("#sections").innerHTML = html;
    const es = $("#endSvc"); if (es) es.onclick = async () => { if (await endService(e.id)) pageEmployee(id); };
    if (hrView()) sb.from("salary_entries").select("id,eff_date,mode,value,min_amount,supplement,kind").eq("employee_id", id).order("eff_date").order("id")
      .then(({ data }) => { const c = salCompute(data || []).cur, w = c && { value: c.nw, supplement: c.supp, eff_date: c.eff_date }, el = $("#sections"); if (el) el.insertAdjacentHTML("afterbegin", `<div class="card"><h3 class="section-title">الأجر</h3>${w ? `<div class="kpis"><div class="kpi" style="background:#1f4e79"><b>${money(w.value)}</b><span>الأجر الوظيفي الحالي (من ${dm(w.eff_date)})</span></div><div class="kpi" style="background:#2e8b57"><b>${money(w.supplement)}</b><span>المكمل</span></div></div>` : '<p class="hint">مفيش حركات مرتب مسجلة.</p>'}<a class="btn light no-print" href="#/wages?t=ledger&e=${id}">صحيفة تدرج المرتب كاملة</a></div>`); });

    $("#sections").querySelectorAll("button[data-file]").forEach((b) => b.addEventListener("click", async () => {
      const { data, error: err } = await sb.storage.from("decisions").createSignedUrl(b.dataset.file, 300);
      if (err) alertBox("تعذّر فتح الملف: " + err.message); else window.open(data.signedUrl, "_blank", "noopener");
    }));
  }

  // ---------- السجل الزمني الموحد: كل حركة للموظف من كل الشاشات مرتبة بالتاريخ (الملف الإلكتروني)
  function timelineHtml(e, sets) {
    const ev = [], add = (d, kind, txt, color) => { if (d) ev.push({ d, kind, txt, color }); };
    const dec = (r) => r.decision_number ? ` — قرار ${r.decision_number}${r.decision_date ? " في " + dm(r.decision_date) : ""}` : "";
    add(e.appointment_date, "تعيين", `تعيين${e.job_title ? " بوظيفة " + e.job_title : ""}`, "#1f4e79");
    sets.forEach(([k, rows]) => rows.forEach((r) => {
      if (k === "leaves") { add(r.start_date, "إجازة", `بداية ${r.leave_type || "إجازة"}${r.destination_country ? " — " + r.destination_country : ""}${r.end_date ? " حتى " + dm(r.end_date) : ""}${dec(r)}`, "#2e8b57"); add(r.return_date, "عودة", `عاد للعمل من ${r.leave_type || "الإجازة"}`, "#2e8b57"); }
      if (k === "secondments") { add(r.start_date, "ندب", `بداية ندب — ${(SEC_DIR[r.direction] || r.direction || "").replace(/ \(.*$/, "")} ${r.destination_entity || r.source_entity || ""}${r.end_date ? " حتى " + dm(r.end_date) : ""}${dec(r)}`, "#16a085"); add(r.return_date, "عودة", "عاد للعمل من الندب", "#16a085"); }
      if (k === "penalties") { add(r.penalty_date || r.decision_date, "جزاء", `${r.penalty_type || "جزاء"}${r.deduction_days ? " " + r.deduction_days + " يوم" : ""}${r.reason ? " — " + r.reason : ""}${dec(r)}`, "#b42318"); add(r.erasure_date, "محو جزاء", `محو / سحب جزاء ${r.penalty_type || ""}`, "#b42318"); }
      if (k === "promotions") add(r.effective_date, "ترقية", `ترقية${r.from_level ? " من " + r.from_level : ""} إلى ${r.to_level || ""}${dec(r)}`, "#6d28d9");
      if (k === "terminations") { add(r.termination_date, "إنهاء خدمة", `${r.termination_type || "إنهاء خدمة"}${dec(r)}`, "#475467"); add(r.reinstated_date, "عودة للخدمة", "عودة للخدمة", "#475467"); }
      if (k === "topics") add(r.reg_date || String(r.created_at || "").slice(0, 10), r.direction === "صادر" ? "صادر" : "وارد", `${r.direction || ""} ${r.reg_no ? "رقم " + r.reg_no : ""} — ${r.subject || ""}${r.status ? " (" + r.status + ")" : ""}`, "#0e7490");
      if (k === "posts") { add(r.start_date || r.dec_date, "وظيفة قيادية", `${r.mode || "شغل"} ${r.title || ""}${r.place ? " — " + r.place : ""}${r.end_date ? " حتى " + dm(r.end_date) : ""}`, "#7a5c00"); add(r.left_date, "ترك وظيفة", `ترك ${r.title || "الوظيفة"}${r.left_reason ? " — " + r.left_reason : ""}`, "#7a5c00"); }
    }));
    const haveNos = new Set(sets.flatMap(([, rows]) => rows.map((r) => toEn(String(r.decision_number || "")).replace(/\D/g, ""))).filter(Boolean));
    legacyAll(e, haveNos).forEach((x) => { const d = x.date || (x.year ? x.year + "-00" : ""); if (d) ev.push({ d, kind: x.kind, txt: `${x.desc}${x.end ? " حتى " + dm(x.end) : ""}${x.no ? " — قرار " + x.no + (x.decDate ? " في " + dm(x.decDate) : "") : ""} (من الملف القديم)`, color: x.color }); });
    if (!ev.length) return "";
    ev.sort((a, b) => String(b.d).localeCompare(String(a.d)));
    return `<div class="card"><details><summary><h3 class="section-title" style="display:inline">السجل الزمني الموحد (كل الحركات بالترتيب) <span class="count">${ev.length.toLocaleString("ar-EG")}</span></h3></summary>
      <div class="table-wrap" style="margin-top:8px"><table><thead><tr><th>التاريخ</th><th>الحركة</th><th>التفاصيل</th></tr></thead><tbody>
      ${ev.map((x) => `<tr><td class="num" style="white-space:nowrap">${/-00$/.test(x.d) ? x.d.slice(0, 4) : dmy(x.d)}</td><td><span class="badge" style="background:${x.color};color:#fff">${esc(x.kind)}</span></td><td>${esc(x.txt)}</td></tr>`).join("")}</tbody></table></div></details></div>`;
  }

  // صورة الموظف من مخزن الصور (photos/<الرقم القومي>.jpg) — لو مش موجودة أو مفيش صلاحية بترجع فاضي
  const PHOTO_CACHE = {};
  async function photoUrl(nid) {
    if (!nid || !/^\d{14}$/.test(nid)) return "";
    if (PHOTO_CACHE[nid] !== undefined) return PHOTO_CACHE[nid];
    try { const { data, error } = await sb.storage.from("photos").createSignedUrl(`${nid}.jpg`, 3600); PHOTO_CACHE[nid] = !error && data && data.signedUrl ? data.signedUrl : ""; }
    catch (e) { PHOTO_CACHE[nid] = ""; }
    return PHOTO_CACHE[nid];
  }
  // اللي شاغل وظيفة قيادية/إشرافية: الوظيفة دي هي اللي بتظهر بدل المسمى الوظيفي (في الشاشات والكارنيه)
  const JOB = (e) => (e && (e.current_post || e.job_title)) || "";
  const jobCell = (e) => e.current_post ? `<b style="color:#7a5c00">${esc(e.current_post)}</b>${e.job_title ? `<br><span class="hint">المسمى: ${esc(e.job_title)}</span>` : ""}` : esc(e.job_title || "");
  const curPostTxt = (e) => e.current_post ? `${e.current_post}${e.current_post_place && !norm(e.current_post).includes(norm(e.current_post_place)) ? " — " + e.current_post_place : ""}${e.current_post_mode ? ` (${e.current_post_mode})` : ""}${e.current_post_end ? " حتى " + dm(e.current_post_end) : ""}` : "";

  function alertBox(text) {
    const m = $("#main"); if (m) m.insertAdjacentHTML("afterbegin", `<div class="msg err">${esc(text)}</div>`);
  }

  // ---------------------------------------------------------------- كلمة المرور
  function pagePassword() {
    document.title = "تغيير كلمة المرور";
    shell("#/password", `<div class="card" style="max-width:480px">
      <h2>تغيير كلمة المرور</h2>${state.profile && state.profile.must_change_pw ? `<div class="msg err">لازم تغيّر كلمة المرور قبل ما تكمل استخدام النظام.</div>` : ""}<div id="pmsg"></div>
      <form id="pf">
        <label>كلمة المرور الجديدة<input id="p1" type="password" autocomplete="new-password" minlength="8" required></label>
        <label>تأكيد كلمة المرور<input id="p2" type="password" autocomplete="new-password" minlength="8" required></label>
        <p class="hint">8 أحرف على الأقل. لا تستخدم رقمك القومي أو تاريخ ميلادك.</p>
        <button class="btn" id="pbtn">حفظ</button>
      </form></div>`);
    $("#pf").addEventListener("submit", async (e) => {
      e.preventDefault();
      const p1 = $("#p1").value, p2 = $("#p2").value, msg = $("#pmsg");
      if (p1 !== p2) { msg.innerHTML = `<div class="msg err">كلمتا المرور غير متطابقتين.</div>`; return; }
      if (p1.length < 8) { msg.innerHTML = `<div class="msg err">كلمة المرور قصيرة.</div>`; return; }
      if (state.profile && p1.includes(state.profile.national_id)) { msg.innerHTML = `<div class="msg err">لا تستخدم الرقم القومي في كلمة المرور.</div>`; return; }
      $("#pbtn").disabled = true;
      const { error } = await sb.auth.updateUser({ password: p1 });
      $("#pbtn").disabled = false;
      msg.innerHTML = error ? `<div class="msg err">تعذّر الحفظ: ${esc(error.message)}</div>` : `<div class="msg ok">تم تغيير كلمة المرور.</div>`;
      if (!error) {
        $("#pf").reset();
        if (state.profile && state.profile.must_change_pw) {
          const x = await sb.rpc("pw_changed");
          if (x.error) { msg.innerHTML = `<div class="msg err">اتغيّرت كلمة المرور لكن تعذّر تسجيل ده: ${esc(x.error.message)}</div>`; return; }
          state.profile.must_change_pw = false; setTimeout(() => { location.hash = "#/home"; route(); }, 700);
        }
      }
    });
  }


  // ---------------------------------------------------------------- إدارة النظام
  // دالة admin-users على السيرفر بتعرف الأدوار القديمة بس؛ الأدوار الجديدة (زي رصيد الإجازات السابقة) بتتحفظ بعدها بـ admin_set_roles
  const EDGE_ROLES = ["admin", "leaves", "terminations", "penalties", "promotions", "secondments", "viewer", "correspondence", "service_docs", "leadership", "academic"];
  function edgeRoles(body) {
    if (!Array.isArray(body.roles)) return body;
    const r = body.roles.filter((x) => EDGE_ROLES.includes(x)), b = Object.assign({}, body);
    if (r.length) b.roles = r; else if (body.action === "create") b.roles = ["viewer"]; else delete b.roles;
    return b;
  }
  async function callAdmin(body) {
    body = edgeRoles(body);
    const { data, error } = await sb.functions.invoke("admin-users", { body });
    if (!error) return { ok: true, data };
    let msg = error.message;
    try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (e) {}
    if (/Failed to send|not found|404/i.test(msg)) msg = "دالة admin-users غير منشورة على Supabase بعد.";
    return { ok: false, msg };
  }
  const ROLE_GROUPS = [["مديرو الأنظمة (كل مدير بيشوف إدارته بس)", ["admin", "admin_hr", "admin_fac", "admin_docs"]],
    ["الموارد البشرية: الإجراءات (كل دور = شاشة واحدة)", ["leaves", "secondments", "penalties", "promotions", "terminations", "hire_hr", "leave_balance", "leadership", "correspondence"]],
    ["الموارد البشرية: التقارير والمتابعة (كل دور = شاشة واحدة)", ["hr_stats", "hr_dq", "hr_monthly", "hr_cards", "hr_scans", "viewer", "entity"]],
    ["هيئة التدريس: صلاحيات عامة", ["faculty", "faculty_view", "hire_fac", "academic", "fac_correspondence"]],
    ["هيئة التدريس: الشاشات (كل دور = شاشة واحدة)", ["fac_leaves", "fac_balance", "fac_penalties", "fac_promotions", "fac_terminations", "fac_vac", "fac_req", "fac_stats", "fac_dq", "fac_monthly", "fac_cards", "fac_scans"]],
    ["وثائق الخدمة", ["service_docs"]]];
  const roleBoxes = (name, sel = []) => ROLE_GROUPS.map(([g, ks]) => `<div style="margin:6px 0"><span style="font-size:12px;color:#667085">${g}:</span><br>${ks.map((k) =>
    `<label style="display:inline-flex;gap:4px;align-items:center;margin:0 0 0 14px;font-weight:400"><input type="checkbox" name="${name}" value="${k}" ${sel.includes(k) ? "checked" : ""} style="width:auto;margin:0">${ROLE_LABEL[k]}</label>`).join("")}</div>`).join("");
  // لما تعلّم «مدير نظام …» بتتعلّم أدوار إدارته لوحدها
  const bindBundles = (root) => root.querySelectorAll("input[type=checkbox]").forEach((c) => { if (!MGR_BUNDLE[c.value]) return; c.addEventListener("change", () => {
    root.querySelectorAll(`input[name="${c.name}"]`).forEach((o) => { if (MGR_BUNDLE[c.value].includes(o.value)) o.checked = c.checked; }); }); });
  const roleBadges = (rs) => rs.filter((r) => !rs.some((m) => MGR_BUNDLE[m] && MGR_BUNDLE[m].includes(r) && rs.includes(m))).map((r) => `<span class="badge">${ROLE_LABEL[r] || esc(r)}</span>`).join("");

  const checked = (root, name) => [...root.querySelectorAll(`input[name="${name}"]:checked`)].map((i) => i.value);
  const adminTabs = (on) => `<div class="no-print" style="margin-bottom:14px">
    <a class="btn ${on === "users" ? "" : "light"}" href="#/admin">الحسابات والصلاحيات</a>
    <a class="btn ${on === "audit" ? "" : "light"}" href="#/admin/audit">سجل التدقيق</a>
    <a class="btn ${on === "logins" ? "" : "light"}" href="#/admin/logins">سجل الدخول</a>
    <a class="btn ${on === "titles" ? "" : "light"}" href="#/admin/titles">المسميات الوظيفية</a>
    <a class="btn ${on === "access" ? "" : "light"}" href="#/admin/access">مين يشوف إيه</a>
    <a class="btn ${on === "security" ? "" : "light"}" href="#/admin/security">الأمان</a>
    <a class="btn ${on === "stamps" ? "" : "light"}" href="#/admin/stamps">المستندات الموثّقة</a>
    <a class="btn light" href="#/req?t=settings">إعدادات الطلبات</a></div>`;

  async function pageAdminUsers() {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    document.title = "الحسابات والصلاحيات — إدارة النظام";
    const main = shell("#/admin", `${adminTabs("users")}
      <div class="card" id="usageBox"><h2>المساحة المستخدمة على السيرفر (الباقة المجانية)</h2><div class="empty">جاري الحساب…</div></div>
      <div class="card" id="bkBox"><h2>النسخ الاحتياطي</h2><div class="empty">جاري التحميل…</div></div>
      <div class="card"><h2>إنشاء حساب جديد</h2><div id="cmsg"></div>
        <form id="cf" class="filters" style="grid-template-columns:1fr 1.4fr 1fr">
          <label>الرقم القومي<input id="cnid" class="ltr" inputmode="numeric" maxlength="14" required></label>
          <label>الاسم الظاهر<input id="cname" required placeholder="يُملأ تلقائيًا من بيانات العاملين"></label>
          <label>كلمة المرور الأولى<input id="cpw" type="text" minlength="8" required autocomplete="off"></label>
          <div style="grid-column:1/-1"><b style="font-size:14px">الأدوار:</b> ${roleBoxes("crole")}</div>
          <div style="grid-column:1/-1"><button class="btn" id="cbtn">إنشاء الحساب</button>
            <span class="hint">يسلّم المدير الرقم القومي وكلمة المرور للمستخدم، ويغيّرها المستخدم من «كلمة المرور» بعد أول دخول.</span></div>
        </form></div>
      <div class="card"><h2>الحسابات</h2><div id="ulist"><div class="empty">جاري التحميل…</div></div></div>`);
    bindBundles($("#cf"));
    const nidIn = $("#cnid");
    nidIn.addEventListener("input", async () => {
      nidIn.value = toEn(nidIn.value).replace(/\D/g, "").slice(0, 14);
      if (nidIn.value.length === 14 && !$("#cname").value) {
        const { data } = await sb.from("employees").select("full_name").eq("national_id", nidIn.value).limit(1);
        if (data && data[0]) $("#cname").value = data[0].full_name;
      }
    });
    $("#cf").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!checked($("#cf"), "crole").length) return alertBox("اختر دورًا واحدًا على الأقل.");
      const btn = $("#cbtn"); btn.disabled = true;
      const fullRoles = expandRoles(checked($("#cf"), "crole"));
      const r = await callAdmin({ action: "create", national_id: nidIn.value, display_name: $("#cname").value, password: $("#cpw").value, roles: fullRoles });
      btn.disabled = false;
      $("#cmsg").innerHTML = r.ok ? `<div class="msg ok">تم إنشاء الحساب.</div>` : `<div class="msg err">${esc(r.msg)}</div>`;
      if (r.ok) { const x = await sb.rpc("admin_set_roles", { p_nid: nidIn.value, p_roles: fullRoles }); sb.rpc("admin_force_pw", { p_nid: nidIn.value }).then(() => {}, () => {}); if (x.error) { $("#cmsg").innerHTML = `<div class="msg err">اتعمل الحساب لكن تثبيت الأدوار فشل: ${esc(x.error.message)} — شغّل 105_departments.sql وعدّل الأدوار من «تعديل».</div>`; } $("#cf").reset(); loadUsers(); }
    });
    async function loadUsers() {
      const { data, error } = await sb.from("profiles").select("national_id,display_name,roles,active,created_at").order("display_name");
      const box = $("#ulist"); if (!box) return;
      if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
      box.innerHTML = `<div class="table-wrap"><table><thead><tr><th>الاسم</th><th>الرقم القومي</th><th>الأدوار</th><th>الحالة</th><th class="no-print"></th></tr></thead><tbody>
        ${data.map((u) => `<tr data-nid="${esc(u.national_id)}"><td>${esc(u.display_name)}</td><td class="num">${esc(u.national_id)}</td>
          <td>${roleBadges(u.roles)}</td>
          <td><span class="badge ${u.active ? "ok" : "bad"}">${u.active ? "نشط" : "موقوف"}</span></td>
          <td class="no-print"><button class="btn light" data-edit>تعديل</button></td></tr>
          <tr class="edit-row" style="display:none"><td colspan="5" style="background:#fbf8ee">
            <div style="margin-bottom:8px"><b style="font-size:14px">الأدوار:</b> ${roleBoxes("er_" + esc(u.national_id), u.roles)}</div>
            <div class="filters" style="grid-template-columns:1.4fr 1fr auto auto">
              <label>الاسم الظاهر<input data-name value="${esc(u.display_name)}"></label>
              <label>كلمة مرور جديدة (اختياري)<input data-pw type="text" minlength="8" autocomplete="off"></label>
              <button class="btn" data-save>حفظ</button>
              <button class="btn ${u.active ? "light" : "gold"}" data-toggle>${u.active ? "إيقاف الحساب" : "تفعيل الحساب"}</button>
            </div><div data-msg></div></td></tr>`).join("")}</tbody></table></div>`;
      box.querySelectorAll("tr.edit-row").forEach(bindBundles);
      box.querySelectorAll("button[data-edit]").forEach((b) => b.addEventListener("click", () => {
        const er = b.closest("tr").nextElementSibling; er.style.display = er.style.display === "none" ? "" : "none";
      }));
      box.querySelectorAll("tr.edit-row").forEach((er) => {
        const nid = er.previousElementSibling.dataset.nid, msg = er.querySelector("[data-msg]");
        const show = (r, okText) => { msg.innerHTML = r.ok ? `<div class="msg ok">${okText}</div>` : `<div class="msg err">${esc(r.msg)}</div>`; };
        er.querySelector("[data-save]").addEventListener("click", async (ev) => {
          ev.target.disabled = true;
          if (!checked(er, "er_" + nid).length) return alertBox("اختر دورًا واحدًا على الأقل.");
          const fullRoles = expandRoles(checked(er, "er_" + nid));
          let r = await callAdmin({ action: "update", national_id: nid, roles: fullRoles, display_name: er.querySelector("[data-name]").value });
          if (r.ok) { const x = await sb.rpc("admin_set_roles", { p_nid: nid, p_roles: fullRoles }); if (x.error && !/function|schema cache/i.test(x.error.message)) r = { ok: false, msg: x.error.message }; }
          const pw = er.querySelector("[data-pw]").value;
          if (r.ok && pw) { r = await callAdmin({ action: "reset_password", national_id: nid, password: pw }); if (r.ok) sb.rpc("admin_force_pw", { p_nid: nid }).then(() => {}, () => {}); }
          ev.target.disabled = false; show(r, pw ? "تم الحفظ وتغيير كلمة المرور." : "تم الحفظ.");
          if (r.ok) setTimeout(loadUsers, 900);
        });
        er.querySelector("[data-toggle]").addEventListener("click", async (ev) => {
          const activate = ev.target.textContent.includes("تفعيل");
          if (!activate && !confirm("إيقاف هذا الحساب؟ لن يستطيع صاحبه الدخول.")) return;
          const r = await callAdmin({ action: "update", national_id: nid, active: activate });
          show(r, activate ? "تم التفعيل." : "تم الإيقاف."); if (r.ok) setTimeout(loadUsers, 900);
        });
      });
    }
    loadUsers();
    loadUsage();
    loadBackup();
  }
  // النسخ الاحتياطي: تلقائي يوميًا من GitHub (مشفّر) + زرار نسخة فورية على جهازك
  const BK_TABLES = ["employees", "leaves", "secondments", "penalties", "promotions", "terminations", "incentives", "posts", "academic_posts", "salary_entries", "payroll_wages",
    "leave_balance_forms", "topics", "topic_actions", "decisions", "decision_employees", "budget_rows", "app_settings", "requests", "req_files", "msg_threads", "msg_posts",
    "profiles", "job_titles", "post_terms", "service_docs_log", "doc_verifications", "fac_people", "fac_leaves", "fac_vacancies", "fac_dept_map", "fac_leave_balance", "fac_req_types", "fac_requests", "fac_req_files", "fac_req_events",
    "fac_wages", "fac_wage_pending", "fac_penalties", "fac_terminations", "fac_promotions", "fac_scans"];
  async function loadBackup() {
    const box = $("#bkBox"); if (!box) return;
    const { data, error } = await sb.from("backup_log").select("*").order("at", { ascending: false }).limit(5);
    const last = !error && data && data[0], days = last ? Math.floor((Date.now() - Date.parse(last.at)) / 864e5) : null;
    box.innerHTML = `<h2>النسخ الاحتياطي</h2>
      ${error ? `<div class="msg err">محتاجة تحديث قاعدة البيانات (الإصدار 36): شغّل update_all.py.</div>` : last
        ? `<div class="msg ${days > 2 ? "err" : "ok"}">آخر نسخة: <b>${new Date(last.at).toLocaleString("ar-EG")}</b> (${esc(last.kind || "")}${last.employees ? ` — ${last.employees} موظف` : ""})${days > 2 ? ` — بقالها ${days} يوم! اتأكد إن النسخ التلقائي على GitHub شغال.` : ""}</div>`
        : `<div class="msg err">مفيش ولا نسخة احتياطية متسجلة لحد دلوقتي. فعّل النسخ التلقائي (ملف backup.yml على GitHub) أو اعمل نسخة على جهازك من الزرار.</div>`}
      ${data && data.length > 1 ? `<p class="hint">النسخ اللي قبلها: ${data.slice(1).map((x) => `${new Date(x.at).toLocaleDateString("ar-EG")} (${esc(x.kind || "")})`).join(" — ")}</p>` : ""}
      <button class="btn gold" id="bkNow">نسخة احتياطية على جهازي الآن</button>
      <p class="hint">النسخة دي للجداول بس. الصور والقرارات الممسوحة (الملفات) مش داخلة فيها؛ النسخ التلقائي اليومي على GitHub بياخد كل الجداول كمان.</p>
      <p class="hint">النسخة الفورية بتنزل ملف واحد (hr-backup-التاريخ.json.gz) فيه كل جداول السيستم. فيه بيانات شخصية: احفظه على جهازك أو فلاشة، <b>ومترفعوش على GitHub</b>. النسخة التلقائية بتتعمل كل يوم الفجر وبتبقى مشفّرة بكلمة سر.</p>`;
    $("#bkNow").onclick = async () => {
      const b = $("#bkNow"), out = { made_at: new Date().toISOString(), by: state.profile.display_name, tables: {} }; let n = 0;
      for (const t of BK_TABLES) { b.textContent = `جاري نسخ ${TABLE_LABEL[t] || t}…`; try { out.tables[t] = await fetchAll(t, "*", null); n++; } catch (e) { const r = await sb.from(t).select("*").limit(100000); if (r.error) out.tables[t] = { error: r.error.message }; else { out.tables[t] = r.data; n++; } } }
      b.textContent = "جاري الضغط…";
      const blob = new Blob([JSON.stringify(out)], { type: "application/json" });
      const gz = window.CompressionStream ? await new Response(blob.stream().pipeThrough(new CompressionStream("gzip"))).blob() : blob;
      const a = document.createElement("a"); a.href = URL.createObjectURL(gz); a.download = `hr-backup-${today()}.json${window.CompressionStream ? ".gz" : ""}`; document.body.appendChild(a); a.click(); a.remove();
      await sb.from("backup_log").insert({ kind: "يدوي على الجهاز", tables: n, employees: (out.tables.employees || []).length || null });
      b.textContent = "نسخة احتياطية على جهازي الآن"; loadBackup();
    };
  }
  // حدود الباقة المجانية لـ Supabase: قاعدة البيانات 500 ميجا، والملفات (الصور والقرارات) 1 جيجا
  const FREE_DB = 500 * 1024 * 1024, FREE_FILES = 1024 * 1024 * 1024;
  const mb = (b) => (b / 1048576).toLocaleString("ar-EG", { maximumFractionDigits: 1 }) + " ميجا";
  const BUCKET_LABEL = { photos: "صور العاملين", decisions: "القرارات الممسوحة", requests: "مستندات الطلبات", topics: "مرفقات الصادر والوارد" };
  async function loadUsage() {
    const box = $("#usageBox"); if (!box) return;
    const { data, error } = await sb.rpc("usage_info");
    if (error) { box.innerHTML = `<h2>المساحة المستخدمة على السيرفر</h2><div class="msg err">${/function|schema cache/i.test(error.message) ? "محتاجة تحديث قاعدة البيانات (الإصدار 34): شغّل update_all.py." : esc(error.message)}</div>`; return; }
    const files = data.files || [], fb = files.reduce((a, x) => a + (+x.bytes || 0), 0), db = +data.db_bytes || 0;
    const bar = (used, max, label) => { const pc = Math.min(100, Math.round(used / max * 100)), col = pc >= 85 ? "#b42318" : pc >= 60 ? "#b54708" : "#067647";
      return `<div style="margin:10px 0"><b>${label}:</b> ${mb(used)} من ${mb(max)} — <b style="color:${col}">${pc.toLocaleString("ar-EG")}%</b> (فاضل ${mb(Math.max(0, max - used))})
        <div style="background:#e9edf2;border-radius:6px;height:14px;margin-top:4px"><div style="width:${pc}%;background:${col};height:14px;border-radius:6px"></div></div></div>`; };
    box.innerHTML = `<h2>المساحة المستخدمة على السيرفر (الباقة المجانية)</h2>
      ${bar(db, FREE_DB, "قاعدة البيانات")}${bar(fb, FREE_FILES, "الملفات (صور وقرارات ومستندات)")}
      <div class="grid" style="margin-top:8px">${files.map((x) => `<div class="field"><span class="k">${esc(BUCKET_LABEL[x.bucket] || x.bucket)}</span><span class="v">${mb(+x.bytes || 0)} — ${(+x.files || 0).toLocaleString("ar-EG")} ملف</span></div>`).join("")}</div>
      <details style="margin-top:8px"><summary>أكبر الجداول في قاعدة البيانات</summary><div class="grid" style="margin-top:6px">${(data.tables || []).map((t) => `<div class="field"><span class="k">${esc(TABLE_LABEL[t.table] || t.table)}</span><span class="v">${mb(+t.bytes || 0)}</span></div>`).join("")}</div></details>
      <p class="hint">لو أي واحدة عدّت 85% لازم نتصرف قبل ما توصل للحد (قاعدة البيانات بتقف عن الحفظ لو اتملت). البطء غالبًا من إن السيرفر المجاني معالجه مشترك وصغير، مش من المساحة. وكمان حد السحب الشهري (Egress) 5 جيجا: الصور والقرارات بتتحسب منه كل ما حد يفتحها.</p>`;
  }

  const TABLE_LABEL = { employees: "العاملون", leaves: "الإجازات", secondments: "الندب", penalties: "الجزاءات", terminations: "إنهاء الخدمة",
    promotions: "الترقيات", decisions: "القرارات", decision_employees: "ربط القرارات", profiles: "الحسابات", accounts: "الحسابات",
    lookups: "القوائم", org_units: "الهيكل", migration: "ترحيل البيانات" };
  const FIELD_AR = Object.assign({}, ...EMP_FIELDS.map(([l, k]) => ({ [k]: l })), ...SECTIONS.flatMap((x) => x.cols.map(([l, k]) => ({ [k]: l }))),
    { archived: "مؤرشف", service_status: "حالة الخدمة", roles: "الأدوار", active: "نشط", display_name: "الاسم الظاهر", full_name: "الاسم", unit_id: "الوحدة" });
  function auditChange(r) {
    const skip = new Set(["updated_at", "updated_by", "created_at", "created_by", "full_name_norm"]);
    if (r.action === "تعديل" && r.old_data && r.new_data) {
      return Object.keys(r.new_data).filter((k) => !skip.has(k) && JSON.stringify(r.new_data[k]) !== JSON.stringify(r.old_data[k]))
        .map((k) => `${esc(FIELD_AR[k] || k)}: ${esc(r.old_data[k] ?? "—")} ← ${esc(typeof r.new_data[k] === "object" ? JSON.stringify(r.new_data[k]) : r.new_data[k] ?? "—")}`).join("<br>") || "—";
    }
    const d = r.new_data || r.old_data || {};
    if (r.table_name === "accounts" || r.table_name === "migration") return esc(Object.entries(d).map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`).join("، "));
    return esc(d.full_name || d.leave_type || d.penalty_type || d.termination_type || d.to_level || d.secondment_type || d.display_name || "");
  }
  async function pageAdminAudit(params) {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    document.title = "سجل التدقيق — إدارة النظام";
    const t0 = params.get("t") || "", pg = Math.max(0, +params.get("p") || 0), PER = 100;
    const main = shell("#/admin", `${adminTabs("audit")}<div class="card"><h2>سجل التدقيق</h2>
      <form id="af" class="filters" style="grid-template-columns:1fr auto"><label>الجدول<select id="at"><option value="">الكل</option>
        ${Object.entries(TABLE_LABEL).map(([k, v]) => `<option value="${k}" ${k === t0 ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <button class="btn">عرض</button></form><div id="alist"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#af").addEventListener("submit", (e) => { e.preventDefault(); location.hash = "#/admin/audit" + ($("#at").value ? "?t=" + $("#at").value : ""); });
    let q = sb.from("audit_log").select("at,user_name,table_name,record_id,action,old_data,new_data", { count: "exact" });
    if (t0) q = q.eq("table_name", t0);
    const { data, error, count } = await q.order("at", { ascending: false }).range(pg * PER, pg * PER + PER - 1);
    if (!document.body.contains(main)) return;
    const box = $("#alist");
    if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    if (!data.length) { box.innerHTML = `<div class="empty">لا توجد سجلات.</div>`; return; }
    const link = (p) => "#/admin/audit?" + new URLSearchParams(Object.assign(t0 ? { t: t0 } : {}, { p }));
    box.innerHTML = `<div class="table-wrap"><table><thead><tr><th>الوقت</th><th>المستخدم</th><th>الجدول</th><th>السجل</th><th>العملية</th><th>التفاصيل</th></tr></thead><tbody>
      ${data.map((r) => `<tr><td class="num">${esc(new Date(r.at).toLocaleString("ar-EG"))}</td><td>${esc(r.user_name || "—")}</td>
        <td>${TABLE_LABEL[r.table_name] || esc(r.table_name)}</td><td class="num">${r.table_name === "employees" ? `<a href="#/employee/${esc(r.record_id)}">${esc(r.record_id)}</a>` : esc(r.record_id || "")}</td>
        <td>${esc(r.action)}</td><td style="font-size:13px">${auditChange(r)}</td></tr>`).join("")}</tbody></table></div>
      <div class="pager"><span class="hint">${count.toLocaleString("ar-EG")} سجل</span>
        <span>${pg > 0 ? `<a class="btn light" href="${link(pg - 1)}">الأحدث</a>` : ""} ${(pg + 1) * PER < count ? `<a class="btn light" href="${link(pg + 1)}">الأقدم</a>` : ""}</span></div>`;
  }


  // ---------------------------------------------------------------- شاشات الأدوار (تسجيل وتعديل وأرشفة)
  const LEAVE_TYPES = ["تحسين الدخل", "إعارة", "مرافقة الزوج أو الزوجة", "رعاية الطفل", "رعاية أسرة", "إجازة خاصة لظروف خاصة", "ترخيص بالعمل بعض الوقت", "إجازة جزء من الوقت", "إجازة خاصة بدون مرتب"];
  const EGYPT_RX = /(مصر|القاهرة|الجيزة|اكتوبر|أكتوبر|المنوفية|الشرقية|الزقازيق|الإسكندرية|الاسكندرية|القليوبية|الدقهلية|الغربية|البحيرة|كفر الشيخ|دمياط|بورسعيد|الإسماعيلية|الاسماعيلية|السويس|الفيوم|بني سويف|المنيا|أسيوط|اسيوط|سوهاج|قنا|الأقصر|الاقصر|أسوان|اسوان|مطروح|سيناء|حلوان)/;
  // اتجاه الندب: القيمة المتسجلة زي ما هي، والظاهر للمستخدم واضح
  const SEC_DIR = { "من الجامعة إلى جهة أخرى": "من الداخل للخارج (منتدب من الجامعة لجهة أخرى)", "إلى الجامعة": "من الخارج للداخل (منتدب من جهة أخرى للجامعة)", "داخلي": "داخلي (بين جهات الجامعة)" };
  const SEC_DIR_TABS = [["", "الكل"], ["out", "من الداخل للخارج"], ["in", "من الخارج للداخل"], ["inner", "داخلي بين جهات الجامعة"], ["none", "اتجاه مش متسجل"]];
  const SEC_DIR_VAL = { out: "من الجامعة إلى جهة أخرى", in: "إلى الجامعة", inner: "داخلي" };
  const ROLE_SCREENS = {
    leaves: { title: "الإجازات", single: "إجازة", period: true, order: "start_date",
      fields: [["leave_type", "نوع الإجازة", "list", LEAVE_TYPES, true], ["destination_country", "الدولة / المكان", "text"], ["destination_entity", "الجهة (المعار إليها / جهة العمل)", "text"],
        ["direction", "الاتجاه", "select", ["", "بالداخل", "بالخارج", "غير محدد"]], ["start_date", "من", "date"], ["end_date", "إلى", "date"],
        ["duration_text", "المدة", "text"], ["decision_number", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"],
        ["authority", "السلطة المختصة", "text"], ["stage", "المرحلة", "list", ["مسجل", "معتمد", "تم التجديد", "منتهٍ", "عاد للعمل"]],
        ["return_date", "تاريخ العودة للعمل", "date"], ["return_decision", "رقم قرار العودة", "text"], ["notes", "ملاحظات", "textarea"]],
      cols: [["leave_type", "النوع"], ["direction", "الاتجاه"], ["destination_country", "الدولة"], ["start_date", "من", "date"], ["end_date", "إلى", "date"], ["decision_number", "رقم القرار"], ["_state", "الحالة", "pstate"]] },
    secondments: { title: "الندب", single: "ندب", period: true, order: "start_date",
      fields: [["secondment_type", "النوع", "select", ["ندب"], true], ["direction", "الاتجاه", "select", ["", "من الجامعة إلى جهة أخرى", "إلى الجامعة", "داخلي"]],
        ["source_entity", "من جهة", "text"], ["destination_entity", "إلى جهة", "text"], ["destination_country", "الدولة", "text"],
        ["start_date", "من", "date"], ["end_date", "إلى", "date"], ["duration_text", "المدة", "text"], ["decision_number", "رقم القرار", "text"],
        ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة المختصة", "text"], ["stage", "المرحلة", "list", ["مسجل", "معتمد", "تم التجديد", "منتهٍ", "عاد للعمل"]],
        ["return_date", "تاريخ العودة للعمل", "date"], ["return_decision", "رقم قرار العودة", "text"], ["notes", "ملاحظات", "textarea"]],
      cols: [["direction", "الاتجاه", "sdir"], ["source_entity", "من جهة"], ["destination_entity", "إلى جهة"], ["start_date", "من", "date"], ["end_date", "إلى", "date"], ["decision_number", "رقم القرار"], ["_state", "الحالة", "pstate"]],
      note: "الندب نوعين: <b>من الداخل للخارج</b> = موظف من الجامعة منتدب لجهة تانية، و<b>من الخارج للداخل</b> = موظف من جهة تانية منتدب للجامعة. الإعارات مش هنا، مكانها شاشة الإجازات (إجازات خاصة بدون مرتب)." },
    penalties: { title: "الجزاءات", single: "جزاء", order: "decision_date",
      fields: [["penalty_type", "الجزاء", "list", ["خصم", "إنذار", "لوم", "تأجيل علاوة", "حرمان من نصف العلاوة"], true], ["deduction_days", "أيام الخصم", "number"],
        ["reason", "السبب", "text"], ["decision_number", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"], ["penalty_date", "تاريخ توقيع الجزاء", "date"],
        ["authority_signed_by", "المعتمد", "list", ["رئيس الجامعة", "نائب رئيس الجامعة", "أمين الجامعة", "عميد كلية", "مدير عام"]], ["authority_approval_date", "تاريخ الاعتماد", "date"],
        ["status", "الحالة", "select", ["ساري", "ممحو"]], ["erasure_date", "تاريخ المحو", "date"], ["notes", "ملاحظات", "textarea"]],
      cols: [["penalty_type", "الجزاء"], ["deduction_days", "أيام"], ["reason", "السبب"], ["decision_number", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"], ["status", "الحالة"]],
      filters: [["", "الكل"], ["ساري", "سارية"], ["ممحو", "ممحوة"]] },
    promotions: { title: "الترقيات", single: "ترقية", order: "effective_date",
      fields: [["from_level", "من مستوى", "text"], ["to_level", "إلى مستوى", "list", ["الممتازة", "العالية", "مدير عام", "الاستشارية", "كبير", "الأول (أ)", "الأول (ب)", "الثاني (أ)", "الثاني (ب)", "الثالث (أ)", "الثالث (ب)", "الثالث (ج)", "الرابع (أ)", "الرابع (ب)", "الرابع (ج)", "الخامس (أ)", "الخامس (ب)", "الخامس (ج)", "السادس (أ)"], true],
        ["effective_date", "تاريخ السريان", "date"], ["decision_number", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة المختصة", "text"], ["notes", "ملاحظات", "textarea"]],
      cols: [["from_level", "من"], ["to_level", "إلى"], ["effective_date", "السريان", "date"], ["decision_number", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"]],
      note: "تسجيل الترقية يحدّث المستوى الوظيفي وتاريخ المستوى في ملف الموظف تلقائيًا." },
    terminations: { title: "إنهاء الخدمة", single: "قرار إنهاء خدمة", order: "termination_date",
      fields: [["termination_type", "سبب الإنهاء", "list", ["الإحالة للمعاش لبلوغ سن الستين", "الإحالة للمعاش المبكر بناءً على طلب الموظف", "الاستقالة", "الوفاة", "الانقطاع عن العمل وفق الإجراءات القانونية", "الانقطاع خمسة عشر يومًا متتالية", "الانقطاع ثلاثين يومًا غير متصلة", "العزل", "عدم اللياقة الصحية", "فقد الجنسية أو انتفاء المعاملة بالمثل", "الالتحاق بخدمة جهة أجنبية دون ترخيص", "الحكم الجنائي النهائي", "الفصل أو الإحالة للمعاش تأديبيًا", "الفصل بغير الطريق التأديبي"], true],
        ["termination_date", "تاريخ الإنهاء", "date", null, true], ["decision_number", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"],
        ["authority", "السلطة المختصة", "list", ["رئيس الجامعة"]], ["notes", "ملاحظات", "textarea"]],
      cols: [["termination_type", "السبب"], ["termination_date", "تاريخ الإنهاء", "date"], ["decision_number", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة"], ["_state", "الحالة", "pstate"]],
      note: "تسجيل الإنهاء يجعل حالة الموظف «منتهية خدمته» تلقائيًا، وأرشفته تعيده «بالخدمة»." },
  };
  const PERIOD_FILTERS = [["active", "سارية اليوم"], ["soon", "تنتهي خلال 60 يومًا"], ["late", "انتهت ومتسجلش عودة أو تجديد"], ["back", "عادوا للعمل"], ["ended", "منتهية"], ["noend", "بدون تاريخ نهاية"], ["", "الكل"]];
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

  // ================================================================ أدوات مشتركة للتقارير والمستندات
  const BL = "……";
  const EMPCOLS = "id,full_name,national_id,work_entity,service_status,gender,birth_date,appointment_date,qualification,qualification_year,job_title,current_post,job_level,job_type_group,job_group,cadre,insurance_no,employment_status,grade_date";
  async function fetchAll(table, select, build) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      let q = sb.from(table).select(select);
      if (build) q = build(q);
      const { data, error } = await q.order("id").range(from, from + 999);
      if (error) throw error;
      out.push(...data);
      if (data.length < 1000) break;
    }
    return out;
  }
  const D = (s) => { const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; };
  const iso = (d) => d ? d.toISOString().slice(0, 10) : "";
  const addY = (d, n) => { if (!d) return null; const x = new Date(d); x.setUTCFullYear(x.getUTCFullYear() + n); if (x.getUTCDate() !== d.getUTCDate()) x.setUTCDate(0); return x; };
  const addD = (d, n) => { if (!d) return null; const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; };
  const dm = (s) => { const d = typeof s === "string" ? D(s) : s; return d ? `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}` : ""; };
  const daysTo = (s) => { const d = D(s); return d ? Math.round((d - D(today())) / 864e5) : null; };
  const yearsPhrase = (n) => ({ 1: "عام", 2: "عامين" })[n] || `${n} أعوام`;
  function durPhrase(s, e, text) {
    if (text) return text;
    const a = D(s), b = D(e); if (!a || !b) return BL;
    const days = (b - a) / 864e5 + 1, n = Math.round(days / 365.25);
    if (n >= 1 && Math.abs(days - n * 365.25) < 25) return yearsPhrase(n);
    const m = Math.max(1, Math.round(days / 30.44));
    return m === 1 ? "شهر" : m === 2 ? "شهرين" : m <= 10 ? `${m} أشهر` : `${m} شهرًا`;
  }
  const ORD = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"];
  const CL = ["أولاً", "ثانياً", "ثالثاً", "رابعاً", "خامساً", "سادساً", "سابعاً", "ثامناً"];

  // ---------- الترويسة والتوقيعات (تتعدل من تبويب المذكرات والقرارات وتتحفظ على الجهاز)
  const HEAD_DEF = {
    leaves: "الإدارة العامة لعمليات الموارد البشرية\nإدارة الشئون الوظيفية / {الكادر}\nقسم الاجازات الخاصة والإعارات",
    secondments: "الإدارة العامة لعمليات الموارد البشرية\nإدارة الشئون الوظيفية / {الكادر}\nقسم الندب",
    penalties: "الإدارة العامة لعمليات الموارد البشرية\nقسم الجزاءات",
    promotions: "الإدارة العامة لعمليات الموارد البشرية\nإدارة الشئون الوظيفية\nقسم الترقيات",
    terminations: "الإدارة العامة لعمليات الموارد البشرية\nإدارة الشئون الوظيفية\nقسم إنهاء الخدمة",
  };
  const SIGN_DEF = {
    memo: "المدير العام|محمد منسى\nرئيس الإدارة المركزية|أ. عبد الله الرصاص",
    secretary: "لواء / محمد عبد الحفيظ أبو شقة|أمين جامعة العاصمة",
    president: "أ.د / ……|رئيس جامعة العاصمة",
    report: "المدير العام|محمد منسى",
  };
  const getSet = (k, def) => { if (SETTINGS["role." + k]) return SETTINGS["role." + k]; try { return localStorage.getItem("hr_set_" + k) || def; } catch (e) { return def; } };
  const putSet = (k, v) => { SETTINGS["role." + k] = v; sb.from("app_settings").upsert({ key: "role." + k, value: v }).then(() => {}); };
  const headOf = (key, cadre) => getSet("head_" + key, HEAD_DEF[key]).replace("{الكادر}", cadre || "كادر عام");
  const signOf = (k) => getSet("sign_" + k, SIGN_DEF[k]);
  const authKey = (a) => /رئيس الجامعة/.test(a || "") ? "president" : "secretary";
  const LOGO = () => new URL("logo.png", location.href).href;
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

  // ---------- صفحات المستند
  function letterhead(key, cadre) {
    return `<table class="lh"><tr><td style="width:30mm"><img src="${LOGO()}" style="height:24mm"></td>
      <td class="hd">${headOf(key, cadre).split("\n").map(esc).join("<br>")}</td>
      <td style="text-align:left;vertical-align:top;font-size:11pt">التاريخ: ${dm(today())}</td></tr></table><hr>`;
  }
  function signs(txt) {
    const rows = txt.split("\n").filter(Boolean).map((l) => l.split("|"));
    return `<table class="sg"><tr>${rows.map(([t, n]) => `<td>${esc(t || "")}<br><br>${esc(n || "")}</td>`).join("")}</tr></table>`;
  }
  function memoPage({ key, cadre, to, title, rows, pre, after, findings, closing }) {
    const toTxt = to === "president" ? "على السيد الأستاذ الدكتور / رئيس الجامعة" : "على السيد اللواء / أمين جامعة العاصمة";
    return `<div class="pg">${letterhead(key, cadre)}<p class="t">مذكرة للعرض<br>${toTxt}</p><p class="c"><b>بشأن: ${esc(title)}</b></p>
      ${pre ? `<p class="j">${md(pre)}</p>` : ""}
      ${rows && rows.length ? `<table class="d">${rows.map((r) => `<tr>${r.length === 2 ? `<td class="l">${esc(r[0])}</td><td colspan="3">${md(r[1] || BL)}</td>`
        : `<td class="l">${esc(r[0])}</td><td>${md(r[1] || BL)}</td><td class="l">${esc(r[2])}</td><td>${md(r[3] || BL)}</td>`}</tr>`).join("")}</table>` : ""}
      ${(after || "").split("\n").filter(Boolean).map((l) => `<p class="j">${md(l)}</p>`).join("")}
      ${findings && findings.length ? `<p><b><u>وبالبحث تبين الآتي:-</u></b></p>${findings.map((l) => `<p class="j">${md(l).replace(/\n/g, "<br>")}</p>`).join("")}` : ""}
      ${(closing || "").split("\n").filter(Boolean).map((l) => `<p class="j">${md(l)}</p>`).join("")}
      ${signs(signOf("memo"))}</div>`;
  }
  function decisionPage({ authority, pre, view, items, annex }) {
    const k = authKey(authority);
    const who = k === "president" ? "رئيس الجامعة" : "أمين الجامعة";
    return `<div class="pg"><table class="lh"><tr><td style="width:30mm"><img src="${LOGO()}" style="height:24mm"></td><td class="hd">جامعة العاصمة<br>${who}</td><td></td></tr></table><hr>
      <p class="t">قرار ${who}<br>رقم (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) بتاريخ &nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;/ ${new Date().getFullYear()}</p>
      <p><b>${k === "president" ? "رئيس الجامعة" : "أمين الجامعة"}</b></p><p><b>بعد الاطلاع على:-</b></p>
      <ul class="b">${pre.filter(Boolean).map((l) => `<li>- ${md(l)}</li>`).join("")}</ul>
      ${(view || "").split("\n").filter(Boolean).map((l, i) => `<p class="j">${i ? "" : "وعلى "}${md(l)}</p>`).join("")}
      <p class="t" style="font-size:16pt">قـــرر</p>
      ${items.map((l, i) => `<p class="j"><b><u>مادة ${["أولى", "ثانية", "ثالثة", "رابعة", "خامسة", "سادسة"][i] || i + 1}:</u></b> ${md(l)}</p>`).join("")}
      ${signs(signOf(k))}</div>${annex || ""}`;
  }
  function annexTable(title, cols, rows) {
    return `<div class="pg"><p class="t" style="font-size:14pt">${esc(title)}</p><table class="d r"><tr><th>م</th>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>
      ${rows.map((r, i) => `<tr><td>${i + 1}</td>${r.map((v) => `<td>${esc(v ?? "")}</td>`).join("")}</tr>`).join("")}</table></div>`;
  }
  function reportPage({ key, title, sub, cols, rows, summary }) {
    return `<div class="pg">${letterhead(key)}<p class="t">${esc(title)}</p>${sub ? `<p class="c">${esc(sub)}</p>` : ""}
      ${summary || ""}
      ${cols ? `<table class="d r"><tr><th>م</th>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>
      ${rows.map((r, i) => `<tr><td>${i + 1}</td>${r.map((v) => `<td>${esc(v ?? "")}</td>`).join("")}</tr>`).join("")}</table>
      <p>الإجمالي: ${rows.length.toLocaleString("ar-EG")}</p>` : ""}${signs(signOf("report"))}</div>`;
  }
  const DOC_CSS = `body{font-family:"Traditional Arabic","Simplified Arabic",Tahoma,Arial;direction:rtl;font-size:15pt;line-height:1.8;color:#000;margin:0;background:#e9edf2}
    .pg{background:#fff;max-width:190mm;margin:10px auto;padding:12mm 14mm;box-shadow:0 1px 6px #0002;page-break-after:always}
    .land .pg{max-width:277mm}.lh{width:100%;border-collapse:collapse}.lh td{vertical-align:middle;border:0}.hd{font-weight:bold;font-size:13pt;line-height:1.6;padding-right:8px}
    .t{font-weight:bold;font-size:17pt;text-align:center;margin:8px 0}.c{text-align:center}.j{text-align:justify;margin:5px 0}
    table.d{width:100%;border-collapse:collapse;font-size:13pt;margin:6px 0}table.d td,table.d th{border:1px solid #000;padding:3px 6px;vertical-align:top}
    table.r{font-size:11.5pt}table.r th{background:#dfe6ee}td.l{font-weight:bold;white-space:nowrap;background:#f3f5f8}
    ul.b{list-style:none;padding:0;margin:4px 0}ul.b li{margin:3px 0;text-align:justify}
    .sg{width:100%;margin-top:26px;text-align:center;font-weight:bold}.sg td{border:0;vertical-align:top}
    .bar{position:sticky;top:0;background:#12365a;color:#fff;padding:8px 12px;font-family:Tahoma,Arial;font-size:13px;z-index:9}
    .bar button{font:inherit;margin-left:6px;padding:6px 14px;border:0;border-radius:6px;cursor:pointer;background:#d4b56a;color:#12365a;font-weight:bold}
    [contenteditable]:focus{outline:2px dashed #d4b56a}
    @page{size:A4;margin:12mm}.land{}@media print{body{background:#fff}.bar{display:none}.pg{box-shadow:none;margin:0;max-width:none;padding:0}}`;
  function openDoc(title, w) {
    w = w || window.open("", "_blank");
    if (!w) { alertBox("المتصفح منع فتح نافذة جديدة. اسمح بالنوافذ المنبثقة (Pop-ups) لهذا الموقع وجرب تاني."); return null; }
    w.document.open(); w.document.write(`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>${esc(title)}</title><style>${DOC_CSS}</style><body><div class="bar">جاري تجهيز المستند…</div></body></html>`); w.document.close();
    return w;
  }
  function fillDoc(w, title, pages, opt = {}) {
    if (QRNEXT) { opt = Object.assign({}, opt, { qr: QRNEXT }); QRNEXT = null; }
    if (!w) return;
    const d = w.document;
    d.body.className = opt.landscape ? "land" : "";
    if (opt.landscape) d.head.insertAdjacentHTML("beforeend", "<style>@page{size:A4 landscape}</style>");
    // ورقة A4 واحدة: خط أصغر شوية، ولو لسه أطول من الصفحة بيتصغّر كله على قد الورقة وقت الطباعة
    if (opt.fit) d.head.insertAdjacentHTML("beforeend", `<style>@page{size:A4;margin:8mm}.lbf{font-size:11.5pt;line-height:1.3}.lbf table.d{font-size:11pt;margin:3px 0}
      .lbf table.d td,.lbf table.d th{padding:1px 5px}.lbf table.r{font-size:10.5pt}.lbf .sg{margin-top:16px}.lbf .sg td{padding-bottom:22px}
      @media print{.lbf{page-break-after:avoid;page-break-inside:avoid}}</style>`);
    d.body.innerHTML = `<div class="bar"><button id="pp">طباعة / حفظ PDF</button><button id="ww">تنزيل Word</button>
      اضغط على أي كلمة في المستند وعدّلها قبل الطباعة. للـPDF: اختار «Save as PDF» من نافذة الطباعة.</div>
      <div id="doc" contenteditable="true">${pages.join("")}</div>`;
    const issuer = `مستخرج البيان: ${state.profile.display_name} — ${new Date().toLocaleString("ar-EG")}`;
    // الصفحات ذات الحجم الثابت (إفادة / بيان حالة وظيفية): المحتوى يتصغّر تلقائيًا ليدخل ورقة A4 واحدة على أي جهاز (حتى لو الخط الأصلي مش موجود)
    d.head.insertAdjacentHTML("beforeend", `<style>.afp{height:296mm!important;min-height:0!important;overflow:hidden}.afp>.fi,.shp>.fi{display:block}
      @media print{.afp,.shp{page-break-inside:avoid}}</style>`);
    d.querySelectorAll("#doc .afp, #doc .shp").forEach((p) => { if (!p.querySelector(":scope > .fi")) p.innerHTML = `<div class="fi">${p.innerHTML}</div>`; });
    const fitFixed = () => d.querySelectorAll("#doc .afp, #doc .shp").forEach((p) => {
      const fi = p.querySelector(":scope > .fi"); if (!fi) return;
      for (let k = 0; k < 3; k++) {
        fi.style.zoom = k ? fi.style.zoom : "";
        const cs = w.getComputedStyle(p), avail = p.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 4, h = fi.scrollHeight * (parseFloat(fi.style.zoom) || 1);
        if (h <= avail) break;
        fi.style.zoom = String(Math.floor((parseFloat(fi.style.zoom) || 1) * (avail / h) * 1000) / 1000);
      }
    });
    w.addEventListener("beforeprint", fitFixed); setTimeout(fitFixed, 50); setTimeout(fitFixed, 600); setTimeout(fitFixed, 1800);
    try { d.fonts.ready.then(() => { try { fitFixed(); } catch (e) { /* */ } }); } catch (e) { /* */ }
    d.querySelectorAll("#doc .pg, #doc .afp, #doc .stm, #doc .shp").forEach((p) => (p.querySelector(":scope > .fi") || p).insertAdjacentHTML("beforeend", `<div style="margin-top:14px;border-top:1px solid #999;padding-top:4px;font-size:10pt;font-family:Tahoma,Arial;color:#333">${esc(issuer)}</div>`));
    d.getElementById("pp").onclick = () => w.print();
    if (opt.qr) addQr(w, opt.qr).then(() => { try { fitFixed(); } catch (e) { /* */ } });
    if (opt.fit) {
      const pages = () => d.querySelectorAll("#doc .pg");
      const fit = () => pages().forEach((p) => {
        p.style.zoom = ""; const cs = w.getComputedStyle(p), pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
        const h = p.scrollHeight - pad, max = (297 - 16) * 96 / 25.4 * 0.96;
        if (h > max) p.style.zoom = String(Math.floor((max / h) * 1000) / 1000); });
      w.addEventListener("beforeprint", fit); w.addEventListener("afterprint", () => pages().forEach((p) => { p.style.zoom = ""; }));
    }
    d.getElementById("ww").onclick = () => {
      const body = d.getElementById("doc").innerHTML.replace(/<div class="pg">/g, '<div class="pg" style="page-break-after:always">');
      const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8">
        <style>${DOC_CSS.replace(/\.bar[^}]*}/g, "")} body{background:#fff}.pg{box-shadow:none;margin:0;max-width:none;padding:0}
        @page WordSection1{size:${opt.landscape ? "29.7cm 21cm;mso-page-orientation:landscape" : "21cm 29.7cm"};margin:1.5cm}div.WordSection1{page:WordSection1}</style></head>
        <body dir="rtl"><div class="WordSection1">${body}</div></body></html>`;
      const a = d.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + html], { type: "application/msword" }));
      a.download = title.replace(/[\\/:*?"<>|]/g, " ").slice(0, 80) + ".doc"; d.body.appendChild(a); a.click(); a.remove();
    };
  }
  function downloadCsv(name, cols, rows) {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = "﻿" + [cols, ...rows].map((r) => r.map(q).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = name + ".csv"; document.body.appendChild(a); a.click(); a.remove();
  }

  // ---------- بيانات الموظف للصياغة (تذكير وتأنيث ولقب)
  const NUMS = ["الاول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
  const NUMS_D = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
  const NUM_FEM = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة"];
  const NUM_RANK = ["أول", "ثان", "ثالث", "رابع", "خامس", "سادس"];
  function parseLevel(level) {
    const n = norm(level || "");
    const i = NUMS.findIndex((k) => n.startsWith(k) || n.startsWith(k.replace("ال", "")));
    const m = n.match(/\(\s*([اأبج])\s*\)/);
    return { i, letter: m ? (m[1] === "أ" ? "ا" : m[1]) : "" };
  }
  function P(e) {
    const nid = e.national_id || "";
    const fem = e.gender ? /^ان/.test(norm(e.gender)) : (/^[23]\d{13}$/.test(nid) ? +nid[12] % 2 === 0 : false);
    const title = e.job_title || "", lv = parseLevel(e.job_level), nt = norm(title);
    const med = /طبيب|اطباء|طب بشر|صيدل|اسنان|تمريض|علاج طبيع|طب بيطري|فني معمل|فنى معمل/.test(nt + " " + norm(e.job_type_group || ""));
    const lq = /صيدل/.test(nt) ? (fem ? "الصيدلانية" : "الصيدلي") : /طبيب|اطباء|طب بشر/.test(nt) ? (fem ? "الطبيبة" : "الطبيب") : (fem ? "السيدة" : "السيد");
    return {
      name: e.full_name || BL, nid, ins: e.insurance_no || "", fem, med, lq, llq: "لل" + lq.slice(2),
      sayed: fem ? "السيدة" : "السيد", h: fem ? "ها" : "ه", lh: fem ? "لها" : "له", t: fem ? "ة" : "", bayan: fem ? "بياناتها" : "بياناته",
      title: lv.i >= 0 && title ? `${title} ${NUM_RANK[lv.i]}` : title || BL, grade: lv.i >= 0 ? NUM_FEM[lv.i] : (e.job_level || ""),
      entity: e.work_entity || BL, birth: dm(e.birth_date), appt: dm(e.appointment_date),
      qual: [e.qualification, e.qualification_year].filter(Boolean).join(" "), sg: e.job_type_group || "", jg: e.job_group || "",
      cadre: e.cadre && /خاص/.test(e.cadre) ? "كادر خاص" : "كادر عام",
    };
  }
  const PRE_COMMON = ["القانون رقم 70 لسنة 1975 بإنشاء جامعة حلوان.",
    "قرار رئيس مجلس الوزراء رقم (4329) لسنة 2025 المتضمن في مادته الأولى تستبدل عبارة جامعة حلوان بعبارة جامعة العاصمة أينما وردت في اللائحة التنفيذية لقانون تنظيم الجامعات.",
    "قانون الخدمة المدنية رقم 81 لسنة 2016.", "القرار رقم (1773) بتاريخ 1/6/2024 بتفويضنا في بعض الاختصاصات."];
  const PRE_MED = "القانون رقم 118 لسنة 2015 بشأن سريان أحكام الفصل الخامس في القانون رقم 14 لسنة 2014 على العاملين بالمستشفيات الجامعية والإدارات الطبية ومستشفيات الطلبة بالجامعات.";
  const PRE_PRES = ["القانون رقم 49 لسنة 1972 بشأن تنظيم الجامعات وتعديلاته.", "والقانون رقم 70 لسنة 1975 بإنشاء جامعة حلوان.",
    "وقرار رئيس مجلس الوزراء رقم (4329) لسنة 2025 بتغيير اسم جامعة حلوان إلى جامعة العاصمة.", "وقانون الخدمة المدنية رقم 81 لسنة 2016 ولائحته التنفيذية."];
  const EXEC = "على جميع الجهات المختصة تنفيذ هذا القرار كل فيما يخصه.";

  // ---------- الإجازات: مذكرة + قرار (نفس صياغة السيستم القديم)
  const LAW = {
    spouse: 'تنص الفقرة الأولى من المادة 53 من قانون الخدمة المدنية رقم 81 لسنة 2016 على الآتي:-\n"يُمنح الزوج أو الزوجة إذا سافر أحدهما إلى الخارج للعمل أو للدراسة لمدة ستة أشهر على الأقل اجازة بدون أجر مدة بقاء الزوج أو الزوجة في الخارج، وفي جميع الأحوال يتعين على الوحدة أن تستجيب لطلب الزوج أو الزوجة".',
    child: 'تنص الفقرة الثالثة من المادة 53 من قانون الخدمة المدنية رقم 81 لسنة 2016 على:-\n"مع مراعاة أحكام قانون الطفل الصادر بالقانون رقم (12) لسنة 1996 تستحق الموظفة اجازة بدون أجر لرعاية طفلها لمدة عامين على الأكثر في المرة الواحدة وبحد أقصى ستة أعوام طوال مدة عملها بالخدمة المدنية".\nواستثناءً من أحكام قانون التأمين الاجتماعي المشار إليه، تتحمل الوحدة اشتراكات التأمين المستحقة عليها وعلى الموظفة.',
    income: 'تنص الفقرة الثانية من المادة 53 من قانون الخدمة المدنية رقم 81 لسنة 2016 على الآتي:-\n"يجوز للسلطة المختصة منح الموظف اجازة بدون أجر للأسباب التي يبديها وتقدرها السلطة المختصة ووفقاً لحاجة العمل".',
    parttime: 'تنص المادة (54) من قانون الخدمة المدنية الصادر بالقانون رقم 81 لسنة 2016 على الآتي:-\n"يجوز للسلطة المختصة، وفقاً للقواعد التي تضعها، الترخيص للموظف بأن يعمل بعض الوقت بناءً على طلبه وذلك مقابل نسبة من الأجر".\nكما تنص المادة رقم (147) من اللائحة التنفيذية لذات القانون على:-\n"يجوز للسلطة المختصة الترخيص للموظف بأن يعمل ثلاثة أيام عمل أيًّا ما كان أيام العمل بالوحدة، وفي هذه الحالة يحصل الموظف على (65%) من أجره الوظيفي والمكمل والاجازات الاعتيادية والمرضية والعارضة المقررة".',
  };
  LAW.special = LAW.income;
  const MANSHOUR = "والمنشور رقم (1) بتاريخ 12/2/2025 بشأن الضوابط الخاصة بمنح الاجازات (بدون أجر).";
  function leaveKind(type) {
    const t = norm(type || "");
    if (/مرافق/.test(t)) return "spouse";
    if (/رعايه الطفل|رعايه طفل/.test(t)) return "child";
    if (/تحسين/.test(t)) return "income";
    if (/بعض الوقت|جزء من الوقت/.test(t)) return "parttime";
    return "special";
  }
  function leaveDocs(rec, e, prior) {
    const p = P(e), kind = leaveKind(rec.leave_type), renew = prior.length > 0;
    const last = prior[prior.length - 1];
    const firstStart = prior.length ? prior[0].start_date : null;
    const priorYears = prior.length ? Math.max(1, Math.ceil(((D(last.end_date) || D(last.start_date)) - D(firstStart)) / 864e5 / 365.25 - 0.15)) : 0;
    const ordNow = ORD[Math.min(priorYears + 1, 10)] || "", ordPrev = ORD[Math.min(Math.max(priorYears, 1), 10)];
    const country = rec.destination_country || "", inside = rec.direction === "بالداخل" || (country && EGYPT_RX.test(country));
    const wajha = "للعمل " + (inside ? "بالداخل" : "بالخارج") + (country ? " ب" + country : "");
    const zawg = p.fem ? "الزوج" : "الزوجة";
    const L = renew ? "الاجازة الخاصة" : "اجازة خاصة";
    const obj = { spouse: `${L} بدون مرتب لمرافقة ${zawg} بدولة ${country || BL}`, child: `${L} بدون مرتب لرعاية الطفل`,
      income: `${L} بدون مرتب (لتحسين الدخل) ${wajha}`, parttime: renew ? "الترخيص بالعمل بعض الوقت" : "ترخيصًا بالعمل بعض الوقت",
      special: `${L} بدون مرتب (${rec.leave_type || "لظروف خاصة"})` }[kind];
    const days = "الأحد - الاثنين - الثلاثاء";
    const cond = { spouse: `على ألا يُصرح ${p.lh} بالعمل خلال تلك الاجازة.`, child: `على أن تتحمل الجامعة باشتراكات التأمين المستحقة عليها وعلى ألا يُصرح ${p.lh} بالعمل خلال تلك الاجازة.`,
      income: "على أن تتحمل جهة التعاقد كافة الأعباء وعلى ألا تتحمل الجامعة أية تكاليف.", special: `على ألا يُصرح ${p.lh} بالعمل خلال تلك الاجازة.`,
      parttime: `على أن تكون أيام العمل (${days}) من كل أسبوع مع مراعاة تطبيق نص المادة (147) من اللائحة التنفيذية من القانون رقم 81 لسنة 2016.` }[kind];
    const fiItar = ["spouse", "income", "child"].includes(kind) ? ` (في إطار العام ${ordNow} ${p.lh} بالاجازة)` : "";
    const dur = durPhrase(rec.start_date, rec.end_date, rec.duration_text), from = dm(rec.start_date) || BL, to = dm(rec.end_date) || BL;
    const prevLine = renew ? `القرار رقم (${last.decision_number || BL}) بتاريخ ${dm(last.decision_date) || BL} بتجديد ${obj} ${p.llq}/ **${p.name}** ${p.title} ب${p.entity} لمدة عام ينتهي في ${dm(last.end_date) || BL}${fiItar ? ` (في إطار العام ${ordPrev} ${p.lh} بالاجازة)` : ""}` : "";
    let sabqa = "- لا يوجد";
    if (renew) sabqa = prior.length > 1 ? `- ${obj.replace("الاجازة الخاصة", "اجازة خاصة")} اعتبارًا من ${dm(firstStart) || BL} جُددت حتى ${dm(last.end_date) || BL}${fiItar ? ` (في إطار العام ${ordPrev} ${p.lh} بالاجازة)` : ""}.`
      : `- ${obj.replace("الاجازة الخاصة", "اجازة خاصة")} اعتبارًا من ${dm(last.start_date) || BL} حتى ${dm(last.end_date) || BL}.`;
    const rows = [["الاسم", p.name, "جهة العمل", p.entity], ["تاريخ الميلاد", p.birth, "تاريخ التعيين", p.appt], ["المؤهل", p.qual],
      ["الوظيفة", p.title, "الدرجة", p.grade], ["المجموعة النوعية", p.sg, "مجموعة الوظائف", p.jg]];
    if (kind === "spouse") rows.push([`جهة عمل ${zawg} بـ ج.م.ع`, "---------", `الدولة التي ${p.fem ? "يعمل" : "تعمل"} بها ${zawg} بالخارج`, country]);
    if (kind === "child") rows.push(["تاريخ ميلاد الطفل", BL]);
    if (kind === "income") rows.push(["جهة التعاقد", BL, inside ? "الجهة" : "الدولة", country]);
    rows.push([kind === "parttime" ? "التراخيص السابقة" : "الاجازات السابقة", sabqa]);
    rows.push([kind === "parttime" ? "الترخيص المطلوب" : "الاجازة المطلوبة", `${renew ? "تجديد" : "منح"} ${obj} اعتبارًا من ${from}.`]);
    const actL = renew ? "لتجديد" : "لمنح";
    const pre = kind === "parttime" ? "" : `بتاريخ ${BL} ${p.fem ? "تقدمت" : "تقدم"} ${p.sayed} المذكور${p.t} ${p.bayan} فيما بعد بطلب ${actL} ${obj} وقد ${p.fem ? "أرفقت" : "أرفق"} المستندات المطلوبة ${actL} تلك الاجازة وموافقة جهة عمل${p.h} وهي:-`;
    let after = kind === "parttime"
      ? `بتاريخ ${BL} ورد كتاب ${p.med ? "الإدارة العامة للشئون الطبية" : "جهة العمل"} مرفقًا به الطلب المقدم من ${p.lq} المذكور${p.t} ${p.bayan} بعاليه والذي ${p.fem ? "تلتمس" : "يلتمس"} فيه الموافقة على ${renew ? "تجديد" : "منح"} الترخيص بالعمل بعض الوقت لمدة ${dur} اعتبارًا من ${from} على أن تكون أيام العمل (${days}) من كل أسبوع.\nأشر السيد الأستاذ / ${p.med ? "أمين الجامعة المساعد لشئون التعليم والطلاب والمشرف على القطاع" : "رئيس الإدارة المركزية للموارد البشرية"} بتاريخ ${BL} على الطلب (لا مانع بما لا يخالف اللوائح والقوانين).`
      : `أشر السيد الأستاذ / رئيس الإدارة المركزية للموارد البشرية بتاريخ ${BL} على طلب${p.h} (عمليات الموارد البشرية لاتخاذ اللازم).`;
    if (kind === "income") after += `\nوافق السيد الأستاذ الدكتور / عميد الكلية بتاريخ ${BL} على طلب${p.h}.`;
    const findings = [];
    if (renew) findings.push(`سبق وأن صدر قرار السيد اللواء / أمين جامعة العاصمة رقم (${last.decision_number || BL}) بتاريخ ${dm(last.decision_date) || BL} بتجديد ${obj} ${p.llq} المذكور${p.t} لمدة عام ينتهي في ${dm(last.end_date) || BL}${kind === "parttime" ? ` على أن تكون أيام العمل (${days}) من كل أسبوع` : fiItar ? ` (في إطار العام ${ordPrev} ${p.lh} بالاجازة)` : ""}.`);
    if (kind === "parttime" && p.med) findings.push("وطبقًا للقانون رقم 118 لسنة 2015 بشأن سريان أحكام الفصل الخامس في القانون رقم 14 لسنة 2014 على العاملين بالمستشفيات الجامعية والإدارات الطبية ومستشفيات الطلبة بالجامعات.");
    findings.push(LAW[kind]); findings.push(MANSHOUR);
    const closing = `فالإدارة تتشرف بعرض الأمر على سيادتكم للتفضل بالموافقة على ${renew ? "تجديد" : "منح"} ${obj} ${p.llq} المذكور${p.t} ${p.bayan} بعاليه لمدة ${dur} اعتبارًا من ${from}${fiItar} ${cond}\nوفي حالة الموافقة يُرجى اعتماد القرار المرفق،،،`;
    const title = `${renew ? "تجديد" : "منح"} ${obj} — ${p.name}`;
    const preD = PRE_COMMON.slice(); if (p.med) preD.splice(2, 0, PRE_MED); if (prevLine) preD.push(prevLine);
    const item1 = kind === "parttime"
      ? `اعتبارًا من ${from} ${renew ? "يُجدد" : "يُمنح"} الترخيص بالعمل بعض الوقت ${p.llq}/ **${p.name}** ${p.title} ب${p.entity} لمدة ${dur} ينتهي في ${to} ${cond}`
      : `اعتبارًا من ${from} ${renew ? "تُجدد" : "تُمنح"} ${obj} ${p.llq}/ **${p.name}** ${p.title} ب${p.entity} لمدة ${dur} ينتهي في ${to}${fiItar} ${cond}`;
    const items = [item1];
    if (!renew) items.push(`على جهة عمل ${p.lq} المذكور${p.t} توقيع${p.h} بالعلم على القرار وإخلاء طرف${p.h} ورفع اسم${p.h} من كشوف الحضور والانصراف اعتبارًا من تاريخ القيام ${kind === "parttime" ? "بالترخيص" : "بالاجازة"} وموافاة الإدارة العامة لعمليات الموارد البشرية ${kind === "parttime" ? "بأصل إقرار" : "بإقرار"} القيام وإخلاء الطرف في موعد أقصاه خمسة أيام من تاريخ صدور القرار.`);
    if (kind !== "parttime") { items.push(`الرقم القومي:- ${p.nid || BL} – الرقم التأميني:- ${p.ins || BL}`); items.push("على جهة العمل موافاة المنطقة التأمينية المختصة بصورة من القرار."); }
    items.push(EXEC);
    const view = `ما عرضته الإدارة العامة لعمليات الموارد البشرية ${renew ? "بتجديد" : "بمنح"} ${obj} ${p.llq}/ **${p.name}** ${p.title} ب${p.entity} لمدة ${dur}${fiItar} اعتبارًا من ${from}.\nموافقتنا بتاريخ    /    / ${new Date().getFullYear()}.`;
    return { title, pages: [memoPage({ key: "leaves", cadre: p.cadre, title, rows, pre, after, findings, closing }),
      decisionPage({ authority: "أمين الجامعة", pre: preD, view, items })] };
  }

  // ---------- الندب: قرار
  function secondmentDocs(rec, e, prior) {
    const p = P(e), renew = prior.length > 0, last = prior[prior.length - 1];
    const toUni = rec.direction === "إلى الجامعة";
    const src = toUni ? (rec.source_entity || BL) : p.entity, dst = toUni ? `جامعة العاصمة / ${p.entity}` : (rec.destination_entity || BL);
    const ordm = ["", "أول", "ثان", "ثالث", "رابع", "خامس", "سادس", "سابع", "ثامن", "تاسع", "عاشر"][Math.min(prior.length + 1, 10)];
    const from = dm(rec.start_date) || BL, to = dm(rec.end_date) || BL, dur = durPhrase(rec.start_date, rec.end_date, rec.duration_text);
    const pre = PRE_COMMON.slice(0, 2).concat(["قانون الخدمة المدنية رقم 81 لسنة 2016 ولائحته التنفيذية.", PRE_COMMON[3]]);
    if (renew) pre.push(`القرار رقم (${last.decision_number || BL}) بتاريخ ${dm(last.decision_date) || BL} بندب ${p.lq}/ **${p.name}** ${p.title} من ${src} للعمل ب${dst} لمدة ينتهي في ${dm(last.end_date) || BL}.`);
    const verb = renew ? "تجديد ندب" : "ندب";
    const view = `موافقة السيد الأستاذ الدكتور / رئيس الجامعة بتاريخ ${BL} على ${verb} ${p.lq}/ **${p.name}** ${p.title} من ${src} للعمل ب${dst} لمدة ${dur} (${ordm}) اعتبارًا من ${from} ينتهي في ${to}.`;
    const items = [`اعتبارًا من ${from} ${renew ? "يُجدد ندب" : "يُندب"} ${p.lq}/ **${p.name}** ${p.title} من ${src} للعمل ب${dst} لمدة ${dur} (${ordm}) ينتهي في ${to}.`, EXEC];
    const title = `قرار ${verb} — ${p.name}`;
    return { title, pages: [decisionPage({ authority: rec.authority || "أمين الجامعة", pre, view, items })] };
  }

  // ---------- إنهاء الخدمة: قرار رئيس الجامعة
  function terminationDocs(rec, e) {
    const p = P(e), t = norm(rec.termination_type || "");
    const pre = ["القانون رقم 49 لسنة 1972 بشأن تنظيم الجامعات وتعديلاته.", "والقانون رقم 70 لسنة 1975 بإنشاء جامعة حلوان.", "وقانون الخدمة المدنية رقم 81 لسنة 2016.", "وقانون التأمينات الاجتماعية والمعاشات رقم 148 لسنة 2019."];
    let item, view = "", title;
    if (/معاش|سن/.test(t) || !rec.termination_type) {
      const b = D(e.birth_date), end = rec.termination_date ? D(rec.termination_date) : (b ? addD(addY(b, 60), 1) : null);
      pre.push(`شهادة الميلاد الموجودة بملف خدمة ${p.sayed}/ **${p.name}** والتي توضح أن تاريخ ميلاد ${p.fem ? "سيادتها" : "سيادته"} في ${p.birth || BL}.`);
      item = `اعتبارًا من ${dm(end) || BL} تنتهي خدمة ${p.sayed}/ **${p.name}** – ${p.title} ب${p.entity} لإحالت${p.h} للمعاش لبلوغ${p.h} السن القانوني المقرر لانتهاء الخدمة.`;
      title = `إنهاء خدمة لبلوغ السن القانوني — ${p.name}`;
    } else {
      const why = /استقال/.test(t) ? `لقبول استقالت${p.h}` : /وفا/.test(t) ? "للوفاة" : /انقطاع/.test(t) ? "للانقطاع عن العمل بدون إذن وفقًا للإجراءات القانونية" : `(${rec.termination_type})`;
      view = `ما عرضته الإدارة العامة لعمليات الموارد البشرية بشأن إنهاء خدمة ${p.sayed}/ **${p.name}** ${why}.`;
      item = `اعتبارًا من ${dm(rec.termination_date) || BL} تنتهي خدمة ${p.sayed}/ **${p.name}** – ${p.title} ب${p.entity} ${why}.`;
      title = `إنهاء خدمة ${why} — ${p.name}`;
    }
    return { title, pages: [decisionPage({ authority: rec.authority || "رئيس الجامعة", pre, view, items: [item, EXEC] })] };
  }

  // ---------- الجزاءات: قرار جزاء + قرار محو جماعي
  function penaltyPhrase(r, p) {
    const d = +r.deduction_days || 0;
    if (/خصم/.test(r.penalty_type || "") && d) return `بخصم ${d === 1 ? "يوم" : d === 2 ? "يومين" : d <= 10 ? d + " أيام" : d + " يومًا"} من أجر${p.h}`;
    return "ب" + (r.penalty_type || BL);
  }
  function penaltyDocs(r, e) {
    const p = P(e);
    const pre = PRE_PRES.concat([`ومذكرة نتيجة التحقيق رقم (${BL}) بتاريخ ${BL}.`]);
    const view = `ما عرضته الإدارة العامة لعمليات الموارد البشرية بشأن نتيجة التحقيق مع ${p.lq}/ **${p.name}** ${p.title} ب${p.entity}.`;
    const items = [`مجازاة ${p.lq}/ **${p.name}** – ${p.title} ب${p.entity} ${penaltyPhrase(r, p)}${r.reason ? ` لما نُسب إلي${p.h} من ${r.reason}` : ""}.`,
      `على جهة العمل إخطار ${p.lq} المذكور${p.t} بهذا القرار وإيداع صورة منه بملف خدمت${p.h}.`, EXEC];
    return { title: `قرار جزاء — ${p.name}`, pages: [decisionPage({ authority: r.authority_signed_by || "رئيس الجامعة", pre, view, items })] };
  }
  function erasureYears(r) {
    const t = norm(r.penalty_type || ""), d = +r.deduction_days || 0;
    if (/فصل|احاله.*معاش/.test(t)) return null;
    if (/خصم/.test(t)) return !d ? 0 : d <= 5 ? 1 : d <= 15 ? 2 : d <= 30 ? 3 : 4;
    if (/انذار|تنبيه/.test(t)) return 1;
    if (/لوم/.test(t)) return 2;
    return 4;
  }
  const erasureDue = (r) => { const y = erasureYears(r), b = D(r.penalty_date || r.decision_date); return y && b ? addY(b, y) : null; };
  function erasureDecision(list) {
    const pre = PRE_PRES.concat(["والمادة (67) من قانون الخدمة المدنية رقم 81 لسنة 2016 بشأن محو الجزاءات التأديبية بانقضاء المدد المقررة."]);
    const view = "ما عرضته الإدارة العامة لعمليات الموارد البشرية بشأن محو الجزاءات التأديبية الموقعة على السادة الموضحة أسماؤهم بالكشف المرفق لانقضاء المدد المقررة قانونًا.";
    const items = ["تُمحى الجزاءات التأديبية الموقعة على السادة الموضحة أسماؤهم وبياناتهم بالكشف المرفق، ويترتب على المحو اعتبار الجزاء كأن لم يكن بالنسبة للمستقبل.", EXEC];
    const annex = annexTable("كشف بأسماء السادة المستحقين لمحو الجزاءات", ["الاسم", "الرقم القومي", "جهة العمل", "الجزاء", "رقم وتاريخ قرار الجزاء", "تاريخ استحقاق المحو"],
      list.map((r) => [r.employees.full_name, r.employees.national_id, r.employees.work_entity, r.penalty_type + (r.deduction_days ? ` ${r.deduction_days} يوم` : ""), `${r.decision_number || ""} — ${dm(r.decision_date)}`, dm(erasureDue(r))]));
    return { title: "قرار محو جزاءات", pages: [decisionPage({ authority: "رئيس الجامعة", pre, view, items, annex })] };
  }

  // ---------- الترقيات: قرار فردي أو جماعي بكشف
  function nextLevel(level) {
    const { i, letter } = parseLevel(level);
    if (i < 0 || !letter) return null;
    if (i === 0 && letter === "ا") return { to: "منح حافز (استيفاء 3 سنوات في الأول (أ))", wait: 3, incentive: true };
    if (letter === "ج") return { to: `${NUMS_D[i]} (ب)`, wait: 3 };
    if (letter === "ب") return { to: `${NUMS_D[i]} (أ)`, wait: i === 0 ? 1 : 3 };
    return { to: `${NUMS_D[i - 1]} (${i - 1 >= 2 ? "ج" : "ب"})`, wait: 3 };
  }
  function promotionDecision(list, eff) {
    const pre = PRE_PRES.concat([`ومحضر لجنة الموارد البشرية بجلستها المنعقدة بتاريخ ${BL}.`]);
    const single = list.length === 1, x = list[0];
    const view = single ? `ما عرضته الإدارة العامة لعمليات الموارد البشرية بشأن ترقية ${P(x.e).lq}/ **${x.e.full_name}** بالأقدمية.`
      : "ما عرضته الإدارة العامة لعمليات الموارد البشرية بشأن ترقية السادة الموضحة أسماؤهم بالكشف المرفق بالأقدمية.";
    const items = [single ? `يُرقى ${P(x.e).lq}/ **${x.e.full_name}** – ${x.e.job_title || ""} ب${x.e.work_entity || BL} من المستوى ${x.from || BL} إلى المستوى ${x.to || BL} اعتبارًا من ${dm(x.eff || eff) || BL} مع ما يترتب على ذلك من آثار.`
      : `يُرقى السادة الموضحة أسماؤهم وبياناتهم بالكشف المرفق إلى المستويات الموضحة قرين كل منهم اعتبارًا من ${dm(eff) || BL} مع ما يترتب على ذلك من آثار.`, EXEC];
    const annex = single ? "" : annexTable("كشف بأسماء السادة المرقين", ["الاسم", "الرقم القومي", "الوظيفة", "جهة العمل", "من مستوى", "إلى مستوى"],
      list.map((y) => [y.e.full_name, y.e.national_id, y.e.job_title, y.e.work_entity, y.from, y.to]));
    return { title: single ? `قرار ترقية — ${x.e.full_name}` : "قرار ترقية جماعي", pages: [decisionPage({ authority: "رئيس الجامعة", pre, view, items, annex })] };
  }

  // ---------- مذكرة عامة بنص حر
  function freeMemo(key, e) {
    const p = e ? P(e) : null;
    return { title: "مذكرة عرض", pages: [memoPage({ key, cadre: p && p.cadre, to: "president", title: BL,
      rows: p ? [["الاسم", p.name, "جهة العمل", p.entity], ["الوظيفة", p.title, "الدرجة", p.grade], ["الرقم القومي", p.nid]] : [],
      pre: `بتاريخ ${BL} ورد ${BL}`, after: `العرض :\n${BL}\nالرأى :\n${BL}`, findings: [], closing: `فالإدارة تتشرف بعرض الأمر على سيادتكم للتفضل بالموافقة على ${BL}،،،` })] };
  }

  // ---------- يجيب السجلات السابقة لنفس الموظف ويطلع مستند السجل
  async function docsForRecord(key, rec, w) {
    w = openDoc("مستند", w); if (!w) return;
    try {
      const { data: e } = await sb.from("employees").select(EMPCOLS).eq("id", rec.employee_id).maybeSingle();
      if (!e) throw new Error("الموظف غير موجود");
      let out;
      if (key === "leaves" || key === "secondments") {
        const { data: all } = await sb.from(key).select("*").eq("employee_id", rec.employee_id).eq("archived", false).order("start_date");
        const kindOf = (r) => key === "leaves" ? leaveKind(r.leave_type) : r.secondment_type;
        const prior = (all || []).filter((r) => r.id !== rec.id && kindOf(r) === kindOf(rec) && r.start_date && rec.start_date && r.start_date < rec.start_date);
        out = key === "leaves" ? leaveDocs(rec, e, prior) : secondmentDocs(rec, e, prior);
      } else if (key === "terminations") out = terminationDocs(rec, e);
      else if (key === "penalties") out = penaltyDocs(rec, e);
      else if (key === "promotions") out = promotionDecision([{ e, from: rec.from_level, to: rec.to_level, eff: rec.effective_date }], rec.effective_date);
      QRNEXT = { kind: "قرار", title: out.title, subject: e.full_name };
      fillDoc(w, out.title, out.pages);
    } catch (err) { w.document.body.innerHTML = `<div class="bar">تعذّر تجهيز المستند: ${esc(err.message)}</div>`; }
  }
  // تجديد افتراضي: يبدأ اليوم التالي لنهاية السجل ولمدة عام
  // تسجيل التجديد كسجل جديد (المدة القديمة بتفضل زي ما هي، ومرحلتها بتبقى «تم التجديد»)
  function openRenewal(key, r) {
    const pre = Object.assign(renewalOf(r), { _from: r.id, stage: "مسجل" });
    location.hash = `#/${key}?t=list`;
    setTimeout(() => openForm(key, null, () => { delete cache[key]; route(); }, pre), 700);
  }
  function renewalOf(r) {
    const s = addD(D(r.end_date), 1);
    return Object.assign({}, r, { id: -1, start_date: iso(s), end_date: iso(addD(addY(s, 1), -1)), duration_text: null, decision_number: null, decision_date: null });
  }

  // ================================================================ التبويبات داخل كل شاشة
  const TABS = [["list", "السجلات"], ["alerts", "التنبيهات"], ["stats", "الإحصائيات"], ["docs", "المذكرات والقرارات"]];
  const cache = {};
  async function roleRows(key, force) {
    if (!force && cache[key] && Date.now() - cache[key].t < 60000) return cache[key].rows;
    const rows = await fetchAll(key, `*, employees!inner(${EMPCOLS})`, (q) => q.eq("archived", false));
    cache[key] = { t: Date.now(), rows }; return rows;
  }
  const latestPer = (rows, kindOf) => {
    const m = new Map();
    rows.forEach((r) => { const k = r.employee_id + "|" + kindOf(r); const o = m.get(k); if (!o || (r.start_date || "") > (o.start_date || "")) m.set(k, r); });
    return [...m.values()];
  };

  // ---------- حساب التنبيهات لكل شاشة
  async function computeAlerts(key) {
    const t = today();
    if (key === "leaves" || key === "secondments") {
      const rows = await roleRows(key);
      const kindOf = (r) => key === "leaves" ? leaveKind(r.leave_type) : r.secondment_type;
      const last = latestPer(rows, kindOf).filter((r) => r.employees.service_status === "بالخدمة");
      const groups = [
        { id: "s30", label: "تنتهي خلال 30 يومًا", color: "#b42318", rows: last.filter((r) => r.end_date && r.end_date >= t && daysTo(r.end_date) <= 30) },
        { id: "s60", label: "تنتهي خلال 31 إلى 60 يومًا", color: "#b54708", rows: last.filter((r) => r.end_date && daysTo(r.end_date) > 30 && daysTo(r.end_date) <= 60) },
        { id: "exp", label: "انتهت خلال آخر 6 شهور ولم تُجدد (لازم تجديد أو عودة للعمل)", color: "#7a2e0e", rows: last.filter((r) => r.end_date && r.end_date < t && daysTo(r.end_date) >= -183) },
        { id: "noend", label: "بدون تاريخ نهاية (راجع القرار وكمّل التاريخ)", color: "#475467", rows: last.filter((r) => !r.end_date) },
      ];
      groups.forEach((g) => g.rows.sort((a, b) => (a.end_date || "").localeCompare(b.end_date || "")));
      return { groups, cols: (r) => [key === "leaves" ? r.leave_type : r.secondment_type, key === "leaves" ? (r.destination_country || "") : (r.destination_entity || ""), dmy(r.end_date), r.end_date ? (daysTo(r.end_date) >= 0 ? `باقي ${daysTo(r.end_date)} يوم` : `من ${-daysTo(r.end_date)} يوم`) : "—"],
        heads: ["النوع", key === "leaves" ? "الدولة" : "إلى جهة", "تاريخ النهاية", "المدة"], renew: true };
    }
    if (key === "penalties") {
      const rows = (await roleRows(key)).filter((r) => r.status === "ساري");
      const due = [], soon = [], unk = [];
      rows.forEach((r) => { const y = erasureYears(r); const d = erasureDue(r); r._due = d;
        if (y === 0 || (!D(r.penalty_date || r.decision_date) && y)) unk.push(r); else if (d) { const n = Math.round((d - D(t)) / 864e5); if (n <= 0) due.push(r); else if (n <= 60) soon.push(r); } });
      return { groups: [
        { id: "due", label: "مستحقة المحو الآن (حسب المادة 67 من قانون الخدمة المدنية)", color: "#067647", rows: due, erase: true },
        { id: "soon", label: "تستحق المحو خلال 60 يومًا", color: "#b54708", rows: soon },
        { id: "unk", label: "ناقصها بيانات لحساب المحو (أيام الخصم أو تاريخ القرار)", color: "#475467", rows: unk },
      ], cols: (r) => [r.penalty_type + (r.deduction_days ? ` ${r.deduction_days} يوم` : ""), r.decision_number || "", dmy(r.penalty_date || r.decision_date), r._due ? dm(r._due) : "—"],
      heads: ["الجزاء", "رقم القرار", "تاريخ الجزاء", "يستحق المحو في"],
      note: "مدد المحو: سنة للإنذار والخصم حتى 5 أيام، سنتان للوم والخصم من 6 إلى 15 يومًا، 3 سنوات للخصم من 16 إلى 30 يومًا، 4 سنوات لباقي الجزاءات. الفصل والإحالة للمعاش لا يُمحيان." };
    }
    if (key === "promotions") {
      const now = D(t), y = now.getUTCMonth() > 5 ? now.getUTCFullYear() + 1 : now.getUTCFullYear();
      const E = D(`${y}-06-30`), eff = `${y}-07-01`;
      const emps = await fetchAll("employees", EMPCOLS, (q) => q.eq("archived", false).eq("service_status", "بالخدمة").not("grade_date", "is", null));
      const due = [], inc = [];
      emps.forEach((e) => {
        if (e.employment_status && !/مثبت/.test(e.employment_status)) return;
        const nx = nextLevel(e.job_level); if (!nx) return;
        const d = addD(addY(D(e.grade_date), nx.wait), -1); if (!d || d > E) return;
        const x = { e, employees: e, employee_id: e.id, from: e.job_level, to: nx.to, eff, _due: d };
        (nx.incentive ? inc : due).push(x);
      });
      due.sort((a, b) => a._due - b._due);
      const blk = await promoBlockers(due.map((x) => x.e.id), eff).catch(() => new Map());
      due.forEach((x) => { x._block = (blk.get(x.e.id) || []).join(" — "); });
      return { groups: [
        { id: "due", label: `مستحقون للترقية بالأقدمية في تقييم 30/6/${y} (الأثر 1/7/${y})`, color: "#067647", rows: due, promote: true },
        { id: "inc", label: "في «الأول (أ)» واستوفوا 3 سنوات: منح حافز بدل الترقية", color: "#175cd3", rows: inc },
      ], cols: (x) => [x.e.job_level, x.to, dm(x.e.grade_date), dm(x._due), x._block ? `<span style="color:#b42318">⚠ ${esc(x._block)}</span>` : "—"], heads: ["المستوى الحالي", "المستوى التالي", "تاريخ المستوى", "تاريخ الاستحقاق", "مانع (المادة 65)"], eff,
      note: "القاعدة: تاريخ المستوى + 3 سنوات (سنة واحدة من الأول (ب) إلى الأول (أ))، ويُرقى في أول تقييم 30/6 بعدها. المستبعدون: غير المثبتين، ومن لا تاريخ مستوى له، والمستويات خارج السلم بالأقدمية." };
    }
    if (key === "terminations") {
      const lim = iso(addY(addD(D(t), 183), -60));
      const emps = await fetchAll("employees", EMPCOLS, (q) => q.eq("archived", false).eq("service_status", "بالخدمة").lte("birth_date", lim));
      emps.forEach((e) => { e._ret = addY(D(e.birth_date), 60); });
      emps.sort((a, b) => a._ret - b._ret);
      const T = D(t), wrap = (e) => ({ e, employees: e, employee_id: e.id });
      return { groups: [
        { id: "over", label: "تجاوزوا سن الستين ولسه «بالخدمة» (لازم قرار إنهاء خدمة فورًا)", color: "#b42318", rows: emps.filter((e) => e._ret < T).map(wrap), retire: true },
        { id: "m3", label: "يبلغون الستين خلال 3 شهور", color: "#b54708", rows: emps.filter((e) => e._ret >= T && (e._ret - T) / 864e5 <= 92).map(wrap), retire: true },
        { id: "m6", label: "يبلغون الستين خلال 3 إلى 6 شهور", color: "#175cd3", rows: emps.filter((e) => (e._ret - T) / 864e5 > 92 && (e._ret - T) / 864e5 <= 184).map(wrap), retire: true },
      ], cols: (x) => [x.e.job_title || "", dm(x.e.birth_date), dm(x.e._ret), dm(addD(x.e._ret, 1))], heads: ["الوظيفة", "تاريخ الميلاد", "يبلغ الستين في", "الإنهاء اعتبارًا من"] };
    }
  }

  async function tabAlerts(key, box) {
    const cfg = ROLE_SCREENS[key];
    box.innerHTML = `<div class="empty">جاري حساب التنبيهات…</div>`;
    let A; try { A = await computeAlerts(key); } catch (err) { box.innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    box.innerHTML = (A.note ? `<p class="hint">${A.note}</p>` : "") + A.groups.map((g, gi) => `
      <div class="card" style="border-right:5px solid ${g.color};padding:12px 16px">
        <div class="emp-head"><h3 style="color:${g.color};margin:0">${g.label} <span class="badge" style="background:${g.color};color:#fff">${g.rows.length.toLocaleString("ar-EG")}</span></h3>
        <span class="no-print">${g.rows.length ? `<button class="btn light" data-g="${gi}" data-a="pdf">كشف PDF/Word</button> <button class="btn light" data-g="${gi}" data-a="csv">Excel</button>` : ""}
          ${g.rows.length && A.renew && key === "leaves" ? ` <button class="btn gold" data-g="${gi}" data-a="bulk">مذكرة وقرار تجديد للكل</button>` : ""}
          ${g.rows.length && A.renew && key === "secondments" ? ` <button class="btn gold" data-g="${gi}" data-a="bulk">قرارات تجديد للكل</button>` : ""}
          ${g.rows.length && g.erase ? ` <button class="btn gold" data-g="${gi}" data-a="erase">قرار محو جماعي</button>` : ""}
          ${g.rows.length && g.promote ? ` <button class="btn gold" data-g="${gi}" data-a="promo">قرار ترقية جماعي</button>` : ""}
          ${g.rows.length && g.retire ? ` <button class="btn gold" data-g="${gi}" data-a="bulk">قرارات إحالة للمعاش للكل</button>` : ""}</span></div>
        ${g.rows.length ? `<div class="table-wrap" style="max-height:340px;overflow:auto"><table><thead><tr><th>الموظف</th><th>الرقم القومي</th>${A.heads.map((h) => `<th>${h}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>
          ${g.rows.slice(0, 300).map((r, i) => `<tr><td><a href="#/employee/${r.employee_id}">${esc(r.employees.full_name)}</a><div class="hint">${esc(r.employees.work_entity || "")}</div></td><td class="num">${esc(r.employees.national_id || "")}</td>
            ${A.cols(r).map((v) => `<td>${v ?? ""}</td>`).join("")}<td class="no-print" style="white-space:nowrap">
            ${A.renew && r.end_date ? `<button class="btn light" data-g="${gi}" data-i="${i}" data-a="one">${key === "leaves" ? "مذكرة وقرار تجديد" : "قرار تجديد"}</button>${has(key) ? ` <button class="btn light" data-g="${gi}" data-i="${i}" data-a="renreg">تسجيل التجديد</button>` : ""}` : ""}
            ${g.erase && has(key) ? `<button class="btn light" data-g="${gi}" data-i="${i}" data-a="mark">تسجيل المحو</button>` : ""}
            ${g.promote ? `<button class="btn light" data-g="${gi}" data-i="${i}" data-a="one">قرار</button>${has(key) ? ` <button class="btn light" data-g="${gi}" data-i="${i}" data-a="reg">تسجيل الترقية</button>` : ""}` : ""}
            ${g.retire ? `<button class="btn light" data-g="${gi}" data-i="${i}" data-a="one">قرار</button>${has(key) ? ` <button class="btn light" data-g="${gi}" data-i="${i}" data-a="reg">تسجيل الإنهاء</button>` : ""}` : ""}
            </td></tr>`).join("")}</tbody></table>${g.rows.length > 300 ? `<p class="hint">ظاهر أول 300، والكشف فيه الكل.</p>` : ""}</div>` : `<p class="hint">لا يوجد. ✓</p>`}
      </div>`).join("");
    box.querySelectorAll("button[data-a]").forEach((b) => b.addEventListener("click", async () => {
      const g = A.groups[+b.dataset.g], r = g.rows[+b.dataset.i], a = b.dataset.a;
      const tableRows = g.rows.map((x) => [x.employees.full_name, x.employees.national_id, x.employees.work_entity, ...A.cols(x).map((v) => String(v ?? "").replace(/<[^>]+>/g, ""))]);
      const heads = ["الاسم", "الرقم القومي", "جهة العمل", ...A.heads];
      if (a === "csv") return downloadCsv(`${cfg.title} - ${g.label}`.slice(0, 60), heads, tableRows);
      if (a === "pdf") { const w = openDoc(g.label); return fillDoc(w, `${cfg.title} - ${g.label}`.slice(0, 70), [reportPage({ key, title: `${cfg.title}: ${g.label}`, sub: `حتى تاريخ ${dm(today())}`, cols: heads, rows: tableRows })], { landscape: true }); }
      if (a === "erase") { const w = openDoc("قرار محو"); const o = erasureDecision(g.rows); QRNEXT = { kind: "قرار", title: o.title }; return fillDoc(w, o.title, o.pages); }
      if (a === "promo") { const w = openDoc("قرار ترقية"); const o = promotionDecision(g.rows, A.eff); QRNEXT = { kind: "قرار", title: o.title }; return fillDoc(w, o.title, o.pages); }
      if (a === "one") {
        if (A.renew) return docsForRecord(key, renewalOf(r));
        const w = openDoc("قرار");
        const o = key === "promotions" ? promotionDecision([r], A.eff) : terminationDocs({ termination_type: "الإحالة للمعاش لبلوغ سن الستين" }, r.e);
        QRNEXT = { kind: "قرار", title: o.title, subject: r.e && r.e.full_name };
        return fillDoc(w, o.title, o.pages);
      }
      if (a === "bulk") {
        if (g.rows.length > 150 && !confirm(`هيتعمل ${g.rows.length} مستند في ملف واحد، ممكن ياخد وقت. تكمل؟`)) return;
        const w = openDoc("مستندات");
        try {
          const pages = [];
          if (g.retire) g.rows.forEach((x) => pages.push(...terminationDocs({ termination_type: "الإحالة للمعاش لبلوغ سن الستين" }, x.e).pages));
          else {
            const all = await roleRows(key), kindOf = (x) => key === "leaves" ? leaveKind(x.leave_type) : x.secondment_type;
            g.rows.filter((x) => x.end_date).forEach((x) => {
              const rn = renewalOf(x), prior = all.filter((y) => y.employee_id === x.employee_id && kindOf(y) === kindOf(x) && y.start_date && y.start_date < rn.start_date).sort((p, q) => p.start_date.localeCompare(q.start_date));
              pages.push(...(key === "leaves" ? leaveDocs(rn, x.employees, prior) : secondmentDocs(rn, x.employees, prior)).pages);
            });
          }
          QRNEXT = { kind: "مجموعة قرارات", title: `${cfg.title} - ${g.label}`.slice(0, 70) };
          fillDoc(w, `${cfg.title} - ${g.label}`.slice(0, 70), pages);
        } catch (err) { w.document.body.innerHTML = `<div class="bar">تعذّر: ${esc(err.message)}</div>`; }
        return;
      }
      if (a === "mark") {
        if (!confirm(`تسجيل محو جزاء ${r.employees.full_name} بتاريخ اليوم؟`)) return;
        const { error } = await sb.from("penalties").update({ status: "ممحو", erasure_date: today() }).eq("id", r.id);
        if (error) return alertBox("تعذّر: " + error.message);
        delete cache.penalties; return tabAlerts(key, box);
      }
      if (a === "renreg") return openRenewal(key, r);
      if (a === "reg") {
        const pre = key === "promotions" ? { employee_id: r.e.id, employees: r.e, from_level: r.from, to_level: r.incentive ? "" : r.to, effective_date: r.eff }
          : { employee_id: r.e.id, employees: r.e, termination_type: "الإحالة للمعاش لبلوغ سن الستين", termination_date: iso(addD(r.e._ret, 1)), authority: "رئيس الجامعة" };
        location.hash = `#/${key}?t=list`;
        setTimeout(() => openForm(key, null, () => { delete cache[key]; route(); }, pre), 700);
      }
    }));
  }

  // ---------- الإحصائيات
  function countBy(rows, fn) { const m = new Map(); rows.forEach((r) => { const k = fn(r) || "غير محدد"; m.set(k, (m.get(k) || 0) + 1); }); return [...m.entries()].sort((a, b) => b[1] - a[1]); }
  function bars(title, entries, top = 12) {
    const max = Math.max(1, ...entries.map((e) => e[1]));
    return `<div class="card" style="padding:12px 16px"><h3 style="margin:0 0 8px">${title}</h3>${entries.slice(0, top).map(([k, v]) => `
      <div style="display:grid;grid-template-columns:minmax(120px,38%) 1fr 54px;gap:8px;align-items:center;margin:4px 0;font-size:14px">
        <span>${esc(k)}</span><span style="background:#e7edf5;border-radius:4px;height:16px"><span style="display:block;height:16px;border-radius:4px;background:#1f4e79;width:${(v / max * 100).toFixed(1)}%"></span></span><b>${v.toLocaleString("ar-EG")}</b></div>`).join("")}
      ${entries.length > top ? `<p class="hint">+ ${entries.length - top} أخرى</p>` : ""}</div>`;
  }
  async function computeStats(key) {
    const rows = await roleRows(key), t = today(), yr = (s) => (s || "").slice(0, 4) || "غير محدد";
    const ent = countBy(rows, (r) => r.employees.work_entity);
    if (key === "leaves" || key === "secondments") {
      const act = rows.filter((r) => r.start_date && r.start_date <= t && r.end_date && r.end_date >= t);
      return { cards: [["إجمالي السجلات", rows.length], ["سارية اليوم", act.length], ["تنتهي خلال 60 يومًا", rows.filter((r) => r.end_date && r.end_date >= t && daysTo(r.end_date) <= 60).length],
          ["بدون تاريخ نهاية", rows.filter((r) => !r.end_date).length], ["عدد الموظفين", new Set(rows.map((r) => r.employee_id)).size]],
        parts: [[`السارية حسب النوع`, countBy(act, (r) => key === "leaves" ? r.leave_type : r.secondment_type)], ["السارية حسب الاتجاه", countBy(act, (r) => SEC_DIR[r.direction] || r.direction || "مش متسجل")], ...(key === "secondments" ? [["كل الندب حسب الاتجاه", countBy(rows, (r) => SEC_DIR[r.direction] || r.direction || "مش متسجل")]] : []),
          [key === "leaves" ? "السارية حسب الدولة" : "السارية حسب الجهة", countBy(act, (r) => key === "leaves" ? r.destination_country : r.destination_entity)],
          ["السارية حسب جهة العمل", countBy(act, (r) => r.employees.work_entity)], ["كل السجلات حسب سنة البداية", countBy(rows, (r) => yr(r.start_date)).sort((a, b) => b[0].localeCompare(a[0]))]] };
    }
    if (key === "penalties") {
      const act = rows.filter((r) => r.status === "ساري");
      return { cards: [["إجمالي الجزاءات", rows.length], ["سارية", act.length], ["ممحوة", rows.length - act.length], ["مستحقة المحو الآن", act.filter((r) => { const d = erasureDue(r); return d && d <= D(t); }).length],
          ["عدد الموظفين", new Set(rows.map((r) => r.employee_id)).size]],
        parts: [["حسب نوع الجزاء", countBy(rows, (r) => r.penalty_type)], ["حسب السنة", countBy(rows, (r) => yr(r.decision_date)).sort((a, b) => b[0].localeCompare(a[0]))], ["حسب جهة العمل", ent], ["حسب المعتمد", countBy(rows, (r) => r.authority_signed_by)]] };
    }
    if (key === "promotions") {
      const y = t.slice(0, 4);
      return { cards: [["إجمالي الترقيات المسجلة", rows.length], [`ترقيات ${y}`, rows.filter((r) => (r.effective_date || "").startsWith(y)).length], ["عدد الموظفين", new Set(rows.map((r) => r.employee_id)).size]],
        parts: [["حسب المستوى المرقى إليه", countBy(rows, (r) => r.to_level)], ["حسب سنة السريان", countBy(rows, (r) => yr(r.effective_date)).sort((a, b) => b[0].localeCompare(a[0]))], ["حسب جهة العمل", ent]] };
    }
    const y = t.slice(0, 4);
    return { cards: [["إجمالي قرارات إنهاء الخدمة", rows.length], [`إنهاء خدمة ${y}`, rows.filter((r) => (r.termination_date || "").startsWith(y)).length],
        ["معاش (بلوغ السن)", rows.filter((r) => /معاش|سن/.test(r.termination_type || "")).length], ["استقالة", rows.filter((r) => /استقال/.test(r.termination_type || "")).length], ["وفاة", rows.filter((r) => /وفا/.test(r.termination_type || "")).length]],
      parts: [["حسب السبب", countBy(rows, (r) => r.termination_type)], ["حسب السنة", countBy(rows, (r) => yr(r.termination_date)).sort((a, b) => b[0].localeCompare(a[0]))], ["حسب جهة العمل", ent]] };
  }
  async function tabStats(key, box) {
    const cfg = ROLE_SCREENS[key];
    box.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    let S; try { S = await computeStats(key); } catch (err) { box.innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    box.innerHTML = `<div class="no-print" style="text-align:left;margin-bottom:8px"><button class="btn light" id="stPdf">تقرير الإحصائيات PDF/Word</button> <button class="btn light" id="stCsv">Excel</button></div>
      <div class="stats">${S.cards.map(([l, v]) => `<div class="stat"><b>${v.toLocaleString("ar-EG")}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px;margin-top:12px">${S.parts.map(([t, e]) => bars(t, e)).join("")}</div>`;
    $("#stCsv").onclick = () => downloadCsv(`إحصائيات ${cfg.title}`, ["البند", "القيمة", "العدد"],
      [...S.cards.map(([l, v]) => ["ملخص", l, v]), ...S.parts.flatMap(([t, e]) => e.map(([k, v]) => [t, k, v]))]);
    $("#stPdf").onclick = () => {
      const w = openDoc("إحصائيات");
      const summary = `<table class="d r"><tr>${S.cards.map(([l]) => `<th>${esc(l)}</th>`).join("")}</tr><tr>${S.cards.map(([, v]) => `<td class="c"><b>${v}</b></td>`).join("")}</tr></table>`
        + S.parts.map(([t, e]) => `<p><b>${esc(t)}</b></p><table class="d r"><tr><th>البند</th><th style="width:25%">العدد</th></tr>${e.map(([k, v]) => `<tr><td>${esc(k)}</td><td class="c">${v}</td></tr>`).join("")}</table>`).join("");
      fillDoc(w, `إحصائيات ${cfg.title}`, [reportPage({ key, title: `تقرير إحصائي: ${cfg.title}`, sub: `حتى تاريخ ${dm(today())}`, summary })]);
    };
  }

  // ---------- تبويب المذكرات والقرارات: إنشاء مستند لأي موظف + إعدادات الترويسة والتوقيع
  const DOC_KINDS = {
    leaves: [["leave", "مذكرة + قرار إجازة (منح أو تجديد تلقائي)"], ["free", "مذكرة عامة بنص حر"]],
    secondments: [["sec", "قرار ندب (منح أو تجديد تلقائي)"], ["free", "مذكرة عامة بنص حر"]],
    penalties: [["pen", "قرار جزاء"], ["free", "مذكرة عامة بنص حر"]],
    promotions: [["promo", "قرار ترقية فردي"], ["free", "مذكرة عامة بنص حر"]],
    terminations: [["term", "قرار إنهاء خدمة"], ["free", "مذكرة عامة بنص حر"]],
  };
  function tabDocs(key, box) {
    const cfg = ROLE_SCREENS[key];
    const typeField = { leaves: ["leave_type", "نوع الإجازة", LEAVE_TYPES], secondments: ["secondment_type", "النوع", ["ندب"]],
      penalties: ["penalty_type", "الجزاء", ROLE_SCREENS.penalties.fields[0][3]], terminations: ["termination_type", "سبب الإنهاء", ROLE_SCREENS.terminations.fields[0][3]],
      promotions: ["to_level", "إلى مستوى", ROLE_SCREENS.promotions.fields[1][3]] }[key];
    box.innerHTML = `<div class="card" style="padding:14px 18px"><h3 style="margin-top:0">إنشاء مذكرة أو قرار</h3>
      <p class="hint">تقدر كمان تطلع مستند لأي سجل من زرار «مستند» في تبويب السجلات، أو مستندات جماعية من تبويب التنبيهات. المستند بيفتح في نافذة تعدّل فيها أي كلمة، وبعدين تطبعه أو تحفظه PDF أو تنزله Word.</p>
      <form id="dk"><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        <label>نوع المستند<select name="kind">${DOC_KINDS[key].map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
        <label style="grid-column:span 2">الموظف (اكتب الاسم أو الرقم القومي ثم اختر)<input id="dq" autocomplete="off"><select id="ds" size="5" style="display:none"></select></label>
        <label>${typeField[1]}<input name="type" list="dkl"><datalist id="dkl">${typeField[2].map((o) => `<option value="${esc(o)}">`).join("")}</datalist></label>
        ${key === "leaves" || key === "secondments" ? `<label>من<input type="date" name="start"></label><label>المدة بالسنين<input type="number" name="years" value="1" min="1" max="6"></label>
          <label>${key === "leaves" ? "الدولة / المكان" : "إلى جهة"}<input name="place"></label>` : ""}
        ${key === "penalties" ? `<label>أيام الخصم<input type="number" name="days"></label><label>السبب<input name="reason"></label>` : ""}
        ${key === "terminations" ? `<label>تاريخ الإنهاء (فاضي = اليوم التالي لبلوغ الستين)<input type="date" name="date"></label>` : ""}
        ${key === "promotions" ? `<label>اعتبارًا من<input type="date" name="date"></label>` : ""}
      </div><button class="btn">إنشاء المستند</button></form></div>
      <details class="card" style="padding:14px 18px"><summary><b>الترويسة والتوقيعات</b> (مشتركة لكل الأجهزة)</summary>
        <div class="filters" style="grid-template-columns:1fr 1fr;margin-top:10px">
          <label>ترويسة ${cfg.title} (سطر لكل بند؛ {الكادر} يتبدل تلقائيًا)<textarea id="sHead" rows="4">${esc(getSet("head_" + key, HEAD_DEF[key]))}</textarea></label>
          <label>توقيعات المذكرة (العنوان|الاسم في كل سطر)<textarea id="sMemo" rows="4">${esc(signOf("memo"))}</textarea></label>
          <label>توقيع قرار أمين الجامعة<textarea id="sSec" rows="2">${esc(signOf("secretary"))}</textarea></label>
          <label>توقيع قرار رئيس الجامعة<textarea id="sPres" rows="2">${esc(signOf("president"))}</textarea></label>
          <label>توقيع الكشوف والتقارير<textarea id="sRep" rows="2">${esc(signOf("report"))}</textarea></label>
        </div><button class="btn" id="sSave">حفظ</button> <button class="btn light" id="sReset">رجوع للأصلي</button> <span id="sMsg"></span></details>`;
    let emp = null, timer;
    const qi = $("#dq"), sel = $("#ds");
    qi.addEventListener("input", () => {
      emp = null; clearTimeout(timer);
      timer = setTimeout(async () => {
        const q = toEn(qi.value).trim(); if (q.length < 2) { sel.style.display = "none"; return; }
        let qb = sb.from("employees").select(EMPCOLS).eq("archived", false).limit(15);
        qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((acc, w) => acc.ilike("full_name_norm", `%${w}%`), qb);
        const { data } = await qb; sel._data = data || [];
        sel.innerHTML = sel._data.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join("");
        sel.style.display = sel._data.length ? "" : "none";
      }, 300);
    });
    sel.addEventListener("change", () => { emp = sel._data[+sel.value]; qi.value = sel.options[sel.selectedIndex].text; sel.style.display = "none"; });
    $("#dk").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const f = ev.target, kind = f.kind.value, v = (n) => (f[n] ? f[n].value.trim() : "");
      if (kind !== "free" && !emp) return alertBox("اختر الموظف من القائمة الأول.");
      if (kind === "free") { const w = openDoc("مذكرة"); const o = freeMemo(key, emp); QRNEXT = { kind: "مذكرة", title: o.title, subject: emp && emp.full_name }; return fillDoc(w, o.title, o.pages); }
      if (kind === "leave" || kind === "sec") {
        const s = D(v("start")); if (!s) return alertBox("اكتب تاريخ البداية.");
        const n = Math.max(1, Math.min(6, +v("years") || 1));
        const rec = { id: -1, employee_id: emp.id, start_date: iso(s), end_date: iso(addD(addY(s, n), -1)) };
        if (kind === "leave") Object.assign(rec, { leave_type: v("type") || "إجازة خاصة بدون مرتب", destination_country: v("place") });
        else Object.assign(rec, { secondment_type: v("type") || "ندب", destination_entity: v("place"), direction: "من الجامعة إلى جهة أخرى" });
        return docsForRecord(key, rec);
      }
      const w = openDoc("قرار"); let o;
      if (kind === "pen") o = penaltyDocs({ penalty_type: v("type") || BL, deduction_days: +v("days") || null, reason: v("reason") }, emp);
      if (kind === "term") o = terminationDocs({ termination_type: v("type"), termination_date: v("date") || null }, emp);
      if (kind === "promo") o = promotionDecision([{ e: emp, from: emp.job_level, to: v("type") || (nextLevel(emp.job_level) || {}).to, eff: v("date") }], v("date"));
      QRNEXT = { kind: kind === "pen" || kind === "term" || kind === "promo" ? "قرار" : "مستند", title: o.title, subject: emp.full_name };
      fillDoc(w, o.title, o.pages);
    });
    $("#sSave").onclick = () => { putSet("head_" + key, $("#sHead").value); putSet("sign_memo", $("#sMemo").value); putSet("sign_secretary", $("#sSec").value);
      putSet("sign_president", $("#sPres").value); putSet("sign_report", $("#sRep").value); $("#sMsg").textContent = "تم الحفظ ✓"; };
    $("#sReset").onclick = () => { putSet("head_" + key, HEAD_DEF[key]); ["memo", "secretary", "president", "report"].forEach((k) => putSet("sign_" + k, SIGN_DEF[k])); tabDocs(key, box); };
  }

  // ---------- تصدير السجلات الحالية بالفلتر
  async function exportList(key, build, label, fmt) {
    const cfg = ROLE_SCREENS[key];
    const w = fmt === "csv" ? null : openDoc(cfg.title);
    try {
      const rows = await fetchAll(key, `*, employees!inner(${EMPCOLS})`, (q) => build(q.eq("archived", false)));
      const heads = ["الاسم", "الرقم القومي", "جهة العمل", ...cfg.cols.map((c) => c[1])];
      const data = rows.map((r) => [r.employees.full_name, r.employees.national_id, r.employees.work_entity, ...cfg.cols.map(([k, , kind]) => kind === "date" ? dm(r[k]) : r[k] ?? "")]);
      if (fmt === "csv") return downloadCsv(`${cfg.title} - ${label}`, heads, data);
      fillDoc(w, `كشف ${cfg.title} - ${label}`, [reportPage({ key, title: `كشف ${cfg.title}: ${label}`, sub: `حتى تاريخ ${dm(today())}`, cols: heads, rows: data })], { landscape: true });
    } catch (err) { if (w) w.document.body.innerHTML = `<div class="bar">تعذّر: ${esc(err.message)}</div>`; else alertBox(err.message); }
  }

  function buildRoleQuery(cfg, qb, f0, q0, d0) {
    const t = today();
    if (d0 === "none") qb = qb.or("direction.is.null,direction.eq.");
    else if (d0 && SEC_DIR_VAL[d0]) qb = qb.eq("direction", SEC_DIR_VAL[d0]);
    if (cfg.period) {
      if (f0 === "active") qb = qb.lte("start_date", t).gte("end_date", t).or(`return_date.is.null,return_date.gt.${t}`);
      if (f0 === "soon") qb = qb.gte("end_date", t).lte("end_date", addDays(60));
      if (f0 === "ended") qb = qb.lt("end_date", t);
      if (f0 === "noend") qb = qb.is("end_date", null);
      if (f0 === "late") qb = qb.lt("end_date", t).is("return_date", null).not("stage", "in", "(تم التجديد,منتهٍ)");
      if (f0 === "back") qb = qb.not("return_date", "is", null);
    } else if (f0) qb = qb.eq("status", f0);
    const q = toEn(q0).trim();
    if (/^\d{6,}$/.test(q)) qb = qb.like("employees.national_id", `%${q}%`);
    else if (q) norm(q).split(" ").filter(Boolean).forEach((w) => { qb = qb.ilike("employees.full_name_norm", `%${w.replace(/[%_,()]/g, "")}%`); });
    return qb;
  }

  async function pageRole(key, params) {
    const cfg = ROLE_SCREENS[key];
    if (!can(key)) { location.hash = "#/home"; return; }
    document.title = cfg.title + " — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || "list", ro = !has(key);
    const tabLink = (t) => { const u = new URLSearchParams(params); u.set("t", t); u.delete("p"); return `#/${key}?` + u; };
    const main = shell("#/" + key, `
      <div class="card"><div class="emp-head"><h2>${cfg.title}${ro ? ' <span class="badge">اطلاع فقط</span>' : ""}</h2>${ro ? "" : `<button class="btn gold no-print" id="addBtn">+ تسجيل ${cfg.single}</button>`}</div>
        <div class="tabs no-print">${TABS.map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="${tabLink(t)}">${l}${t === "alerts" ? ' <span class="badge" id="alCount" style="display:none"></span>' : ""}</a>`).join("")}</div>
        <div id="formBox"></div><div id="tabBox"></div></div>`);
    if (!ro) $("#addBtn").addEventListener("click", () => openForm(key, null, () => { delete cache[key]; route(); }));
    // عدد التنبيهات على التبويب
    computeAlerts(key).then((A) => {
      const n = A.groups.filter((g) => !/noend|unk|inc|m6/.test(g.id)).reduce((s, g) => s + g.rows.length, 0), el = $("#alCount");
      if (el && n) { el.textContent = n.toLocaleString("ar-EG"); el.style.display = ""; }
      const sb2 = $("#alertStrip");
      if (sb2 && n) sb2.innerHTML = `<div class="msg" style="background:#fff4e5;border:1px solid #f5b971;color:#7a4b00">⚠ ${A.groups.filter((g) => g.rows.length && !/noend|unk|inc|m6/.test(g.id)).map((g) => `${g.label}: <b>${g.rows.length.toLocaleString("ar-EG")}</b>`).join(" — ")} <a href="${tabLink("alerts")}">عرض التنبيهات</a></div>`;
    }).catch(() => {});
    const box = $("#tabBox");
    if (tab === "alerts") return tabAlerts(key, box);
    if (tab === "stats") return tabStats(key, box);
    if (tab === "docs") return tabDocs(key, box);

    const f0 = params.has("f") ? params.get("f") : (cfg.period ? "active" : ""), q0 = params.get("q") || "", pg = Math.max(0, +params.get("p") || 0), PER = 50;
    const d0 = key === "secondments" ? (params.get("d") || "") : "";
    const filters = cfg.period ? PERIOD_FILTERS : (cfg.filters || [["", "الكل"]]);
    const fLabel = (filters.find((x) => x[0] === f0) || ["", "الكل"])[1] + (d0 ? ` — ${SEC_DIR_TABS.find((x) => x[0] === d0)[1]}` : "") + (q0 ? ` — بحث: ${q0}` : "");
    box.innerHTML = `${cfg.note ? `<p class="hint">${cfg.note}</p>` : ""}${key === "secondments" ? `<div class="no-print" id="dirBar" style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px">${SEC_DIR_TABS.map(([v, l]) => { const u = new URLSearchParams(params); u.set("t", "list"); u.delete("p"); if (v) u.set("d", v); else u.delete("d"); return `<a class="btn ${v === d0 ? "" : "light"}" href="#/secondments?${u}">${l} <span class="badge" data-dc="${v}">…</span></a>`; }).join("")}</div>` : ""}<div id="alertStrip"></div>
        <form id="rf" class="filters" style="grid-template-columns:2fr 1.2fr auto">
          <label>بحث باسم الموظف أو رقمه القومي<input id="rq" value="${esc(q0)}"></label>
          <label>عرض<select id="rfil">${filters.map(([v, l]) => `<option value="${v}" ${v === f0 ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <button class="btn">عرض</button></form>
        <div class="no-print" style="margin:4px 0 10px">تصدير الكشف الحالي (${esc(fLabel)}): <button class="btn light" data-x="pdf">PDF / طباعة</button> <button class="btn light" data-x="word">Word</button> <button class="btn light" data-x="csv">Excel</button></div>
        <div id="rlist"><div class="empty">جاري التحميل…</div></div>`;
    $("#rf").addEventListener("submit", (e) => {
      e.preventDefault(); const u = new URLSearchParams(); u.set("f", $("#rfil").value); if ($("#rq").value.trim()) u.set("q", $("#rq").value.trim()); if (d0) u.set("d", d0);
      location.hash = `#/${key}?` + u;
    });
    box.querySelectorAll("button[data-x]").forEach((b) => b.addEventListener("click", () => exportList(key, (q) => buildRoleQuery(cfg, q, f0, q0, d0), fLabel, b.dataset.x)));

    let qb = sb.from(key).select("*, employees!inner(id,full_name,national_id,work_entity)", { count: "exact" }).eq("archived", false);
    qb = buildRoleQuery(cfg, qb, f0, q0, d0);
    if (key === "secondments") SEC_DIR_TABS.forEach(([v]) => buildRoleQuery(cfg, sb.from(key).select("id, employees!inner(id)", { count: "exact", head: true }).eq("archived", false), f0, q0, v)
      .then(({ count: n }) => { const el = document.querySelector(`[data-dc="${v}"]`); if (el) el.textContent = (n || 0).toLocaleString("ar-EG"); }, () => {}));
    const { data, error, count } = await qb.order(cfg.order, { ascending: f0 === "soon", nullsFirst: false }).range(pg * PER, pg * PER + PER - 1);
    if (!document.body.contains(main)) return;
    const lb = $("#rlist");
    if (error) { lb.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    if (!data.length) { lb.innerHTML = `<div class="empty">لا توجد سجلات.</div>`; return; }
    const link = (p) => { const u = new URLSearchParams(params); u.set("p", p); return `#/${key}?` + u; };
    lb.innerHTML = `<div class="table-wrap"><table><thead><tr><th>الموظف</th><th>الرقم القومي</th>${cfg.cols.map((c) => `<th>${c[1]}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>
      ${data.map((r, i) => `<tr><td><a href="#/employee/${r.employees.id}">${esc(r.employees.full_name)}</a><div class="hint">${esc(r.employees.work_entity || "")}</div></td>
        <td class="num">${esc(r.employees.national_id || "")}</td>${cfg.cols.map(([k, , kind]) => `<td>${kind === "pstate" ? pState(r) : cell(r[k], kind)}</td>`).join("")}
        <td class="no-print" style="white-space:nowrap"><button class="btn light" data-i="${i}" data-act="doc">مستند</button>${ro ? "" : ` ${["leaves", "secondments"].includes(key) ? `<button class="btn light" data-i="${i}" data-act="renew">تجديد</button> ${r.return_date ? "" : `<button class="btn light" data-i="${i}" data-act="back">عاد للعمل</button> `}` : ""}${key === "terminations" && !r.reinstated_date ? `<button class="btn light" data-i="${i}" data-act="reinst">عودة للخدمة</button> ` : ""}${key === "penalties" && r.status !== "ممحو" ? `<button class="btn light" data-i="${i}" data-act="erase">محو / سحب</button> ` : ""}<button class="btn light" data-i="${i}" data-act="edit">تعديل</button> <button class="btn light" data-i="${i}" data-act="arch">أرشفة</button>`}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="pager"><span class="hint">${count.toLocaleString("ar-EG")} سجل</span>
        <span>${pg > 0 ? `<a class="btn light" href="${link(pg - 1)}">السابق</a>` : ""} ${(pg + 1) * PER < count ? `<a class="btn light" href="${link(pg + 1)}">التالي</a>` : ""}</span></div>`;
    lb.querySelectorAll("button[data-act]").forEach((b) => b.addEventListener("click", async () => {
      const r = data[+b.dataset.i];
      if (b.dataset.act === "doc") return docsForRecord(key, r);
      if (b.dataset.act === "edit") return openForm(key, r, () => { delete cache[key]; route(); });
      if (b.dataset.act === "back") return openReturn(key, r, () => { delete cache[key]; route(); });
      if (b.dataset.act === "reinst") return endModal($("#formBox"), { title: "عودة للخدمة — " + r.employees.full_name, color: "#1565c0",
        hint: `إنهاء الخدمة (${esc(r.termination_type || "")} في ${dmy(r.termination_date)}) هيفضل متسجل، والموظف هيرجع «بالخدمة» من تاريخ العودة.`,
        dateLabel: "تاريخ العودة للخدمة", reasons: ["إلغاء قرار إنهاء الخدمة", "حكم قضائي بالعودة", "سحب الاستقالة", "عودة بعد الانقطاع"],
        save: async (v) => { delete cache[key]; const { error } = await sb.from("terminations").update({ reinstated_date: v.date, reinstated_decision: v.no || null,
          notes: [r.notes, `عاد للخدمة في ${dm(v.date)}${v.no ? " بقرار " + v.no : ""}${v.why ? " — " + v.why : ""}${v.note ? " — " + v.note : ""}`].filter(Boolean).join(" | ") }).eq("id", r.id); return error && error.message; } });
      if (b.dataset.act === "erase") return endModal($("#formBox"), { title: "محو / سحب الجزاء — " + r.employees.full_name, color: "#6a1b9a",
        hint: `${esc(r.penalty_type || "")}${r.deduction_days ? " " + r.deduction_days + " يوم" : ""} — قرار ${esc(r.decision_number || "-")}.`,
        dateLabel: "تاريخ المحو / السحب", reasons: ["محو الجزاء بانقضاء المدة", "سحب الجزاء بقرار", "إلغاء الجزاء بحكم"],
        save: async (v) => { delete cache[key]; const { error } = await sb.from("penalties").update({ status: "ممحو", erasure_date: v.date,
          notes: [r.notes, `${v.why || "محو"} في ${dm(v.date)}${v.no ? " بقرار " + v.no : ""}${v.note ? " — " + v.note : ""}`].filter(Boolean).join(" | ") }).eq("id", r.id); return error && error.message; } });
      if (b.dataset.act === "renew") return r.end_date ? openRenewal(key, r) : alertBox("السجل ده مالوش تاريخ نهاية، فمينفعش يتحسب تجديده. سجّل تاريخ النهاية الأول من «تعديل».");
      if (!confirm(`أرشفة هذا السجل (${r.employees.full_name})؟ يختفي من القوائم ويبقى في سجل التدقيق.`)) return;
      const { error: e2 } = await sb.from(key).update({ archived: true }).eq("id", r.id);
      if (e2) alertBox("تعذّرت الأرشفة: " + e2.message); else { delete cache[key]; route(); }
    }));
  }

  // نموذج صغير موحّد لأي «إنهاء / عودة» (تاريخ + قرار + سبب)
  function endModal(host, { title, hint, dateLabel, defDate, reasons, color = "#2e7d32", save }) {
    host.innerHTML = `<div class="card" style="background:#f4f8f4;border-color:${color}"><h3>${esc(title)}</h3>${hint ? `<p class="hint">${hint}</p>` : ""}
      <form id="emF" class="filters" style="grid-template-columns:repeat(4,1fr)">
        <label>${esc(dateLabel)}<input type="date" name="d" value="${defDate || today()}" required></label>
        ${reasons ? `<label>السبب<input name="why" list="emR"><datalist id="emR">${reasons.map((x) => `<option value="${esc(x)}">`).join("")}</datalist></label>` : ""}
        <label>رقم القرار (اختياري)<input name="no"></label><label>ملاحظة<input name="nt"></label>
        <span><button class="btn">حفظ</button> <button type="button" class="btn light" id="emC">إلغاء</button></span></form></div>`;
    host.scrollIntoView({ behavior: "smooth" });
    host.querySelector("#emC").onclick = () => { host.innerHTML = ""; };
    host.querySelector("#emF").onsubmit = async (ev) => { ev.preventDefault(); const f = ev.target;
      const err = await save({ date: f.d.value, why: f.why ? f.why.value.trim() : "", no: f.no.value.trim(), note: f.nt.value.trim() });
      if (err) return alertBox(/column|left_date|reinstated/.test(err) ? "محتاج تحديث قاعدة البيانات (الإصدار 33). شغّل update_all.py." : err);
      host.innerHTML = ""; route(); };
  }
  // حالة الإجازة / الندب: ساري، عاد للعمل، انتهى، تم التجديد، انتهى ومتسجلش عودة
  function pState(r) {
    const t = today(), tag0 = (txt, c) => `<span class="badge" style="background:${c};color:#fff;padding:2px 8px;border-radius:10px;font-size:12px;white-space:nowrap">${txt}</span>`;
    if ("termination_type" in r) return r.reinstated_date ? tag0("عاد للخدمة " + dmy(r.reinstated_date), "#2e7d32") : r.termination_date > t ? tag0("لسه مجاش ميعاده", "#b54708") : tag0("منتهية خدمته", "#912018");
    const tag = (txt, c) => `<span class="badge" style="background:${c};color:#fff;padding:2px 8px;border-radius:10px;font-size:12px;white-space:nowrap">${txt}</span>`;
    if (r.return_date) return tag("عاد للعمل " + dmy(r.return_date), "#2e7d32");
    if (r.stage === "تم التجديد") return tag("تم التجديد", "#1565c0");
    if (r.stage === "منتهٍ") return tag("منتهٍ", "#607d8b");
    if (!r.end_date) return tag("بدون تاريخ نهاية", "#8d6e63");
    if (r.start_date && r.start_date > t) return tag("لم يبدأ", "#78909c");
    if (r.end_date >= t) return tag("ساري", "#0277bd");
    return tag("انتهى — متسجلش عودة", "#c62828");
  }
  // تسجيل العودة للعمل (انتهاء الندب أو قطع الإجازة قبل ميعادها أو بعده)
  function openReturn(key, r, done) {
    const box = $("#formBox"), single = key === "leaves" ? "الإجازة" : "الندب";
    const def = r.end_date && r.end_date < today() ? addDaysTo(r.end_date, 1) : today();
    box.innerHTML = `<div class="card" style="background:#eef7ee;border-color:#2e7d32"><h3>تسجيل العودة للعمل — ${esc(r.employees ? r.employees.full_name : "")}</h3>
      <p class="hint">${esc(r.leave_type || r.secondment_type || "")} من ${dmy(r.start_date)} إلى ${dmy(r.end_date) || "—"}. تاريخ نهاية ${single} هيتعدّل لليوم اللي قبل العودة، والمدة القديمة بتفضل في الملاحظات.</p>
      <form id="rtF" class="filters" style="grid-template-columns:repeat(4,1fr)">
        <label>تاريخ العودة (استلام العمل)<input type="date" name="rd" value="${def}" required></label>
        <label>رقم قرار العودة / الإنهاء (اختياري)<input name="rn"></label>
        <label>تاريخ القرار<input type="date" name="rdd"></label>
        <label>ملاحظة<input name="rx" placeholder="مثلًا: قطع الإجازة بناءً على طلبه"></label>
        <span><button class="btn">حفظ العودة</button> <button type="button" class="btn light" id="rtC">إلغاء</button></span></form></div>`;
    box.scrollIntoView({ behavior: "smooth" });
    $("#rtC").onclick = () => { box.innerHTML = ""; };
    $("#rtF").onsubmit = async (ev) => {
      ev.preventDefault(); const f = ev.target, rd = f.rd.value;
      if (r.start_date && rd <= r.start_date) return alertBox("تاريخ العودة لازم يكون بعد تاريخ البداية (" + dmy(r.start_date) + ").");
      const newEnd = addDaysTo(rd, -1);
      const note = [r.notes, `عاد للعمل في ${dm(rd)}${f.rn.value ? " بقرار " + f.rn.value : ""}${r.end_date && r.end_date !== newEnd ? ` (كانت تنتهي ${dm(r.end_date)})` : ""}${f.rx.value ? " — " + f.rx.value : ""}`].filter(Boolean).join(" | ");
      const { error } = await sb.from(key).update({ return_date: rd, return_decision: f.rn.value || null, return_decision_date: f.rdd.value || null,
        end_date: !r.end_date || newEnd < r.end_date || r.end_date < rd ? newEnd : r.end_date, stage: "عاد للعمل", notes: note }).eq("id", r.id);
      if (error) return alertBox(/return_date/.test(error.message) ? "محتاج تحديث قاعدة البيانات (الإصدار 32). شغّل update_all.py." : error.message);
      box.innerHTML = ""; done && done();
    };
  }
  const addDaysTo = (iso, n) => { const d = D(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  // ================================================================ محرك القواعد: فحص قبل الحفظ (الإصدار 40)
  // block = يمنع الحفظ (قاعدة قانونية صريحة)، warn = تنبيه والقرار ليك
  const yrsBetween = (a, b) => (D(b) - D(a)) / 864e5 / 365.25;
  const spanDays = (x, endKey) => { const s = D(x.start_date), en = D(x.return_date && x.end_date && x.return_date < x.end_date ? x.return_date : x[endKey || "end_date"]); return s && en && en >= s ? Math.round((en - s) / 864e5) + 1 : 0; };
  // موانع الترقية (المادة 65): جزاء خصم أكتر من 10 أيام أو أشد لسه ما اتمحاش، أو إجازة بدون أجر / إعارة وقت السريان
  async function promoBlockers(ids, eff) {
    const out = new Map(), add = (id, s) => { if (!out.has(id)) out.set(id, []); out.get(id).push(s); };
    for (let i = 0; i < ids.length; i += 300) {
      const c = ids.slice(i, i + 300);
      const [{ data: pens }, { data: lvs }] = await Promise.all([
        sb.from("penalties").select("employee_id,penalty_type,deduction_days,penalty_date,decision_date,status").in("employee_id", c).eq("archived", false).eq("status", "ساري"),
        sb.from("leaves").select("employee_id,leave_type,start_date,end_date,return_date").in("employee_id", c).eq("archived", false).lte("start_date", eff)]);
      (pens || []).forEach((p) => {
        const t = norm(p.penalty_type || ""), d = +p.deduction_days || 0;
        const heavy = /خصم/.test(t) ? d > 10 : !/انذار|تنبيه|لوم/.test(t);
        if (!heavy) return;
        const due = erasureDue(p); if (due && due <= D(eff)) return;
        add(p.employee_id, `عليه جزاء «${p.penalty_type || ""}${d ? " " + d + " يوم" : ""}» لسه ما اتمحاش${due ? ` (يستحق المحو ${dm(due)})` : ""}`);
      });
      (lvs || []).forEach((l) => { const en = l.return_date || l.end_date; if (en && en < eff) return; add(l.employee_id, `في «${l.leave_type || "إجازة"}» وقت السريان (الترقية بعد العودة)`); });
    }
    return out;
  }
  // الوظائف الخالية الممولة في مستوى معين من استمارة 5 (لو المستخدم يقدر يشوفها)
  let budgetRowsCache = null;
  async function vacancyAt(level, asOf) {
    const pl = parseLevel(level); if (pl.i < 0 || !pl.letter) return null;
    const lk = `${pl.i + 1}|${pl.letter}`;
    const rows = budgetRowsCache || (budgetRowsCache = await fetchAll("budget_rows", "id,sheet,lkey,funded"));
    const R = rows.filter((r) => r.sheet === "rep" && r.lkey === lk); if (!R.length) return null;
    const { data: calc, error } = await sb.rpc("budget_calc", { as_of: asOf }); if (error) return null;
    const occ = new Map((calc || []).map((c) => [c.row_id, c.occupied]));
    const f = R.reduce((s, r) => s + (+r.funded || 0), 0), o = R.reduce((s, r) => s + (occ.get(r.id) || 0), 0);
    return { f, o, vac: f - o };
  }
  async function ruleChecks(key, rec, row, empId) {
    const block = [], warn = [];
    const { data: emp } = await sb.from("employees").select(EMPCOLS).eq("id", empId).maybeSingle();
    if (!emp) return { block, warn };
    if (key === "leaves") {
      const kind = leaveKind(rec.leave_type);
      if (kind === "child" && rec.start_date && rec.end_date) {
        if (!P(emp).fem) warn.push("إجازة رعاية الطفل في المادة 53 بند 3 للموظفة، والموظف ده مسجل ذكر. (LV-04)");
        if (addY(D(rec.start_date), 2) < D(rec.end_date)) warn.push("مدة رعاية الطفل في المرة الواحدة أكتر من سنتين. (المادة 53 بند 3 — LV-04)");
        const { data: prev } = await sb.from("leaves").select("id,leave_type,start_date,end_date,return_date").eq("employee_id", empId).eq("archived", false);
        const used = (prev || []).filter((x) => leaveKind(x.leave_type) === "child" && (!row || x.id !== row.id)).reduce((s, x) => s + spanDays(x), 0);
        const tot = used + spanDays(rec), cap = Math.round(6 * 365.25);
        if (tot > cap + 1) warn.push(`إجمالي رعاية الطفل طول الخدمة هيبقى حوالي ${(tot / 365.25).toFixed(1)} سنة، والحد الأقصى 6 سنين (المتبقي قبل المدة دي حوالي ${Math.max(0, (cap - used) / 365.25).toFixed(1)} سنة). (المادة 53 بند 3 — LV-04)`);
      }
      if (kind === "spouse" && !rec.destination_country) warn.push("مرافقة الزوج/الزوجة: اكتب الدولة، والمستندات المطلوبة: سفر الزوج/الزوجة للعمل أو الدراسة 6 شهور على الأقل وإثبات الزوجية. (المادة 53 بند 1 — LV-05)");
      if (!row && /اعار/.test(norm(rec.leave_type || "")) && !rec.notes) warn.push("الإعارة ما تبدأش قبل تحديد الأجر والاشتراكات والمدة كتابة — اكتب الاتفاق في الملاحظات. (LV-07)");
    }
    if (key === "secondments" && /^من الجامعة/.test(rec.direction || "") && rec.start_date && rec.end_date) {
      const { data: prev } = await sb.from("secondments").select("id,direction,start_date,end_date,return_date").eq("employee_id", empId).eq("archived", false);
      const used = (prev || []).filter((x) => /^من الجامعة/.test(x.direction || "") && (!row || x.id !== row.id)).reduce((s, x) => s + spanDays(x), 0);
      const tot = used + spanDays(rec);
      if (tot > Math.round(4 * 365.25) + 1) warn.push(`الندب خارج الجامعة حده الأقصى 4 سنين، وإجمالي مدد الندب للموظف ده هيبقى حوالي ${(tot / 365.25).toFixed(1)} سنة. والندب ما بيتحولش لنقل لوحده. (المادة 33 — MV-03)`);
    }
    if (key === "penalties") {
      const t = norm(rec.penalty_type || "");
      if (!row && (!rec.decision_number || !rec.decision_date || !rec.authority_signed_by)) block.push("لازم رقم قرار الجزاء وتاريخه والمعتمد: الموارد البشرية بتسجل جزاء صادر بقرار، مش بتنشئه. (DS-03)");
      if (rec.status === "ممحو" && /فصل|احاله.*معاش/.test(t)) block.push("الفصل والإحالة للمعاش ما بيتمحوش. (المادة 67 — DS-02)");
      if (rec.status === "ممحو" && rec.erasure_date) { const due = erasureDue(rec); if (due && D(rec.erasure_date) < due) warn.push(`المحو قبل ميعاده: الجزاء ده يستحق المحو في ${dm(due)}. (المادة 67 — DS-01)`); }
    }
    if (key === "promotions" && !row) {
      const from = rec.from_level || emp.job_level, nx = nextLevel(from), eff = rec.effective_date;
      const nk = (s) => norm(s || "").replace(/[\s()]/g, "");
      if (nx && !nx.incentive && rec.to_level && nk(rec.to_level) !== nk(nx.to)) warn.push(`المستوى التالي بالأقدمية بعد «${from}» هو «${nx.to}» مش «${rec.to_level}». (PR-04)`);
      if (nx && nx.incentive && rec.to_level && parseLevel(rec.to_level).i >= 0) warn.push(`الموظف في «${from}»: بعد 3 سنين فيه بيتمنح حافز مش ترقية بالأقدمية. (PR-04)`);
      if (nx && emp.grade_date && eff) { const due = addY(D(emp.grade_date), nx.wait); if (due > D(eff)) warn.push(`المدة البينية مش مكتملة: تاريخ المستوى ${dm(emp.grade_date)} + ${nx.wait === 1 ? "سنة" : nx.wait + " سنين"} = ${dm(due)}، وتاريخ السريان ${dm(eff)}. (PR-02)`); }
      if (emp.employment_status && !/مثبت/.test(emp.employment_status)) warn.push(`حالة التوظيف «${emp.employment_status}» مش «مثبت». (PR-02)`);
      if (eff) { const bl = await promoBlockers([empId], eff).catch(() => new Map()); (bl.get(empId) || []).forEach((x) => warn.push(x + ". (المادة 65 — PR-06)")); }
      if (rec.to_level && eff) { const v = await vacancyAt(rec.to_level, eff).catch(() => null); if (v && v.vac <= 0) warn.push(`مفيش وظيفة خالية ممولة في مستوى «${rec.to_level}» في استمارة 5 (الممول ${v.f} والمشغول ${v.o}). (PR-01)`); }
    }
    if (key === "terminations") {
      const t = norm(rec.termination_type || ""), d = rec.termination_date;
      if (/مبكر/.test(t)) {
        if (emp.birth_date && d && yrsBetween(emp.birth_date, d) < 50) block.push(`المعاش المبكر شرطه تجاوز سن الخمسين، والموظف عمره ${yrsBetween(emp.birth_date, d).toFixed(1)} سنة في تاريخ الإنهاء. (المادة 70 — TR-02)`);
        const { data: pens } = await sb.from("penalties").select("id").eq("employee_id", empId).eq("archived", false).eq("status", "ساري").limit(1);
        if ((pens || []).length) warn.push("عليه جزاء ساري — اتأكد إن مفيش إجراءات تأديبية مانعة. (المادة 70 — TR-02)");
      } else if (/ستين/.test(t) && emp.birth_date && d) {
        const r60 = addY(D(emp.birth_date), 60);
        if (![iso(r60), iso(addD(r60, 1))].includes(d)) warn.push(`الموظف بيبلغ الستين في ${dm(r60)}، والسيستم بينهي الخدمة من اليوم التالي ${dm(addD(r60, 1))} — والتاريخ المكتوب ${dm(d)}. (المادة 69 بند 1 — TR-01)`);
      }
      if (/استقال/.test(t) && !rec.decision_number) warn.push("الاستقالة مش مقبولة بمجرد تقديمها — لازم قرار بالبت فيها. (TR-03)");
      if (/خمسه عشر/.test(t)) warn.push("الانقطاع 15 يوم متتالية: اتأكد إن مهلة الـ15 يوم لتقديم العذر خلصت قبل القرار. (المادة 69 بند 5 — TR-04)");
      if (/ثلاثين/.test(t)) warn.push("الانقطاع 30 يوم غير متصلة: لازم إنذار وتمكين الموظف من تقديم عذره قبل القرار. (المادة 69 بند 6 — TR-05)");
      if (/وفا|لياقه|جنسيه|اجنبيه|حكم|تاديب|عزل|بغير الطريق/.test(t) && !rec.decision_number) warn.push("السبب ده لازم يتسجل بمستند رسمي نهائي — اكتب رقم القرار أو الحكم. (TR-06)");
    }
    return { block, warn };
  }

  function openForm(key, row, done, pre) {
    const cfg = ROLE_SCREENS[key], box = $("#formBox");
    const input = ([k, label, type, opts, req]) => {
      const v = row ? row[k] ?? "" : pre && pre[k] != null ? pre[k] : (k === "status" ? "ساري" : (k === "secondment_type" ? "ندب" : ""));
      const r = req ? "required" : "";
      if (type === "select") return `<label>${label}<select name="${k}" ${r}>${opts.map((o) => `<option value="${esc(o)}" ${String(v) === o ? "selected" : ""}>${SEC_DIR[o] || o || "—"}</option>`).join("")}</select></label>`;
      if (type === "list") return `<label>${label}<input name="${k}" list="dl_${k}" value="${esc(v)}" ${r}><datalist id="dl_${k}">${opts.map((o) => `<option value="${esc(o)}">`).join("")}</datalist></label>`;
      if (type === "textarea") return `<label style="grid-column:1/-1">${label}<input name="${k}" value="${esc(v)}"></label>`;
      return `<label>${label}<input name="${k}" type="${type === "date" ? "date" : type === "number" ? "number" : "text"}" value="${esc(v)}" ${r}></label>`;
    };
    box.innerHTML = `<div class="card" style="background:#fbf8ee;border-color:var(--gold)">
      <h3>${row ? "تعديل " + cfg.single : pre && pre._from ? "تجديد " + cfg.single + " (سجل جديد — المدة القديمة بتفضل في السجل)" : "تسجيل " + cfg.single + " جديد"}</h3><div id="fmsg"></div>${key === "secondments" && !row && (isAdmin() || has("secondments") || has("service_docs")) ? `<p class="hint">منتدب من خارج الجامعة وملوش ملف؟ <a href="#/employee/new?ext=1">أضف بياناته الأول</a>.</p>` : ""}
      <form id="ef"><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        ${row ? `<label>الموظف<input value="${esc(row.employees.full_name)} — ${esc(row.employees.national_id || "")}" disabled></label>`
          : `<label style="grid-column:1/-1">الموظف (اكتب الاسم أو الرقم القومي ثم اختر)<input id="empq" autocomplete="off" required value="${pre && pre.employees ? esc(pre.employees.full_name + " — " + (pre.employees.national_id || "")) : ""}"><select id="emps" size="5" style="display:none"></select></label>`}
        ${cfg.fields.map(input).join("")}</div>
        <button class="btn">حفظ</button> <button type="button" class="btn light" id="fcancel">إلغاء</button></form></div>`;
    box.scrollIntoView({ behavior: "smooth" });
    $("#fcancel").addEventListener("click", () => { box.innerHTML = ""; });
    let empId = row ? row.employee_id : pre ? pre.employee_id : null, timer;
    if (!row) {
      const qi = $("#empq"), sel = $("#emps");
      qi.addEventListener("input", () => {
        empId = null; clearTimeout(timer);
        timer = setTimeout(async () => {
          const q = toEn(qi.value).trim(); if (q.length < 2) { sel.style.display = "none"; return; }
          let qb = sb.from("employees").select("id,full_name,national_id,work_entity").eq("archived", false).limit(15);
          qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((acc, w) => acc.ilike("full_name_norm", `%${w}%`), qb);
          const { data } = await qb;
          sel.innerHTML = (data || []).map((e) => `<option value="${e.id}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join("");
          sel.style.display = data && data.length ? "" : "none";
        }, 300);
      });
      sel.addEventListener("change", () => { empId = +sel.value; qi.value = sel.options[sel.selectedIndex].text; sel.style.display = "none"; });
    }
    const form = $("#ef");
    if (key === "leaves") form.destination_country.addEventListener("change", () => {
      const c = form.destination_country.value.trim();
      if (c && !form.direction.value) form.direction.value = EGYPT_RX.test(c) ? "بالداخل" : (/جامع/.test(c) ? "غير محدد" : "بالخارج");
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = $("#fmsg");
      if (!empId) { msg.innerHTML = `<div class="msg err">اختر الموظف من القائمة.</div>`; return; }
      const rec = {};
      cfg.fields.forEach(([k, , type]) => { const v = form[k].value.trim(); rec[k] = v === "" ? null : (type === "number" ? +v : v); });
      // سنة مكتوبة برقمين (مثلاً 08/12/26 تتحفظ 0026): تتصلح تلقائي لـ 20xx، وأي سنة خارج 1900–2100 تتوقف برسالة واضحة
      { const fixed = [], bad = [];
        cfg.fields.forEach(([k, lbl, type]) => {
          if (type !== "date" || !rec[k]) return;
          const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rec[k]); if (!m) return;
          const y = +m[1];
          if (y < 100) { rec[k] = `${y + 2000}-${m[2]}-${m[3]}`; form[k].value = rec[k]; fixed.push(`${lbl}: ${m[3]}/${m[2]}/${y + 2000}`); }
          else if (y < 1900 || y > 2100) bad.push(`${lbl} (${m[3]}/${m[2]}/${m[1]})`);
        });
        if (bad.length) { msg.innerHTML = `<div class="msg err">⛔ السنة غير منطقية في: ${bad.map(esc).join("، ")} — صحّحها وأعد الحفظ.</div>`; return; }
        if (fixed.length) msg.innerHTML = `<div class="msg">تم تصحيح السنة تلقائيًا → ${fixed.map(esc).join("، ")}</div>`; }
      if (rec.start_date && rec.end_date && rec.end_date < rec.start_date) { msg.innerHTML = `<div class="msg err">تاريخ النهاية قبل البداية.</div>`; return; }
      if (key === "penalties" && rec.status === "ممحو" && !rec.erasure_date) { msg.innerHTML = `<div class="msg err">الجزاء الممحو يحتاج تاريخ المحو.</div>`; return; }
      if (key === "promotions" && !row && !rec.from_level) {
        const { data: emp } = await sb.from("employees").select("job_level").eq("id", empId).maybeSingle(); rec.from_level = emp ? emp.job_level : null;
      }
      const rk = await ruleChecks(key, rec, row, empId).catch(() => ({ block: [], warn: [] }));
      if (rk.block.length) { msg.innerHTML = `<div class="msg err">⛔ ${rk.block.map(esc).join("<br>⛔ ")}</div>`; return; }
      if (rk.warn.length && !confirm("⚠ تنبيهات محرك القواعد:\n\n• " + rk.warn.join("\n• ") + "\n\nOK = احفظ برضه\nCancel = ارجع أراجع")) { msg.innerHTML = `<div class="msg">⚠ ${rk.warn.map(esc).join("<br>⚠ ")}</div>`; return; }
      let asNew = false;
      if (row && ["leaves", "secondments"].includes(key) && rec.start_date && row.end_date && rec.start_date > row.end_date) {
        asNew = confirm("تاريخ البداية الجديد بعد نهاية المدة القديمة، يعني ده تجديد.\n\nOK = يتسجل كسجل جديد والمدة القديمة تفضل زي ما هي (الأفضل)\nCancel = تتعدّل المدة القديمة نفسها");
      }
      let res = row && !asNew ? await sb.from(key).update(rec).eq("id", row.id) : await sb.from(key).insert(Object.assign(rec, { employee_id: empId }));
      // منع التعارض: لو الفترة متداخلة مع إجازة/ندب تاني أو بعد إنهاء الخدمة، السيستم بيوقف ويسأل
      if (res.error && /^تعارض:/.test(res.error.message || "") && ["leaves", "secondments"].includes(key)) {
        if (!confirm(`⚠ ${res.error.message}\n\nالفترة دي متعارضة مع اللي متسجل. اتأكد من التواريخ.\n\nOK = سجّلها برضه (لو متأكد إن ده صح)\nCancel = ارجع أعدّل التواريخ`)) { msg.innerHTML = `<div class="msg err">${esc(res.error.message)}</div>`; return; }
        rec.conflict_ok = true;
        res = row && !asNew ? await sb.from(key).update(rec).eq("id", row.id) : await sb.from(key).insert(Object.assign(rec, { employee_id: empId }));
      }
      if (res.error) { msg.innerHTML = `<div class="msg err">${/اتقفل/.test(res.error.message || "") ? "🔒 " : "تعذّر الحفظ: "}${esc(res.error.message)}</div>`; return; }
      const fromId = asNew ? row.id : pre && pre._from;
      if (fromId && ["leaves", "secondments"].includes(key)) await sb.from(key).update({ stage: "تم التجديد" }).eq("id", fromId);
      box.innerHTML = `<div class="msg ok">تم الحفظ.</div>`; setTimeout(done, 600);
    });
  }

  // ---------------------------------------------------------------- شاشات قيد الإنشاء

  // ================================================================ الصادر والوارد وخط سير الموضوعات
  HEAD_DEF.sadir = "الإدارة العامة لعمليات الموارد البشرية\nالمكتب الفني للمدير العام";
  const S_AUTHS = ["المدير العام", "رئيس الإدارة المركزية", "أمين الجامعة", "نائب رئيس الجامعة لشئون التعليم والطلاب", "نائب رئيس الجامعة لشئون الدراسات العليا والبحوث", "رئيس الجامعة"];
  const S_CATS = ["الموارد البشرية", "أعضاء هيئة التدريس"];
  // دليل أعضاء هيئة التدريس لبحث صاحب الشأن (بيتحمّل مرة وبيتخزّن 5 دقايق)
  let sFacCache = null;
  async function sadirFac() {
    if (sFacCache && Date.now() - sFacCache.t < 300000) return sFacCache.L;
    let L = [];
    try { L = (await fetchAll("fac_people", "id,nid,name,title_prefix,rank,college,dept,archived")).filter((p) => !p.archived).map((p) => ({ ...p, _n: norm(p.name) })); } catch (e) { L = []; }
    sFacCache = { t: Date.now(), L }; return L;
  }
  const facLink = (id, name) => (canFac() ? `<a href="#/fac?t=dir&p=${id}">${esc(name || "")}</a>` : esc(name || ""));
  const S_OFFICES = ["مكتب رئيس الإدارة المركزية", "مكتب أمين الجامعة", "مكتب رئيس الجامعة", "مكتب نائب رئيس الجامعة لشئون الدراسات العليا والبحوث", "مكتب نائب رئيس الجامعة لشئون التعليم والطلاب"];
  const S_DOCT = ["مذكرة", "قرار", "مذكرة وقرار"];
  const S_KINDS = ["ترقيات", "تعيينات", "إجازات", "نقل وندب وإعارة", "إنهاء خدمة ومعاشات", "جزاءات وتحقيقات", "شئون مالية", "إفادات وشهادات", "تظلمات وشكاوى", "أخرى"];
  const S_ACTS = { refer: ["إحالة إلى", "to"], present: ["عرض على", "auth"], approve: ["اعتماد", "auth"], ret: ["رجع للتعديل من", "auth"], resub: ["أُعيد العرض بعد التعديل على", "auth"],
    send: ["نزول إلى", "office"], reject: ["لم تتم الموافقة من", "auth"], issue: ["صدر إلى", "to"], done: ["تم الانتهاء والحفظ", ""], reply: ["رد الموظف المختص", ""], note: ["ملاحظة", ""] };
  const S_STAT = { new: ["جديد", "#475467"], ref: ["محال", "#175cd3"], pres: ["معروض – في انتظار الاعتماد", "#b54708"], app: ["معتمد", "#067647"], ret: ["مرتجع للتعديل", "#b42318"],
    rej: ["لم تتم الموافقة", "#912018"], iss: ["صدر", "#0e7090"], done: ["تم الانتهاء", "#344054"], rep: ["رد الموظف", "#6941c6"] };
  const S_OPEN = ["new", "ref", "pres", "ret", "rep"];
  const LATE = 7;
  const stBadge = (s) => `<span class="badge" style="background:${(S_STAT[s] || ["", "#667085"])[1]};color:#fff">${(S_STAT[s] || [s])[0]}</span>`;
  const daysSince = (ts) => ts ? Math.floor((Date.now() - new Date(ts).getTime()) / 864e5) : 0;
  let staffCache = null;
  async function staff() {
    if (staffCache) return staffCache;
    const { data } = await sb.rpc("list_staff"); staffCache = data || []; return staffCache;
  }
  const staffName = (id) => ((staffCache || []).find((s) => s.id === id) || {}).display_name || "";
  const canSadir = () => has("correspondence") || has("fac_correspondence");
  const sadirCats = () => isAdmin() ? S_CATS : [...(has("correspondence") ? [S_CATS[0]] : []), ...(has("fac_correspondence") ? [S_CATS[1]] : [])];

  async function uploadTopicFiles(topicId, files, sheet) {
    const out = [];
    for (const [i, f] of [...files].entries()) {
      const ext = (f.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
      const path = sheet ? `sheets/${sheet.date}/${Date.now()}-${i}.${ext}` : `${topicId}/${Date.now()}-${i}.${ext}`;
      const up = await sb.storage.from("topics").upload(path, f, { contentType: f.type });
      if (up.error) throw new Error(`${f.name}: ${up.error.message}`);
      const rec = { topic_id: sheet ? null : topicId, file_path: path, file_name: f.name };
      if (sheet) Object.assign(rec, { sheet_date: sheet.date, sheet_cat: sheet.cat });
      const ins = await sb.from("topic_files").insert(rec);
      if (ins.error) throw new Error(ins.error.message);
      out.push(path);
    }
    return out;
  }
  async function signedUrl(path) { const { data } = await sb.storage.from("topics").createSignedUrl(path, 900); return data && data.signedUrl; }

  // ---------- الشاشة الرئيسية للصادر والوارد
  const S_TABS = [["list", "السجل"], ["new", "قيد موضوع"], ["alerts", "المتأخرة"], ["sheet", "كشف التسليم"], ["archive", "الكشوف الموقعة"], ["stats", "الإحصائيات"]];
  async function pageSadir(params) {
    if (!(can("correspondence") || has("fac_correspondence"))) { location.hash = "#/home"; return; }
    document.title = "الصادر والوارد — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || "list";
    const tabs = S_TABS.filter(([t]) => canSadir() || !["new", "archive"].includes(t) || t === "archive");
    shell("#/sadir", `<div class="card"><div class="emp-head"><h2>الصادر والوارد وخط سير الموضوعات</h2>${canSadir() ? `<a class="btn gold no-print" href="#/sadir?t=new">+ قيد موضوع</a>` : ""}</div>
      <div class="tabs no-print">${tabs.filter(([t]) => canSadir() || t !== "new").map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/sadir?t=${t}">${l}${t === "alerts" ? ' <span class="badge" id="sLate" style="display:none"></span>' : ""}</a>`).join("")}</div>
      <div id="sBox"></div></div>`);
    await staff();
    sadirLate().then((g) => { const n = g.reduce((s, x) => s + x.rows.length, 0), el = $("#sLate"); if (el && n) { el.textContent = n.toLocaleString("ar-EG"); el.style.display = ""; } }).catch(() => {});
    const box = $("#sBox");
    if (tab === "new" && canSadir()) return topicForm(box, null);
    if (tab === "alerts") return sadirAlerts(box);
    if (tab === "sheet") return sadirSheet(box);
    if (tab === "archive") return sadirArchive(box);
    if (tab === "stats") return sadirStats(box);
    return sadirList(box, params);
  }

  function sadirQuery(qb, f) {
    if (f.dir) qb = qb.eq("direction", f.dir);
    if (f.st === "open") qb = qb.in("status", S_OPEN); else if (f.st) qb = qb.eq("status", f.st);
    if (f.cat) qb = qb.eq("category", f.cat);
    if (f.kind) qb = qb.eq("kind", f.kind);
    if (f.from) qb = qb.gte("reg_date", f.from);
    if (f.to) qb = qb.lte("reg_date", f.to);
    if (f.late) qb = qb.in("status", S_OPEN).lt("last_action_at", new Date(Date.now() - LATE * 864e5).toISOString());
    const q = toEn(f.q || "").trim().replace(/[%,()]/g, "");
    if (q) qb = qb.or(`subject.ilike.%${q}%,person_name.ilike.%${q}%,reg_no.ilike.%${q}%,party.ilike.%${q}%,person_nid.ilike.%${q}%`);
    return qb.eq("archived", false);
  }
  // حذف موضوع بالكامل (إجراءاته ومرفقاته وملفاته) — لصاحب صلاحية الصادر والوارد أو مدير النظام. التدقيق بيسجّل اللي اتحذف.
  async function deleteTopic(t) {
    if (!(isAdmin() || has("correspondence") || has("fac_correspondence"))) return false;
    const label = `${t.direction} رقم ${t.reg_no || "—"} (${t.subject || ""})`;
    if (!confirm(`حذف نهائي للموضوع:\n${label}\n\nهيتمسح معاه كل الإجراءات والمرفقات ومبيرجعش. تكمل؟`)) return false;
    const { data, error } = await sb.rpc("delete_topic", { tid: t.id });
    if (error) { alertBox(/delete_topic|function|schema cache/i.test(error.message || "") ? "محتاج تشغيل ملف 101_delete_topics.sql في Supabase الأول." : "تعذّر الحذف: " + error.message); return false; }
    const paths = (data || []).filter(Boolean);
    if (paths.length) { try { await sb.storage.from("topics").remove(paths); } catch (e) { /* الملفات اليتيمة مش مشكلة في السجل */ } }
    return true;
  }
  const topicRow = (r) => [r.direction, r.reg_no || "", dm(r.reg_date), r.person_name || "", r.subject, r.party || "", (S_STAT[r.status] || [r.status])[0], r.current_target || "", staffName(r.assigned_to)];
  const TOPIC_HEADS = ["النوع", "رقم الوارد/الصادر", "التاريخ", "صاحب الشأن", "الموضوع", "الجهة", "الحالة", "عند", "الموظف المختص"];

  async function sadirList(box, params) {
    const f = Object.fromEntries(["q", "dir", "st", "cat", "kind", "from", "to", "late"].map((k) => [k, params.get(k) || ""]));
    const pg = Math.max(0, +params.get("p") || 0), PER = 50;
    const opt = (arr, v) => arr.map((o) => Array.isArray(o) ? `<option value="${o[0]}" ${o[0] === v ? "selected" : ""}>${o[1]}</option>` : `<option ${o === v ? "selected" : ""}>${o}</option>`).join("");
    box.innerHTML = `<form id="sf" class="filters" style="grid-template-columns:2fr repeat(4,1fr)">
        <label>بحث (الموضوع، صاحب الشأن، الرقم، الجهة)<input name="q" value="${esc(f.q)}"></label>
        <label>النوع<select name="dir"><option value="">الكل</option>${opt(["وارد", "صادر", "متابعة"], f.dir)}</select></label>
        <label>الحالة<select name="st"><option value="">الكل</option><option value="open" ${f.st === "open" ? "selected" : ""}>مفتوح (لم ينته)</option>${opt(Object.entries(S_STAT).map(([k, v]) => [k, v[0]]), f.st)}</select></label>
        <label>الفئة<select name="cat"><option value="">الكل</option>${opt(S_CATS, f.cat)}</select></label>
        <label>التصنيف<select name="kind"><option value="">الكل</option>${opt(S_KINDS, f.kind)}</select></label>
        <label>من تاريخ<input type="date" name="from" value="${f.from}"></label><label>إلى تاريخ<input type="date" name="to" value="${f.to}"></label>
        <label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" name="late" value="1" ${f.late ? "checked" : ""}> المتأخر فقط (${LATE} أيام بدون إجراء)</label>
        <button class="btn">عرض</button></form>
      <div class="no-print" style="margin:4px 0 10px">تصدير: <button class="btn light" data-x="pdf">PDF / طباعة</button> <button class="btn light" data-x="csv">Excel</button></div>
      <div id="sl"><div class="empty">جاري التحميل…</div></div>`;
    $("#sf").addEventListener("submit", (e) => { e.preventDefault(); const u = new URLSearchParams(new FormData(e.target)); [...u.keys()].forEach((k) => { if (!u.get(k)) u.delete(k); }); location.hash = "#/sadir?" + u; });
    box.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", async () => {
      const w = b.dataset.x === "pdf" ? openDoc("الصادر والوارد") : null;
      try {
        const rows = await fetchAll("topics", "*", (q) => sadirQuery(q, f));
        if (!w) return downloadCsv("الصادر والوارد", TOPIC_HEADS, rows.map(topicRow));
        fillDoc(w, "سجل الصادر والوارد", [reportPage({ key: "sadir", title: "سجل الصادر والوارد", sub: `حتى ${dm(today())}`, cols: TOPIC_HEADS, rows: rows.map(topicRow) })], { landscape: true });
      } catch (err) { alertBox(err.message); }
    }));
    const { data, error, count } = await sadirQuery(sb.from("topics").select("*", { count: "exact" }), f).order("reg_date", { ascending: false }).order("id", { ascending: false }).range(pg * PER, pg * PER + PER - 1);
    const sl = $("#sl"); if (!sl) return;
    if (error) { sl.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    if (!data.length) { sl.innerHTML = `<div class="empty">لا توجد موضوعات.</div>`; return; }
    sl.addEventListener("click", async (ev) => { const b = ev.target.closest("[data-del]"); if (!b) return; const r = data.find((x) => String(x.id) === b.dataset.del); if (!r) return; b.disabled = true; if (await deleteTopic(r)) route(); else b.disabled = false; });
    const link = (p) => { const u = new URLSearchParams(params); u.set("p", p); return "#/sadir?" + u; };
    sl.innerHTML = `<div class="table-wrap"><table><thead><tr><th>الرقم والتاريخ</th><th>صاحب الشأن</th><th>الموضوع</th><th>الحالة</th><th>عند</th><th>آخر إجراء</th>${canSadir() ? '<th class="no-print"></th>' : ""}</tr></thead><tbody>
      ${data.map((r) => { const late = S_OPEN.includes(r.status) && daysSince(r.last_action_at) >= LATE; return `<tr style="${late ? "background:#fff4f2" : ""}">
        <td><a href="#/topic/${r.id}"><b>${esc(r.direction)} ${esc(r.reg_no || "")}</b></a><div class="hint">${dmy(r.reg_date)}</div></td>
        <td>${r.employee_id ? `<a href="#/employee/${r.employee_id}">${esc(r.person_name || "")}</a>` : r.fac_person_id ? facLink(r.fac_person_id, r.person_name) : esc(r.person_name || "")}<div class="hint">${esc(r.person_unit || "")}</div></td>
        <td><a href="#/topic/${r.id}">${esc(r.subject)}</a>${r.priority !== "عادي" ? ` <span class="badge bad">${r.priority}</span>` : ""}<div class="hint">${esc(r.party || "")} — ${esc(r.category)}</div></td>
        <td>${stBadge(r.status)}</td><td>${esc(r.current_target || "")}${r.assigned_to ? `<div class="hint">👤 ${esc(staffName(r.assigned_to))}</div>` : ""}</td>
        <td>${late ? `<b style="color:#b42318">من ${daysSince(r.last_action_at)} يوم</b>` : `من ${daysSince(r.last_action_at)} يوم`}</td>${canSadir() ? `<td class="no-print"><button class="btn light" data-del="${r.id}" title="حذف الموضوع" style="color:#b42318;padding:2px 8px">🗑</button></td>` : ""}</tr>`; }).join("")}</tbody></table></div>
      <div class="pager"><span class="hint">${count.toLocaleString("ar-EG")} موضوع</span><span>${pg > 0 ? `<a class="btn light" href="${link(pg - 1)}">السابق</a>` : ""} ${(pg + 1) * PER < count ? `<a class="btn light" href="${link(pg + 1)}">التالي</a>` : ""}</span></div>`;
  }

  // ---------- قيد / تعديل موضوع
  async function topicForm(box, t) {
    const st = await staff();
    const v = (k, d = "") => esc(t ? t[k] ?? d : d);
    const sel = (name, arr, cur) => `<select name="${name}">${arr.map((o) => `<option ${o === cur ? "selected" : ""}>${o}</option>`).join("")}</select>`;
    box.innerHTML = `<form id="tf" class="card" style="padding:16px 18px;background:#fbf8ee;border-color:var(--gold)"><h3 style="margin-top:0">${t ? "تعديل بيانات الموضوع" : "قيد موضوع جديد"}</h3><div id="tmsg"></div>
      <div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        <label>النوع${sel("direction", ["وارد", "صادر", "متابعة"], t ? t.direction : "وارد")}</label>
        <label>رقم الوارد / الصادر<input name="reg_no" value="${v("reg_no")}"></label>
        <label>التاريخ<input type="date" name="reg_date" value="${v("reg_date", today())}" required></label>
        <label>الجهة الوارد منها / المرسل إليها<input name="party" value="${v("party")}" list="dlParty"><datalist id="dlParty">${S_AUTHS.map((a) => `<option value="${a}">`).join("")}</datalist></label>
        <label>رقم الجهة<input name="ext_no" value="${v("ext_no")}"></label><label>تاريخ الجهة<input type="date" name="ext_date" value="${v("ext_date")}"></label>
        <label style="grid-column:span 2">صاحب الشأن (ابحث في العاملين وأعضاء هيئة التدريس أو اكتب الاسم بحرية)<input id="tp" name="person_name" autocomplete="off" value="${v("person_name")}"><select id="tps" size="5" style="display:none"></select></label>
        <label>الرقم القومي<input name="person_nid" value="${v("person_nid")}"></label>
        <label>الوظيفة / الدرجة<input name="person_pos" value="${v("person_pos")}"></label><label>جهة العمل<input name="person_unit" value="${v("person_unit")}"></label>
        <label>الفئة${sel("category", sadirCats().length ? sadirCats() : S_CATS, t ? t.category : sadirCats()[0] || "الموارد البشرية")}</label>
        <label>التصنيف<input name="kind" list="dlKind" value="${v("kind")}"><datalist id="dlKind">${S_KINDS.map((a) => `<option value="${a}">`).join("")}</datalist></label>
        <label>الأولوية${sel("priority", ["عادي", "عاجل", "عاجل جدًا"], t ? t.priority : "عادي")}</label>
        <label style="grid-column:1/-1">الموضوع<input name="subject" value="${v("subject")}" required></label>
        <label style="grid-column:1/-1">ملاحظات<input name="notes" value="${v("notes")}"></label>
        ${t ? "" : `<label>إحالة فورية لموظف مختص (اختياري)<select name="assign"><option value="">—</option>${st.map((s) => `<option value="${s.id}">${esc(s.display_name)} (${s.roles.map((r) => ROLE_LABEL[r] || r).join("، ")})</option>`).join("")}</select></label>
        <label style="grid-column:span 2">صور الموضوع (PDF أو صور، ممكن أكتر من ملف)<input type="file" name="files" multiple accept="application/pdf,image/*"></label>`}
      </div><button class="btn">حفظ</button> ${t ? `<a class="btn light" href="#/topic/${t.id}">إلغاء</a>` : ""}</form>`;
    let empId = t ? t.employee_id : null, facId = t ? t.fac_person_id || null : null, timer;
    const qi = $("#tp"), sl = $("#tps"), form = $("#tf");
    qi.addEventListener("input", () => {
      empId = null; facId = null; clearTimeout(timer);
      timer = setTimeout(async () => {
        const q = toEn(qi.value).trim(); if (q.length < 3) { sl.style.display = "none"; return; }
        let qb = sb.from("employees").select("id,full_name,national_id,job_title,current_post,job_level,work_entity,insurance_no").eq("archived", false).limit(12);
        qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
        const okHR = isAdmin() || has("correspondence") || has("viewer"), okFac = isAdmin() || has("fac_correspondence");
        const [{ data }, FL] = await Promise.all([okHR ? qb : Promise.resolve({ data: [] }), okFac ? sadirFac() : Promise.resolve([])]);
        const ws = norm(q).split(" ").filter(Boolean);
        const fm = FL.filter((p) => (/^\d+$/.test(q) ? (p.nid || "").startsWith(q) : ws.every((w) => p._n.includes(w)))).slice(0, 12);
        sl._d = [...(data || []).map((e) => ({ k: "e", e })), ...fm.map((p) => ({ k: "f", p }))];
        sl.innerHTML = sl._d.map((x, i) => x.k === "e"
          ? `<option value="${i}">[موارد بشرية] ${esc(x.e.full_name)} — ${esc(x.e.national_id || "")} — ${esc(x.e.work_entity || "")}</option>`
          : `<option value="${i}">[هيئة تدريس] ${esc(facFullName(x.p))} — ${esc(x.p.nid || "")} — ${esc([x.p.rank, x.p.college].filter(Boolean).join(" — "))}</option>`).join("");
        sl.style.display = sl._d.length ? "" : "none";
      }, 300);
    });
    sl.addEventListener("change", () => {
      const x = sl._d[+sl.value]; sl.style.display = "none";
      if (x.k === "e") {
        const e = x.e; empId = e.id; facId = null; form.category.value = "الموارد البشرية";
        qi.value = e.full_name; form.person_nid.value = e.national_id || ""; form.person_pos.value = e.current_post || [e.job_title, e.job_level].filter(Boolean).join(" — "); form.person_unit.value = e.work_entity || "";
      } else {
        const p = x.p; facId = p.id; empId = null; form.category.value = "أعضاء هيئة التدريس";
        qi.value = facFullName(p); form.person_nid.value = p.nid || ""; form.person_pos.value = p.rank || ""; form.person_unit.value = [p.college, p.dept].filter(Boolean).join(" — ");
      }
    });
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const msg = $("#tmsg"), rec = {};
      ["direction", "reg_no", "reg_date", "party", "ext_no", "ext_date", "person_name", "person_nid", "person_pos", "person_unit", "category", "kind", "priority", "subject", "notes"]
        .forEach((k) => { const x = form[k].value.trim(); rec[k] = x === "" ? null : x; });
      rec.employee_id = empId;
      if (facId || (t && t.fac_person_id)) rec.fac_person_id = facId;   // العمود بيتضاف بملف 104
      if (!rec.reg_no && !t) {
        const yr = (rec.reg_date || today()).slice(0, 4);
        let nq = sb.from("topics").select("reg_no").eq("direction", rec.direction).gte("reg_date", `${yr}-01-01`).lte("reg_date", `${yr}-12-31`).limit(20000);
        nq = rec.category === S_CATS[1] ? nq.eq("category", S_CATS[1]) : nq.or(`category.is.null,category.eq.${S_CATS[0]}`);   // ترقيم مستقل لكل إدارة
        const { data: nums } = await nq;
        rec.reg_no = String(Math.max(0, ...(nums || []).map((x) => (/^\d+$/.test(String(x.reg_no || "").trim()) ? +x.reg_no : 0))) + 1);
      }
      msg.innerHTML = `<div class="msg">جاري الحفظ…</div>`;
      if (t) {
        const { error } = await sb.from("topics").update(rec).eq("id", t.id);
        if (error) { msg.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
        location.hash = `#/topic/${t.id}`; return;
      }
      const { data, error } = await sb.from("topics").insert(rec).select("id").single();
      if (error) { msg.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
      try {
        if (form.assign.value) await sb.from("topic_actions").insert({ topic_id: data.id, act: "refer", target: staffName(form.assign.value), target_user: form.assign.value });
        if (form.files.files.length) await uploadTopicFiles(data.id, form.files.files);
      } catch (err) { alertBox("الموضوع اتحفظ، لكن: " + err.message); }
      location.hash = `#/topic/${data.id}`;
    });
  }

  // ---------- صفحة الموضوع: البيانات + خط السير + الصور + إجراء جديد
  async function pageTopic(id) {
    const main = shell(canSadir() || can("correspondence") ? "#/sadir" : "#/inbox", `<div class="card"><div class="empty">جاري التحميل…</div></div>`);
    await staff();
    const [{ data: t, error }, { data: acts }, { data: files }] = await Promise.all([
      sb.from("topics").select("*").eq("id", id).maybeSingle(),
      sb.from("topic_actions").select("*").eq("topic_id", id).order("at"),
      sb.from("topic_files").select("*").eq("topic_id", id).order("id")]);
    if (!document.body.contains(main)) return;
    if (error || !t) { main.innerHTML = `<div class="card"><div class="msg err">الموضوع غير موجود أو مش متاح ليك.</div></div>`; return; }
    document.title = `${t.direction} ${t.reg_no || ""} — ${t.subject}`;
    const mine = t.assigned_to === state.session?.user?.id || t.assigned_to === state.profile.id;
    const office = canSadir();
    const late = S_OPEN.includes(t.status) && daysSince(t.last_action_at) >= LATE;
    const actOpts = office ? Object.entries(S_ACTS).filter(([k]) => k !== "reply") : Object.entries(S_ACTS).filter(([k]) => ["reply", "done", "note"].includes(k));
    main.innerHTML = `<div class="card">
      <div class="emp-head"><div><h2 style="margin:0">${esc(t.direction)} رقم ${esc(t.reg_no || "—")} بتاريخ ${dmy(t.reg_date)}</h2><div style="margin-top:6px">${stBadge(t.status)} ${t.priority !== "عادي" ? `<span class="badge bad">${t.priority}</span>` : ""}
        ${late ? `<span class="badge bad">متأخر: ${daysSince(t.last_action_at)} يوم بدون إجراء</span>` : ""}</div></div>
        <span class="no-print">${office ? `<button class="btn light" id="tEdit">تعديل البيانات</button> <button class="btn light" id="tDel" style="color:#b42318;border-color:#b42318">🗑 حذف الموضوع</button> ` : ""}<a class="btn light" href="${office || can("correspondence") ? "#/sadir" : "#/inbox"}">رجوع</a></span></div>
      <div id="tEditBox"></div>
      <div class="table-wrap"><table><tbody>
        <tr><th>الموضوع</th><td colspan="3"><b>${esc(t.subject)}</b></td></tr>
        <tr><th>صاحب الشأن</th><td>${t.employee_id ? `<a href="#/employee/${t.employee_id}">${esc(t.person_name || "")}</a>` : t.fac_person_id ? facLink(t.fac_person_id, t.person_name) : esc(t.person_name || "—")}</td><th>الرقم القومي</th><td class="num">${esc(t.person_nid || "")}</td></tr>
        <tr><th>الوظيفة</th><td>${esc(t.person_pos || "")}</td><th>جهة العمل</th><td>${esc(t.person_unit || "")}</td></tr>
        <tr><th>الجهة</th><td>${esc(t.party || "")}</td><th>رقم وتاريخ الجهة</th><td>${esc(t.ext_no || "")} ${dmy(t.ext_date)}</td></tr>
        <tr><th>الفئة / التصنيف</th><td>${esc(t.category)} — ${esc(t.kind || "")}</td><th>عند / المختص</th><td>${esc(t.current_target || "—")}${t.assigned_to ? ` — 👤 ${esc(staffName(t.assigned_to))}` : ""}</td></tr>
        ${t.notes ? `<tr><th>ملاحظات</th><td colspan="3">${esc(t.notes)}</td></tr>` : ""}
      </tbody></table></div></div>
      <div class="card"><h3>خط سير الموضوع</h3>${(acts || []).length ? `<ol class="timeline">${acts.map((a) => `<li><b>${a.act === "send" ? `نزول ${esc(a.doc_type || "")} إلى` : S_ACTS[a.act] ? S_ACTS[a.act][0] : a.act}</b> ${esc(a.target || "")}
        <span class="hint">— ${dmy(a.act_date)} — بواسطة ${esc(staffName(a.by_user) || "")}</span>${a.notes ? `<div>${esc(a.notes)}</div>` : ""}</li>`).join("")}</ol>` : `<p class="hint">لم يُتخذ أي إجراء بعد.</p>`}
        ${office || mine ? `<form id="af" class="filters no-print" style="grid-template-columns:1.2fr 1.6fr 1fr;margin-top:12px;background:#f6f8fb;padding:12px;border-radius:10px">
          <label>الإجراء<select name="act">${actOpts.map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("")}</select></label>
          <label id="aTargetW">إلى / من<input name="target" list="dlAuth"><datalist id="dlAuth">${S_AUTHS.map((a) => `<option value="${a}">`).join("")}</datalist>
            <select name="target_user" style="display:none"><option value="">— اختار موظف مختص (اختياري) —</option>${(staffCache || []).map((s) => `<option value="${s.id}">${esc(s.display_name)}</option>`).join("")}</select></label>
          <label>التاريخ<input type="date" name="act_date" value="${today()}"></label>
          <label id="aSendW" style="display:none">نوع المستند<select name="doc_type">${S_DOCT.map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label id="aOffW" style="display:none;grid-column:span 2">المكتب<select name="office">${S_OFFICES.map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label style="grid-column:1/-1">ملاحظات<input name="notes" placeholder="${mine && !office ? "اكتب اللي اتعمل في الموضوع" : ""}"></label>
          <button class="btn">تسجيل الإجراء</button></form>` : ""}</div>
      <div class="card"><h3>صور ومرفقات الموضوع</h3><div id="tFiles">${(files || []).length ? files.map((f) => `<button class="btn light" data-p="${esc(f.file_path)}">📎 ${esc(f.file_name || f.file_path)}</button>`).join(" ") : `<p class="hint">لا توجد مرفقات.</p>`}</div>
        ${office || mine ? `<form id="ff" class="no-print" style="margin-top:10px"><input type="file" name="files" multiple accept="application/pdf,image/*"> <button class="btn light">رفع</button></form>` : ""}</div>`;
    main.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", async () => { const u = await signedUrl(b.dataset.p); if (u) window.open(u, "_blank"); else alertBox("تعذّر فتح الملف."); }));
    const te = $("#tEdit"); if (te) te.onclick = () => topicForm($("#tEditBox"), t);
    const td = $("#tDel"); if (td) td.onclick = async () => { td.disabled = true; if (await deleteTopic(t)) location.hash = "#/sadir"; else td.disabled = false; };
    const af = $("#af");
    if (af) {
      const sync = () => {
        const need = (S_ACTS[af.act.value] || [])[1], snd = af.act.value === "send";
        $("#aTargetW").style.display = need && !snd ? "" : "none";
        $("#aSendW").style.display = snd ? "" : "none"; $("#aOffW").style.display = snd ? "" : "none";
        af.target_user.style.display = af.act.value === "refer" ? "" : "none";
      };
      af.act.addEventListener("change", sync); sync();
      af.target_user.addEventListener("change", () => { if (af.target_user.value) af.target.value = staffName(af.target_user.value); });
      af.addEventListener("submit", async (e) => {
        e.preventDefault();
        const need = (S_ACTS[af.act.value] || [])[1];
        const snd = af.act.value === "send";
        if (need && !snd && !af.target.value.trim()) return alertBox("اكتب الجهة أو صاحب السلطة أو اختار الموظف.");
        const rec = { topic_id: t.id, act: af.act.value, target: snd ? af.office.value : need ? af.target.value.trim() : null, doc_type: snd ? af.doc_type.value : null, target_user: af.act.value === "refer" && af.target_user.value ? af.target_user.value : null,
          act_date: af.act_date.value || today(), notes: af.notes.value.trim() || null, by_user: state.profile.id };
        const { error: e2 } = await sb.from("topic_actions").insert(rec);
        if (e2) return alertBox("تعذّر التسجيل: " + e2.message);
        route();
      });
    }
    const ff = $("#ff");
    if (ff) ff.addEventListener("submit", async (e) => {
      e.preventDefault(); if (!ff.files.files.length) return;
      try { await uploadTopicFiles(t.id, ff.files.files); route(); } catch (err) { alertBox("تعذّر الرفع: " + err.message); }
    });
  }

  // ---------- المتأخرة
  async function sadirLate() {
    const lim = new Date(Date.now() - LATE * 864e5).toISOString();
    const rows = await fetchAll("topics", "*", (q) => q.eq("archived", false).in("status", S_OPEN).lt("last_action_at", lim));
    return [
      { label: `عند موظف مختص ولم يرد من أكتر من ${LATE} أيام`, color: "#b42318", rows: rows.filter((r) => r.status === "ref" && r.assigned_to) },
      { label: `معروضة في انتظار الاعتماد من أكتر من ${LATE} أيام`, color: "#b54708", rows: rows.filter((r) => r.status === "pres") },
      { label: "مرتجعة للتعديل ولم يُعاد عرضها", color: "#912018", rows: rows.filter((r) => r.status === "ret") },
      { label: "رد الموظف المختص ولم يُتخذ إجراء بعدها", color: "#6941c6", rows: rows.filter((r) => r.status === "rep") },
      { label: "جديدة أو محالة لجهة بدون أي إجراء", color: "#475467", rows: rows.filter((r) => r.status === "new" || (r.status === "ref" && !r.assigned_to)) },
    ];
  }
  async function sadirAlerts(box) {
    box.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    let G; try { G = await sadirLate(); } catch (err) { box.innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    box.innerHTML = G.map((g, gi) => `<div class="card" style="border-right:5px solid ${g.color};padding:12px 16px">
      <div class="emp-head"><h3 style="color:${g.color};margin:0">${g.label} <span class="badge" style="background:${g.color};color:#fff">${g.rows.length.toLocaleString("ar-EG")}</span></h3>
      ${g.rows.length ? `<span class="no-print"><button class="btn light" data-g="${gi}" data-x="pdf">كشف PDF/Word</button> <button class="btn light" data-g="${gi}" data-x="csv">Excel</button></span>` : ""}</div>
      ${g.rows.length ? `<div class="table-wrap"><table><thead><tr><th>الرقم</th><th>صاحب الشأن</th><th>الموضوع</th><th>عند</th><th>من</th></tr></thead><tbody>
        ${g.rows.map((r) => `<tr><td><a href="#/topic/${r.id}">${esc(r.direction)} ${esc(r.reg_no || "")}</a><div class="hint">${dmy(r.reg_date)}</div></td><td>${esc(r.person_name || "")}</td>
          <td><a href="#/topic/${r.id}">${esc(r.subject)}</a></td><td>${esc(r.current_target || "")}${r.assigned_to ? `<div class="hint">👤 ${esc(staffName(r.assigned_to))}</div>` : ""}</td>
          <td><b style="color:#b42318">${daysSince(r.last_action_at)} يوم</b></td></tr>`).join("")}</tbody></table></div>` : `<p class="hint">لا يوجد. ✓</p>`}</div>`).join("");
    box.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => {
      const g = G[+b.dataset.g], rows = g.rows.map((r) => [...topicRow(r), daysSince(r.last_action_at) + " يوم"]), heads = [...TOPIC_HEADS, "بدون إجراء"];
      if (b.dataset.x === "csv") return downloadCsv("الموضوعات المتأخرة", heads, rows);
      const w = openDoc("المتأخرة"); fillDoc(w, "الموضوعات المتأخرة", [reportPage({ key: "sadir", title: g.label, sub: `حتى ${dm(today())}`, cols: heads, rows })], { landscape: true });
    }));
  }

  // ---------- كشف التسليم اليومي
  function sadirSheet(box) {
    box.innerHTML = `<form id="kf" class="filters" style="grid-template-columns:1fr 1fr 2fr auto">
      <label>اليوم<input type="date" name="date" value="${today()}"></label>
      <label>الفئة<select name="cat">${S_CATS.map((c) => `<option>${c}</option>`).join("")}</select></label>
      <label>المحتوى<select name="mode"><option value="day">الموضوعات المقيدة في اليوم</option><option value="act">الموضوعات اللي اتعمل فيها إجراء في اليوم</option>
        <option value="retday">المرتجعة للتعديل في اليوم</option><option value="retall">كل المرتجعة للتعديل حاليًا</option>
        <option value="send">نزول مذكرات وقرارات لمكتب في اليوم</option><option value="atoff">الموجود حاليًا في مكتب (لسه ما رجعش)</option></select></label>
      <label id="kOffW" style="display:none;grid-column:1/-1">المكتب<select name="office">${S_OFFICES.map((x) => `<option>${x}</option>`).join("")}</select></label>
      <button class="btn">تجهيز الكشف</button></form><p class="hint">الكشف فيه عمود فاضي لاسم مستلم الموضوع وتوقيعه. بعد التوقيع صوّره وارفعه من تبويب «الكشوف الموقعة».</p>`;
    const kf0 = $("#kf"); kf0.mode.addEventListener("change", () => { $("#kOffW").style.display = ["send", "atoff"].includes(kf0.mode.value) ? "" : "none"; });
    $("#kf").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, d = f.date.value, cat = f.cat.value, mode = f.mode.value;
      if (mode === "send" || mode === "atoff") {
        const off = f.office.value, w2 = openDoc("كشف نزول");
        try {
          let acts;
          if (mode === "send") acts = await fetchAll("topic_actions", "topic_id,doc_type,act_date", (q) => q.eq("act", "send").eq("act_date", d).eq("target", off));
          else { const tp = await fetchAll("topics", "id", (q) => q.eq("archived", false).eq("status", "pres").eq("current_target", off));
            acts = tp.length ? await fetchAll("topic_actions", "topic_id,doc_type,act_date", (q) => q.eq("act", "send").eq("target", off).in("topic_id", tp.map((x) => x.id).slice(0, 900))) : []; }
          const last = new Map(); acts.forEach((a) => { const o = last.get(a.topic_id); if (!o || a.act_date >= o.act_date) last.set(a.topic_id, a); });
          const ids = [...last.keys()];
          const rows = ids.length ? ((await sb.from("topics").select("*").in("id", ids.slice(0, 900)).eq("category", cat).eq("archived", false)).data || []) : [];
          const heads = ["م", "رقم الوارد", "صاحب الشأن", "الموضوع", "المستند", "تاريخ النزول", ...(mode === "atoff" ? ["مدة وجوده (يوم)"] : []), "اسم المستلم بالمكتب", "التوقيع"];
          const data = rows.map((r, i) => { const a = last.get(r.id); return [i + 1, r.reg_no || "", r.person_name || "", r.subject, a.doc_type || "", dm(a.act_date), ...(mode === "atoff" ? [daysSince(a.act_date)] : []), "", ""]; });
          fillDoc(w2, `كشف نزول ${off} ${d}`, [reportPage({ key: "sadir", title: mode === "send" ? `كشف نزول المذكرات والقرارات إلى ${off} — ${cat}` : `المذكرات والقرارات الموجودة حاليًا في ${off} — ${cat}`, sub: mode === "send" ? `يوم ${dm(d)}` : `حتى ${dm(today())}`, cols: heads, rows: data })], { landscape: true });
        } catch (err) { w2.document.body.innerHTML = `<div class="bar">تعذّر: ${esc(err.message)}</div>`; }
        return;
      }
      const w = openDoc("كشف تسليم");
      try {
        let rows;
        if (mode === "day") rows = await fetchAll("topics", "*", (q) => q.eq("archived", false).eq("category", cat).eq("reg_date", d));
        else if (mode === "retall") rows = await fetchAll("topics", "*", (q) => q.eq("archived", false).eq("category", cat).eq("status", "ret"));
        else {
          const acts = await fetchAll("topic_actions", "topic_id,act", (q) => { q = q.eq("act_date", d); return mode === "retday" ? q.eq("act", "ret") : q; });
          const ids = [...new Set(acts.map((a) => a.topic_id))];
          rows = ids.length ? (await sb.from("topics").select("*").in("id", ids.slice(0, 900)).eq("category", cat).eq("archived", false)).data || [] : [];
        }
        const title = { day: "المقيدة", act: "المتداولة", retday: "المرتجعة للتعديل", retall: "المرتجعة للتعديل" }[mode];
        const heads = ["رقم الوارد", "تاريخ الوارد", "صاحب الشأن", "الموضوع", "آخر إجراء / عند", "اسم مستلم الموضوع", "التوقيع"];
        const data = rows.map((r) => [r.reg_no || "", dm(r.reg_date), r.person_name || "", r.subject, `${(S_STAT[r.status] || [r.status])[0]} ${r.current_target ? "— " + r.current_target : ""}`, "", ""]);
        fillDoc(w, `كشف تسليم ${cat} ${d}`, [reportPage({ key: "sadir", title: `كشف تسليم الموضوعات ${title} — ${cat}`, sub: `يوم ${dm(d)}`, cols: heads, rows: data })], { landscape: true });
      } catch (err) { w.document.body.innerHTML = `<div class="bar">تعذّر: ${esc(err.message)}</div>`; }
    });
  }

  // ---------- أرشيف الكشوف الموقعة (صور)
  async function sadirArchive(box) {
    box.innerHTML = `${canSadir() ? `<form id="uf" class="filters card" style="grid-template-columns:1fr 1fr 2fr auto;padding:12px">
        <label>يوم الكشف<input type="date" name="date" value="${today()}" required></label>
        <label>الفئة<select name="cat">${S_CATS.map((c) => `<option>${c}</option>`).join("")}</select></label>
        <label>صور الكشف الموقع<input type="file" name="files" multiple accept="image/*,application/pdf" required></label><button class="btn">رفع</button></form>` : ""}
      <form id="vf" class="filters" style="grid-template-columns:1fr 1fr 1fr auto"><label>من<input type="date" name="from" value="${addDays(-30)}"></label><label>إلى<input type="date" name="to" value="${today()}"></label>
        <label>الفئة<select name="cat"><option value="">الكل</option>${S_CATS.map((c) => `<option>${c}</option>`).join("")}</select></label><button class="btn">عرض</button></form><div id="ag"></div>`;
    const show = async (from, to, cat) => {
      let q = sb.from("topic_files").select("*").is("topic_id", null).gte("sheet_date", from).lte("sheet_date", to).order("sheet_date", { ascending: false });
      if (cat) q = q.eq("sheet_cat", cat);
      const { data } = await q; const groups = {};
      (data || []).forEach((f) => { (groups[f.sheet_date + "|" + f.sheet_cat] = groups[f.sheet_date + "|" + f.sheet_cat] || []).push(f); });
      $("#ag").innerHTML = Object.keys(groups).length ? Object.entries(groups).map(([k, fs], i) => { const [d, c] = k.split("|"); return `<div class="card" style="padding:10px 14px">
        <div class="emp-head"><b>${dmy(d)} — ${esc(c)} (${fs.length} صورة)</b><span><button class="btn light" data-v="${i}">عرض</button> <button class="btn light" data-pr="${i}">طباعة</button></span></div></div>`; }).join("") : `<p class="hint">لا توجد كشوف في المدة دي.</p>`;
      const list = Object.values(groups);
      const urls = async (fs) => Promise.all(fs.map((f) => signedUrl(f.file_path)));
      $("#ag").querySelectorAll("[data-v]").forEach((b) => b.onclick = async () => (await urls(list[+b.dataset.v])).forEach((u) => u && window.open(u, "_blank")));
      $("#ag").querySelectorAll("[data-pr]").forEach((b) => b.onclick = async () => {
        const w = openDoc("كشف موقع"); const fs = list[+b.dataset.pr], us = await urls(fs);
        fillDoc(w, "كشف تسليم موقع", fs.map((f, i) => /pdf$/i.test(f.file_path) ? `<div class="pg"><a href="${us[i]}">فتح ${esc(f.file_name)}</a></div>` : `<div class="pg"><img src="${us[i]}" style="width:100%"></div>`));
      });
    };
    $("#vf").addEventListener("submit", (e) => { e.preventDefault(); const f = e.target; show(f.from.value, f.to.value, f.cat.value); });
    const uf = $("#uf");
    if (uf) uf.addEventListener("submit", async (e) => {
      e.preventDefault();
      try { await uploadTopicFiles(null, uf.files.files, { date: uf.date.value, cat: uf.cat.value }); alertBox("تم رفع الكشف ✓"); show(uf.date.value, uf.date.value, uf.cat.value); }
      catch (err) { alertBox("تعذّر الرفع: " + err.message); }
    });
    show(addDays(-30), today(), "");
  }

  // ---------- إحصائيات الصادر والوارد
  async function sadirStats(box) {
    box.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    const rows = await fetchAll("topics", "*", (q) => q.eq("archived", false));
    const open = rows.filter((r) => S_OPEN.includes(r.status)), late = open.filter((r) => daysSince(r.last_action_at) >= LATE);
    const y = today().slice(0, 4);
    const cards = [["إجمالي الموضوعات", rows.length], [`موضوعات ${y}`, rows.filter((r) => (r.reg_date || "").startsWith(y)).length], ["مفتوحة", open.length], ["متأخرة", late.length], ["منتهية", rows.filter((r) => r.status === "done").length]];
    const parts = [["حسب الحالة", countBy(rows, (r) => (S_STAT[r.status] || [r.status])[0])], ["حسب التصنيف", countBy(rows, (r) => r.kind)], ["حسب الفئة", countBy(rows, (r) => r.category)],
      ["المفتوحة حسب الموظف المختص", countBy(open.filter((r) => r.assigned_to), (r) => staffName(r.assigned_to))], ["حسب الشهر", countBy(rows, (r) => (r.reg_date || "").slice(0, 7)).sort((a, b) => b[0].localeCompare(a[0]))]];
    box.innerHTML = `<div class="no-print" style="text-align:left;margin-bottom:8px"><button class="btn light" id="ssP">تقرير PDF/Word</button></div>
      <div class="stats">${cards.map(([l, v]) => `<div class="stat"><b>${v.toLocaleString("ar-EG")}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px;margin-top:12px">${parts.map(([t, e]) => bars(t, e)).join("")}</div>`;
    $("#ssP").onclick = () => {
      const w = openDoc("إحصائيات");
      const summary = `<table class="d r"><tr>${cards.map(([l]) => `<th>${l}</th>`).join("")}</tr><tr>${cards.map(([, v]) => `<td class="c"><b>${v}</b></td>`).join("")}</tr></table>`
        + parts.map(([t, e]) => `<p><b>${t}</b></p><table class="d r">${e.map(([k, v]) => `<tr><td>${esc(k)}</td><td class="c" style="width:25%">${v}</td></tr>`).join("")}</table>`).join("");
      fillDoc(w, "إحصائيات الصادر والوارد", [reportPage({ key: "sadir", title: "تقرير إحصائي: الصادر والوارد", sub: `حتى ${dm(today())}`, summary })]);
    };
  }

  // ---------- موضوعاتي (لكل موظف)
  async function myTopics() {
    const { data, error } = await sb.from("v_my_topics").select("*").order("assigned_at");
    return error ? [] : data || [];
  }
  async function pageInbox() {
    document.title = "موضوعاتي — نظام عمليات الموارد البشرية";
    const main = shell("#/inbox", `<div class="card"><h2>موضوعاتي</h2><p class="hint">الموضوعات اللي اتحالت ليك من المكتب الفني. افتح الموضوع وسجّل «رد الموظف المختص» باللي عملته، أو «تم الانتهاء». أي موضوع عدّى عليه ${LATE} أيام من غير إجراء بيظهر بالأحمر.</p><div id="ib"><div class="empty">جاري التحميل…</div></div></div>`);
    await staff();
    const rows = await myTopics(); if (!document.body.contains(main)) return;
    const pending = rows.filter((r) => r.status === "ref"), done = rows.filter((r) => r.status !== "ref");
    const tbl = (list) => `<div class="table-wrap"><table><thead><tr><th>الرقم</th><th>صاحب الشأن</th><th>الموضوع</th><th>الحالة</th><th>عندك من</th></tr></thead><tbody>
      ${list.map((r) => { const lt = r.status === "ref" && r.days_with_me >= LATE; return `<tr style="${lt ? "background:#fff4f2" : ""}"><td><a href="#/topic/${r.id}">${esc(r.direction)} ${esc(r.reg_no || "")}</a><div class="hint">${dmy(r.reg_date)}</div></td>
        <td>${esc(r.person_name || "")}</td><td><a href="#/topic/${r.id}">${esc(r.subject)}</a>${r.priority !== "عادي" ? ` <span class="badge bad">${r.priority}</span>` : ""}</td><td>${stBadge(r.status)}</td>
        <td>${lt ? `<b style="color:#b42318">${r.days_with_me} يوم ⚠</b>` : `${r.days_with_me ?? 0} يوم`}</td></tr>`; }).join("")}</tbody></table></div>`;
    $("#ib").innerHTML = `<h3>مستنية منك إجراء (${pending.length})</h3>${pending.length ? tbl(pending) : `<p class="hint">مفيش موضوعات مستنياك. ✓</p>`}
      ${done.length ? `<h3>رديت عليها ولسه مفتوحة (${done.length})</h3>${tbl(done)}` : ""}`;
  }


  // ================================================================ وثائق الخدمة: إفادة + بيان حالة + بيان للعلاقات الثقافية + بيان لإقرار الذمة المالية
  const DOCS_DEF = {
    dg_title: "المدير العام", dg_name: "محمد منسى", head_title: "رئيس الإدارة المركزية", head_name: "عبد الله الرصاص",
    sec_title: "أمين جامعة العاصمة", sec_name: "لواء / محمد عبد الحفيظ أبو شقة", form_rev: "0/02", form_date: "2026/10/13",
    disclaimer: "ولا تعتبر هذه الإفادة موافقة من الجامعة على التعاقد للندب أو النقل أو الإعارة إلا بعد استيفاء الموافقات القانونية اللازمة لذلك، دون أدنى مسئولية على جامعة العاصمة.",
    closing: "وتفضلوا بقبول وافر الاحترام،،،", dept1: "الإدارة العامة لعمليات الموارد البشرية", dept2: "إدارة وثائق الخدمة",
    chips: "الهيئة العامة للتأمين الصحي\nمكتب توثيق وزارة الخارجية\nالسفارة / القنصلية\nالبنك\nالجهة التي يهمها الأمر",
  };
  const DOCS_LABEL = { dg_title: "لقب المدير العام", dg_name: "اسم المدير العام", head_title: "لقب رئيس الإدارة المركزية", head_name: "اسم رئيس الإدارة المركزية",
    sec_title: "لقب أمين الجامعة", sec_name: "اسم أمين الجامعة", form_rev: "رقم إصدار النموذج", form_date: "تاريخ إصدار النموذج", disclaimer: "عبارة إخلاء المسئولية في الإفادة",
    closing: "عبارة الختام", dept1: "السطر الأول تحت اسم الجامعة", dept2: "السطر الثاني تحت اسم الجامعة", chips: "جهات جاهزة «موجهة إلى» (سطر لكل جهة)" };
  const docSet = (k) => SETTINGS["docs." + k] ?? DOCS_DEF[k];
  const AR_D = "٠١٢٣٤٥٦٧٨٩";
  const toAr = (s) => String(s ?? "").replace(/\d/g, (d) => AR_D[d]);
  // التاريخ: أرقام عربية، السنة على الشمال، بدون أصفار (١٩٩٥/١١/٢)
  const arD = (v) => { const d = typeof v === "string" ? D(v) : v; return d ? `<bdi dir="ltr">${toAr(`${d.getUTCFullYear()}/${d.getUTCMonth() + 1}/${d.getUTCDate()}`)}</bdi>` : ""; };
  const BLK = "……………";

  const AF_CSS = `.afp{box-sizing:border-box;width:210mm;min-height:290mm;margin:10px auto;background:#fff;color:#111;position:relative;
      font-family:"Traditional Arabic","Simplified Arabic","Sakkal Majalla",Tahoma,Arial,serif;padding:14mm 20mm 12mm;direction:rtl;border:2.2pt double #12365a;box-shadow:0 1px 8px #0003}
    .afp .hdt{width:100%;border-collapse:collapse;border-bottom:1.6pt solid #12365a}.afp .hdt td{border:0;vertical-align:middle;padding-bottom:3mm}
    .afp .org{text-align:center;line-height:1.75;color:#12365a}.afp .org b{display:block;font-size:17pt}.afp .org span{display:block;font-size:13.5pt;font-weight:bold}
    .afp .ttl{text-align:center;margin:8mm 0 0;font-size:29pt;font-weight:bold;color:#12365a;line-height:1.2}
    .afp .orn{text-align:center;color:#12365a;font-size:12pt;letter-spacing:4px}
    .afp .to{margin:5mm auto 0;text-align:center;font-size:16pt;font-weight:bold;border:1pt solid #12365a;background:#f3f6fb;padding:1.6mm 8mm;border-radius:3mm;max-width:132mm;line-height:1.6}
    .afp .to small{font-size:13pt;color:#44546a}
    .afp .bd{margin-top:8mm;font-size:16.5pt;line-height:2.05;text-align:justify}.afp .bd p{margin:0 0 3.5mm}
    .afp .v{font-weight:bold;text-decoration:underline;text-underline-offset:6px;text-decoration-color:#12365a}
    .afp .dis{font-size:14.5pt;line-height:1.9;color:#222}.afp .cl{text-align:center;font-weight:bold;font-size:16.5pt;margin:5mm 0 22mm}
    .afp .sgt{width:100%;text-align:center;font-weight:bold;font-size:15pt;border-collapse:collapse}.afp .sgt td{border:0;vertical-align:top;line-height:1.9;padding-bottom:16mm}
    .afp .ft{width:100%;border-top:1pt solid #12365a;font-size:10.5pt;color:#333;margin-top:6mm}.afp .ft td{border:0;padding-top:2mm}
    @media print{@page{size:A4;margin:0}.afp{margin:0;box-shadow:none;width:210mm;min-height:296mm;page-break-after:always}}`;
  const ST_CSS = `.stm{background:#fff;color:#000;font-family:Tahoma,Arial,sans-serif;font-size:12px;max-width:190mm;margin:10px auto;padding:14mm;box-shadow:0 1px 8px #0003}
    .stm .ttl{text-align:center;font-size:16px;font-weight:bold;line-height:1.9}.stm .photo{width:92px;height:110px;border:2px solid #222;text-align:center;color:#888;font-size:11px;vertical-align:middle}
    .stm .meta{font-size:10px;margin:6px 0 12px;width:100%}.stm .intro{font-weight:bold;text-decoration:underline;text-align:center;margin:12px 0 8px;font-size:13px}
    .stm .stitle{text-align:center;font-weight:bold;text-decoration:underline;font-size:13px;margin:12px 0 5px}
    table.st{width:100%;border-collapse:collapse}table.st th,table.st td{border:1px solid #111;padding:3px 6px;text-align:right;font-size:11.5px;vertical-align:top}
    table.st th{font-weight:bold;white-space:nowrap;background:#f2f4f7}table.kv th{width:17%}table.st td.c{text-align:center}
    .stm .small{font-size:11px;margin-top:4px}.stm .sig{width:100%;margin-top:34px;font-weight:bold;text-align:center}.stm .sig td{border:0;padding-top:30px}
    @media print{@page{size:A4;margin:10mm}.stm{box-shadow:none;margin:0;padding:0;max-width:none}}`;

  // ---------- بيانات الموظف لكل الوثائق
  async function docData(id) {
    const [{ data: e }, lv, sc, pn, pr, tm] = await Promise.all([
      sb.from("employees").select("*").eq("id", id).maybeSingle(),
      sb.from("leaves").select("*").eq("employee_id", id).eq("archived", false).order("start_date"),
      sb.from("secondments").select("*").eq("employee_id", id).eq("archived", false).order("start_date"),
      sb.from("penalties").select("*").eq("employee_id", id).eq("archived", false).order("decision_date"),
      sb.from("promotions").select("*").eq("employee_id", id).eq("archived", false).order("effective_date"),
      sb.from("terminations").select("*").eq("employee_id", id).eq("archived", false).order("termination_date")]);
    if (!e) return null;
    const [ic, ps, photo] = await Promise.all([
      sb.from("incentives").select("*").eq("employee_id", id).eq("archived", false).order("effective_date").then((r) => r, () => ({ data: [] })),
      sb.from("posts").select("*").eq("employee_id", id).eq("archived", false).order("start_date").then((r) => r, () => ({ data: [] })),
      photoUrl(e.national_id)]);
    const wage = await sb.from("payroll_wages").select("wage").eq("employee_id", id).maybeSingle().then((r) => (r && r.data ? r.data.wage : null), () => null);
    const nid = e.national_id || "", nidFem = /^[23]\d{13}$/.test(nid) ? +nid[12] % 2 === 0 : null;
    const g = norm(e.gender || ""), fem0 = /^ان/.test(g) ? true : /^ذكر/.test(g) ? false : null;
    const warns = [];
    if (fem0 === null) warns.push(nidFem === null ? "النوع غير مسجل: اختار «السيد/السيدة» بنفسك." : "النوع غير مسجل، فاتاخد من الرقم القومي.");
    else if (nidFem !== null && nidFem !== fem0) warns.push("النوع المسجل مختلف عن الرقم القومي، فراجع صيغة السيد/السيدة.");
    const lvl = parseLevel(e.job_level);
    const job = e.job_title ? (lvl.i >= 0 && !/(اول|ثاني|ثالث|رابع|خامس|سادس|ممتاز|كبير)/.test(norm(e.job_title)) ? `${e.job_title} (${NUM_RANK[lvl.i]})` : e.job_title) : "";
    if (!e.appointment_date) warns.push("تاريخ التعيين مش متسجل: اكتبه في خانة تاريخ التعيين.");
    if (!job) warns.push("المسمى الوظيفي مش متسجل.");
    if (!e.work_entity) warns.push("جهة العمل مش متسجلة.");
    const term = (tm.data || []).slice(-1)[0];
    if (term || e.service_status === "منتهية خدمته") warns.push(`الموظف منتهية خدمته${term ? ` (${term.termination_type || ""} بتاريخ ${dm(term.termination_date)})` : ""}: عبارة «وما زال يعمل» غلط هنا.`);
    const t = today(), active = [...(lv.data || []), ...(sc.data || [])].find((r) => r.start_date && r.start_date <= t && (!r.end_date || r.end_date >= t));
    if (active) warns.push(`الموظف حاليًا في «${active.leave_type || active.secondment_type}» من ${dm(active.start_date)} إلى ${dm(active.end_date) || "—"}: اتأكد من صيغة العمل بالجامعة.`);
    return { e, fem: fem0 ?? nidFem ?? false, job, warns, term, leaves: lv.data || [], secs: sc.data || [], pens: pn.data || [], proms: pr.data || [], terms: tm.data || [], incs: (ic && !ic.error && ic.data) || [], posts: (ps && !ps.error && ps.data) || [], photo, wage };
  }

  // ---------- الإفادة (نفس صياغة السيستم القديم)
  function afadaHtml(d, a) {
    const f = a.gender ? a.gender === "f" : d.fem, P = (m, w) => (f ? w : m);
    const v = (s) => s ? `<span class="v">${esc(s)}</span>` : `<span class="v">&nbsp;${BLK}&nbsp;</span>`;
    const dv = (s) => s ? `<span class="v">${arD(s)}</span>` : `<span class="v">&nbsp;${BLK}&nbsp;</span>`;
    const hire = a.hire || d.e.appointment_date, job = a.job || d.job, wp = a.workplace || d.e.work_entity || "";
    let p1 = `تفيد جامعة العاصمة بأن ${P("السيد", "السيدة")}/ ${v(d.e.full_name)} قد تم ${P("تعيينه", "تعيينها")} بتاريخ ${dv(hire)} ${P("يعمل", "تعمل")} بوظيفة ${v(job)}${wp ? " ب" + v(wp) : ""}`;
    if (a.until) p1 += " حتى " + dv(a.until);
    if (a.still) p1 += `، وما ${P("زال", "زالت")} ${P("يعمل", "تعمل")} بالجامعة حتى تاريخه`;
    else if (d.term) p1 += `، وقد انتهت ${P("خدمته", "خدمتها")} بالجامعة`;
    p1 += " .";
    const p2 = `وقد تم استخراج هذه الإفادة بناءً على ${P("طلبه", "طلبها")} وذلك لتقديمها إلى ${a.to ? v(a.to) : '<span class="v">من يهمه الأمر</span>'} .`;
    const sg = (t, n) => `<td>${esc(t)}<br><br>( ${esc(n)} )</td>`;
    const signs = { dg_head: sg(docSet("dg_title"), docSet("dg_name")) + sg(docSet("head_title"), docSet("head_name")),
      sec: `<td>التوقيع /<br><br>${esc(docSet("sec_name"))}<br>${esc(docSet("sec_title"))}</td>`, head: sg(docSet("head_title"), docSet("head_name")), dg: sg(docSet("dg_title"), docSet("dg_name")) }[a.sign || "dg_head"];
    return `<style>${AF_CSS}</style><div class="afp">
      <table class="hdt"><tr><td style="width:32mm"><img src="${LOGO()}" style="height:24mm"></td><td class="org"><b>جامعة العاصمة</b><span>${esc(docSet("dept1"))}</span><span>${esc(docSet("dept2"))}</span></td><td style="width:32mm"></td></tr></table>
      <div class="ttl">إفــــــــــــادة</div><div class="orn">◆</div>
      ${a.top ? `<div class="to"><small>موجهة إلى</small><br>${a.to ? esc(a.to) : BLK}</div>` : ""}
      <div class="bd"><p>${p1}</p><p>${p2}</p><p class="dis">${esc(docSet("disclaimer"))}</p></div>
      <div class="cl">${esc(docSet("closing"))}</div>
      <table class="sgt"><tr>${signs}</tr></table>
      <table class="ft"><tr><td>رقم الإصدار / التعديل : ${toAr(docSet("form_rev"))}</td><td style="text-align:center">تاريخ الإصدار : <bdi dir="ltr">${toAr(docSet("form_date"))}</bdi></td><td style="text-align:left">صفحة ١ من ١</td></tr></table></div>`;
  }

  // ---------- بيان الحالة (نفس تخطيط النموذج القديم)
  // نص «كما بملف البيانات» (من السيستم القديم): كل سطر بيتحول لصف جوه جدوله
  function legacyLines(t) {
    const seen = new Set();
    return String(t || "").split(/\r?\n|؛|;|\s\|\s/).map((x) => x.replace(/\s+/g, " ").trim()).filter((x) => x && x !== "-" && !seen.has(x) && seen.add(x));
  }
  function legacyDates(line) {
    const s = toEn(line), out = [];
    s.replace(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{4})|(\d{4})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{1,2})/g, (m, d1, m1, y1, y2, m2, d2) => {
      const y = +(y1 || y2), mo = +(m1 || m2), dd = +(d1 || d2);
      if (y > 1940 && y < 2100 && mo >= 1 && mo <= 12 && dd >= 1 && dd <= 31) out.push(`${y}-${String(mo).padStart(2, "0")}-${String(dd).padStart(2, "0")}`);
      return m; });
    return out;
  }
  const legacyNo = (line) => { const m = toEn(line).match(/(?:قرار|القرار)\s*(?:رقم)?\s*\(?\s*(\d{1,6})/); return m ? m[1] : ""; };
  const legacyYear = (line) => { const m = toEn(line).match(/(19[4-9]\d|20\d\d)/); return m ? m[1] : ""; };
  // ---------- تفكيك نصوص الملف القديم: كل حركة لوحدها بتاريخها ونوعها (تعيين، ترقية، نقل، جزاء، محو…)
  const LEG_EVENT_FIELDS = ["hire_text", "grade_hist", "superv_text", "courses_text", "penalties_text", "leaves_text", "loans_text", "secondments_text", "incentives_text", "eff_text", "qual_text"];
  const LEG_KIND = [
    [/ممحو|محو|سحب الجزاء|سحب جزاء/, "محو جزاء", "#b42318"],
    [/براء[ةه]|حفظ التحقيق/, "براءة / حفظ", "#067647"],
    [/خصم|انذار|إنذار|لوم|تنبيه|الاحال[ةه] الى المحاكم|وقف عن العمل|حرمان|تاجيل|تأجيل|مجازا[ةه]|عقوب/, "جزاء", "#b42318"],
    [/وعدل|عدل الى|عدل إلى|بضم مد|ضم مد[ةه]/, "تعديل الأقدمية", "#1f4e79"],
    [/قطع|الغى|ألغى|إلغاء|الغاء|عاد[تت]? للعمل|عادت|استلم العمل|تسلم العمل/, "عودة / قطع", "#0e7490"],
    [/رعاي[ةه] الطفل/, "إجازة رعاية طفل", "#2e8b57"],
    [/مرافق[ةه]/, "إجازة مرافقة زوج", "#2e8b57"],
    [/اعار|إعار/, "إعارة", "#2e8b57"],
    [/اجاز|إجاز/, "إجازة", "#2e8b57"],
    [/دور[ةه] تدريبي|برنامج تدريبي|تدريب/, "دورة تدريبية", "#6d28d9"],
    [/انتد|ندب/, "ندب", "#16a085"],
    [/(^|\s)(ثالث|رابع|ثان[ىي]?|اول|أول|خامس|سادس|ممتاز|كبير)(\s|$)/, "شغل وظيفة / درجة", "#1f4e79"],
    [/(^|\s)(نقل|نقلت|ينقل|بنقل|بنقله)(\s|$)/, "نقل", "#475467"],
    [/ترقي|ترقى|رقى الى|رقي الى|رقيت/, "ترقية", "#6d28d9"],
    [/مدير|رئيس قسم|وكيل|امين|أمين/, "وظيفة إشرافية", "#7a5c00"],
    [/علاو[ةه] تشجيعي/, "علاوة تشجيعية", "#7a5c00"],
    [/بكادر|بالمؤهل|عين|تعيين|معين/, "تعيين", "#1f4e79"],
  ];
  const LEG_DEF_KIND = { hire_text: "تعيين", grade_hist: "حركة وظيفية", superv_text: "وظيفة إشرافية", courses_text: "دورة تدريبية", penalties_text: "جزاء", leaves_text: "إجازة", loans_text: "إعارة", secondments_text: "ندب", incentives_text: "علاوة تشجيعية", eff_text: "تقرير كفاية", qual_text: "مؤهل" };
  const LD = "(\\d{4}/\\d{1,2}/\\d{1,2}|\\d{1,2}/\\d{1,2}/\\d{4})";
  const legIso = (x) => (legacyDates(x || "")[0] || "");
  function legacyEvents(key, text) {
    let s = toEn(String(text || "")).replace(/\r?\n/g, " \u0001 ").replace(/(\d)\s*\/\s*(?=\d)/g, "$1/").replace(/([؀-ۿ])(\d)/g, "$1 $2").replace(/(\d)([؀-ۿ])/g, "$1 $2").replace(/[ \t]+/g, " ").trim();
    if (!s || s === "-") return [];
    let segs;
    if (key === "incentives_text" && /^[\d\s،,\-\/؛;\u0001]+$/.test(s)) segs = (s.match(/(19|20)\d\d/g) || []).map((y) => y);
    else if (key === "eff_text" && /^[\d\s،,\-\/؛;:؀-ۿ\u0001]+$/.test(s) && (s.match(/(19|20)\d\d/g) || []).length > 1) segs = s.split(/(?=(?:19|20)\d\d)/);
    else if (key === "qual_text") segs = s.split(/(?<=(?:19|20)\d\d)\s+(?=[؀-ۿ])/);
    else {
      s = s.replace(/•/g, " \u0001 ");
      s = s.replace(new RegExp("(^|\\s)من\\s+" + LD, "g"), (m, sp, d, off, all) => /(الفتر[ةه]|المد[ةه]|اعتبارا|اعتبارًا)\s*$/.test(all.slice(Math.max(0, off - 14), off)) ? m : `${sp}\u0001من ${d}`);
      s = s.replace(new RegExp("((?:بالقرار|القرار)\\s*(?:رقم)?\\s*\\d+\\s*(?:فى|في|بتاريخ)\\s*" + LD + ")", "g"), "$1\u0001");
      s = s.replace(/(\S)\s+(?=دور[ةه] تدريبي)/g, "$1\u0001");
      if (key === "penalties_text") s = s.replace(/(\S)\s+(?=(?:خصم|انذار|إنذار|لوم|تنبيه)\s)/g, (m, c, off, all) => /(بالقرار|القرار|نتيج[ةه])\s*$/.test(all.slice(Math.max(0, off - 12), off + 1)) ? m : `${c}\u0001`);
      if (key === "hire_text") {
        s = s.replace(new RegExp("(\\S+)\\s+" + LD, "g"), (m, w, d) => /^(الى|إلى|فى|في|حتى|من|عدل|وعدل|لسنة|بتاريخ|اعتبارا|اعتبارًا)$/.test(w) ? m : `${w}\u0001${d}`);
        s = s.replace(/\s+(و?عدل\s+(?:الى|إلى))/g, "\u0001$1");
      }
      segs = s.split("\u0001");
    }
    const out = [], seen = new Set();
    segs.map((x) => String(x).replace(/\s+/g, " ").replace(/^[\s\-–—:،,.0]+|[\s\-–—:،,]+$/g, "").trim()).filter((x) => x && /[؀-ۿ]|\d{4}/.test(x) && !/^(لا ?يوجد|لا توجد|لايوجد|لاتوجد|بدون|من|-|0)$/.test(x)).forEach((seg) => {
      if (seen.has(seg)) return; seen.add(seg);
      const ds = legacyDates(seg);
      const mDec = seg.match(new RegExp("(?:بالقرار|القرار|قرار)\\s*(?:رقم)?\\s*(\\d+)(?:\\s*(?:فى|في|بتاريخ)\\s*" + LD + ")?"));
      const mFrom = seg.match(new RegExp("(?:^|\\s)(?:من|اعتبارا من|اعتبارًا من)\\s+" + LD));
      const mEnd = seg.match(new RegExp("(?:تنتهى|تنتهي|ينتهى|ينتهي|حتى|لغاي[ةه])\\s*(?:فى|في)?\\s*" + LD));
      const mTo = seg.match(new RegExp("(?:و?عدل)\\s+(?:الى|إلى)\\s+" + LD));
      const yOnly = /^(19|20)\d\d$/.test(seg) ? seg : "";
      let kind = (LEG_KIND.find(([re]) => re.test(seg)) || [null, LEG_DEF_KIND[key] || "حركة", "#475467"]);
      if (key === "eff_text") kind = [null, "تقرير كفاية", "#6d28d9"];
      if (key === "qual_text") kind = [null, "مؤهل", "#475467"];
      if (yOnly && key === "incentives_text") kind = [null, "علاوة تشجيعية", "#7a5c00"];
      const decDate = mDec && mDec[2] ? legIso(mDec[2]) : "";
      let date = mTo ? legIso(mTo[1]) : mFrom ? legIso(mFrom[1]) : kind[1] === "جزاء" || kind[1] === "محو جزاء" ? (decDate || ds[0] || "") : (ds[0] || "");
      let desc = seg.replace(new RegExp("(?:^|\\s)(?:من|اعتبارا من|اعتبارًا من)\\s+" + LD), " ")
        .replace(new RegExp("(?:بالقرار|القرار|قرار)\\s*(?:رقم)?\\s*\\d+(?:\\s*(?:فى|في|بتاريخ)\\s*" + LD + ")?"), " ")
        .replace(new RegExp("(?:تنتهى|تنتهي|ينتهى|ينتهي|حتى|لغاي[ةه])\\s*(?:فى|في)?\\s*" + LD), " ")
        .replace(/\s*(?:فى|في)\s*الفتر[ةه]\s*(?:من)?\s*$/, "").replace(new RegExp("\\s*(?:فى|في)\\s*الفتر[ةه]\\s*من\\s*" + LD), "")
        .replace(/\s+/g, " ").replace(/^[\s\-–—:،,.]+|[\s\-–—:،,.]+$/g, "").trim();
      if (key === "hire_text" && !mTo && ds[0] && desc.startsWith(toEn(ds[0]).split("-").reverse().join("/"))) desc = desc.slice(10).trim();
      if (key === "hire_text") desc = desc.replace(new RegExp("^" + LD + "\\s*"), "").trim();
      if (mTo) desc = desc.replace(new RegExp("(?:و?عدل)\\s+(?:الى|إلى)\\s+" + LD), "تعديل تاريخ التعيين").trim();
      if (key === "hire_text" && !mTo && kind[1] === "تعيين" && !/تعيين|عين/.test(desc)) desc = ("تعيين " + desc).trim();
      if (yOnly) { desc = key === "incentives_text" ? "علاوة تشجيعية" : desc; date = ""; }
      const year = yOnly || (!date ? (seg.match(/(19|20)\d\d/) || [""])[0] : "");
      if (key === "qual_text") { date = ""; }
      let reason = "", ptype = "";
      if (kind[1] === "جزاء" || kind[1] === "محو جزاء") { const i = desc.search(/نتيج[ةه]|بسبب|لـ?قيامه|لقيامها/); ptype = (i > 0 ? desc.slice(0, i) : desc).replace(/\s*من (راتبه|راتبها|اجره|أجره|اجرها)\s*$/, "").trim(); reason = i > 0 ? desc.slice(i).trim() : ""; }
      const country = (seg.match(/(?:بال|ب)(سعودي[ةه]|كويت|امارات|الإمارات|قطر|عمان|سلطن[ةه] عمان|ليبيا|الجزائر|الاردن|الأردن|البحرين|العراق|اليمن|السودان|امريكا|انجلترا|المملك[ةه] العربي[ةه] السعودي[ةه])/) || [])[1] || "";
      out.push({ key, date, end: mEnd ? legIso(mEnd[1]) : "", year, kind: kind[1], color: kind[2], desc: desc || seg, raw: seg, no: mDec ? mDec[1] : "", decDate, reason, ptype, country });
    });
    return out;
  }
  // كل الحركات من نصوص الملف القديم مرتبة بالتاريخ (من غير تكرار حركة متسجلة فعلًا بنفس رقم القرار)
  function legacyAll(e, haveNos) {
    const L = e.legacy || {}, have = haveNos || new Set();
    return LEG_EVENT_FIELDS.flatMap((k) => legacyEvents(k, L[k])).filter((x) => !x.no || !have.has(x.no));
  }
  const legDecTxt = (x) => x.no ? `قرار ${toAr(x.no)}${x.decDate ? " في " + arD(x.decDate) : ""}` : "-";
  const legDateTxt = (x) => x.date ? arD(x.date) : x.year ? toAr(x.year) : "-";
  function statusHtml(d, a) {
    const e = d.e, L = e.legacy || {}, X = (v) => (v === null || v === undefined || v === "" ? "-" : esc(v));
    const tbl = (head, rows, empty = "لا يوجد") => `<table class="st"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>
      ${rows.length ? rows.map((r) => `<tr>${r.map((c) => `<td>${c === "" || c == null ? "-" : c}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${head.length}" class="c">${empty}</td></tr>`}</tbody></table>`;
    const kv = (rows) => `<table class="st kv"><tbody>${rows.map((r) => r.length === 2 ? `<tr><th>${r[0]}</th><td colspan="3">${r[1] || "-"}</td></tr>`
      : `<tr><th>${r[0]}</th><td>${r[1] || "-"}</td><th>${r[2]}</th><td>${r[3] || "-"}</td></tr>`).join("")}</tbody></table>`;
    const sec = (t, b) => `<div class="stitle">${t}</div>${b}`;
    // سطور السيستم القديم اللي ليها رقم قرار متسجل فعلًا في الجدول متتكررش
    const nos = (rows) => new Set(rows.map((r) => toEn(String(r.decision_number || "")).replace(/\D/g, "")).filter(Boolean));
    const fresh = (k, have) => legacyLines(L[k]).filter((x) => { const n = legacyNo(x); return !n || !have.has(n); });
    const dt = (x) => x ? arD(x) : "-";
    // نصوص الملف القديم بعد تفكيكها: كل حركة صف لوحدها بتاريخها (والمتسجل فعلًا بنفس رقم القرار مبيتكررش)
    const ev = (k, have) => legacyEvents(k, L[k]).filter((x) => !have || !x.no || !have.has(x.no));
    const byDate = (a2, b2) => String(a2.date || a2.year || "9999").localeCompare(String(b2.date || b2.year || "9999"));
    const penL = ev("penalties_text", nos(d.pens)).map((x) => x.kind === "محو جزاء" ? [esc(x.desc), "-", "-", legDateTxt(x)]
      : [esc(x.ptype || x.desc) + (x.kind !== "جزاء" ? ` <span style="font-size:9pt">(${esc(x.kind)})</span>` : ""), legDateTxt(x), esc(x.reason || "-") + (x.no ? `<br><span style="font-size:9pt">${legDecTxt(x)}</span>` : ""), "-"]);
    const lvL = [...ev("leaves_text", nos(d.leaves)), ...ev("loans_text", nos(d.leaves))].sort(byDate).map((x) => [esc(x.desc), legDateTxt(x), dt(x.end), esc(x.country || "-"), legDecTxt(x)]);
    const scL = ev("secondments_text", nos(d.secs)).map((x) => [esc(x.kind), esc(x.desc), legDateTxt(x), dt(x.end), legDecTxt(x)]);
    const qL = ev("qual_text").filter((x) => !e.qualification || norm(x.desc) !== norm(e.qualification)).map((x) => [esc(x.desc.replace(/\s*(19|20)\d\d\s*$/, "") || x.desc), x.year ? toAr(x.year) : legDateTxt(x)]);
    const gL = [...ev("grade_hist"), ...ev("superv_text").filter(() => !(d.posts || []).length)].sort(byDate).map((x) => [legDateTxt(x), `<b>${esc(x.kind)}</b>`, esc(x.desc), dt(x.end), legDecTxt(x)]);
    const effL = ev("eff_text").map((x) => [x.year ? toAr(x.year) : legDateTxt(x), esc(x.desc.replace(/(19|20)\d\d/, "").replace(/^[\s:\-–—]+|[\s:\-–—]+$/g, "") || x.desc)]);
    const incL = [...d.incs.map((r) => [esc(`${r.kind} — ${r.adds_to}${r.qualification ? " — " + r.qualification : ""}${r.decision_number ? ` (قرار ${r.decision_number})` : ""}`), dt(r.effective_date)]),
      ...ev("incentives_text", nos(d.incs)).map((x) => [esc(x.desc), legDateTxt(x)])];
    const crsL = ev("courses_text").sort(byDate).map((x) => [esc(x.kind === "دورة تدريبية" ? x.desc : `${x.kind}: ${x.desc}`), legDateTxt(x), dt(x.end)]);
    const hireL = ev("hire_text").sort(byDate);
    const b = D(e.birth_date), retire = b ? arD(addY(b, 60)) : "";
    return `<style>${ST_CSS}</style><div class="stm">
      <table style="width:100%"><tr><td style="width:120px"><img src="${LOGO()}" style="height:100px"></td><td class="ttl">بيان حالة<br>${esc(e.full_name)}${a.purpose ? `<br><span style="font-size:13px">مقدم إلى: ${esc(a.purpose)}</span>` : ""}</td><td class="photo" style="width:92px">${d.photo ? `<img src="${d.photo}" style="width:92px;height:110px;object-fit:cover;display:block">` : "صورة"}</td></tr></table>
      <table class="meta"><tr><td>مستخرج البيان: ${esc(state.profile.display_name)}</td><td style="text-align:left">نظام عمليات الموارد البشرية — في ${arD(today())}</td></tr></table>
      <div class="intro">بالاطلاع على ملف ${esc(e.full_name)} في ${arD(today())} وجدت البيانات التالية:</div>
      ${tbl(["الاسم", "الرقم القومي", "تاريخ الميلاد", "محل الميلاد"], [[X(e.full_name), toAr(e.national_id || "-"), arD(e.birth_date), X(e.birth_place)]])}
      ${sec("البيانات الأساسية", kv([["الرقم التأميني", X(e.insurance_no), "رقم الملف", X(e.file_no)], ["العنوان", X(e.address)],
        ["الحالة الاجتماعية", X(e.marital_status), "الموقف من التجنيد", "-"], ["تاريخ التعيين", arD(e.appointment_date), "الحالة الوظيفية", X(e.employment_status)],
        ...(hireL.length ? [["بيانات التعيين والأقدمية", hireL.map((x) => `• ${legDateTxt(x)} : ${esc(x.desc)}`).join("<br>")]] : []),
        ["سبب الإنهاء", X(d.term && d.term.termination_type), "تاريخ الإنهاء", d.term ? arD(d.term.termination_date) : "-"],
        ["المجموعة الوظيفية", X(e.job_group), "المجموعة النوعية", X(e.job_type_group)], ["الجهة التي يعمل بها", X(e.work_entity), "الإدارة / القسم", X(e.department)],
        ["الكادر", X(e.cadre), "نوع التعيين", X(e.funding)], ["المسمى الوظيفي", X(e.job_title), "الدرجة المالية", X(e.job_level)],
        ...(e.current_post ? [["الوظيفة القيادية / الإشرافية الحالية", esc(curPostTxt(e))]] : []),
        ["تاريخ شغلها", arD(e.grade_date), "تاريخ الإحالة على المعاش", retire]]))}
      ${sec("جهات العمل", tbl(["جهة العمل", "من", "إلى"], e.work_entity ? [[X(e.work_entity), arD(e.appointment_date), d.term ? arD(d.term.termination_date) : "حتى الآن"]] : []))}
      ${sec("بيانات الانتدابات", tbl(["النوع", "الجهة", "من", "إلى", "القرار"], [...d.secs.map((r) => [X(r.secondment_type), X(r.destination_entity || r.source_entity), arD(r.start_date), arD(r.end_date), r.decision_number ? `${toAr(r.decision_number)} في ${arD(r.decision_date)}` : "-"]), ...scL], "لا يوجد انتدابات"))}
      ${sec("الدرجات الوظيفية", tbl(["المجموعة الوظيفية", "المسمى الوظيفي", "الدرجة المالية", "تاريخ التسكين بالدرجة"],
        [[X(e.job_group), X(e.job_title), X(e.job_level), arD(e.grade_date)], ...d.proms.slice().reverse().map((p) => [X(e.job_group), "", X(p.to_level), arD(p.effective_date)])]))}
      ${gL.length ? sec("التدرج الوظيفي وحركات الخدمة", tbl(["التاريخ", "الحركة", "البيان", "حتى", "القرار"], gL)) : ""}
      ${(d.posts || []).length ? sec("الوظائف القيادية والإشرافية (المناصب الإدارية)", tbl(["الوظيفة", "الجهة", "طريقة الشغل", "من", "إلى", "القرار"],
        [...(d.posts || []).map((r) => [X(r.title), X(r.place), X(r.mode), arD(r.start_date || r.dec_date), r.left_date ? `${arD(r.left_date)}${r.left_reason ? " (" + esc(r.left_reason) + ")" : ""}` : (r.end_date ? arD(r.end_date) + (r.end_date >= today() ? " (قائم)" : "") : "-"),
            r.uni_no ? `${toAr(r.uni_no)}${r.uni_date ? " في " + arD(r.uni_date) : ""}` : (r.auth_no ? `${toAr(r.auth_no)}${r.auth_year ? " لسنة " + toAr(r.auth_year) : ""}` : "-")]),
         ...(d.posts || []).length ? ev("superv_text").map((x) => [esc(x.desc), "-", esc(x.kind), legDateTxt(x), dt(x.end), legDecTxt(x)]) : []])) : ""}
      ${sec("المؤهلات", tbl(["المؤهل", "العام"], [...(e.qualification ? [[X(e.qualification), toAr(e.qualification_year || "-")]] : []), ...qL], "لا توجد مؤهلات مسجلة"))}
      ${crsL.length ? sec("الدورات التدريبية", tbl(["الدورة", "من", "إلى"], crsL)) : ""}
      ${sec("الجزاءات", tbl(["نوع الجزاء", "تاريخ الجزاء", "السبب", "تاريخ المحو أو سحب الجزاء"], [...d.pens.map((p) => [X(p.penalty_type + (p.deduction_days ? ` ${p.deduction_days} يوم` : "")), arD(p.penalty_date || p.decision_date), X(p.reason), p.erasure_date ? arD(p.erasure_date) : (p.status === "ممحو" ? "ممحو" : "-")]), ...penL], "لا توجد جزاءات"))}
      ${sec("تقارير الكفاية", tbl(["السنة", "التقدير"], effL, "لا توجد تقارير كفاية مسجلة"))}
      ${sec("الإجازات", tbl(["نوع الإجازة", "بداية الإجازة", "نهاية الإجازة", "جهة الإجازة", "القرار"], [...d.leaves.map((r) => [X(r.leave_type), arD(r.start_date), arD(r.end_date), X([r.direction, r.destination_country, r.destination_entity].filter(Boolean).join(" — ")), r.decision_number ? `${toAr(r.decision_number)} في ${arD(r.decision_date)}` : "-"]), ...lvL], "لا توجد إجازات خاصة"))}
      ${sec("العلاوات التشجيعية والحوافز", tbl(["العلاوة / الحافز", "اعتبارًا من"], incL, "لا توجد علاوات تشجيعية أو حوافز مسجلة"))}
      <table class="sig"><tr><td>المختص</td><td>المراجع</td><td>${esc(docSet("dg_title"))}<br><br>( ${esc(docSet("dg_name"))} )</td></tr></table></div>`;
  }

  // ---------- بيان الحالة الوظيفية (النموذج المعتمد: ورقة A4 واحدة) — يُستخدم للكسب غير المشروع/الذمة المالية وللعلاقات الثقافية
  const FEM_LV = { "الاول": "الأولى", "الثاني": "الثانية", "الثالث": "الثالثة", "الرابع": "الرابعة", "الخامس": "الخامسة", "السادس": "السادسة", "السابع": "السابعة", "الثامن": "الثامنة", "التاسع": "التاسعة", "العاشر": "العاشرة" };
  const lvFem = (lv) => { const t = String(lv || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/[أإآ]/g, "ا").replace(/\s+/g, " ").trim(); const w = t.split(" ")[0]; return FEM_LV[w] ? t.replace(w, FEM_LV[w]) : String(lv || "").replace(/\s*\([^)]*\)\s*/g, " ").trim(); };
  const dmz = (v) => { const m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
  const localToday = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; };
  const SH_CSS = `@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap");
    .shp{box-sizing:border-box;width:210mm;height:296mm;margin:10px auto;background:#fff;color:#1a1a1a;direction:rtl;position:relative;overflow:hidden;line-height:1.3;
      font-family:"Cairo","Traditional Arabic","Simplified Arabic",Tahoma,Arial,sans-serif;box-shadow:0 1px 8px #0003}
    .shp .fi{padding:10mm 18mm 7mm}.shp .hd1{width:100%;border-collapse:collapse;border-bottom:1.2pt solid #555}.shp .hd1 td{border:0;vertical-align:top;padding:0 0 2mm}
    .shp .hd1 .o{font-size:11pt;font-weight:700;line-height:1.5;color:#222}
    .shp .au{font-size:12pt;font-weight:700;margin:4mm 0 0}.shp .ti{text-align:center;font-weight:700;font-size:17pt;margin:3mm 0 4mm}.shp .ti span{border-bottom:1.4pt solid #333;padding:0 3mm 1mm}
    .shp .to{font-size:11.5pt;font-weight:700;margin-bottom:2mm}
    .shp table.kvs{width:100%;border-collapse:collapse}.shp table.kvs td{border:0;border-bottom:.4pt solid #cfcfcf;vertical-align:top;font-size:12.5pt;font-weight:700;line-height:1.35;padding:1.5mm 0}
    .shp table.kvs tr:last-child td{border-bottom:0}.shp table.kvs td.l{width:40%;color:#444;font-weight:600;white-space:nowrap}.shp table.kvs td.v{width:60%;color:#000}
    .shp .ex{margin-top:2mm}.shp .ex td{font-size:11pt!important}
    .shp .ft2{width:100%;border-collapse:collapse;margin-top:5mm;font-size:12pt;font-weight:700}.shp .ft2 td{border:0;vertical-align:top;padding:0}
    .shp .qrb{margin-top:3mm!important}.shp .qrb img{width:19mm!important;height:19mm!important}
    @media print{@page{size:A4;margin:0}.shp{margin:0;box-shadow:none;page-break-after:always;page-break-inside:avoid}.shp:last-child{page-break-after:auto}}`;
  function levelFull(e) {
    if (e.fac) return e.job_title;
    const base = lvFem(e.job_level), grp = String(e.job_group || "").trim(), typ = String(e.job_type_group || "").trim();
    return [base, grp, typ ? "لوظائف " + typ : ""].filter(Boolean).join(" ");
  }
  function shortStatusHtml(d, a, kind) {
    const e = d.e, f = a.gender ? a.gender === "f" : d.fem, X = (v) => (v ? esc(v) : BLK);
    const cultural = kind === "cultural";
    const b = D(e.birth_date), endSvc = d.term ? dmz(d.term.termination_date) : (b ? dmz(iso(addY(b, 60))) : "");
    const jobTxt = [e.job_title, e.work_entity].filter(Boolean).join(" – ");
    const lvName = lvFem(e.job_level);
    const wageTxt = a.wage ? `${toEn(a.wage).replace(/[^\d.]/g, "")} جنيهاً` : "";
    const rows = [
      ["الاسم", X(e.full_name)], ["الوظيفة", X(jobTxt)], ["تاريخ التعيين", X(dmz(e.appointment_date))], ["تاريخ التعاقد إن وجد", X(a.contract) === BLK ? "لا يوجد" : esc(a.contract)],
      ["المؤهل وسنة الحصول عليه", X([e.qualification, e.qualification_year].filter(Boolean).join(" "))], ["تاريخ الميلاد", X(dmz(e.birth_date))],
      ["تاريخ استلام العمل الفعلي", X(dmz(a.actual) || dmz(e.appointment_date))], [e.fac ? "تاريخ شغل الوظيفة الحالية" : `تاريخ الترقية ${lvName ? "للدرجة " + esc(lvName) : "للدرجة الحالية"}`, X(dmz(e.grade_date))],
      [e.fac && e.fac_wage_asof ? `إجمالي المرتب في ${dmz(e.fac_wage_asof)}` : "المرتب", wageTxt ? esc(wageTxt) : BLK], ["تاريخ نهاية الخدمة", X(endSvc)], ["تاريخ استلام العهدة إن وجدت", a.custody ? esc(a.custody) : "لا يوجد"],
      ["محل الإقامة الحالي", X(e.address)], ["الرقم القومي", X(e.national_id)], ["صورة ضوئية من بطاقة الرقم القومي", esc(a.idcopy || "مرفقة")], ["المستوى الوظيفي الحالي", X(levelFull(e))]];
    let extra = "";
    if (cultural) {
      const ls = [...d.leaves.map((r) => `${esc(r.leave_type || "إجازة")} من ${dmz(r.start_date)} إلى ${dmz(r.end_date) || BLK}${r.destination_country ? " — " + esc(r.destination_country) : ""}`),
        ...d.secs.map((r) => `${esc(r.secondment_type || "ندب")} إلى ${esc(r.destination_entity || "")} من ${dmz(r.start_date)} إلى ${dmz(r.end_date) || BLK}`)];
      const pn = d.pens.filter((p) => p.status === "ساري").map((p) => `${esc(p.penalty_type)} ${p.deduction_days ? p.deduction_days + " يوم" : ""} — ${dmz(p.decision_date)}`);
      extra = `<table class="kvs ex">${[["الإجازات والإعارات والانتدابات", ls.length ? ls.join("<br>") : "لا يوجد"], ["الجزاءات السارية", pn.length ? pn.join("<br>") : "لا يوجد"],
        ["الحالة الوظيفية", d.term ? `منتهية ${f ? "خدمتها" : "خدمته"}` : `${f ? "تعمل" : "يعمل"} بالجامعة حتى تاريخه`], ["الغرض", X(a.purpose)]].map(([l, v]) => `<tr><td class="l">${l} /</td><td class="v">${v}</td></tr>`).join("")}</table>`;
    }
    const title = "بيان الحالة الوظيفية";
    return `<style>${SH_CSS}</style><div class="shp"><div class="fi">
      <table class="hd1"><tr><td style="width:100%"><img src="${LOGO()}" style="height:20mm;display:block;margin-bottom:1.5mm"><div class="o">${esc(docSet("dept1"))}<br>${esc(docSet("dept2"))}</div></td></tr></table>
      <div class="au">اسم الجهة / جامعة العاصمة</div>
      <div class="ti"><span>${title}</span></div>
      ${a.to ? `<div class="to">مقدم إلى / ${esc(a.to)}${a.purpose ? " — " + esc(a.purpose) : ""}</div>` : ""}
      <table class="kvs">${rows.map(([l, v]) => `<tr><td class="l">${l} /</td><td class="v">${v}</td></tr>`).join("")}</table>${extra}
      <table class="ft2"><tr><td style="width:55%">تحرر في يوم ${dmz(localToday())}</td><td style="text-align:center">يعتمد ،،،<br>${esc(docSet("dg_title"))}<br><br>( أ/ ${esc(docSet("dg_name"))} )</td></tr></table>
    </div></div>`;
  }

  // ---------- الشاشة
  const D_TABS = [["afada", "إفادة"], ["status", "بيان حالة"], ["cultural", "بيان للعلاقات الثقافية"], ["disclosure", "بيان لإقرار الذمة المالية"], ["log", "السجل"], ["settings", "الإعدادات"]];
  const D_NAMES = { afada: "إفادة", status: "بيان حالة", cultural: "بيان حالة وظيفية للعلاقات الثقافية", disclosure: "بيان الحالة الوظيفية لإقرار الذمة المالية" };
  async function pageDocs(params) {
    const FACD = params.get("f") === "1";
    if (!can("service_docs")) { location.hash = "#/home"; return; }
    document.title = "وثائق الخدمة — نظام عمليات الموارد البشرية";
    const tab0 = params.get("t") || "afada", tab = tab0, eid = params.get("e") || "";
    const link = (t) => `#/docs?t=${t}${eid ? "&e=" + eid : ""}${FACD ? "&f=1" : ""}`;
    shell("#/docs", `<div class="card"><h2>وثائق الخدمة: الإفادات وبيانات الحالة</h2>
      <div class="tabs no-print">${D_TABS.filter(([t]) => t !== "settings" || has("service_docs")).map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="${link(t)}">${l}</a>`).join("")}</div>
      <div id="dBox"></div></div>`);
    const box = $("#dBox");
    if (tab === "settings") return docsSettings(box);
    if (tab === "log") return docsLog(box);
    // اختيار الموظف
    box.innerHTML = `<div style="display:grid;grid-template-columns:minmax(300px,380px) 1fr;gap:16px;align-items:start" class="docgrid">
      <div class="card no-print" style="padding:14px"><div class="tabs" style="margin-bottom:8px"><a class="tab ${!FACD ? "on" : ""}" href="#/docs?t=${tab}">العاملون</a><a class="tab ${FACD ? "on" : ""}" href="#/docs?t=${tab}&f=1">أعضاء هيئة التدريس</a></div><label style="display:block;font-weight:bold">${FACD ? "عضو هيئة التدريس" : "الموظف"} (الاسم أو الرقم القومي)<input id="dq" autocomplete="off" style="width:100%"></label>
        <select id="ds" size="6" style="display:none;width:100%"></select><div id="dForm"></div></div>
      <div><div id="dWarn"></div><div id="dPrev" style="background:#d9dee6;border-radius:10px;padding:8px;overflow:auto"><div class="empty">اختار الموظف عشان تظهر المعاينة.</div></div></div></div>`;
    let timer; const qi = $("#dq"), sel = $("#ds");
    qi.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const q = toEn(qi.value).trim(); if (q.length < 2) { sel.style.display = "none"; return; }
        if (FACD) { const FF = await facLoad(), qn = norm(q); sel._d = FF.people.filter((p) => norm(p.name).includes(qn) || p.nid.startsWith(q)).slice(0, 14).map((p) => ({ id: p.id, full_name: facFullName(p), national_id: p.nid, work_entity: p.college }));
          sel.innerHTML = sel._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join(""); sel.style.display = sel._d.length ? "" : "none"; return; }
        let qb = sb.from("employees").select("id,full_name,national_id,work_entity").eq("archived", false).limit(14);
        qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a2, w) => a2.ilike("full_name_norm", `%${w}%`), qb);
        const { data } = await qb; sel._d = data || [];
        sel.innerHTML = sel._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join("");
        sel.style.display = sel._d.length ? "" : "none";
      }, 300);
    });
    sel.addEventListener("change", () => { location.hash = `#/docs?t=${tab}&e=${sel._d[+sel.value].id}${FACD ? "&f=1" : ""}`; });
    if (!eid) return;
    const d = FACD ? await facDocData(eid) : await docData(eid);
    if (!d) { $("#dPrev").innerHTML = `<div class="msg err">الموظف غير موجود.</div>`; return; }
    qi.value = `${d.e.full_name} — ${d.e.national_id || ""}`;
    const chips = docSet("chips").split("\n").map((x) => x.trim()).filter(Boolean);
    const isAf = tab === "afada", isSt = tab === "status";
    $("#dForm").innerHTML = `<form id="df" style="margin-top:10px">
      ${isSt ? `<label style="display:block">مقدم إلى / الغرض (اختياري)<input name="purpose" style="width:100%"></label>` : `
      <label style="display:block;font-weight:bold">${isAf ? "موجهة إلى (تظهر فوق الصفحة وفي النص)" : "مقدم إلى"}<input name="to" list="dChips" style="width:100%" placeholder="${tab === "cultural" ? "الإدارة العامة للعلاقات الثقافية" : tab === "disclosure" ? "جهاز الكسب غير المشروع" : ""}"></label>
      <datalist id="dChips">${chips.map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
      ${isAf ? `<div>${chips.map((c) => `<span class="badge" style="cursor:pointer" data-chip="${esc(c)}">${esc(c)}</span>`).join("")}</div>
        <label style="display:block"><input type="checkbox" name="top" checked> إظهار سطر «موجهة إلى» أعلى الإفادة</label>
        <label style="display:block"><input type="checkbox" name="still" ${d.term ? "" : "checked"}> إضافة «وما زال يعمل بالجامعة حتى تاريخه»</label>
        <label style="display:block">التوقيع<select name="sign" style="width:100%"><option value="dg_head">المدير العام + رئيس الإدارة المركزية</option><option value="sec">أمين الجامعة</option><option value="head">رئيس الإدارة المركزية فقط</option><option value="dg">المدير العام فقط</option></select></label>`
        : `<label style="display:block">${tab === "disclosure" ? "سبب تقديم الإقرار" : "الغرض"}<input name="purpose" list="dPur" style="width:100%"></label>
        ${tab === "disclosure" ? `<datalist id="dPur"><option value="إقرار دوري"><option value="التعيين"><option value="الترقية لوظيفة أعلى"><option value="ترك الخدمة"></datalist>` : ""}`}`}
      ${isAf || isSt ? "" : `<div style="margin-top:8px;border-top:1px dashed #bbb;padding-top:6px"><b>بيانات إضافية في البيان</b>
        <label style="display:block">المرتب (جنيه)<input name="wage" inputmode="numeric" value="${d.wage ? esc(String(Math.round(+d.wage * 100) / 100)) : ""}" style="width:100%" placeholder="اكتب المرتب"></label>
        <label style="display:block">تاريخ التعاقد إن وجد<input name="contract" style="width:100%" placeholder="لا يوجد"></label>
        <label style="display:block">تاريخ استلام العمل الفعلي (فاضي = تاريخ التعيين)<input type="date" name="actual" style="width:100%"></label>
        <label style="display:block">تاريخ استلام العهدة إن وجدت<input name="custody" style="width:100%" placeholder="لا يوجد"></label>
        <label style="display:block">صورة بطاقة الرقم القومي<select name="idcopy" style="width:100%"><option>مرفقة</option><option>غير مرفقة</option></select></label></div>`}
      <details style="margin-top:8px"><summary>تعديل البيانات (سيبها فاضية للتعبئة التلقائية)</summary>
        <label style="display:block">السيد / السيدة<select name="gender" style="width:100%"><option value="">تلقائي</option><option value="m">السيد</option><option value="f">السيدة</option></select></label>
        ${isAf ? `<label style="display:block">تاريخ التعيين<input type="date" name="hire" style="width:100%"></label><label style="display:block">الوظيفة<input name="job" style="width:100%" placeholder="${esc(d.job)}"></label>
        <label style="display:block">جهة العمل<input name="workplace" style="width:100%" placeholder="${esc(d.e.work_entity || "")}"></label><label style="display:block">حتى تاريخ (اختياري)<input type="date" name="until" style="width:100%"></label>` : ""}
      </details>
      <div style="margin-top:12px"><button class="btn gold" type="button" id="dPrint">طباعة / PDF / Word</button></div></form>`;
    const form = $("#df");
    const args = () => { const o = {}; [...form.elements].forEach((el) => { if (!el.name) return; o[el.name] = el.type === "checkbox" ? el.checked : el.value.trim(); }); return o; };
    const html = () => { const a = args(); return isAf ? afadaHtml(d, a) : isSt ? statusHtml(d, a) : shortStatusHtml(d, a, tab); };
    const refresh = () => { $("#dPrev").innerHTML = html(); };
    $("#dWarn").innerHTML = d.warns.map((w) => `<div class="msg" style="background:#fff7e6;border:1px solid #f0c36d;color:#7a4b00;margin-bottom:6px">⚠ ${esc(w)}</div>`).join("");
    form.addEventListener("input", refresh); form.addEventListener("change", refresh);
    form.querySelectorAll("[data-chip]").forEach((c) => c.addEventListener("click", () => { form.to.value = c.dataset.chip; refresh(); }));
    $("#dPrint").addEventListener("click", async () => {
      const a = args(), w = openDoc(D_NAMES[tab]);
      QRNEXT = { kind: D_NAMES[tab], title: `${D_NAMES[tab]} - ${d.e.full_name}`, subject: d.e.full_name };
      fillDoc(w, `${D_NAMES[tab]} - ${d.e.full_name}`, [html()]);
      if (has("service_docs") && !FACD) await sb.from("service_docs_log").insert({ employee_id: d.e.id, doc_type: D_NAMES[tab], addressed_to: a.to || a.purpose || null, params: Object.assign({ tab }, a) });
    });
    refresh();
  }

  async function docsLog(box) {
    const { data, error } = await sb.from("service_docs_log").select("*, employees(full_name,national_id,work_entity)").order("created_at", { ascending: false }).limit(200);
    await staff();
    if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    box.innerHTML = `<div class="no-print" style="margin-bottom:8px"><button class="btn light" id="lgCsv">Excel</button></div>${data.length ? `<div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الموظف</th><th>الوثيقة</th><th>موجهة إلى / الغرض</th><th>بواسطة</th><th></th></tr></thead><tbody>
      ${data.map((r) => `<tr><td>${new Date(r.created_at).toLocaleString("ar-EG")}</td><td>${esc(r.employees ? r.employees.full_name : "")}<div class="hint">${esc(r.employees ? r.employees.national_id || "" : "")}</div></td>
        <td>${esc(r.doc_type)}</td><td>${esc(r.addressed_to || "")}</td><td>${esc(staffName(r.created_by))}</td><td><a class="btn light" href="#/docs?t=${esc((r.params || {}).tab || "afada")}&e=${r.employee_id}">فتح تاني</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">لسه مفيش وثائق اتطبعت.</div>`}`;
    $("#lgCsv").onclick = () => downloadCsv("سجل وثائق الخدمة", ["التاريخ", "الموظف", "الرقم القومي", "الوثيقة", "موجهة إلى", "بواسطة"],
      data.map((r) => [new Date(r.created_at).toLocaleString("ar-EG"), r.employees ? r.employees.full_name : "", r.employees ? r.employees.national_id : "", r.doc_type, r.addressed_to || "", staffName(r.created_by)]));
  }

  function docsSettings(box) {
    box.innerHTML = `<p class="hint">الإعدادات دي مشتركة لكل الأجهزة، وبتتطبق على الإفادات وبيانات الحالة.</p><form id="dsf" class="filters" style="grid-template-columns:1fr 1fr">
      ${Object.keys(DOCS_DEF).map((k) => `<label ${["disclaimer", "chips"].includes(k) ? 'style="grid-column:1/-1"' : ""}>${DOCS_LABEL[k]}${["disclaimer", "chips"].includes(k) ? `<textarea name="${k}" rows="${k === "chips" ? 5 : 3}">${esc(docSet(k))}</textarea>` : `<input name="${k}" value="${esc(docSet(k))}">`}</label>`).join("")}
      <div style="grid-column:1/-1"><button class="btn">حفظ</button> <span id="dsm"></span></div></form>`;
    $("#dsf").addEventListener("submit", async (e) => {
      e.preventDefault();
      const rows = Object.keys(DOCS_DEF).map((k) => ({ key: "docs." + k, value: e.target[k].value.trim() || DOCS_DEF[k] }));
      const { error } = await sb.from("app_settings").upsert(rows);
      if (error) { $("#dsm").textContent = "تعذّر: " + error.message; return; }
      rows.forEach((r) => { SETTINGS[r.key] = r.value; }); $("#dsm").textContent = "تم الحفظ ✓";
    });
  }


  // ================================================================ الوظائف القيادية والإشرافية (الإدارية)
  HEAD_DEF.leadership = "الأمانة الفنية للجنة القيادات";
  const LEAD_DEF = { a1: "60", a2: "30", ret: "60", head2: "الأمانة الفنية للجنة القيادات", pres: "أ.د. السيد قنديل",
    minister: "السيد الأستاذ الدكتور / عبد العزيز قنصوة — وزير التعليم العالى والبحث العلمى",
    members: ["أ.د / حسام محمد كمال محمد محمود رفاعى | نائب رئيس الجامعة لشئون التعليم والطلاب", "أ.د / وليد محمد كمال الدين السروجى | نائب رئيس الجامعة لشئون خدمة المجتمع وتنمية البيئة",
      "اللواء/ محمد عبدالحفيظ أبوشقة | امين جامعة العاصمة", "أ.د / أمل لطفى حسن جاب الله | عميد كلية الحقوق",
      "أ.د / ممدوح زكى عويس | وكيل كلية التجارة وادارة الاعمال لشئون الدراسات العليا و البحوث", "أ / هشام رفعت خلف عبدالحميد | امين الجامعة المساعد"].join("\n") };
  const LEAD_LBL = { a1: "التنبيه الأول قبل الانتهاء (يوم)", a2: "التنبيه العاجل قبل الانتهاء (يوم)", ret: "سن الإحالة للمعاش", head2: "السطر تحت الشعار",
    pres: "رئيس الجامعة (للتوقيع)", minister: "الوزير (الاسم — الصفة)", members: "أعضاء لجنة القيادات (الاسم | الصفة في كل سطر)" };
  const leadSet = (k) => SETTINGS["lead." + k] ?? LEAD_DEF[k];
  const CATN = { lead: "الوظائف القيادية", sup: "الوظائف الإشرافية" };
  const AUTH_TXT = { pm: "السيد رئيس مجلس الوزراء", min: "السيد وزير التعليم العالى والبحث العلمى", uni: "السيد الأستاذ الدكتور رئيس الجامعة", other: "" };
  function authOf(r) {
    const t = norm((r.title || "") + " " + (r.level || ""));
    if (/امين كليه|امين الكليه/.test(t)) return "min";
    if (/ممتاز|عالي|عاليه|رئيس الاداره المركزيه|رئيس اداره مركزيه|امين مساعد|امين الجامعه|امين جامعه|امين عام/.test(t)) return "pm";
    return "min";
  }
  function postStatus(r) {
    if (r.left_date) return { k: "left", t: `ترك الوظيفة ${dmy(r.left_date)}${r.left_reason ? " — " + r.left_reason : ""}`, n: null, c: "#607d8b" };
    const n = r.end_date ? daysTo(r.end_date) : null, a1 = +leadSet("a1"), a2 = +leadSet("a2");
    if (n === null) return { k: "na", t: "بدون تاريخ انتهاء", n, c: "#475467" };
    if (n < 0) return { k: "expired", t: `منتهية منذ ${-n} يوم`, n, c: "#912018" };
    if (n <= a2) return { k: "d30", t: `تنبيه عاجل — باقي ${n} يوم`, n, c: "#b42318" };
    if (n <= a1) return { k: "d60", t: `تنبيه — باقي ${n} يوم`, n, c: "#b54708" };
    return { k: "ok", t: "سارية", n, c: "#067647" };
  }
  const retireOf = (r) => r.birth_date ? iso(addY(D(r.birth_date), +leadSet("ret") || 60)) : "";
  const retiresBefore = (r) => { const rd = retireOf(r); return rd && r.end_date && rd <= r.end_date; };
  const endFrom = (start, years) => start && years > 0 ? iso(addD(addY(D(start), +years), -1)) : "";
  const LEAD_COLS = [["الاسم", (r) => r.name], ["الوظيفة", (r) => r.title], ["الجهة / المكان", (r) => r.place], ["المستوى", (r) => r.level], ["طريقة الشغل", (r) => r.mode],
    ["تاريخ التعيين / التكليف", (r) => dm(r.dec_date)], ["تاريخ شغل الوظيفة", (r) => dm(r.start_date)], ["تاريخ انتهاء المدة", (r) => dm(r.end_date)],
    ["المتبقي (يوم)", (r) => { const s = postStatus(r); return s.n === null ? "" : s.n; }], ["الحالة", (r) => postStatus(r).t], ["تاريخ الميلاد", (r) => dm(r.birth_date)]];
  let postsCache = null;
  async function allPosts(force) {
    if (!force && postsCache && Date.now() - postsCache.t < 30000) return postsCache.rows;
    const rows = await fetchAll("posts", "*", (q) => q.eq("archived", false));
    postsCache = { t: Date.now(), rows }; return rows;
  }

  const L_TABS = [["lead", "الوظائف القيادية"], ["sup", "الوظائف الإشرافية"], ["alerts", "التنبيهات"], ["docs", "المكاتبات والمحاضر"], ["stats", "الإحصائيات"], ["settings", "الإعدادات"]];
  async function pageLead(params) {
    if (!can("leadership")) { location.hash = "#/home"; return; }
    document.title = "الوظائف القيادية والإشرافية — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || "lead", ro = !has("leadership");
    shell("#/lead", `<div class="card"><div class="emp-head"><h2>الوظائف القيادية والإشرافية${ro ? ' <span class="badge">اطلاع فقط</span>' : ""}</h2>
      ${ro ? "" : `<button class="btn gold no-print" id="lAdd">+ إضافة</button>`}</div>
      <div class="tabs no-print">${L_TABS.filter(([t]) => t !== "settings" || !ro).map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/lead?t=${t}">${l}${t === "alerts" ? ' <span class="badge" id="lCnt" style="display:none"></span>' : ""}</a>`).join("")}</div>
      <div id="lForm"></div><div id="lBox"><div class="empty">جاري التحميل…</div></div></div>`);
    let rows; try { rows = await allPosts(true); } catch (err) { $("#lBox").innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    const due = rows.filter((r) => ["expired", "d30", "d60"].includes(postStatus(r).k)).length, el = $("#lCnt");
    if (el && due) { el.textContent = due.toLocaleString("ar-EG"); el.style.display = ""; }
    if (!ro) $("#lAdd").onclick = () => postForm(null, tab === "sup" ? "sup" : "lead");
    const box = $("#lBox");
    if (tab === "alerts") return leadAlerts(box, rows, ro);
    if (tab === "docs") return leadDocs(box, rows, params);
    if (tab === "stats") return leadStats(box, rows);
    if (tab === "settings" && !ro) return leadSettings(box);
    return leadList(box, rows.filter((r) => r.cat === (tab === "sup" ? "sup" : "lead")), tab === "sup" ? "sup" : "lead", params, ro);
  }

  function postTable(list, ro, opts = {}) {
    return `<div class="table-wrap"><table class="ptbl"><thead><tr>${opts.sel ? `<th class="no-print"><input type="checkbox" id="selAll"></th>` : ""}<th>م</th><th>الاسم</th><th>الوظيفة / الجهة</th><th>المستوى / طريقة الشغل</th><th>التعيين / التكليف</th><th>مدة الشغل</th><th>الحالة</th><th class="no-print"></th></tr></thead><tbody>
      ${list.map((r, i) => { const s = postStatus(r); return `<tr>${opts.sel ? `<td class="no-print"><input type="checkbox" class="psel" value="${r.id}"></td>` : ""}<td>${i + 1}</td>
        <td class="pn">${r.employee_id ? `<a href="#/employee/${r.employee_id}">${esc(r.name)}</a>` : esc(r.name)}${r.birth_date ? `<div class="hint">الميلاد ${dmy(r.birth_date)}</div>` : ""}${retiresBefore(r) ? `<div class="hint" style="color:#b42318">يبلغ المعاش ${dm(retireOf(r))} قبل نهاية المدة</div>` : ""}</td>
        <td class="pt"><b>${esc(r.title || "")}</b>${r.place && r.place !== r.title ? `<div class="hint">${esc(r.place)}</div>` : ""}</td><td>${esc(r.level || "")}<div class="hint">${esc(r.mode || "")}</div></td><td class="num">${dmy(r.dec_date)}</td>
        <td class="num">${r.start_date || r.end_date ? `من ${dmy(r.start_date) || "—"}<br>إلى ${dmy(r.end_date) || "—"}` : "—"}</td>
        <td><span class="badge" style="background:${s.c};color:#fff;white-space:nowrap">${s.t}</span></td>
        <td class="no-print pa">${ro ? "" : `<button class="btn light sm" data-ed="${r.id}">تعديل</button><button class="btn light sm" data-rn="${r.id}">تجديد</button>${r.left_date ? "" : `<button class="btn light sm" data-lv="${r.id}">إنهاء الشغل</button>`}`}<button class="btn light sm" data-hs="${r.id}">السجل</button></td></tr>`; }).join("")}
      </tbody></table></div>`;
  }
  function bindPostTable(root, rows) {
    root.querySelectorAll("[data-ed]").forEach((b) => b.onclick = () => postForm(rows.find((r) => r.id === +b.dataset.ed)));
    root.querySelectorAll("[data-rn]").forEach((b) => b.onclick = () => renewForm([rows.find((r) => r.id === +b.dataset.rn)]));
    root.querySelectorAll("[data-hs]").forEach((b) => b.onclick = () => postHistory(rows.find((r) => r.id === +b.dataset.hs)));
    root.querySelectorAll("[data-lv]").forEach((b) => b.onclick = () => { const r = rows.find((x) => x.id === +b.dataset.lv); postLeave("posts", r, $("#lForm")); });
    const sa = root.querySelector("#selAll"); if (sa) sa.onchange = () => root.querySelectorAll(".psel").forEach((c) => { c.checked = sa.checked; });
  }
  const selectedIds = (root) => [...root.querySelectorAll(".psel:checked")].map((c) => +c.value);

  function leadList(box, list, cat, params, ro) {
    const q = params.get("q") || "", f = params.get("f") || "all";
    const FL = [["all", "الكل"], ["expired", "منتهية"], ["d30", "عاجل"], ["d60", "تنبيه"], ["ok", "سارية"], ["left", "تركوا الوظيفة"], ["na", "بدون تاريخ"], ["ret", "يبلغ المعاش قبل نهاية المدة"]];
    let L = list.filter((r) => f === "all" || (f === "ret" ? retiresBefore(r) : postStatus(r).k === f));
    if (q) { const w = norm(q).split(" "); L = L.filter((r) => w.every((x) => norm(`${r.name} ${r.title} ${r.place} ${r.level}`).includes(x))); }
    L.sort((a, b) => (a.end_date || "9999").localeCompare(b.end_date || "9999"));
    box.innerHTML = `<form id="lf" class="filters" style="grid-template-columns:2fr 1fr auto"><label>بحث (الاسم، الوظيفة، الجهة)<input name="q" value="${esc(q)}"></label>
      <label>الحالة<select name="f">${FL.map(([v, l]) => `<option value="${v}" ${v === f ? "selected" : ""}>${l}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      <div class="no-print" style="margin:4px 0 10px">تصدير: <button class="btn light" data-x="pdf">PDF / طباعة</button> <button class="btn light" data-x="csv">Excel</button>
        ${ro ? "" : ` &nbsp; للمحددين: <button class="btn light" id="lRen">تجديد جماعي</button> <button class="btn light" id="lImp">استيراد تواريخ من Excel</button>`} <button class="btn light" id="lDoc">مكاتبات ومحضر</button></div>
      ${L.length ? postTable(L, ro, { sel: true }) : `<div class="empty">لا توجد سجلات.</div>`}<p class="hint">${L.length} سجل</p>`;
    $("#lf").onsubmit = (e) => { e.preventDefault(); location.hash = `#/lead?t=${cat}&f=${e.target.f.value}&q=${encodeURIComponent(e.target.q.value.trim())}`; };
    bindPostTable(box, L);
    const data = () => L.map((r) => LEAD_COLS.map((c) => c[1](r) ?? ""));
    box.querySelectorAll("[data-x]").forEach((b) => b.onclick = () => {
      if (b.dataset.x === "csv") return downloadCsv(CATN[cat], LEAD_COLS.map((c) => c[0]), data());
      const w = openDoc(CATN[cat]); fillDoc(w, CATN[cat], [reportPage({ key: "leadership", title: `بيان ${CATN[cat]}`, sub: `حتى ${dm(today())}`, cols: LEAD_COLS.map((c) => c[0]), rows: data() })], { landscape: true });
    });
    const im = $("#lImp"); if (im) im.onclick = () => importDates(cat);
    const rn = $("#lRen"); if (rn) rn.onclick = () => { const ids = selectedIds(box); if (!ids.length) return alertBox("حدد السجلات الأول."); renewForm(L.filter((r) => ids.includes(r.id))); };
    $("#lDoc").onclick = () => { const ids = selectedIds(box); if (!ids.length) return alertBox("حدد السجلات الأول."); location.hash = `#/lead?t=docs&ids=${ids.join(",")}`; };
  }

  // ---------- إضافة / تعديل
  function postLeave(table, r, host) {
    endModal(host, { title: "إنهاء شغل الوظيفة — " + (r.name || ""), color: "#607d8b",
      hint: `${esc(r.title || r.post_type || "")} ${esc(r.place || r.faculty || "")} — من ${dmy(r.start_date) || "—"} إلى ${dmy(r.end_date) || "—"}. السجل بيفضل في البيان بحالة «ترك الوظيفة» ويخرج من التنبيهات.`,
      dateLabel: "تاريخ ترك الوظيفة", defDate: r.end_date && r.end_date < today() ? r.end_date : today(),
      reasons: ["انتهاء المدة وعدم التجديد", "إنهاء التكليف", "الإحالة للمعاش", "الاستقالة / الاعتذار", "النقل", "شغل وظيفة أعلى", "الوفاة"],
      save: async (v) => { const { error } = await sb.from(table).update({ left_date: v.date, left_reason: v.why || null, left_decision: v.no || null,
        notes: [r.notes, `ترك الوظيفة في ${dm(v.date)}${v.why ? " — " + v.why : ""}${v.no ? " بقرار " + v.no : ""}${v.note ? " — " + v.note : ""}`].filter(Boolean).join(" | ") }).eq("id", r.id); return error && error.message; } });
  }
  function postForm(r, cat) {
    const box = $("#lForm"), v = (k) => esc(r ? r[k] ?? "" : "");
    box.innerHTML = `<form id="pf" class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">${r ? "تعديل" : "إضافة"} ${CATN[r ? r.cat : cat]}</h3>
      <div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        <label>التصنيف<select name="cat">${Object.entries(CATN).map(([k, l]) => `<option value="${k}" ${(r ? r.cat : cat) === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label style="grid-column:span 2">الاسم (اختار من العاملين أو اكتب)<input id="pq" name="name" value="${v("name")}" required autocomplete="off"><select id="pqs" size="5" style="display:none"></select></label>
        <label>النوع<select name="gender"><option value="ذكر" ${r && r.gender === "انثى" ? "" : "selected"}>ذكر</option><option value="انثى" ${r && r.gender === "انثى" ? "selected" : ""}>أنثى</option></select></label>
        <label style="grid-column:span 2">الوظيفة<input name="title" value="${v("title")}"></label><label style="grid-column:span 2">الجهة / المكان<input name="place" value="${v("place")}"></label>
        <label>المستوى الوظيفي<input name="level" value="${v("level")}" list="lvl"><datalist id="lvl">${["الممتازة", "العالية", "مدير عام", "الاستشارية", "كبير", "الأول (أ)", "الأول (ب)", "الثاني (أ)"].map((x) => `<option value="${x}">`).join("")}</datalist></label>
        <label>طريقة الشغل<input name="mode" value="${v("mode")}" list="mds"><datalist id="mds"><option value="تعيين"><option value="تكليف"><option value="تجديد"><option value="ندب"></datalist></label>
        <label>الوظيفة الأصلية<input name="orig_job" value="${v("orig_job")}"></label>
        <label>جهة قرار التعيين<select name="auth_kind"><option value="">تلقائي حسب المستوى</option>${Object.entries({ pm: "رئيس مجلس الوزراء", min: "وزير التعليم العالى", uni: "رئيس الجامعة", other: "أخرى" }).map(([k, l]) => `<option value="${k}" ${r && r.auth_kind === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label>رقم قرار التعيين<input name="auth_no" value="${v("auth_no")}"></label><label>سنة القرار<input name="auth_year" value="${v("auth_year")}"></label>
        <label>رقم قرار الجامعة<input name="uni_no" value="${v("uni_no")}"></label><label>تاريخ قرار الجامعة<input type="date" name="uni_date" value="${v("uni_date")}"></label>
        <label>تاريخ التعيين / التكليف<input type="date" name="dec_date" value="${v("dec_date")}"></label>
        <label>تاريخ شغل الوظيفة<input type="date" name="start_date" value="${v("start_date")}"></label><label>المدة (سنين)<input type="number" name="years" min="1" max="6" value="${v("years") || 1}"></label>
        <label>تاريخ انتهاء المدة<input type="date" name="end_date" value="${v("end_date")}"></label><label>تاريخ الميلاد<input type="date" name="birth_date" value="${v("birth_date")}"></label>
        <label style="grid-column:1/-1">ملاحظات<input name="notes" value="${v("notes")}"></label></div>
      <button class="btn">حفظ</button> <button type="button" class="btn light" id="pfc">إلغاء</button>${r ? ` <button type="button" class="btn light" id="pfa">أرشفة</button>` : ""}<span id="pfm"></span></form>`;
    box.scrollIntoView({ behavior: "smooth" });
    const f = $("#pf"); let empId = r ? r.employee_id : null, timer;
    $("#pfc").onclick = () => { box.innerHTML = ""; };
    const calc = () => { if (f.start_date.value && f.years.value) f.end_date.value = endFrom(f.start_date.value, +f.years.value); };
    f.start_date.onchange = calc; f.years.onchange = calc;
    const qi = $("#pq"), sl = $("#pqs");
    qi.oninput = () => { empId = null; clearTimeout(timer); timer = setTimeout(async () => {
      const q = qi.value.trim(); if (q.length < 3) { sl.style.display = "none"; return; }
      const { data } = await norm(q).split(" ").reduce((a2, w) => a2.ilike("full_name_norm", `%${w}%`), sb.from("employees").select("id,full_name,national_id,gender,birth_date,job_title,current_post,job_level,work_entity,department").eq("archived", false).limit(12));
      sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.work_entity || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
    sl.onchange = () => { const e = sl._d[+sl.value]; empId = e.id; qi.value = e.full_name; sl.style.display = "none";
      if (e.gender) f.gender.value = /^ان/.test(norm(e.gender)) ? "انثى" : "ذكر"; if (e.birth_date) f.birth_date.value = e.birth_date;
      if (!f.level.value && e.job_level) f.level.value = e.job_level; if (!f.place.value) f.place.value = e.department || e.work_entity || ""; if (!f.orig_job.value) f.orig_job.value = e.job_title || ""; };
    if (r && $("#pfa")) $("#pfa").onclick = async () => { if (!confirm("أرشفة السجل؟")) return; await sb.from("posts").update({ archived: true }).eq("id", r.id); route(); };
    f.onsubmit = async (e) => {
      e.preventDefault(); const rec = { employee_id: empId };
      ["cat", "name", "gender", "title", "place", "level", "mode", "orig_job", "auth_kind", "auth_no", "auth_year", "uni_no", "uni_date", "dec_date", "start_date", "years", "end_date", "birth_date", "notes"]
        .forEach((k) => { const x = f[k].value.trim(); rec[k] = x === "" ? null : (k === "years" ? +x : x); });
      const res = r ? await sb.from("posts").update(rec).eq("id", r.id) : await sb.from("posts").insert(rec);
      if (res.error) { $("#pfm").innerHTML = ` <span style="color:#b42318">${esc(res.error.message)}</span>`; return; }
      route();
    };
  }

  // ---------- التجديد (فردي أو جماعي): المدة الجديدة تبدأ اليوم التالي لنهاية الحالية
  function renewForm(list) {
    const box = $("#lForm");
    box.innerHTML = `<form id="rnf" class="card" style="background:#eef6ff;border-color:#175cd3;padding:16px"><h3 style="margin-top:0">تجديد ${list.length} ${list.length === 1 ? "سجل" : "سجلات"}</h3>
      <div class="filters" style="grid-template-columns:repeat(4,1fr)"><label>مدة التجديد (سنين)<input type="number" name="years" value="1" min="1" max="6"></label>
        <label>رقم قرار التجديد<input name="dec_no"></label><label>تاريخ القرار<input type="date" name="dec_date"></label><label>ملاحظات<input name="notes"></label></div>
      <div id="rnp"></div><button class="btn">تطبيق التجديد</button> <button type="button" class="btn light" id="rnc">إلغاء</button></form>`;
    box.scrollIntoView({ behavior: "smooth" });
    const f = $("#rnf");
    const plan = () => list.map((r) => { const ns = r.end_date ? iso(addD(D(r.end_date), 1)) : (r.start_date || today()); return { r, ns, ne: endFrom(ns, +f.years.value || 1) }; });
    const show = () => { $("#rnp").innerHTML = `<div class="table-wrap"><table><thead><tr><th>الاسم</th><th>الوظيفة</th><th>المدة الحالية</th><th>المدة الجديدة</th><th></th></tr></thead><tbody>
      ${plan().map((p) => `<tr><td>${esc(p.r.name)}</td><td>${esc(p.r.title || "")}</td><td>${dmy(p.r.start_date)} ← ${dmy(p.r.end_date)}</td><td><b>${dmy(p.ns)} ← ${dmy(p.ne)}</b></td>
        <td>${p.r.birth_date && retireOf(p.r) <= p.ne ? `<span class="badge bad">يبلغ المعاش ${dm(retireOf(p.r))}</span>` : ""}</td></tr>`).join("")}</tbody></table></div>`; };
    f.years.oninput = show; show();
    $("#rnc").onclick = () => { box.innerHTML = ""; };
    f.onsubmit = async (e) => {
      e.preventDefault();
      for (const p of plan()) {
        const t = await sb.from("post_terms").insert({ post_id: p.r.id, old_start: p.r.start_date, old_end: p.r.end_date, new_start: p.ns, new_end: p.ne, years: +f.years.value || 1,
          dec_no: f.dec_no.value.trim() || null, dec_date: f.dec_date.value || null, notes: f.notes.value.trim() || null });
        if (t.error) return alertBox(`تعذّر (${p.r.name}): ${t.error.message}`);
        const u = await sb.from("posts").update({ start_date: p.ns, end_date: p.ne, years: +f.years.value || 1, mode: "تجديد" }).eq("id", p.r.id);
        if (u.error) return alertBox(`تعذّر (${p.r.name}): ${u.error.message}`);
      }
      route();
    };
  }
  async function postHistory(r) {
    const { data } = await sb.from("post_terms").select("*").eq("post_id", r.id).order("at", { ascending: false });
    $("#lForm").innerHTML = `<div class="card" style="padding:14px"><div class="emp-head"><h3 style="margin:0">سجل تجديدات: ${esc(r.name)}</h3><button class="btn light" id="hc">إغلاق</button></div>
      ${(data || []).length ? `<table><thead><tr><th>تاريخ التسجيل</th><th>المدة القديمة</th><th>المدة الجديدة</th><th>القرار</th><th>ملاحظات</th></tr></thead><tbody>
      ${data.map((t) => `<tr><td>${new Date(t.at).toLocaleDateString("ar-EG")}</td><td>${dmy(t.old_start)} ← ${dmy(t.old_end)}</td><td>${dmy(t.new_start)} ← ${dmy(t.new_end)}</td><td>${esc(t.dec_no || "")} ${dmy(t.dec_date)}</td><td>${esc(t.notes || "")}</td></tr>`).join("")}</tbody></table>` : `<p class="hint">لا توجد تجديدات مسجلة بالسيستم.</p>`}</div>`;
    $("#hc").onclick = () => { $("#lForm").innerHTML = ""; };
  }

  // ---------- التنبيهات
  function leadAlerts(box, rows, ro) {
    const G = [["منتهية المدة ولم تُجدد", "#912018", rows.filter((r) => postStatus(r).k === "expired")], [`تنبيه عاجل (باقي ${leadSet("a2")} يوم أو أقل)`, "#b42318", rows.filter((r) => postStatus(r).k === "d30")],
      [`تنبيه (باقي ${leadSet("a1")} يوم أو أقل)`, "#b54708", rows.filter((r) => postStatus(r).k === "d60")], ["ابدأ إجراءات التجديد أو الإعلان (باقي 90 يوم أو أقل) — المادة 20", "#175cd3", rows.filter((r) => { const s = postStatus(r); return s.k === "ok" && s.n !== null && s.n <= 90; })], ["يبلغون سن المعاش قبل نهاية المدة", "#6941c6", rows.filter(retiresBefore)],
      ["بدون تاريخ انتهاء (كمّل البيانات)", "#475467", rows.filter((r) => postStatus(r).k === "na")]];
    box.innerHTML = G.map(([l, c, L], gi) => `<div class="card" style="border-right:5px solid ${c};padding:12px 16px" data-gi="${gi}"><div class="emp-head"><h3 style="color:${c};margin:0">${l} <span class="badge" style="background:${c};color:#fff">${L.length}</span></h3>
      ${L.length ? `<span class="no-print"><button class="btn light" data-a="pdf">كشف PDF/Word</button>${ro ? "" : ` <button class="btn light" data-a="ren">تجديد المحددين</button>`} <button class="btn gold" data-a="doc">مكاتبات ومحضر للمحددين</button></span>` : ""}</div>
      ${L.length ? postTable(L.sort((a, b) => (a.end_date || "").localeCompare(b.end_date || "")).map((r) => Object.assign(r, { _cat: CATN[r.cat] })), ro, { sel: true }).replace(/id="selAll"/g, `class="selG"`) : `<p class="hint">لا يوجد. ✓</p>`}</div>`).join("");
    box.querySelectorAll("[data-gi]").forEach((card) => {
      const L = G[+card.dataset.gi][2]; bindPostTable(card, L);
      const sg = card.querySelector(".selG"); if (sg) sg.onchange = () => card.querySelectorAll(".psel").forEach((c) => { c.checked = sg.checked; });
      card.querySelectorAll("[data-a]").forEach((b) => b.onclick = () => {
        const ids = selectedIds(card), pick = ids.length ? L.filter((r) => ids.includes(r.id)) : L;
        if (b.dataset.a === "pdf") { const w = openDoc("كشف"); return fillDoc(w, G[+card.dataset.gi][0], [reportPage({ key: "leadership", title: G[+card.dataset.gi][0], sub: `حتى ${dm(today())}`, cols: ["التصنيف", ...LEAD_COLS.map((c) => c[0])], rows: pick.map((r) => [CATN[r.cat], ...LEAD_COLS.map((c) => c[1](r) ?? "")]) })], { landscape: true }); }
        if (b.dataset.a === "ren") return renewForm(pick);
        location.hash = `#/lead?t=docs&ids=${pick.map((r) => r.id).join(",")}`;
      });
    });
  }

  // ---------- مكاتبة الوزير ومحضر لجنة القيادات (نفس صياغة منظومتك)
  const LEAD_DOC_CSS = `.ld{font-family:"AL-Mateen","Andalus","Simplified Arabic","Traditional Arabic",serif;font-size:16pt;line-height:1.9}
    .ld .mn{text-align:center;font-weight:bold;font-size:17pt}.ld .sm{font-family:"Simplified Arabic","Traditional Arabic",serif;font-size:12pt;line-height:1.6}
    .ld ol{margin:4px 0;padding-right:28px}.ld table.d td,.ld table.d th{font-size:12pt}`;
  function leadHead() {
    return `<table class="lh"><tr><td style="width:32mm"><img src="${LOGO()}" style="height:24mm"></td><td class="hd">جامعة العاصمة<br>${esc(leadSet("head2"))}</td><td></td></tr></table><hr>`;
  }
  const presSig = (p) => /السيد قنديل/.test(norm(p)) ? "أ.د. السيــــد قنديــــل" : p;
  function letterPage(r, s) {
    const f = r.gender === "انثى", [m1, m2] = leadSet("minister").split("—").map((x) => x.trim()), k = r.auth_kind || authOf(r);
    const year = r.auth_year || (r.dec_date ? r.dec_date.slice(0, 4) : "");
    const items = [`صورة قرار ${AUTH_TXT[k]} رقم ${r.auth_no || "----"} لسنة ${year || "-----"}`, `صورة قرار الجامعة رقم ${r.uni_no || "----"} بتاريخ ${r.uni_date ? dm(r.uni_date) : "------"}`,
      "صورة محضر اجتماع لجنة القيادات بالموافقة على التجديد", "صورة بيان الحالة الوظيفية",
      "شهادة قانونية من الإدارة العامة للإدارة القانونية بعدم إلاحاله إلى مجلس التأديب بالجامعة أو المحكمة التأديبية أو الجنائية أو الإيقاف عن العمل",
      "صورة بطاقة الرقم القومى", "صورة شخصية حديثة", "بطاقة وصف الوظيفة", "الإنجازات + مقترح التطوير المقدم من " + (f ? "سيادتها" : "سيادته"),
      "البيانات الأساسية والوظيفية لتقديمها إلى هيئة الرقابة الإدارية", "نتيجة إجراء تحليل عدم ثبوت تعاطى المخدرات"];
    return `<div class="pg ld">${leadHead()}<p class="mn">${esc(m1 || "")}</p><p class="mn">${esc(m2 || "")}</p><p><b>تحية طيبة وبعد ,,,</b></p>
      <p class="j" style="text-indent:2em">أتشرف بأن أرسل لسيادتكم المستندات الخاصة ${f ? "بالسيدة" : "بالسيد"} / <b>${esc(r.name)}</b> / <b>${esc(r.title || "")}</b> حيث وقع اختيار اللجنة الدائمة للقيادات من المستوى الوظيفى " ${esc(r.level || s.level)} " بجلستها المنعقدة يوم ${esc(s.day)} الموافق ${s.date} على التجديد ${f ? "لسيادتها" : "لسيادته"} ${esc(s.dur)} .</p>
      <p><b>والأوراق المرفقة هى :</b></p><ol>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
      <p style="text-indent:4em"><b>مع خالص تمنياتى وأرق تحياتى ودعائى لكم بدوام الصحة</b></p><p style="text-indent:6em"><b>وتفضلوا بقبول فائق الإحترام ...</b></p>
      <table class="sg"><tr><td style="width:50%"></td><td>رئيس الجامعة<br><br>" ${esc(presSig(leadSet("pres")))} "</td></tr></table></div>`;
  }
  function minutesPage(L, s) {
    const mem = leadSet("members").split("\n").filter(Boolean).map((m) => m.split("|").map((x) => x.trim()));
    const presName = leadSet("pres").replace(/^أ\.?\s*د\.?\s*/, "").trim();
    return `<div class="pg ld">${leadHead()}<p class="mn">محضر اجتماع</p><p class="mn">اللجنة الدائمة لاختيار القيادات من المستوى الوظيفي " ${esc(s.level)} "</p><p class="mn"><u>المنعقدة يوم ${esc(s.day)} الموافق ${s.date}</u></p>
      <p class="sm j">• اجتمعت اللجنة الدائمة لاختيار القيادات بالمستوى الوظيفي " ${esc(s.level)} " يوم ${esc(s.day)} الموافق ${s.date} بمكتب السيد الاستاذ الدكتور/ ${esc(presName)} رئيس الجامعة ورئيس اللجنة الدائمة لاختيار القيادات وعضوية كل من:</p>
      <table class="d"><tbody>${mem.map((m) => `<tr><td><b>${esc(m[0])}</b></td><td class="c">${esc(m[1] || "")}</td><td class="c">عضواً</td></tr>`).join("")}</tbody></table>
      <p class="sm">• وقد تولى أمانة اللجنة السيد / ${esc(s.sec)} وذلك للنظر فى الموضوعات الأتية :</p><p class="sm">• أولاً :  دراسة تقارير الإنجازات المقدمة من :</p>
      <table class="d r"><tr><th>م</th><th>الإســـــــــــــــم</th><th>الوظيفة</th><th>تاريخ الميلاد</th><th>تاريخ انتهاء الوظيفة</th></tr>
        ${L.map((r, i) => `<tr><td class="c">${i + 1}</td><td class="c">${esc(r.name)}</td><td class="c">${esc(r.title || "")}</td><td class="c">${dm(r.birth_date)}</td><td class="c">${dm(r.end_date)}</td></tr>`).join("")}</table>
      <p class="sm"><u>وذلك للنظر فى التجديد لسيادتهم مدة أخرى</u></p><p class="sm">ثانياً : ما يستجد من أعمال .</p>
      <p class="sm j"><b>ثالثاً : </b><b>وقد تدارست اللجنة موضوع التجديد وقررت الموافقة على تقارير الإنجازات المقدمة منهم واعتبرتها مرضية وقررت التجديد لسيادتهم لشغل الوظائف المبينه قرين كل منهم من المستوى الوظيفى " ${esc(s.level)} " ${esc(s.dur)} .</b></p>
      <table style="width:80%;margin-top:10px" class="sm"><tr><th>الاســـــــــم</th><th>التوقيع</th></tr>${mem.map((m) => `<tr><td><b>${esc(m[0])}</b></td><td class="c">...............................</td></tr>`).join("")}</table>
      <table class="sg"><tr><td style="width:50%"></td><td>رئيس الجامعة<br>ورئيس اللجنة الدائمة لاختيار القيادات<br><br>" ${esc(presSig(leadSet("pres")))} "</td></tr></table></div>`;
  }
  function leadDocs(box, rows, params) {
    const pre = (params.get("ids") || "").split(",").filter(Boolean).map(Number);
    const cand = rows.filter((r) => pre.length ? pre.includes(r.id) : ["expired", "d30", "d60"].includes(postStatus(r).k));
    box.innerHTML = `<p class="hint">حدد الأسماء واكتب بيانات جلسة لجنة القيادات، وبعدين اطلع <b>مكاتبة السيد الوزير</b> (مكاتبة لكل اسم) أو <b>محضر اجتماع اللجنة</b> (محضر واحد بكل الأسماء). الصياغة نفس منظومتك القديمة، وتقدر تعدّل أي كلمة قبل الطباعة.</p>
      <form id="sf" class="filters" style="grid-template-columns:repeat(5,1fr)"><label>يوم الجلسة<input name="day" list="days"><datalist id="days">${["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"].map((d) => `<option value="${d}">`).join("")}</datalist></label>
        <label>تاريخ الجلسة<input type="date" name="date"></label><label>المستوى الوظيفي<input name="level" list="lvl2"><datalist id="lvl2"><option value="مدير عام"><option value="الممتازة"><option value="العالية"></datalist></label>
        <label>أمين اللجنة<input name="sec"></label><label>مدة التجديد<input name="dur" value="لمدة عام"></label></form>
      <div class="no-print" style="margin:8px 0"><button class="btn gold" id="dL">مكاتبات السيد الوزير</button> <button class="btn gold" id="dM">محضر اجتماع اللجنة</button></div>
      ${cand.length ? postTable(cand, true, { sel: true }) : `<div class="empty">مفيش أسماء: حددهم من القوائم أو التنبيهات.</div>`}`;
    box.querySelectorAll(".psel").forEach((c) => { c.checked = true; }); const sa = $("#selAll"); if (sa) { sa.checked = true; sa.onchange = () => box.querySelectorAll(".psel").forEach((c) => { c.checked = sa.checked; }); }
    const sess = () => { const f = $("#sf"); return { day: f.day.value || "..........", date: f.date.value ? dm(f.date.value) : "....../....../........", level: f.level.value || "..........", sec: f.sec.value || "..............................", dur: f.dur.value }; };
    const pick = () => { const ids = selectedIds(box); return cand.filter((r) => ids.includes(r.id)); };
    $("#dL").onclick = () => { const L = pick(); if (!L.length) return alertBox("حدد اسم واحد على الأقل."); const s = sess(), w = openDoc("مكاتبات");
      fillDoc(w, "مكاتبات السيد الوزير", [`<style>${LEAD_DOC_CSS}</style>`, ...L.map((r) => letterPage(r, s))]); };
    $("#dM").onclick = () => { const L = pick(); if (!L.length) return alertBox("حدد اسم واحد على الأقل."); const s = sess(), w = openDoc("محضر");
      fillDoc(w, "محضر اجتماع لجنة القيادات", [`<style>${LEAD_DOC_CSS}</style>`, minutesPage(L, s)]); };
  }

  function leadStats(box, rows) {
    const cards = [["الوظائف القيادية", rows.filter((r) => r.cat === "lead").length], ["الوظائف الإشرافية", rows.filter((r) => r.cat === "sup").length],
      ["منتهية", rows.filter((r) => postStatus(r).k === "expired").length], ["تنتهي خلال " + leadSet("a1") + " يوم", rows.filter((r) => ["d30", "d60"].includes(postStatus(r).k)).length], ["يبلغون المعاش قبل نهاية المدة", rows.filter(retiresBefore).length]];
    const parts = [["حسب الحالة", countBy(rows, (r) => postStatus(r).t.replace(/\d+/g, "").replace(/— باقي\s+يوم|منذ\s+يوم/, "").trim())], ["حسب المستوى", countBy(rows, (r) => r.level)],
      ["حسب طريقة الشغل", countBy(rows, (r) => r.mode)], ["حسب سنة انتهاء المدة", countBy(rows, (r) => (r.end_date || "").slice(0, 4) || "بدون").sort((a, b) => a[0].localeCompare(b[0]))]];
    box.innerHTML = `<div class="stats">${cards.map(([l, v]) => `<div class="stat"><b>${v.toLocaleString("ar-EG")}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px">${parts.map(([t, e]) => bars(t, e)).join("")}</div>`;
  }
  function leadSettings(box) {
    box.innerHTML = `<p class="hint">مشتركة لكل الأجهزة.</p><form id="lsf" class="filters" style="grid-template-columns:1fr 1fr 1fr">
      ${Object.keys(LEAD_DEF).map((k) => `<label ${k === "members" || k === "minister" ? 'style="grid-column:1/-1"' : ""}>${LEAD_LBL[k]}${k === "members" ? `<textarea name="${k}" rows="7">${esc(leadSet(k))}</textarea>` : `<input name="${k}" value="${esc(leadSet(k))}">`}</label>`).join("")}
      <div style="grid-column:1/-1"><button class="btn">حفظ</button> <span id="lsm"></span></div></form>`;
    $("#lsf").onsubmit = async (e) => {
      e.preventDefault(); const rows = Object.keys(LEAD_DEF).map((k) => ({ key: "lead." + k, value: e.target[k].value.trim() || LEAD_DEF[k] }));
      const { error } = await sb.from("app_settings").upsert(rows);
      if (error) { $("#lsm").textContent = "تعذّر: " + error.message; return; }
      rows.forEach((r) => { SETTINGS[r.key] = r.value; }); $("#lsm").textContent = "تم الحفظ ✓";
    };
  }


  // ================================================================ المناصب القيادية الأكاديمية
  HEAD_DEF.academic = "الإدارة العامة لعمليات الموارد البشرية\nالمناصب القيادية الأكاديمية";
  HEAD_DEF.admin = "الإدارة العامة لعمليات الموارد البشرية";
  const A_TYPES = ["عميد كلية", "وكيل كلية لشئون التعليم والطلاب", "وكيل كلية لشئون الدراسات العليا والبحوث", "وكيل كلية لشئون خدمة المجتمع وتنمية البيئة", "رئيس قسم", "مدير مركز / وحدة", "أخرى"];
  const A_COLS = [["المنصب", (r) => r.post_type], ["الكلية", (r) => r.faculty], ["القسم", (r) => r.department], ["الاسم", (r) => `${r.rank ? r.rank + " " : ""}${r.name}`], ["طريقة الشغل", (r) => r.mode], ["تاريخ الميلاد", (r) => dm(r.birth_date)],
    ["من", (r) => dm(r.start_date)], ["إلى", (r) => dm(r.end_date)], ["رقم وتاريخ القرار", (r) => [r.decision_no, dm(r.decision_date)].filter(Boolean).join(" — ")], ["الحالة", (r) => postStatus(r).t]];
  async function pageAcad(params) {
    if (!(can("academic") || canFac())) { location.hash = "#/home"; return; }
    document.title = "المناصب الأكاديمية — نظام عمليات الموارد البشرية";
    const ro = !(has("academic") || facW()), tab = params.get("t") || "list";
    shell(canFac() ? "#/fac" : "#/acad", `<div class="card">${canFac() ? facTabsStrip("acad") : ""}<div class="emp-head"><h2>المناصب القيادية الأكاديمية${ro ? ' <span class="badge">اطلاع فقط</span>' : ""}</h2>${ro ? "" : `<button class="btn gold no-print" id="aAdd">+ إضافة</button>`}</div>
      <div class="tabs no-print">${[["list", "البيان"], ["alerts", "التنبيهات"], ["stats", "الإحصائيات"]].map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/acad?t=${t}">${l}</a>`).join("")}</div>
      <div id="aForm"></div><div id="aBox"><div class="empty">جاري التحميل…</div></div></div>`);
    let rows; try { rows = await fetchAll("academic_posts", "*", (q) => q.eq("archived", false)); } catch (err) { $("#aBox").innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    if (!ro) $("#aAdd").onclick = () => acadForm(null);
    const box = $("#aBox");
    const exportRows = (L, title) => ({ pdf: () => { const w = openDoc(title); fillDoc(w, title, [reportPage({ key: "academic", title, sub: `حتى ${dm(today())}`, cols: A_COLS.map((c) => c[0]), rows: L.map((r) => A_COLS.map((c) => c[1](r) ?? "")) })], { landscape: true }); },
      csv: () => downloadCsv(title, A_COLS.map((c) => c[0]), L.map((r) => A_COLS.map((c) => c[1](r) ?? ""))) });
    const tbl = (L) => L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th><th>الاسم</th><th>المنصب / الكلية</th><th>القسم</th><th>طريقة الشغل</th><th>مدة الشغل</th><th>القرار</th><th>الحالة</th><th class="no-print"></th></tr></thead><tbody>
      ${L.map((r, i) => { const s = postStatus(r); return `<tr><td>${i + 1}</td><td class="pn">${esc(`${r.rank ? r.rank + " " : ""}${r.name || ""}`)}${r.birth_date ? `<div class="hint">الميلاد ${dmy(r.birth_date)}</div>` : ""}</td>
        <td class="pt"><b>${esc(r.post_type || "")}</b><div class="hint">${esc(r.faculty || "")}</div></td><td>${esc(r.department || "")}</td><td>${esc(r.mode || "")}</td>
        <td class="num">${r.start_date || r.end_date ? `من ${dmy(r.start_date) || "—"}<br>إلى ${dmy(r.end_date) || "—"}` : "—"}</td><td class="num">${esc([r.decision_no, dm(r.decision_date)].filter(Boolean).join(" — "))}</td>
        <td><span class="badge" style="background:${s.c};color:#fff;white-space:nowrap">${s.t}</span></td>
        <td class="no-print pa">${ro ? "" : `<button class="btn light sm" data-ae="${r.id}">تعديل</button>${r.left_date ? "" : `<button class="btn light sm" data-al="${r.id}">إنهاء الشغل</button>`}`}</td></tr>`; }).join("")}</tbody></table></div>` : `<div class="empty">لا توجد سجلات.</div>`;
    const bind = () => { box.querySelectorAll("[data-ae]").forEach((b) => b.onclick = () => acadForm(rows.find((r) => r.id === +b.dataset.ae)));
      box.querySelectorAll("[data-al]").forEach((b) => b.onclick = () => postLeave("academic_posts", rows.find((r) => r.id === +b.dataset.al), $("#aForm"))); };
    if (tab === "alerts") {
      const G = [["منتهية المدة", rows.filter((r) => postStatus(r).k === "expired")], ["تنتهي خلال 30 يومًا", rows.filter((r) => postStatus(r).k === "d30")], ["تنتهي خلال 60 يومًا", rows.filter((r) => postStatus(r).k === "d60")], ["بدون تاريخ انتهاء", rows.filter((r) => postStatus(r).k === "na")]];
      box.innerHTML = G.map(([l, L], i) => `<div class="card" style="padding:12px 16px"><div class="emp-head"><h3 style="margin:0">${l} <span class="badge">${L.length}</span></h3>${L.length ? `<span class="no-print"><button class="btn light" data-g="${i}">كشف PDF/Word</button></span>` : ""}</div>${L.length ? tbl(L) : `<p class="hint">لا يوجد. ✓</p>`}</div>`).join("");
      box.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => exportRows(G[+b.dataset.g][1], "المناصب الأكاديمية: " + G[+b.dataset.g][0]).pdf()); bind(); return;
    }
    if (tab === "stats") {
      box.innerHTML = `<div class="stats">${[["إجمالي المناصب", rows.length], ["منتهية", rows.filter((r) => postStatus(r).k === "expired").length], ["تنتهي خلال 60 يومًا", rows.filter((r) => ["d30", "d60"].includes(postStatus(r).k)).length]].map(([l, v]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("")}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px">${[["حسب المنصب", countBy(rows, (r) => r.post_type)], ["حسب الكلية", countBy(rows, (r) => r.faculty)], ["حسب طريقة الشغل", countBy(rows, (r) => r.mode)]].map(([t, e]) => bars(t, e)).join("")}</div>`; return;
    }
    const fac = params.get("fac") || "", typ = params.get("typ") || "", q = params.get("q") || "";
    let L = rows.filter((r) => (!fac || r.faculty === fac) && (!typ || r.post_type === typ) && (!q || norm(`${r.name} ${r.department}`).includes(norm(q))));
    const ord = (t) => /عميد/.test(t || "") ? 0 : /وكيل/.test(t || "") ? 1 : /رئيس قسم/.test(t || "") ? 2 : 3;
    L.sort((a, b) => (a.faculty || "").localeCompare(b.faculty || "") || ord(a.post_type) - ord(b.post_type));
    const facs = [...new Set(rows.map((r) => r.faculty).filter(Boolean))].sort();
    box.innerHTML = `<form id="af2" class="filters" style="grid-template-columns:1.4fr 1fr 1fr auto"><label>بحث (الاسم أو القسم)<input name="q" value="${esc(q)}"></label>
      <label>الكلية<select name="fac"><option value="">الكل</option>${facs.map((f) => `<option ${f === fac ? "selected" : ""}>${esc(f)}</option>`).join("")}</select></label>
      <label>المنصب<select name="typ"><option value="">الكل</option>${[...new Set(rows.map((r) => r.post_type).filter(Boolean))].sort().map((t) => `<option ${t === typ ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      <div class="no-print" style="margin:4px 0 10px">بيان المناصب: <button class="btn light" id="ax1">PDF / Word</button> <button class="btn light" id="ax2">Excel</button></div>${tbl(L)}`;
    $("#af2").onsubmit = (e) => { e.preventDefault(); const u = new URLSearchParams(new FormData(e.target)); location.hash = "#/acad?" + u; };
    const ex = exportRows(L, "بيان المناصب القيادية الأكاديمية" + (fac ? " — " + fac : "")); $("#ax1").onclick = ex.pdf; $("#ax2").onclick = ex.csv; bind();
  }
  function acadForm(r) {
    const box = $("#aForm"), v = (k) => esc(r ? r[k] ?? "" : "");
    box.innerHTML = `<form id="acf" class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">${r ? "تعديل" : "إضافة"} منصب</h3>
      <div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        <label>المنصب<input name="post_type" list="atl" value="${v("post_type")}" required><datalist id="atl">${A_TYPES.map((t) => `<option value="${t}">`).join("")}</datalist></label>
        <label>الكلية<input name="faculty" value="${v("faculty")}"></label><label>القسم<input name="department" value="${v("department")}"></label>
        <label>اللقب العلمي<input name="rank" list="arl" value="${v("rank")}"><datalist id="arl"><option value="أ.د"><option value="أ.م.د"><option value="د"></datalist></label>
        <label style="grid-column:span 2">الاسم<input name="name" value="${v("name")}" required></label>
        <label>طريقة الشغل<input name="mode" list="aml" value="${v("mode")}"><datalist id="aml"><option value="تعيين"><option value="قائم بعمل"><option value="تكليف"><option value="تجديد"></datalist></label>
        <label>من<input type="date" name="start_date" value="${v("start_date")}"></label><label>المدة (سنين)<input type="number" name="years" value="${v("years") || 3}" min="1" max="6"></label><label>إلى<input type="date" name="end_date" value="${v("end_date")}"></label>
        <label>رقم القرار<input name="decision_no" value="${v("decision_no")}"></label><label>تاريخ القرار<input type="date" name="decision_date" value="${v("decision_date")}"></label>
        <label style="grid-column:1/-1">ملاحظات<input name="notes" value="${v("notes")}"></label></div>
      <button class="btn">حفظ</button> <button type="button" class="btn light" id="acc">إلغاء</button>${r ? ` <button type="button" class="btn light" id="aca">أرشفة</button>` : ""}</form>`;
    const f = $("#acf"); const calc = () => { if (f.start_date.value && f.years.value) f.end_date.value = endFrom(f.start_date.value, +f.years.value); };
    f.start_date.onchange = calc; f.years.onchange = calc; $("#acc").onclick = () => { box.innerHTML = ""; };
    if (r) $("#aca").onclick = async () => { if (confirm("أرشفة؟")) { await sb.from("academic_posts").update({ archived: true }).eq("id", r.id); route(); } };
    f.onsubmit = async (e) => {
      e.preventDefault(); const rec = {};
      ["post_type", "faculty", "department", "rank", "name", "mode", "start_date", "years", "end_date", "decision_no", "decision_date", "notes"].forEach((k) => { const x = f[k].value.trim(); rec[k] = x === "" ? null : (k === "years" ? +x : x); });
      const res = r ? await sb.from("academic_posts").update(rec).eq("id", r.id) : await sb.from("academic_posts").insert(rec);
      if (res.error) return alertBox(res.error.message); route();
    };
  }

  // ================================================================ القرارات الممسوحة: رفع + قراءة + ربط بملفات الموظفين
  const SCAN_CATS = { leaves: "الإجازات", secondments: "الندب", penalties: "الجزاءات", promotions: "الترقيات", terminations: "إنهاء الخدمة", leadership: "القيادات والإشرافية", academic: "المناصب الأكاديمية", admin: "عام" };
  const myCats = () => has("hr_scans") ? Object.keys(SCAN_CATS) : Object.keys(SCAN_CATS).filter((c) => has(c));
  const loadJs = (src) => new Promise((ok, bad) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  async function readFileText(file, onMsg) {
    if (/pdf$/i.test(file.type) || /\.pdf$/i.test(file.name)) {
      await loadJs("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      let txt = "";
      for (let i = 1; i <= Math.min(pdf.numPages, 30); i++) { const c = await (await pdf.getPage(i)).getTextContent(); txt += c.items.map((x) => x.str).join(" ") + "\n"; }
      if (txt.replace(/\s/g, "").length > 40) return txt;
      // PDF ممسوح كصورة: نحوّل الصفحات لصور ونقرأها
      onMsg("الملف صور ممسوحة، جاري القراءة الآلية (ممكن تاخد دقيقة)…");
      await loadJs("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
      const w = await window.Tesseract.createWorker("ara"); let out = "";
      for (let i = 1; i <= Math.min(pdf.numPages, 10); i++) {
        const pg = await pdf.getPage(i), vp = pg.getViewport({ scale: 2 }), cv = document.createElement("canvas"); cv.width = vp.width; cv.height = vp.height;
        await pg.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise; out += (await w.recognize(cv)).data.text + "\n"; onMsg(`جاري القراءة… صفحة ${i}`);
      }
      await w.terminate(); return out;
    }
    onMsg("جاري القراءة الآلية للصورة…");
    await loadJs("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
    const w = await window.Tesseract.createWorker("ara"); const t = (await w.recognize(file)).data.text; await w.terminate(); return t;
  }
  let nameIndex = null;
  async function matchNames(text) {
    if (!nameIndex) nameIndex = (await fetchAll("employees", "id,full_name,national_id,work_entity", (q) => q.eq("archived", false))).map((e) => ({ e, n: norm(e.full_name) }));
    const T = " " + norm(toEn(text)).replace(/[^ء-ي0-9 ]/g, " ").replace(/\s+/g, " ") + " ", found = new Map();
    (toEn(text).match(/[23]\d{13}/g) || []).forEach((nid) => { const x = nameIndex.find((y) => y.e.national_id === nid); if (x) found.set(x.e.id, x.e); });
    nameIndex.forEach(({ e, n }) => { const w = n.split(" "); if (w.length >= 3 && T.includes(" " + w.slice(0, 3).join(" ") + " ")) found.set(e.id, e); });
    return [...found.values()];
  }
  async function pageScans(params) {
    const cats = myCats();
    if (!cats.length && !has("viewer")) { location.hash = "#/home"; return; }
    document.title = "القرارات الممسوحة — نظام عمليات الموارد البشرية";
    shell("#/scans", `<div class="card"><h2>القرارات الممسوحة</h2><p class="hint">ارفع القرار (PDF أو صورة)، والسيستم يقرأه ويقترح الموظفين اللي أساميهم أو أرقامهم القومية فيه. راجع الأسماء، وبعد الحفظ القرار بيظهر في ملف كل واحد فيهم.</p>
      ${cats.length ? `<form id="scf" class="filters card" style="grid-template-columns:repeat(4,1fr);padding:12px">
        <label>الفئة<select name="cat">${cats.map((c) => `<option value="${c}">${SCAN_CATS[c]}</option>`).join("")}</select></label>
        <label>رقم القرار<input name="no"></label><label>تاريخ القرار<input type="date" name="date"></label><label>الموضوع<input name="title"></label>
        <label style="grid-column:1/-1">ملف القرار<input type="file" name="file" accept="application/pdf,image/*" required></label>
        <div style="grid-column:1/-1"><button class="btn gold" type="button" id="scRead">قراءة واقتراح الأسماء</button> <span id="scMsg" class="hint"></span></div>
        <div id="scNames" style="grid-column:1/-1"></div></form>` : ""}
      <h3>القرارات المرفوعة</h3><form id="sq" class="filters" style="grid-template-columns:2fr 1fr auto"><label>بحث (الموضوع أو الرقم)<input name="q" value="${esc(params.get("q") || "")}"></label>
        <label>الفئة<select name="c"><option value="">الكل</option>${Object.entries(SCAN_CATS).map(([k, l]) => `<option value="${k}" ${params.get("c") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      <div id="scList"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#sq").onsubmit = (e) => { e.preventDefault(); location.hash = "#/scans?" + new URLSearchParams(new FormData(e.target)); };
    const f = $("#scf"); let picked = new Map(), ocr = "";
    const drawNames = () => {
      $("#scNames").innerHTML = `<div class="card" style="padding:10px;background:#f6f8fb"><b>الموظفين المرتبطين بالقرار (${picked.size})</b>
        <div>${[...picked.values()].map((e) => `<label style="display:inline-flex;gap:4px;margin:3px 6px"><input type="checkbox" checked data-pk="${e.id}"> ${esc(e.full_name)} <span class="hint">${esc(e.national_id || "")}</span></label>`).join("") || '<span class="hint">مفيش أسماء لسه.</span>'}</div>
        <label>إضافة موظف بالاسم أو الرقم القومي<input id="scAdd" autocomplete="off"></label><select id="scAddS" size="5" style="display:none;width:100%"></select>
        <div style="margin-top:8px"><button class="btn" type="button" id="scSave">حفظ القرار وربطه بالملفات</button></div></div>`;
      $("#scNames").querySelectorAll("[data-pk]").forEach((c) => c.onchange = () => { if (!c.checked) picked.delete(+c.dataset.pk); drawNames(); });
      let t; const qi = $("#scAdd"), sl = $("#scAddS");
      qi.oninput = () => { clearTimeout(t); t = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
        let qb = sb.from("employees").select("id,full_name,national_id,work_entity").eq("archived", false).limit(12);
        qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
        const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
      sl.onchange = () => { const e = sl._d[+sl.value]; picked.set(e.id, e); drawNames(); };
      $("#scSave").onclick = saveScan;
    };
    if (f) {
      $("#scRead").onclick = async () => {
        const file = f.file.files[0]; if (!file) return alertBox("اختار ملف القرار الأول.");
        const msg = (m) => { $("#scMsg").textContent = m; }; msg("جاري القراءة…");
        try {
          ocr = await readFileText(file, msg);
          const n = toEn(ocr).match(/رقم\s*\(?\s*(\d{1,6})\s*\)?/); if (n && !f.no.value) f.no.value = n[1];
          const d = toEn(ocr).match(/(\d{1,2})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(20\d\d)/); if (d && !f.date.value) f.date.value = `${d[3]}-${d[2].padStart(2, "0")}-${d[1].padStart(2, "0")}`;
          (await matchNames(ocr)).forEach((e) => picked.set(e.id, e));
          msg(`تمت القراءة: لقيت ${picked.size} اسم. راجعهم وضيف أي حد ناقص.`);
        } catch (err) { msg("تعذّرت القراءة الآلية، ضيف الأسماء بنفسك. (" + (err.message || err) + ")"); }
        drawNames();
      };
    }
    async function saveScan() {
      const file = f.file.files[0]; if (!file) return alertBox("اختار ملف القرار.");
      const cat = f.cat.value, ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z0-9]/g, "");
      const path = `${cat}/${(f.date.value || today()).slice(0, 4)}/${Date.now()}.${ext}`;
      const up = await sb.storage.from("decisions").upload(path, file, { contentType: file.type });
      if (up.error) return alertBox("تعذّر رفع الملف: " + up.error.message);
      const { data: dec, error } = await sb.from("decisions").insert({ category: cat, title: f.title.value.trim() || null, decision_number: f.no.value.trim() || null, decision_date: f.date.value || null, file_path: path, file_size: file.size, ocr_text: ocr.slice(0, 100000) || null }).select("id").single();
      if (error) return alertBox("تعذّر الحفظ: " + error.message);
      if (picked.size) { const r = await sb.from("decision_employees").insert([...picked.keys()].map((id) => ({ decision_id: dec.id, employee_id: id }))); if (r.error) return alertBox("القرار اتحفظ لكن الربط فشل: " + r.error.message); }
      alertBox(`تم حفظ القرار وربطه بملفات ${picked.size} موظف ✓`); route();
    }
    let q = sb.from("decisions").select("*, decision_employees(count)").eq("archived", false).order("created_at", { ascending: false }).limit(200);
    if (params.get("c")) q = q.eq("category", params.get("c"));
    const s = (params.get("q") || "").replace(/[%,()]/g, ""); if (s) q = q.or(`title.ilike.%${s}%,decision_number.ilike.%${s}%,ocr_text.ilike.%${s}%`);
    const { data, error } = await q; const box = $("#scList"); if (!box) return;
    if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    box.innerHTML = data.length ? `<div class="table-wrap"><table><thead><tr><th>الفئة</th><th>رقم القرار</th><th>التاريخ</th><th>الموضوع</th><th>الموظفين</th><th></th></tr></thead><tbody>
      ${data.map((d) => `<tr><td>${SCAN_CATS[d.category] || d.category}</td><td>${esc(d.decision_number || "")}</td><td>${dmy(d.decision_date)}</td><td>${esc(d.title || "")}</td><td>${(d.decision_employees[0] || {}).count || 0}</td>
        <td><button class="btn light" data-f="${esc(d.file_path)}">فتح</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">لا توجد قرارات.</div>`;
    box.querySelectorAll("[data-f]").forEach((b) => b.onclick = async () => { const { data: u } = await sb.storage.from("decisions").createSignedUrl(b.dataset.f, 900); if (u) window.open(u.signedUrl, "_blank"); });
  }

  // ================================================================ الأجور: صحيفة تدرج المرتب + نوع التعيين + العلاوة الدورية
  const money = (v) => v == null || v === "" ? "" : Number(v).toLocaleString("ar-EG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const FUNDS = ["معين على الموازنة", "معين على الفصل المستقل والصناديق الخاصة", "معين على الكادر الطبي", "متعاقد بعقد وظيفي", "متعاقد بعقد استعانة"];

  // حساب صحيفة تدرج المرتب (نفس منطق السيستم القديم): تحديد = يثبّت الأجر، نسبة = الأجر السابق × النسبة، مبلغ = علاوة مقطوعة تُضاف
  const SAL_KINDS = ["تعيين", "رصيد افتتاحي", "دورية", "خاصة", "تشجيعية", "ترقية", "حافز", "ضم وتسوية", "أخرى"], SAL_MODES = ["نسبة", "مبلغ", "تحديد"];
  const SAL_PRE = { "تعيين": ["تحديد", ""], "رصيد افتتاحي": ["تحديد", ""], "دورية": ["نسبة", "7"], "خاصة": ["نسبة", ""], "تشجيعية": ["نسبة", "5"], "ترقية": ["نسبة", "5"], "حافز": ["مبلغ", ""], "ضم وتسوية": ["تحديد", ""], "أخرى": ["مبلغ", ""] };
  // ---- العلاوة التشجيعية (المادة 38): مرة كل 3 سنين — السيستم بينبّه بس، مش بيمنع ولا بيمنح لوحده
  // علاوة المؤهل الأعلى (للكادر الطبي) مش داخلة في الحساب ده
  const isIncKind = (k) => /تشجيع/.test(k || "") && !/مؤهل/.test(k || "");
  const incSort = (a, b) => a.eff_date < b.eff_date ? -1 : a.eff_date > b.eff_date ? 1 : (a.id || 0) - (b.id || 0);
  const gapTxt = (a, b) => { const A = D(a), B = D(b); let m = (B.getUTCFullYear() - A.getUTCFullYear()) * 12 + B.getUTCMonth() - A.getUTCMonth(); if (B.getUTCDate() < A.getUTCDate()) m--; m = Math.max(0, m);
    const y = Math.floor(m / 12), mo = m % 12; return [y ? (y === 1 ? "سنة" : y === 2 ? "سنتين" : y + " سنين") : "", mo ? (mo === 1 ? "شهر" : mo === 2 ? "شهرين" : mo + " شهور") : ""].filter(Boolean).join(" و") || "أقل من شهر"; };
  // كل علاوة تشجيعية جت قبل 3 سنين من اللي قبلها: id ← نص التنبيه
  function incGaps(ents) {
    const L = (ents || []).filter((x) => isIncKind(x.kind) && x.eff_date).sort(incSort), m = new Map();
    for (let i = 1; i < L.length; i++) { const p = L[i - 1], c = L[i];
      if (addY(D(p.eff_date), 3) > D(c.eff_date)) m.set(c.id, `بعد ${gapTxt(p.eff_date, c.eff_date)} بس من تشجيعية ${dm(p.eff_date)}`); }
    return m;
  }
  // العلاوات التشجيعية التانية اللي أقل من 3 سنين قبل أو بعد التاريخ ده
  const incNear = (ents, date, exceptId) => (ents || []).filter((x) => isIncKind(x.kind) && x.eff_date && String(x.id) !== String(exceptId)
    && addY(D(x.eff_date), 3) > D(date) && addY(D(date), 3) > D(x.eff_date)).sort(incSort);

  function salCompute(ents, asof) {
    asof = asof || today(); let wage = null, supp = 0; const rows = [];
    ents.forEach((e) => {
      const prev = wage, v = +(e.value || 0); let mode = String(e.mode || "").trim(), nw = null, ra = null, pct = null, warn = "";
      if (/%$/.test(mode)) mode = "نسبة-قديمة";
      if (mode === "تحديد") { nw = r2(v); ra = r2(nw - (prev || 0)); }
      else if (mode === "نسبة-قديمة") { nw = r2(v); ra = prev == null ? null : r2(nw - prev); pct = parseFloat(e.mode); }
      else if (prev == null) warn = "مفيش أجر قبلها: لازم تبدأ الصحيفة بحركة «تعيين» (تحديد)";
      else if (mode === "نسبة") { ra = Math.max(r2(prev * v / 100), r2(+e.min_amount || 0)); nw = r2(prev + ra); pct = v; }
      else { ra = r2(v); nw = r2(prev + ra); pct = prev ? ra / prev * 100 : null; }
      if (e.supplement != null && e.supplement !== "") supp = +e.supplement;
      if (nw != null) wage = nw;
      rows.push(Object.assign({}, e, { prev, ra, nw, pct, supp, total: nw != null ? r2(nw + supp) : null, warn, future: e.eff_date > asof }));
    });
    const cur = rows.filter((r) => r.nw != null && !r.future).slice(-1)[0] || null;
    return { rows, cur };
  }
  // ---------------------------------------------------------------- الأجر من شيت البيرول: مقارنة واختيار المصدر
  let XLSXp = null;
  const loadXLSX = () => XLSXp || (XLSXp = new Promise((res, rej) => {
    if (window.XLSX) return res(window.XLSX);
    const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
    s.onload = () => res(window.XLSX); s.onerror = () => { XLSXp = null; rej(new Error("مش قادر أحمّل قارئ ملفات Excel — اتأكد إن الإنترنت شغال وجرب تاني.")); };
    document.head.appendChild(s); }));
  const hk = (v) => norm(String(v ?? "")).replace(/[\s_\-]/g, "").replace(/ي/g, "ى");
  const AR_MONTHS = { "يناير": 1, "فبراير": 2, "مارس": 3, "ابريل": 4, "مايو": 5, "يونيو": 6, "يوليو": 7, "اغسطس": 8, "سبتمبر": 9, "اكتوبر": 10, "نوفمبر": 11, "ديسمبر": 12 };
  function parsePayroll(rows) {
    let hi = -1, asof = "";
    rows.slice(0, 15).forEach((r, i) => {
      const blob = norm(toEn((r || []).join(" ")));
      const m = blob.match(/شهر\s+(\S+)\s+سن[هة]\s*:?\s*(\d{4})/); if (m && AR_MONTHS[m[1]]) { const y = +m[2], mo = AR_MONTHS[m[1]]; asof = `${y}-${String(mo).padStart(2, "0")}-${new Date(Date.UTC(y, mo, 0)).getUTCDate()}`; }
      if (hi < 0 && (r || []).some((c) => /الرقمالقومى/.test(hk(c))) && (r || []).some((c) => /(المرتبالاساسى|الاجرالوظيفى|الاساسى)/.test(hk(c)))) hi = i;
    });
    if (hi < 0) return { err: "مش لاقي صف العناوين: لازم يبقى في الشيت عمود «الرقم القومي» وعمود «المرتب الأساسي» (أو «الأجر الوظيفي»)." };
    const H = rows[hi].map(hk), col = (...re) => H.findIndex((h) => re.some((x) => x.test(h)));
    const c = { nid: col(/الرقمالقومى/), wage: col(/^المرتبالاساسى/, /^الاجرالوظيفى/, /^الاساسى$/), name: col(/^الاسم/), code: col(/رقمالصرف/), grade: col(/^الدرج/), job: col(/^الوظيف/), type: col(/نوعالتعيين/) };
    const out = [];
    rows.slice(hi + 1).forEach((r) => {
      if (!r) return; let n = r[c.nid]; n = typeof n === "number" ? n.toFixed(0) : toEn(String(n ?? "")).replace(/\D/g, "");
      const w = +toEn(String(r[c.wage] ?? "")).replace(/[,\s]/g, "");
      if (n.length !== 14 || !(w > 0)) return;
      const g = (k) => c[k] >= 0 && r[c[k]] != null ? String(r[c[k]]).trim() : null;
      out.push({ nid: n, wage: Math.round(w * 1000) / 1000, name: g("name"), code: g("code"), grade: g("grade"), job: g("job"), type: g("type") });
    });
    return { rows: out, asof };
  }
  // الحركات الفعلية حسب المصدر: «البيرول» = أجر البيرول في تاريخه (بالمكمل اللي كان وقتها) + كل حركات الصحيفة اللي بعد التاريخ ده
  function entsBySource(ents, pw, src) {
    if (src !== "payroll" || !pw) return ents;
    const before = salCompute(ents.filter((x) => x.eff_date <= pw.as_of), pw.as_of).cur;
    return [{ eff_date: pw.as_of, kind: "الأجر حسب البيرول", mode: "تحديد", value: +pw.wage, supplement: before ? before.supp : null, note: `من شيت البيرول (${dm(pw.as_of)})`, _pw: true },
      ...ents.filter((x) => x.eff_date > pw.as_of)];
  }
  const srcOf = (e, ents, pw) => e.wage_source || (!(ents || []).length && pw ? "payroll" : "system");
  async function wagesPayroll(box, ro) {
    box.innerHTML = `<p class="hint">ارفع شيت البيرول (فهرس المرتبات) بصيغة Excel. السيستم بيقرا <b>الرقم القومي</b> و<b>المرتب الأساسي = الأجر الوظيفي</b> وبيربط كل صف بالموظف بالرقم القومي. الشيت بيتحفظ لوحده ومش بيغيّر صحيفة التدرج.
      بعدها تقدر لكل موظف تختار: <b>حسب السيستم</b> (التدرج كامل) أو <b>حسب البيرول</b> (أجر البيرول في تاريخه، وعليه العلاوات اللي بعده زي علاوة 1/7/2026).</p>
      ${ro ? "" : `<form id="pwf" class="filters" style="grid-template-columns:2fr 1fr auto"><label>ملف البيرول (xlsx / xls)<input type="file" name="file" accept=".xlsx,.xls" required></label><label>الأجر ده في تاريخ<input type="date" name="asof"></label><button class="btn">قراءة الملف</button></form><div id="pwP"></div>`}
      <div id="pwC"><div class="empty">جاري تحميل المقارنة…</div></div>`;
    const pf = $("#pwf");
    if (pf) pf.onsubmit = async (ev) => {
      ev.preventDefault(); const P = $("#pwP"); P.innerHTML = `<div class="empty">جاري قراءة الملف…</div>`;
      try {
        const X = await loadXLSX(), buf = await pf.file.files[0].arrayBuffer(), wb = X.read(buf, { type: "array" });
        const R = parsePayroll(X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: null }));
        if (R.err) { P.innerHTML = `<div class="msg err">${R.err}</div>`; return; }
        if (R.asof && !pf.asof.value) pf.asof.value = R.asof;
        const asof = pf.asof.value; if (!asof) { P.innerHTML = `<div class="msg err">الملف مش مكتوب فيه الشهر والسنة. اكتب «الأجر ده في تاريخ» (مثلًا 30/6/2025) واضغط قراءة تاني.</div>`; return; }
        const emps = await fetchAll("employees", "id,full_name,national_id", (q) => q.eq("archived", false));
        const byN = new Map(emps.map((e) => [e.national_id, e]));
        const ok = R.rows.filter((r) => byN.has(r.nid)), miss = R.rows.filter((r) => !byN.has(r.nid));
        P.innerHTML = `<div class="msg">في الملف <b>${R.rows.length.toLocaleString("ar-EG")}</b> صف بأجر. اتربط منهم بالسيستم <b>${ok.length.toLocaleString("ar-EG")}</b>، ومش موجودين في السيستم <b>${miss.length.toLocaleString("ar-EG")}</b>. الأجر هيتسجل على إنه في <b>${dm(asof)}</b>.</div>
          <div class="no-print" style="margin:6px 0">${ok.length ? `<button class="btn gold" id="pwS">حفظ ${ok.length.toLocaleString("ar-EG")} أجر من البيرول</button> ` : ""}${miss.length ? `<button class="btn light" id="pwM">Excel باللي مش موجودين</button>` : ""}</div>`;
        const mb = $("#pwM"); if (mb) mb.onclick = () => downloadCsv("موجودين في البيرول ومش في السيستم", ["الاسم", "الرقم القومي", "رقم الصرف", "المرتب الأساسي", "الدرجة", "الوظيفة"], miss.map((r) => [r.name, r.nid, r.code, r.wage, r.grade, r.job]));
        const sv = $("#pwS"); if (sv) sv.onclick = async () => {
          const batch = "payroll-" + Date.now(), recs = ok.map((r) => ({ employee_id: byN.get(r.nid).id, national_id: r.nid, pay_code: r.code, src_name: r.name, wage: r.wage, as_of: asof, grade: r.grade, job: r.job, pay_type: r.type, batch, imported_at: new Date().toISOString() }));
          for (let i = 0; i < recs.length; i += 500) {
            const { error } = await sb.from("payroll_wages").upsert(recs.slice(i, i + 500), { onConflict: "employee_id" });
            if (error) return alertBox(/payroll_wages/.test(error.message) ? "محتاج تحديث قاعدة البيانات (الإصدار 36): شغّل update_all.py." : error.message);
            sv.textContent = `جاري الحفظ… ${Math.min(i + 500, recs.length)}`;
          }
          alertBox(`اتحفظ ${recs.length} أجر من البيرول ✓`); route();
        };
      } catch (e) { P.innerHTML = `<div class="msg err">${esc(e.message || e)}</div>`; }
    };
    // ---- المقارنة
    const C = $("#pwC");
    const { data: pws, error } = await sb.from("payroll_wages").select("employee_id,wage,as_of,pay_code,grade").limit(20000);
    if (error) { C.innerHTML = `<div class="msg err">${/payroll_wages/.test(error.message) ? "محتاجة تحديث قاعدة البيانات (الإصدار 36): شغّل update_all.py." : esc(error.message)}</div>`; return; }
    if (!pws.length) { C.innerHTML = `<div class="empty">لسه مفيش شيت بيرول متسجل. ارفعه من فوق.</div>`; return; }
    const [emps, ents] = await Promise.all([fetchAll("employees", "id,full_name,national_id,work_entity,funding,wage_source", (q) => q.eq("archived", false)),
      fetchAll("salary_entries", "id,employee_id,eff_date,mode,value,min_amount,supplement,kind", null)]);
    const byE = new Map(); ents.forEach((x) => { if (!byE.has(x.employee_id)) byE.set(x.employee_id, []); byE.get(x.employee_id).push(x); });
    const eMap = new Map(emps.map((e) => [e.id, e]));
    const rows = pws.filter((p) => eMap.has(p.employee_id)).map((p) => {
      const e = eMap.get(p.employee_id), L = (byE.get(e.id) || []).sort((a, b) => a.eff_date < b.eff_date ? -1 : a.eff_date > b.eff_date ? 1 : a.id - b.id);
      const sys = L.length ? salCompute(L.filter((x) => x.eff_date <= p.as_of), p.as_of).cur : null;
      const sv = sys ? sys.nw : null, diff = sv == null ? null : Math.round((+p.wage - sv) * 1000) / 1000;
      const src = srcOf(e, L, p), now = salCompute(entsBySource(L, p, src)).cur;
      return { e, p, sv, diff, src, now: now ? now.nw : null, med: e.funding === "معين على الكادر الطبي" };
    });
    const cnt = { all: rows.length, diff: rows.filter((r) => r.diff != null && Math.abs(r.diff) > 0.01).length, same: rows.filter((r) => r.diff != null && Math.abs(r.diff) <= 0.01).length, none: rows.filter((r) => r.sv == null).length, pay: rows.filter((r) => r.src === "payroll").length };
    const asofs = [...new Set(pws.map((p) => p.as_of))];
    C.innerHTML = `<h3>مقارنة الأجر الوظيفي: السيستم × البيرول <span class="hint">(أجر البيرول في ${asofs.map(dm).join("، ")})</span></h3>
      <div class="kpis"><div class="kpi" style="background:#1f4e79"><b>${cnt.all.toLocaleString("ar-EG")}</b><span>موظف في البيرول</span></div><div class="kpi" style="background:#2e8b57"><b>${cnt.same.toLocaleString("ar-EG")}</b><span>مطابق</span></div>
        <div class="kpi" style="background:#b42318"><b>${cnt.diff.toLocaleString("ar-EG")}</b><span>فيه فرق</span></div><div class="kpi" style="background:#b54708"><b>${cnt.none.toLocaleString("ar-EG")}</b><span>مالوش صحيفة في السيستم</span></div><div class="kpi" style="background:#7a5c00"><b>${cnt.pay.toLocaleString("ar-EG")}</b><span>مصدره البيرول حاليًا</span></div></div>
      <div class="filters no-print" style="grid-template-columns:repeat(3,1fr) auto auto;margin:8px 0"><label>عرض<select id="pwF"><option value="diff">اللي فيهم فرق</option><option value="none">مالهمش صحيفة</option><option value="same">المطابقين</option><option value="">الكل</option></select></label>
        <label>بحث بالاسم أو الرقم القومي<input id="pwQ"></label><span></span>
        ${ro ? "" : `<button class="btn gold" id="pwAllP" type="button">اللي ظاهرين: مصدرهم البيرول</button><button class="btn light" id="pwAllS" type="button">اللي ظاهرين: مصدرهم السيستم</button>`}</div>
      <div class="no-print"><button class="btn light" id="pwX">Excel بالمقارنة كاملة</button></div>
      <div class="table-wrap" style="max-height:560px;overflow:auto;margin-top:6px"><table><thead><tr><th>الاسم</th><th>الرقم القومي</th><th>حسب السيستم</th><th>حسب البيرول</th><th>الفرق</th><th>المصدر المعتمد</th><th>الأجر الحالي بالمصدر ده</th></tr></thead><tbody id="pwT"></tbody></table></div><p class="hint" id="pwN"></p>`;
    let shown = [];
    const draw = () => {
      const f = $("#pwF").value, q = norm(toEn($("#pwQ").value).trim());
      shown = rows.filter((r) => (f === "diff" ? r.diff != null && Math.abs(r.diff) > 0.01 : f === "none" ? r.sv == null : f === "same" ? r.diff != null && Math.abs(r.diff) <= 0.01 : true)
        && (!q || norm(r.e.full_name).includes(q) || (r.e.national_id || "").includes(q)));
      $("#pwT").innerHTML = shown.slice(0, 400).map((r) => `<tr><td><a href="#/wages?t=ledger&e=${r.e.id}">${esc(r.e.full_name)}</a>${r.med ? ' <span class="badge warn">كادر طبي</span>' : ""}</td><td class="num">${esc(r.e.national_id || "")}</td>
        <td>${r.sv == null ? "—" : m3(r.sv)}</td><td><b>${m3(r.p.wage)}</b></td><td style="color:${r.diff == null ? "#667085" : Math.abs(r.diff) > 0.01 ? "#b42318" : "#067647"}">${r.diff == null ? "—" : (r.diff > 0 ? "+" : "") + m3(r.diff)}</td>
        <td>${ro ? (r.src === "payroll" ? "البيرول" : "السيستم") : `<select data-src="${r.e.id}"><option value="system" ${r.src === "system" ? "selected" : ""}>السيستم (التدرج كامل)</option><option value="payroll" ${r.src === "payroll" ? "selected" : ""}>البيرول + العلاوات اللي بعده</option></select>`}</td><td><b>${r.now == null ? "—" : m3(r.now)}</b></td></tr>`).join("");
      $("#pwN").textContent = shown.length > 400 ? `ظاهر أول 400 من ${shown.length} — ملف Excel فيه الكل.` : `${shown.length} موظف`;
      $("#pwT").querySelectorAll("[data-src]").forEach((s) => s.onchange = async () => { const { error } = await sb.from("employees").update({ wage_source: s.value }).eq("id", +s.dataset.src); if (error) alertBox(error.message); else { const r = rows.find((x) => x.e.id === +s.dataset.src); r.src = s.value; r.e.wage_source = s.value; const n = salCompute(entsBySource((byE.get(r.e.id) || []), r.p, r.src)).cur; r.now = n ? n.nw : null; draw(); } });
    };
    $("#pwF").onchange = draw; $("#pwQ").oninput = draw; draw();
    const bulk = async (v) => { if (!shown.length || !confirm(`تخلي مصدر الأجر «${v === "payroll" ? "البيرول" : "السيستم"}» لـ ${shown.length} موظف؟`)) return;
      const ids = shown.map((r) => r.e.id); for (let i = 0; i < ids.length; i += 300) { const { error } = await sb.from("employees").update({ wage_source: v }).in("id", ids.slice(i, i + 300)); if (error) return alertBox(error.message); }
      shown.forEach((r) => { r.src = v; r.e.wage_source = v; const n = salCompute(entsBySource((byE.get(r.e.id) || []), r.p, v)).cur; r.now = n ? n.nw : null; }); draw(); };
    const bp = $("#pwAllP"); if (bp) { bp.onclick = () => bulk("payroll"); $("#pwAllS").onclick = () => bulk("system"); }
    $("#pwX").onclick = () => downloadCsv("مقارنة الأجر الوظيفي - السيستم والبيرول", ["الاسم", "الرقم القومي", "جهة العمل", "تاريخ البيرول", "حسب السيستم", "حسب البيرول", "الفرق", "المصدر المعتمد", "الأجر الحالي بالمصدر"],
      rows.map((r) => [r.e.full_name, r.e.national_id, r.e.work_entity, r.p.as_of, r.sv == null ? "" : r.sv, +r.p.wage, r.diff == null ? "" : r.diff, r.src === "payroll" ? "البيرول" : "السيستم", r.now == null ? "" : r.now]));
  }
  async function pageWages(params) {
    if (!hrView()) { location.hash = "#/home"; return; }
    document.title = "الأجور — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || "ledger", ro = !hrAdm();
    shell("#/wages", `<div class="card"><h2>الأجور</h2><div class="tabs no-print">${[["ledger", "صحيفة تدرج المرتب"], ["payroll", "مقارنة البيرول"], ["legacy", "حاسبة ما قبل 2016"], ["funding", "نوع التعيين"], ["inc", "الحوافز والعلاوات التشجيعية"], ["incchk", "فحص العلاوات التشجيعية"], ...(ro ? [] : [["raise", "العلاوة الدورية (جماعي)"]])].map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/wages?t=${t}">${l}</a>`).join("")}</div><div id="wBox"></div></div>`);
    const box = $("#wBox");
    if (tab === "funding") return wagesFunding(box);
    if (tab === "inc") return wagesInc(box, params, ro);
    if (tab === "incchk") return wagesIncCheck(box);
    if (tab === "legacy") return legacyTab(box);
    if (tab === "payroll") return wagesPayroll(box, ro);
    if (tab === "raise" && !ro) return wagesRaise(box);
    const eid = params.get("e");
    box.innerHTML = `<label style="display:block;max-width:520px">الموظف (الاسم أو الرقم القومي)<input id="wq" autocomplete="off" style="width:100%"></label><select id="wqs" size="6" style="display:none;max-width:520px;width:100%"></select><div id="wLed"></div>`;
    let t; const qi = $("#wq"), sl = $("#wqs");
    qi.oninput = () => { clearTimeout(t); t = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      let qb = sb.from("employees").select("id,full_name,national_id,work_entity").eq("archived", false).limit(12);
      qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
      const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
    sl.onchange = () => { location.hash = `#/wages?t=ledger&e=${sl._d[+sl.value].id}`; };
    if (!eid) return;
    const [{ data: e }, { data: L }, pwr] = await Promise.all([sb.from("employees").select("*").eq("id", eid).maybeSingle(),
      sb.from("salary_entries").select("*").eq("employee_id", eid).order("eff_date").order("id"),
      sb.from("payroll_wages").select("*").eq("employee_id", eid).maybeSingle().then((r) => r, () => ({ data: null }))]);
    if (!e) return;
    qi.value = `${e.full_name} — ${e.national_id || ""}`;
    const pw = pwr && !pwr.error ? pwr.data : null, src = srcOf(e, L, pw);
    const sysCur = salCompute(L || []).cur, payCur = pw ? salCompute(entsBySource(L || [], pw, "payroll")).cur : null;
    const sysAt = pw && (L || []).length ? salCompute((L || []).filter((x) => x.eff_date <= pw.as_of), pw.as_of).cur : null;
    const med = e.funding === "معين على الكادر الطبي", { rows, cur } = salCompute(entsBySource(L || [], pw, src));
    const WL = med ? "الأساسي" : "الأجر الوظيفي", SL = med ? "المتغير" : "المكمل";
    const gaps = incGaps(L || []);
    const byYear = {}; rows.forEach((r) => { if (r.nw != null && !r.future) byYear[r.eff_date.slice(0, 4)] = r; });
    const heads = ["م", "التاريخ", "الحركة", "الطريقة", "النسبة / المبلغ", `${WL} قبل الحركة`, "قيمة العلاوة", `${WL} بعد الحركة`, "المستوى", SL, "الإجمالي", "ملاحظات"];
    const valTxt = (r) => r.mode === "نسبة" ? `${+r.value}%${+r.min_amount ? ` (حد أدنى ${money(r.min_amount)})` : ""}` : (/%$/.test(r.mode || "") ? r.mode : money(r.value));
    const data = rows.map((r, i) => [i + 1, dm(r.eff_date), r.kind || "", /%$/.test(r.mode || "") ? "نسبة" : (r.mode || ""), valTxt(r), r.prev != null ? money(r.prev) : "", r.ra != null && r.prev != null ? money(r.ra) : "", r.nw != null ? money(r.nw) : "", r.level_label || "", r.supp ? money(r.supp) : "", r.total != null ? money(r.total) : "", [r.note || "", r.warn ? "⚠ " + r.warn : "", r.future ? "(تاريخها لسه ما جاش)" : ""].filter(Boolean).join(" ")]);
    data.forEach((r, i) => { if (gaps.has(rows[i].id)) r[11] = [r[11], "⚠ " + gaps.get(rows[i].id)].filter(Boolean).join(" "); });
    $("#wLed").innerHTML = `<div class="card" style="margin-top:12px;padding:14px"><div class="emp-head"><div><h3 style="margin:0"><a href="#/employee/${e.id}">${esc(e.full_name)}</a></h3>
      <span class="badge">${esc(e.job_title || "")} ${esc(e.job_level || "")}</span> <span class="badge ${e.funding ? "" : "warn"}">${esc(e.funding || "نوع التعيين غير محدد")}</span></div>
      <span class="no-print"><button class="btn light" id="wP">صحيفة PDF/Word</button> <button class="btn light" id="wC">Excel</button></span></div>
      ${pw ? `<div class="card" style="margin:10px 0 0;padding:10px;background:#f6f8fb"><b>مصدر ${WL}:</b>
        <label style="display:inline-flex;gap:4px;margin-inline:10px"><input type="radio" name="wsrc" value="system" ${src === "system" ? "checked" : ""} ${ro ? "disabled" : ""}> حسب السيستم (التدرج كامل)${sysCur ? ` — <b>${money(sysCur.nw)}</b>` : " — مفيش صحيفة"}</label>
        <label style="display:inline-flex;gap:4px"><input type="radio" name="wsrc" value="payroll" ${src === "payroll" ? "checked" : ""} ${ro ? "disabled" : ""}> حسب البيرول (${money(pw.wage)} في ${dm(pw.as_of)} + العلاوات اللي بعده)${payCur ? ` — <b>${money(payCur.nw)}</b>` : ""}</label>
        ${sysAt ? `<div class="hint">في ${dm(pw.as_of)}: السيستم ${money(sysAt.nw)} والبيرول ${money(pw.wage)} — ${Math.abs(+pw.wage - sysAt.nw) > 0.01 ? `<b style="color:#b42318">الفرق ${money(Math.round((+pw.wage - sysAt.nw) * 1000) / 1000)}</b>` : `<b style="color:#067647">مطابق</b>`}</div>` : ""}</div>` : ""}
      ${cur ? `<div class="kpis" style="margin-top:10px"><div class="kpi" style="background:#1f4e79"><b>${money(cur.nw)}</b><span>${WL} الحالي (آخر حركة ${dm(cur.eff_date)})</span></div><div class="kpi" style="background:#2e8b57"><b>${money(cur.supp)}</b><span>${SL}</span></div><div class="kpi" style="background:#d4a017"><b>${money(cur.total)}</b><span>الإجمالي (${WL} + ${SL})</span></div></div>` : `<p class="hint">${rows.length ? "الحركات المسجلة مش بتبدأ بحركة «تعيين» بتحديد الأجر الأساسي، فمش قادر أحسب الأجر. أضف حركة تعيين بتاريخ التعيين." : "مفيش حركات مرتب مسجلة للموظف ده."}</p>`}
      ${Object.keys(byYear).length ? `<p><b>${WL} في نهاية كل سنة:</b> ${Object.entries(byYear).map(([y, r]) => `${y}: <b>${money(r.nw)}</b>`).join(" — ")}</p>` : ""}
      ${gaps.size ? `<div class="msg" style="background:#fff1f0;border:1px solid #f04438;color:#7a271a;margin:8px 0">⚠ فيه ${gaps.size} علاوة تشجيعية متسجلة قبل ما يعدّي 3 سنين على اللي قبلها (المادة 38). معلّمة بالأحمر تحت — عدّلها أو احذفها لو غلط.</div>` : ""}<div class="table-wrap"><table><thead><tr>${ro ? "" : '<th class="no-print"></th>'}${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${data.map((r, i) => `<tr${rows[i].future ? ' style="color:#98a2b3"' : gaps.has(rows[i].id) ? ' style="background:#fff1f0"' : ""}>${ro ? "" : `<td class="no-print" style="white-space:nowrap">${rows[i].id && !rows[i]._pw ? `<button type="button" class="btn light" data-se="${rows[i].id}" style="padding:2px 8px">تعديل</button> <button type="button" class="btn light" data-sd="${rows[i].id}" style="padding:2px 8px;color:#b42318">حذف</button>` : ""}</td>`}${r.map((c, j) => `<td${j === 7 ? ' style="font-weight:700;color:#12365a"' : ""}${j === 11 && (rows[i].warn || gaps.has(rows[i].id)) ? ' style="color:#b42318;min-width:180px"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div id="wDel"></div>
      ${ro ? "" : `<form id="wf" class="filters" style="grid-template-columns:repeat(4,1fr);margin-top:10px;background:#f6f8fb;padding:10px;border-radius:10px">
        <label>التاريخ<input type="date" name="eff_date" required></label><label>الحركة<select name="kind">${SAL_KINDS.map((k) => `<option>${k}</option>`).join("")}</select></label>
        <label>الطريقة<select name="mode">${SAL_MODES.map((k) => `<option>${k}</option>`).join("")}</select></label><label><span id="wvl">القيمة</span><input type="number" step="0.01" name="value" required></label>
        <label>حد أدنى للعلاوة (اختياري)<input type="number" step="0.01" name="min_amount"></label><label>المستوى<input name="level_label" value="${esc(e.job_level || "")}"></label>
        <label>${SL} بعد الحركة (اختياري)<input type="number" step="0.01" name="supplement"></label><label>ملاحظات / سند<input name="note"></label>
        <button class="btn" id="wfB">إضافة حركة</button> <button type="button" class="btn light" id="wfX" style="display:none">إلغاء التعديل</button></form><p class="hint no-print">«نسبة»: العلاوة = ${WL} السابق × النسبة. «مبلغ»: علاوة مقطوعة بتتضاف. «تحديد»: بيثبّت ${WL} على الرقم المكتوب (تعيين أو ضم وتسوية). أي حركة تقدر تعدّلها أو تحذفها من الزراير اللي جنبها. العلاوة التشجيعية (المادة 38): 5% من ${WL}، مرة كل 3 سنين، وبشرط تقرير كفاية «كفء» على الأقل آخر سنتين.</p>`}</div>`;
    incForEmployee(e, cur, med).catch(() => {});
    // ترقيات متسجلة في شاشة الترقيات ومالهاش حركة في الصحيفة
    sb.from("promotions").select("effective_date,to_level,decision_number").eq("employee_id", e.id).eq("archived", false).gte("effective_date", "2015-07-01").then(({ data: pr }) => {
      const have = new Set((L || []).filter((x) => /ترقي/.test(x.kind || "")).map((x) => x.eff_date));
      const miss = (pr || []).filter((p) => p.effective_date && !have.has(p.effective_date));
      if (!miss.length || ro) return;
      const box = document.createElement("div"); box.className = "msg"; box.style.marginTop = "8px";
      box.innerHTML = `⚠ فيه ${miss.length} ترقية متسجلة في شاشة الترقيات ومش متسجلة في الصحيفة: ${miss.map((p, i) => `<button class="btn light" data-pm="${i}" style="margin:2px">${dm(p.effective_date)} — ${esc(p.to_level || "")}</button>`).join(" ")} <span class="hint">(اضغط على أي واحدة تتملا في نموذج الإضافة تحت، وراجع النسبة قبل الحفظ)</span>`;
      $("#wLed .card").insertBefore(box, $("#wLed .card").children[1] || null);
      box.querySelectorAll("[data-pm]").forEach((b) => b.onclick = () => { const p = miss[+b.dataset.pm], wf = $("#wf"); if (!wf) return;
        wf.eff_date.value = p.effective_date; wf.kind.value = "ترقية"; wf.kind.onchange(); wf.level_label.value = p.to_level || ""; wf.note.value = `ترقية${p.decision_number ? " بالقرار " + p.decision_number : ""}`; wf.scrollIntoView({ behavior: "smooth" }); wf.value.focus(); });
    }, () => {});
    document.querySelectorAll('[name="wsrc"]').forEach((x) => x.onchange = async () => { const { error } = await sb.from("employees").update({ wage_source: x.value }).eq("id", e.id); if (error) return alertBox(error.message); route(); });
    $("#wC").onclick = () => downloadCsv("صحيفة تدرج المرتب - " + e.full_name, heads, data);
    $("#wP").onclick = () => { const w = openDoc("صحيفة"); fillDoc(w, "صحيفة تدرج المرتب - " + e.full_name, [reportPage({ key: "admin", title: "صحيفة تدرج المرتب", sub: `${e.full_name} — ${e.national_id || ""} — ${e.work_entity || ""}${cur ? ` — ${WL} الحالي: ${money(cur.nw)} — ${SL}: ${money(cur.supp)} — الإجمالي: ${money(cur.total)}` : ""}`, cols: heads, rows: data })], { landscape: true }); };
    const wf = $("#wf"); if (wf) { const lab = () => { $("#wvl").textContent = wf.mode.value === "نسبة" ? "النسبة %" : wf.mode.value === "تحديد" ? `${WL} الجديد` : "مبلغ العلاوة"; };
      wf.kind.onchange = () => { const p = SAL_PRE[wf.kind.value]; if (p) { wf.mode.value = p[0]; if (p[1] && !wf.value.value) wf.value.value = p[1]; } lab(); }; wf.mode.onchange = lab; wf.kind.onchange(); }
    // ---- إضافة / تعديل / حذف حركات الصحيفة (مدير النظام)
    const SF = ["eff_date", "kind", "mode", "value", "min_amount", "level_label", "supplement", "note"];
    const noPerm = "قاعدة البيانات لسه مش سامحة بتعديل أو حذف حركات الصحيفة. شغّل تحديث الإصدار 40 (update_v40.py) مرة واحدة وجرب تاني.";
    const setSel = (sel, v) => { v = v == null ? "" : String(v); if (v && ![...sel.options].some((o) => o.value === v)) sel.insertAdjacentHTML("beforeend", `<option>${esc(v)}</option>`); sel.value = v; };
    if (wf) {
      document.querySelectorAll("#wLed [data-se]").forEach((b) => b.onclick = () => {
        const x = (L || []).find((y) => String(y.id) === b.dataset.se); if (!x) return;
        wf._edit = x.id;
        SF.forEach((k) => { const el = wf[k]; if (!el) return; if (el.tagName === "SELECT") setSel(el, x[k]); else el.value = x[k] == null ? "" : x[k]; });
        if (wf.mode.onchange) wf.mode.onchange();
        $("#wfB").textContent = "حفظ التعديل"; $("#wfX").style.display = ""; wf.style.background = "#fffaeb"; wf.style.border = "2px solid #d4a017";
        wf.scrollIntoView({ behavior: "smooth" });
      });
      $("#wfX").onclick = () => route();
      document.querySelectorAll("#wLed [data-sd]").forEach((b) => b.onclick = async () => {
        const x = (L || []).find((y) => String(y.id) === b.dataset.sd); if (!x) return;
        if (!confirm(`حذف الحركة دي من صحيفة ${e.full_name}؟\n\n${x.kind || ""} — ${dm(x.eff_date)} — ${x.mode || ""} ${x.value ?? ""}\n\n${WL} والحركات اللي بعدها هيتعاد حسابهم. نسخة منها بتفضل في سجل التدقيق، وتقدر ترجعها من «الحركات المحذوفة» تحت الصحيفة.`)) return;
        const { data: del, error } = await sb.from("salary_entries").delete().eq("id", x.id).select("id");
        if (error) return alertBox(error.message);
        if (!(del || []).length) return alertBox(noPerm);
        route();
      });
      wf.onsubmit = async (ev) => {
        ev.preventDefault(); const r = { employee_id: e.id };
        SF.forEach((k) => { const x = String(wf[k].value).trim(); r[k] = x === "" ? null : (["value", "supplement", "min_amount"].includes(k) ? +x : x); });
        if (isIncKind(r.kind) && r.eff_date) {
          const near = incNear(L || [], r.eff_date, wf._edit);
          if (near.length && !confirm(`⚠ تنبيه (المادة 38 من قانون الخدمة المدنية): العلاوة التشجيعية مش بتتمنح أكتر من مرة كل 3 سنين.\n\nفيه علاوة تشجيعية تانية للموظف ده في: ${near.map((y) => dm(y.eff_date)).join("، ")}\n\nOK = احفظ برضه\nCancel = ارجع`)) return;
        }
        const res = wf._edit ? await sb.from("salary_entries").update(r).eq("id", wf._edit).select("id") : await sb.from("salary_entries").insert(r).select("id");
        if (res.error) return alertBox(res.error.message);
        if (wf._edit && !(res.data || []).length) return alertBox(noPerm);
        route();
      };
      // ---- الحركات المحذوفة (من سجل التدقيق) وإمكانية استرجاعها
      sb.from("audit_log").select("at,user_name,record_id,old_data").eq("table_name", "salary_entries").eq("old_data->>employee_id", String(e.id)).order("at", { ascending: false }).limit(300).then(({ data: au }) => {
        const have = new Set((L || []).map((y) => String(y.id))), seen = new Set(), gone = [];
        (au || []).forEach((a) => { const o = a.old_data || {}, k = String(o.id ?? a.record_id ?? ""); if (!k || !o.eff_date || have.has(k) || seen.has(k)) return; seen.add(k); gone.push(Object.assign({ _at: a.at, _by: a.user_name }, o)); });
        const box = $("#wDel"); if (!box || !gone.length) return;
        box.innerHTML = `<details class="card no-print" style="margin-top:10px;padding:10px 14px"><summary style="cursor:pointer;font-weight:bold">الحركات المحذوفة من الصحيفة (${gone.length})</summary>
          <div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الحركة</th><th>الطريقة</th><th>القيمة</th><th>ملاحظات</th><th>اتحذفت في</th><th>بواسطة</th><th></th></tr></thead><tbody>
          ${gone.map((o, i) => `<tr><td>${dm(o.eff_date)}</td><td>${esc(o.kind || "")}</td><td>${esc(o.mode || "")}</td><td>${esc(o.value ?? "")}</td><td>${esc(o.note || "")}</td><td>${new Date(o._at).toLocaleString("ar-EG")}</td><td>${esc(o._by || "")}</td>
            <td><button type="button" class="btn light" data-sr="${i}">استرجاع</button></td></tr>`).join("")}</tbody></table></div></details>`;
        box.querySelectorAll("[data-sr]").forEach((b) => b.onclick = async () => {
          const o = gone[+b.dataset.sr], rec = {};
          Object.keys(o).forEach((k) => { if (!/^_|^(created_at|created_by|updated_at|updated_by)$/.test(k)) rec[k] = o[k]; });
          if (!confirm(`ترجيع حركة «${o.kind || ""}» بتاريخ ${dm(o.eff_date)} للصحيفة؟`)) return;
          const { error } = await sb.from("salary_entries").insert(rec);
          if (error) return alertBox(error.message);
          route();
        });
      }, () => {});
    }

  }
  // ---------------------------------------------------------------- الحوافز والعلاوات التشجيعية
  const INC_KINDS = ["حافز تميز علمي", "علاوة تشجيعية للمؤهل الأعلى", "حافز آخر"];
  const INC_TO = ["الأجر الوظيفي", "الأجر المكمل"], INC_MODES = ["مبلغ شهري", "نسبة من الأجر الوظيفي"];
  const incDefaultTo = (k) => /تشجيعي/.test(k || "") ? "الأجر الوظيفي" : "الأجر المكمل";
  const incToLabel = (t, med) => med ? (t === "الأجر الوظيفي" ? "الأساسي" : "المتغير") : t;
  function incValue(r, wage) {   // القيمة الشهرية الحالية
    if (r.calc_mode === "نسبة من الأجر الوظيفي") { const p = wage != null ? Math.round(wage * (+r.percent || 0)) / 100 : null; return p == null ? (+r.amount || null) : Math.max(p, +r.amount || 0); }
    return r.amount != null ? +r.amount : null;
  }
  const incCalcTxt = (r) => r.calc_mode === "نسبة من الأجر الوظيفي" ? `${+r.percent || 0}% من الأجر الوظيفي${+r.amount ? ` (حد أدنى ${money(r.amount)})` : ""}` : `${money(r.amount)} شهريًا`;
  async function incForEmployee(e, cur, med) {
    const { data } = await sb.from("incentives").select("*").eq("employee_id", e.id).eq("archived", false).order("effective_date");
    const host = $("#wLed"); if (!host || !data || !data.length) return;
    const t = today(), act = data.filter((r) => (!r.effective_date || r.effective_date <= t) && (!r.end_date || r.end_date >= t));
    const sum = (to) => act.filter((r) => r.adds_to === to).reduce((a, r) => a + (incValue(r, cur && cur.nw) || 0), 0);
    host.insertAdjacentHTML("beforeend", `<div class="card" style="margin-top:12px;padding:14px"><h3 style="margin-top:0">الحوافز والعلاوات التشجيعية</h3>
      <p>بتتضاف على ${incToLabel("الأجر الوظيفي", med)}: <b>${money(sum("الأجر الوظيفي"))}</b> — بتتضاف على ${incToLabel("الأجر المكمل", med)}: <b>${money(sum("الأجر المكمل"))}</b> شهريًا</p>
      <div class="table-wrap"><table><thead><tr><th>النوع</th><th>بيتضاف على</th><th>طريقة الحساب</th><th>القيمة الشهرية</th><th>القرار</th><th>اعتبارًا من</th><th>المؤهل</th></tr></thead><tbody>
      ${data.map((r) => `<tr><td>${esc(r.kind)}</td><td>${esc(incToLabel(r.adds_to, med))}</td><td>${esc(incCalcTxt(r))}</td><td>${money(incValue(r, cur && cur.nw))}</td><td>${esc(r.decision_number || "")} ${r.decision_date ? "— " + dm(r.decision_date) : ""}</td><td>${dm(r.effective_date)}</td><td>${esc(r.qualification || "")}</td></tr>`).join("")}</tbody></table></div>
      <p class="hint no-print"><a href="#/wages?t=inc&e=${e.id}">تعديل أو إضافة من شاشة الحوافز</a></p></div>`);
  }
  // ---------------------------------------------------------------- استمارة بحث رصيد إجازات سنوات سابقة (QF-06/PSA/PR-01)
  const LB_EXCL_DEF = ["تحسين الدخل", "إعارة خارجية", "إعارة داخلية", "إجازة خاصة لظروف خاصة", "إجازة خاصة بدون مرتب", "إجازة دراسية / بعثة"];  // كله بيتشال ما عدا رعاية الطفل ومرافقة الزوج
  const LB_EXCL_ALL = ["تحسين الدخل", "إعارة خارجية", "إعارة داخلية", "إجازة خاصة لظروف خاصة", "إجازة خاصة بدون مرتب", "رعاية الطفل", "مرافقة الزوج أو الزوجة", "إجازة دراسية / بعثة"];
  function lbKind(r, isSec) {   // نوع الإجازة كما في قائمة الاستبعاد
    const t = (isSec ? (r.secondment_type || "") : (r.leave_type || "")).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
    const out = /خارج/.test(r.direction || "") || /^(?!.*(مصر|القاهر|الجيز)).+/.test(r.destination_country || "") && (r.destination_country || "") !== "";
    if (/تحسين/.test(t)) return "تحسين الدخل";
    if (/اعار/.test(t)) return out ? "إعارة خارجية" : "إعارة داخلية";
    if (/رعايه\s*(ال)?طفل|الطفل/.test(t)) return "رعاية الطفل";
    if (/مرافق/.test(t)) return "مرافقة الزوج أو الزوجة";
    if (/ظروف/.test(t)) return "إجازة خاصة لظروف خاصة";
    if (/بدون مرتب|بدون اجر/.test(t)) return "إجازة خاصة بدون مرتب";
    if (/دراس|بعث|منحه/.test(t)) return "إجازة دراسية / بعثة";
    if (/اجاز|اعار/.test(t)) return "إجازة خاصة بدون مرتب";   // أي إجازة خاصة تانية (رعاية الأسرة/الوالد…): بتتشال برضه
    return null;
  }
  // الحساب نفسه: يوم بيوم، وكل يوم بياخد (المعدل السنوي ÷ عدد أيام سنته)، والمجموع بيتقرّب لكل سنة ميلادية
  function lbCompute(o) {
    const A = D(o.actual), B = D(o.birth), E = D(o.end), V = D(o.virtual) || A;
    if (!A || !E) return { rows: [], err: !A ? "تاريخ التعيين الفعلي مش متسجل للموظف." : "تاريخ نهاية الاستمارة مش مظبوط." };
    const DAY = 864e5, S = new Date(A); S.setUTCMonth(S.getUTCMonth() + 6);
    if (S.getUTCDate() !== A.getUTCDate()) S.setUTCDate(0);
    const ex = (o.excl || []).map((p) => [D(p.from), D(p.to) || E]).filter((p) => p[0]).sort((a, b) => a[0] - b[0]);
    const isEx = (t) => ex.some(([f, x]) => t >= f && t <= x);
    const base = o.tenBase === "virtual" ? V : A;
    const tenDays = Math.round((addY(base, 10) - base) / DAY);
    const age50 = B ? addY(B, 50) : null;
    const yrs = {}; let served = 0, firstLeft = 365;
    // الخدمة قبل بداية الاستحقاق بتتحسب في الـ10 سنين (من تاريخ الأساس)
    for (let t = base.getTime(); t < S.getTime() && t <= E.getTime(); t += DAY) if (!isEx(new Date(t))) served++;
    for (let t = S.getTime(); t <= E.getTime(); t += DAY) {
      const d = new Date(t), y = d.getUTCFullYear(), Y = yrs[y] || (yrs[y] = { due: 0, ex: 0, rates: {} });
      if (isEx(d)) { Y.ex++; continue; }
      served++;
      let rate;
      if (firstLeft > 0) { rate = +o.r1 || 15; firstLeft--; }
      else if (age50 && d >= age50) rate = +o.r4 || 45;
      else if (served > tenDays) rate = +o.r3 || 30;
      else rate = +o.r2 || 21;
      const diy = (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 366 : 365;
      Y.due += rate / diy; Y.rates[rate] = (Y.rates[rate] || 0) + 1;
    }
    const rows = Object.keys(yrs).sort().map((y) => {
      const Y = yrs[y], note = [];
      const rs = Object.keys(Y.rates).map(Number).sort((a, b) => a - b);
      if (rs.length) note.push(rs.map((r) => `${r} يوم/سنة (${Y.rates[r]} يوم خدمة)`).join(" ثم "));
      if (Y.ex) note.push(`مستبعد ${Y.ex} يوم`);
      return { year: +y, due: Math.round(Y.due), note: note.join(" — ") };
    });
    return { rows, start: S, age50 };
  }
  async function pageLeaveBal(params) {
    if (!can("leave_balance")) { location.hash = "#/home"; return; }
    const ro = !has("leave_balance");
    shell("#/leavebal", `<div class="card"><h2>حساب رصيد إجازات السنوات السابقة</h2>
      <p class="hint">استمارة بحث رصيد أجازات سنوات سابق (QF-06/PSA/PR-01). الحساب من تاريخ التعيين الفعلي، وأول 6 شهور مستقصاة، وأول سنة 15 يوم، وبعدها 21، وبعد 10 سنين خدمة 30، ومن سن 50 بيبقى 45. والرصيد بيتحسب لكل سنة من يناير لديسمبر بنسبة المدة.</p>
      <form id="lbF" class="filters no-print" style="grid-template-columns:2fr 1fr auto">
        <label>الموظف (الاسم أو الرقم القومي ثم اختر)<input id="lq" autocomplete="off"><select id="ls" size="6" style="display:none"></select></label>
        <label>نهاية الاستمارة<input type="date" id="lend" value="2017-06-30"></label>
        <span style="align-self:end">${can("leaves") ? `<a class="btn light" href="#/leaves">شاشة الإجازات</a>` : ""}</span></form>
      <div id="lbBox"></div></div>`);
    let tm; const qi = $("#lq"), sl = $("#ls");
    qi.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      let qb = sb.from("employees").select("id,full_name,national_id,work_entity").limit(12);
      qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
      const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((x, i) => `<option value="${i}">${esc(x.full_name)} — ${esc(x.national_id || "")} — ${esc(x.work_entity || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 250); };
    sl.onchange = () => { const e = sl._d[+sl.value]; qi.value = e.full_name; sl.style.display = "none"; location.hash = "#/leavebal?e=" + e.id; };
    const eid = params.get("e"); if (!eid) { $("#lbBox").innerHTML = `<div class="empty">اختار الموظف عشان تتحسب الاستمارة.</div>`; return; }
    const box = $("#lbBox"); box.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    const [{ data: e }, lv, sc, tm2, fm] = await Promise.all([
      sb.from("employees").select("*").eq("id", eid).single(),
      sb.from("leaves").select("*").eq("employee_id", eid).eq("archived", false).order("start_date"),
      sb.from("secondments").select("*").eq("employee_id", eid).eq("archived", false).order("start_date"),
      sb.from("terminations").select("*").eq("employee_id", eid).eq("archived", false).order("termination_date"),
      sb.from("leave_balance_forms").select("*").eq("employee_id", eid).maybeSingle().then((r) => r, () => ({ data: null, error: 1 }))]);
    if (!e) { box.innerHTML = `<div class="msg err">الموظف مش موجود.</div>`; return; }
    if (fm.error) { box.innerHTML = `<div class="msg err">الشاشة دي محتاجة تحديث قاعدة البيانات (الإصدار 30). شغّل update_all.py.</div>`; return; }
    qi.value = e.full_name;
    const saved = fm.data || {}, P = Object.assign({ tenBase: "actual", r1: 15, r2: 21, r3: 30, r4: 45, exclKinds: LB_EXCL_DEF, manual: [] }, saved.params || {});
    const term = (tm2.data || [])[0];
    if (saved.end_date) $("#lend").value = saved.end_date;
    const taken = Object.assign({}, saved.taken || {}), notes = Object.assign({}, saved.notes || {});
    const auto = [...(lv.data || []).map((r) => ({ r, k: lbKind(r, false) })), ...(sc.data || []).filter((r) => /إعار|اعار/.test(r.secondment_type || "")).map((r) => ({ r, k: lbKind(r, true) }))]
      .filter((x) => x.k && x.r.start_date);
    // الإجازات والإعارات اللي في نصوص الملف القديم بس (ومش متسجلة كسجل بنفس رقم القرار) بتدخل برضه
    const haveNo = new Set([...(lv.data || []), ...(sc.data || [])].map((r) => toEn(String(r.decision_number || "")).replace(/\D/g, "")).filter(Boolean));
    [...legacyEvents("leaves_text", (e.legacy || {}).leaves_text), ...legacyEvents("loans_text", (e.legacy || {}).loans_text)]
      .filter((x) => x.date && x.end && x.kind !== "عودة / قطع" && (!x.no || !haveNo.has(x.no)))
      .forEach((x) => { const r = { leave_type: x.desc, start_date: x.date, end_date: x.end || null, decision_number: x.no ? x.no + " — من الملف القديم" : "من الملف القديم", destination_country: x.country, direction: "" };
        const k = lbKind(r, false); if (k) auto.push({ r, k }); });
    const render = () => {
      const end = $("#lend").value, endE = term && term.termination_date && term.termination_date < end ? term.termination_date : end;
      const excl = [...auto.filter((x) => P.exclKinds.includes(x.k) && x.r.start_date <= endE).map((x) => ({ from: x.r.start_date, to: x.r.end_date || endE, label: `${x.k} (قرار ${x.r.decision_number || "-"})` })),
        ...P.manual.filter((m) => m.from)];
      const c = lbCompute({ actual: e.appointment_date, virtual: e.appointment_date_virtual, birth: e.birth_date, end: endE, tenBase: P.tenBase, r1: P.r1, r2: P.r2, r3: P.r3, r4: P.r4, excl });
      if (c.err) { box.innerHTML = `<div class="msg err">${esc(c.err)}</div>`; return; }
      const rows = c.rows.map((r) => ({ ...r, taken: +taken[r.year] || 0, left: r.due - (+taken[r.year] || 0), note2: notes[r.year] || "" }));
      const tot = rows.reduce((a, r) => (a.due += r.due, a.taken += r.taken, a.left += r.left, a), { due: 0, taken: 0, left: 0 });
      const exTxt = excl.map((x) => `${x.label || "فترة مستبعدة"}: ${dm(x.from)} ← ${dm(x.to)}`);
      box.innerHTML = `
        <table class="st kv" style="width:100%;margin:10px 0"><tbody>
          <tr><th>الاسم</th><td>${esc(e.full_name)}</td><th>تاريخ الميلاد</th><td>${dm(e.birth_date)}</td></tr>
          <tr><th>تاريخ التعيين الفعلي</th><td>${dm(e.appointment_date) || "<b style='color:#b00'>مش متسجل</b>"}</td><th>المؤهل</th><td>${esc(e.qualification || "")}</td></tr>
          <tr><th>تاريخ التعيين الافتراضي</th><td>${dm(e.appointment_date_virtual) || "-"}</td><th>الوظيفة</th><td>${esc(e.job_title || "")}</td></tr>
          <tr><th>المستوى الوظيفي</th><td>${esc(e.job_level || "")}</td><th>المجموعة الوظيفية</th><td>${esc(e.job_group || "")}</td></tr>
          <tr><th>رقم قرار إنهاء الخدمة</th><td>${esc(term ? term.decision_number || "" : "")}</td><th>تاريخه</th><td>${term ? dm(term.decision_date || term.termination_date) : ""}</td></tr>
          <tr><th>سبب إنهاء الخدمة</th><td colspan="3">${esc(term ? term.termination_type || "" : "")}</td></tr>
          <tr><th>أجازات مؤثرة على الرصيد</th><td colspan="3">${exTxt.length ? exTxt.map(esc).join("<br>") : "لا يوجد"}</td></tr></tbody></table>
        <details class="no-print" style="margin:8px 0"><summary><b>إعدادات الحساب والفترات المستبعدة</b></summary>
          <div class="filters" style="grid-template-columns:repeat(5,1fr);margin-top:8px">
            <label>أول سنة<input type="number" id="r1" value="${P.r1}"></label><label>حتى 10 سنين<input type="number" id="r2" value="${P.r2}"></label>
            <label>بعد 10 سنين<input type="number" id="r3" value="${P.r3}"></label><label>من سن 50<input type="number" id="r4" value="${P.r4}"></label>
            <label>الـ10 سنين بتتحسب من<select id="tb"><option value="actual" ${P.tenBase === "actual" ? "selected" : ""}>التعيين الفعلي</option><option value="virtual" ${P.tenBase === "virtual" ? "selected" : ""}>التعيين الافتراضي</option></select></label></div>
          <p><b>أنواع الإجازات اللي بتتستبعد من المدة:</b> ${LB_EXCL_ALL.map((k) => `<label style="display:inline-block;margin-left:12px"><input type="checkbox" class="xk" value="${k}" ${P.exclKinds.includes(k) ? "checked" : ""}> ${k}</label>`).join("")}</p>
          <p><b>فترات مستبعدة يدوي</b> (لو مش متسجلة في شاشة الإجازات):</p>
          <div id="mn">${P.manual.map((m, i) => `<div style="margin:4px 0">من <input type="date" class="mf" data-i="${i}" value="${esc(m.from || "")}"> إلى <input type="date" class="mt" data-i="${i}" value="${esc(m.to || "")}"> السبب <input class="ml" data-i="${i}" value="${esc(m.label || "")}"> <button type="button" class="btn light" data-mx="${i}">حذف</button></div>`).join("")}</div>
          <button type="button" class="btn light" id="mAdd">+ فترة</button></details>
        <div class="table-wrap"><table><thead><tr><th>السنة</th><th>المستحق</th><th>حصل على</th><th>المتبقي</th><th>ملاحظات</th></tr></thead><tbody>
          <tr><td>بداية التعيين<br>${dm(e.appointment_date)}</td><td></td><td></td><td></td><td>السنة الأولى من تاريخ التعيين الفعلي وليس الافتراضي بعد مضي ستة أشهر من تاريخ التعيين (${dm(c.start)})</td></tr>
          ${rows.map((r) => `<tr><td>${r.year}</td><td>${r.due}</td><td><input type="number" min="0" class="tk" data-y="${r.year}" value="${taken[r.year] ?? ""}" style="width:70px" ${ro ? "disabled" : ""}></td>
            <td><b>${r.left}</b></td><td>${esc(r.note)}<br><input class="nt" data-y="${r.year}" value="${esc(r.note2)}" placeholder="ملاحظة" style="width:95%" ${ro ? "disabled" : ""}></td></tr>`).join("")}
          <tr style="background:#eef2f7"><td><b>${dm(endE)}</b></td><td><b>${tot.due}</b></td><td><b>${tot.taken}</b></td><td><b>${tot.left}</b></td><td><b>إجمالي عدد الأيام المتبقية (${tot.left} يوم)</b></td></tr></tbody></table></div>
        <p class="no-print">${ro ? "" : `<button class="btn" id="lbS">حفظ الاستمارة</button> `}<button class="btn light" id="lbP">طباعة / PDF / Word</button>
          ${saved.updated_at ? `<span class="hint"> — آخر حفظ: ${new Date(saved.updated_at).toLocaleString("ar-EG")}</span>` : ""}</p>`;
      // التعديلات
      const rer = () => render();
      ["r1", "r2", "r3", "r4"].forEach((k) => $("#" + k).onchange = (ev) => { P[k] = +ev.target.value; rer(); });
      $("#tb").onchange = (ev) => { P.tenBase = ev.target.value; rer(); };
      box.querySelectorAll(".xk").forEach((x) => x.onchange = () => { P.exclKinds = [...box.querySelectorAll(".xk:checked")].map((y) => y.value); rer(); });
      box.querySelectorAll(".mf,.mt,.ml").forEach((x) => x.onchange = () => { const m = P.manual[+x.dataset.i]; m[x.classList.contains("mf") ? "from" : x.classList.contains("mt") ? "to" : "label"] = x.value; rer(); });
      box.querySelectorAll("[data-mx]").forEach((b) => b.onclick = () => { P.manual.splice(+b.dataset.mx, 1); rer(); });
      $("#mAdd").onclick = () => { P.manual.push({ from: "", to: "", label: "" }); rer(); box.querySelector("details").open = true; };
      box.querySelector("details").open = !!P._open; box.querySelector("details").ontoggle = (ev) => { P._open = ev.target.open; };
      box.querySelectorAll(".tk").forEach((x) => x.onchange = () => { taken[x.dataset.y] = x.value === "" ? undefined : +x.value; rer(); });
      box.querySelectorAll(".nt").forEach((x) => x.onchange = () => { notes[x.dataset.y] = x.value; });
      $("#lend").onchange = rer;
      if ($("#lbS")) $("#lbS").onclick = async () => {
        const p2 = Object.assign({}, P); delete p2._open;
        const rec = { employee_id: e.id, end_date: $("#lend").value, params: p2, taken, notes, total_due: tot.due, total_taken: tot.taken, total_left: tot.left };
        const { data, error } = await sb.from("leave_balance_forms").upsert(rec, { onConflict: "employee_id" }).select().single();
        if (error) return alertBox(error.message);
        saved.updated_at = (data && data.updated_at) || new Date().toISOString(); alertBox("اتحفظت الاستمارة ✓");
      };
      $("#lbP").onclick = () => {
        const w = openDoc("استمارة بحث رصيد"); if (!w) return;
        const kv = (a, b, c, d) => `<tr><td class="l">${a}</td><td>${b || ""}</td>${c ? `<td class="l">${c}</td><td>${d || ""}</td>` : `<td colspan="2"></td>`}</tr>`;
        fillDoc(w, "استمارة بحث رصيد أجازات سنوات سابق", [`<div class="pg lbf">
          <table class="lh"><tr><td style="width:30%"><img src="${LOGO()}" style="height:18mm"><br><b>الإدارة العامة لعمليات الموارد البشرية<br>${esc(e.cadre || "كادر عام")} / الإجازات</b></td>
          <td class="c"><b style="font-size:15pt">استمارة بحث رصيد<br>أجازات سنوات سابق</b><br><b>QF-06/PSA/PR-01</b></td><td style="width:20%"></td></tr></table>
          <table class="d">${kv("الاسم", esc(e.full_name), "تاريخ الميلاد", dm(e.birth_date))}${kv("تاريخ التعيين", dm(e.appointment_date), "المؤهل", esc(e.qualification || ""))}
            <tr><td class="l">الوظيفة</td><td colspan="3">${esc(e.job_title || "")}</td></tr>${kv("المستوى الوظيفي", esc(e.job_level || ""), "المجموعة الوظيفية", esc(e.job_group || ""))}
            ${kv("رقم قرار إنهاء الخدمة", esc(term ? term.decision_number || "" : ""), "تاريخه", term ? dm(term.decision_date || term.termination_date) : "")}
            <tr><td class="l">سبب إنهاء الخدمة</td><td colspan="3">${esc(term ? term.termination_type || "" : "")}</td></tr>
            <tr><td class="l">أجازات مؤثرة ع الرصيد</td><td colspan="3" style="font-size:11pt">${exTxt.length ? exTxt.map(esc).join("<br>") : "لا يوجد"}</td></tr></table>
          <p class="c" style="margin:4px 0"><b><u>بيان حساب المستحق من الاجازات</u></b></p>
          <table class="d r"><tr><th>السنة</th><th>المستحق</th><th>حصل علي</th><th>المتبقي</th><th>ملاحظات</th></tr>
            <tr><td>بداية التعيين</td><td></td><td></td><td></td><td style="font-size:10.5pt"><b>السنة الاولي من تاريخ التعيين الفعلي وليس الافتراضي بعد مضي ستة أشهر من تاريخ التعيين</b></td></tr>
            ${rows.map((r) => `<tr><td>${r.year}</td><td>${r.due}</td><td>${r.taken || ""}</td><td>${r.left}</td><td style="font-size:10pt">${esc(r.note2 || "")}</td></tr>`).join("")}
            <tr><td><b>${dm(endE)}</b></td><td><b>${tot.due}</b></td><td><b>${tot.taken}</b></td><td><b>${tot.left}</b></td><td><b>( إجمالي عدد الأيام المتبقية ${tot.left} يوم )</b></td></tr></table>
          <table class="sg"><tr><td>الموظف المختص...</td><td>رئيس القسم ،،،</td><td>مدير الادارة ...</td><td>المدير العام ،،،</td></tr></table>
          <p style="font-size:9pt;margin-top:8px">رقم الإصدار / التعديل ( 03 / ) — تاريخ الإصدار 30/7/2018</p></div>`], { fit: true });
      };
    };
    render();
  }
  async function wagesInc(box, params, ro) {
    box.innerHTML = `<div class="empty">جاري التحميل…</div>`;
    let rows;
    try { rows = await fetchAll("incentives", "*, employees(id,full_name,national_id,work_entity,funding)", (q) => q.eq("archived", false)); }
    catch (err) { box.innerHTML = `<div class="msg err">شاشة الحوافز محتاجة تحديث قاعدة البيانات (الإصدار 28). شغّل update_all.py.</div>`; return; }
    const fk = params.get("k") || "", ft = params.get("to") || "", fq = params.get("q") || "", fe = params.get("e") || "";
    let L = rows.filter((r) => (!fk || r.kind === fk) && (!ft || r.adds_to === ft) && (!fe || String(r.employee_id) === fe)
      && (!fq || norm((r.employees || {}).full_name || "").includes(norm(fq)) || String((r.employees || {}).national_id || "").includes(fq) || String(r.decision_number || "") === fq));
    L.sort((a, b) => String(b.effective_date || "").localeCompare(String(a.effective_date || "")));
    const cols = ["الاسم", "الرقم القومي", "جهة العمل", "النوع", "بيتضاف على", "طريقة الحساب", "المؤهل", "رقم القرار", "تاريخ القرار", "اعتبارًا من"];
    const line = (r) => { const e = r.employees || {}, med = e.funding === "معين على الكادر الطبي";
      return [e.full_name || "", e.national_id || "", e.work_entity || "", r.kind, incToLabel(r.adds_to, med), incCalcTxt(r), r.qualification || "", r.decision_number || "", dm(r.decision_date), dm(r.effective_date)]; };
    box.innerHTML = `<div class="stats">${[["الإجمالي", rows.length], ...INC_KINDS.map((k) => [k, rows.filter((r) => r.kind === k).length]), ...INC_TO.map((t) => ["على " + t, rows.filter((r) => r.adds_to === t).length])]
        .map(([l, v]) => `<div class="stat"><b>${v.toLocaleString("ar-EG")}</b><span>${esc(l)}</span></div>`).join("")}</div>
      <form id="incF" class="filters no-print" style="grid-template-columns:repeat(4,1fr)">
        <label>بحث (الاسم / الرقم القومي / رقم القرار)<input name="q" value="${esc(fq)}"></label>
        <label>النوع<select name="k"><option value="">الكل</option>${INC_KINDS.map((k) => `<option ${k === fk ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <label>بيتضاف على<select name="to"><option value="">الكل</option>${INC_TO.map((k) => `<option ${k === ft ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <span style="align-self:end"><button class="btn">عرض</button> <button type="button" class="btn light" id="incX">Excel</button> <button type="button" class="btn light" id="incP">PDF/Word</button>
        ${ro ? "" : `<button type="button" class="btn" id="incAdd">+ إضافة</button>`}</span></form>
      <div id="incForm"></div>
      <div class="table-wrap"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}${ro ? "" : "<th></th>"}</tr></thead><tbody>
      ${L.length ? L.map((r) => `<tr>${line(r).map((v, j) => `<td>${j === 0 ? `<a href="#/wages?t=ledger&e=${r.employee_id}">${esc(v)}</a>` : esc(v)}</td>`).join("")}${ro ? "" : `<td class="no-print"><button class="btn light" data-ie="${r.id}">تعديل</button> <button class="btn light" data-ia="${r.id}">أرشفة</button></td>`}</tr>`).join("")
        : `<tr><td colspan="${cols.length + 1}"><div class="empty">مفيش حوافز متسجلة${fk || ft || fq ? " بالفلتر ده" : ""}.</div></td></tr>`}</tbody></table></div>
      <p class="hint">«حافز التميز العلمي» افتراضيًا بيتضاف على الأجر المكمل، و«العلاوة التشجيعية للمؤهل الأعلى» على الأجر الوظيفي (للكادر الطبي: الأساسي والمتغير). تقدر تغيّرها لكل قرار.</p>`;
    $("#incF").onsubmit = (ev) => { ev.preventDefault(); const f = ev.target, u = new URLSearchParams({ t: "inc" }); ["q", "k", "to"].forEach((n) => { if (f[n].value) u.set(n, f[n].value); }); location.hash = "#/wages?" + u; };
    $("#incX").onclick = () => downloadCsv("الحوافز والعلاوات التشجيعية", cols, L.map(line));
    $("#incP").onclick = () => { const w = openDoc("كشف"); fillDoc(w, "كشف الحوافز والعلاوات التشجيعية", [reportPage({ key: "admin", title: "كشف الحوافز والعلاوات التشجيعية", sub: `حتى ${dm(today())}`, cols, rows: L.map(line) })]); };
    if (ro) return;
    const form = (r) => {
      const v = (k, d = "") => r && r[k] != null ? r[k] : d, kind = v("kind", "حافز تميز علمي");
      $("#incForm").innerHTML = `<form id="incE" class="card" style="padding:14px;margin:10px 0;background:#f6f8fb"><h3 style="margin-top:0">${r ? "تعديل" : "إضافة"} حافز / علاوة</h3>
        <div class="filters" style="grid-template-columns:repeat(4,1fr)">
        <label style="grid-column:span 2">الموظف (الاسم أو الرقم القومي ثم اختر)<input id="iq" autocomplete="off" value="${r ? esc((r.employees || {}).full_name || "") : ""}"><select id="is" size="5" style="display:none"></select></label>
        <label>النوع<select name="kind">${INC_KINDS.map((k) => `<option ${k === kind ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <label>بيتضاف على<select name="adds_to">${INC_TO.map((k) => `<option ${k === v("adds_to", incDefaultTo(kind)) ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <label>طريقة الحساب<select name="calc_mode">${INC_MODES.map((k) => `<option ${k === v("calc_mode", "مبلغ شهري") ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <label><span id="iaL">المبلغ الشهري</span><input type="number" step="0.01" name="amount" value="${esc(v("amount"))}"></label>
        <label>النسبة %<input type="number" step="0.01" name="percent" value="${esc(v("percent"))}"></label>
        <label>المؤهل الأعلى<input name="qualification" value="${esc(v("qualification"))}"></label>
        <label>رقم القرار<input name="decision_number" value="${esc(v("decision_number"))}"></label>
        <label>تاريخ القرار<input type="date" name="decision_date" value="${esc(v("decision_date"))}"></label>
        <label>اعتبارًا من<input type="date" name="effective_date" value="${esc(v("effective_date"))}"></label>
        <label>ينتهي في (اختياري)<input type="date" name="end_date" value="${esc(v("end_date"))}"></label>
        <label>السلطة المختصة<input name="authority" value="${esc(v("authority", "أمين الجامعة"))}"></label>
        <label style="grid-column:span 3">ملاحظات<input name="notes" value="${esc(v("notes"))}"></label></div>
        <button class="btn">حفظ</button> <button type="button" class="btn light" id="iCancel">إلغاء</button></form>`;
      const f = $("#incE"); let emp = r ? { id: r.employee_id } : null;
      const lab = () => { $("#iaL").textContent = f.calc_mode.value === "مبلغ شهري" ? "المبلغ الشهري" : "الحد الأدنى (اختياري)"; f.percent.disabled = f.calc_mode.value === "مبلغ شهري"; };
      f.calc_mode.onchange = lab; lab();
      f.kind.onchange = () => { f.adds_to.value = incDefaultTo(f.kind.value); };
      $("#iCancel").onclick = () => { $("#incForm").innerHTML = ""; };
      let tm; const qi = $("#iq"), sl = $("#is");
      qi.oninput = () => { emp = null; clearTimeout(tm); tm = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
        let qb = sb.from("employees").select("id,full_name,national_id,work_entity").eq("archived", false).limit(12);
        qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
        const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((x, i) => `<option value="${i}">${esc(x.full_name)} — ${esc(x.national_id || "")} — ${esc(x.work_entity || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 250); };
      sl.onchange = () => { emp = sl._d[+sl.value]; qi.value = emp.full_name; sl.style.display = "none"; };
      f.onsubmit = async (ev) => {
        ev.preventDefault(); if (!emp) return alertBox("اختر الموظف من القائمة الأول.");
        const rec = { employee_id: emp.id };
        ["kind", "adds_to", "calc_mode", "amount", "percent", "qualification", "decision_number", "decision_date", "effective_date", "end_date", "authority", "notes"].forEach((k) => {
          const x = f[k].disabled ? "" : String(f[k].value).trim(); rec[k] = x === "" ? null : (["amount", "percent"].includes(k) ? +x : x); });
        if (rec.calc_mode === "مبلغ شهري" && rec.amount == null) return alertBox("اكتب المبلغ الشهري.");
        if (rec.calc_mode !== "مبلغ شهري" && rec.percent == null) return alertBox("اكتب النسبة.");
        const q = r ? sb.from("incentives").update(rec).eq("id", r.id) : sb.from("incentives").insert(rec);
        const { error } = await q; if (error) return alertBox(error.message); route();
      };
    };
    $("#incAdd").onclick = () => form(null);
    box.querySelectorAll("[data-ie]").forEach((b) => b.onclick = () => { form(rows.find((x) => String(x.id) === b.dataset.ie)); window.scrollTo(0, 0); });
    box.querySelectorAll("[data-ia]").forEach((b) => b.onclick = async () => { if (!confirm("أرشفة الحافز ده؟")) return; const { error } = await sb.from("incentives").update({ archived: true }).eq("id", b.dataset.ia); if (error) return alertBox(error.message); route(); });
  }
  // ---------------------------------------------------------------- فحص العلاوات التشجيعية (المادة 38) — عرض بس، مفيش أي تعديل تلقائي
  async function wagesIncCheck(box) {
    box.innerHTML = `<div class="empty">جاري فحص كل الصحف…</div>`;
    let ents, emps;
    try {
      [ents, emps] = await Promise.all([fetchAll("salary_entries", "id,employee_id,eff_date,kind,mode,value,note", (q) => q.ilike("kind", "%تشجيع%")),
        fetchAll("employees", "id,full_name,national_id,work_entity,service_status", (q) => q.eq("archived", false))]);
    } catch (err) { box.innerHTML = `<div class="msg err">${esc(err.message || err)}</div>`; return; }
    const eMap = new Map(emps.map((x) => [x.id, x])), byE = new Map();
    ents.filter((x) => isIncKind(x.kind) && x.eff_date && eMap.has(x.employee_id)).forEach((x) => { if (!byE.has(x.employee_id)) byE.set(x.employee_id, []); byE.get(x.employee_id).push(x); });
    const bad = [], perYear = {};
    byE.forEach((L, eid) => {
      L.sort(incSort);
      L.forEach((x) => { const y = x.eff_date.slice(0, 4); perYear[y] = (perYear[y] || 0) + 1; });
      for (let i = 1; i < L.length; i++) { const p = L[i - 1], c = L[i];
        if (addY(D(p.eff_date), 3) > D(c.eff_date)) bad.push({ e: eMap.get(eid), p, c, gap: gapTxt(p.eff_date, c.eff_date) }); }
    });
    bad.sort((a, b) => (a.e.full_name || "").localeCompare(b.e.full_name || "", "ar"));
    const val = (x) => /%$/.test(x.mode || "") ? x.mode : x.mode === "نسبة" ? `${+x.value}%` : money(x.value);
    const heads = ["الاسم", "الرقم القومي", "جهة العمل", "العلاوة السابقة", "العلاوة دي", "الفرق بينهم", "قيمة العلاوة دي", "ملاحظات"];
    const line = (b) => [b.e.full_name, b.e.national_id, b.e.work_entity, dm(b.p.eff_date), dm(b.c.eff_date), b.gap, val(b.c), b.c.note || ""];
    const years = Object.keys(perYear).sort().reverse().slice(0, 12);
    box.innerHTML = `<p class="hint">القاعدة (المادة 38 من قانون الخدمة المدنية): العلاوة التشجيعية مش بتتمنح للموظف أكتر من مرة كل 3 سنين. الكشف ده بيعرض الحالات بس، ومش بيحذف ولا بيعدّل أي حاجة لوحده: افتح صحيفة الموظف وعدّل أو احذف بنفسك.
      علاوة المؤهل الأعلى (للكادر الطبي) مش داخلة في الحساب. العلاوات اللي قبل قانون 81 داخلة.</p>
      <div class="kpis"><div class="kpi" style="background:#1f4e79"><b>${ents.filter((x) => isIncKind(x.kind)).length.toLocaleString("ar-EG")}</b><span>علاوة تشجيعية مسجلة في الصحف</span></div>
        <div class="kpi" style="background:${bad.length ? "#b42318" : "#067647"}"><b>${bad.length.toLocaleString("ar-EG")}</b><span>علاوة جت قبل 3 سنين من اللي قبلها</span></div>
        <div class="kpi" style="background:#b54708"><b>${new Set(bad.map((b) => b.e.id)).size.toLocaleString("ar-EG")}</b><span>موظف عنده الحالة دي</span></div></div>
      ${bad.length ? `<div class="no-print" style="margin:8px 0"><button class="btn light" id="icP">PDF / Word</button> <button class="btn light" id="icX">Excel</button></div>
      <div class="table-wrap" style="max-height:600px;overflow:auto"><table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>
        ${bad.map((b) => `<tr><td><a href="#/employee/${b.e.id}">${esc(b.e.full_name)}</a>${b.e.service_status !== "بالخدمة" ? ` <span class="badge">${esc(b.e.service_status || "")}</span>` : ""}</td><td class="num">${esc(b.e.national_id || "")}</td><td>${esc(b.e.work_entity || "")}</td>
          <td>${dm(b.p.eff_date)}</td><td style="color:#b42318;font-weight:700">${dm(b.c.eff_date)}</td><td>${esc(b.gap)}</td><td>${esc(val(b.c))}</td><td>${esc(b.c.note || "")}</td>
          <td class="no-print"><a class="btn light" href="#/wages?t=ledger&e=${b.e.id}">افتح الصحيفة</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="msg ok">مفيش ولا علاوة تشجيعية متسجلة قبل 3 سنين من اللي قبلها. ✓</div>`}
      ${years.length ? `<h3 style="margin-top:14px">عدد العلاوات التشجيعية المسجلة في كل سنة</h3><p class="hint">للمتابعة مع حد الـ10% في المادة 38.</p>
        <div class="table-wrap" style="max-width:420px"><table><thead><tr><th>السنة</th><th>العدد</th></tr></thead><tbody>${years.map((y) => `<tr><td>${y}</td><td>${perYear[y].toLocaleString("ar-EG")}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
    const px = $("#icX"); if (px) px.onclick = () => downloadCsv("علاوات تشجيعية قبل مرور 3 سنين", heads, bad.map(line));
    const pp = $("#icP"); if (pp) pp.onclick = () => { const w = openDoc("كشف"); fillDoc(w, "علاوات تشجيعية قبل مرور 3 سنين", [reportPage({ key: "admin", title: "علاوات تشجيعية متسجلة قبل مرور 3 سنين على السابقة (المادة 38)", sub: `حتى ${dm(today())}`, cols: heads, rows: bad.map(line) })], { landscape: true }); };
  }

  async function wagesFunding(box) {
    box.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    const emps = await fetchAll("employees", "id,full_name,national_id,work_entity,job_title,funding", (q) => q.eq("archived", false).eq("service_status", "بالخدمة"));
    const miss = emps.filter((e) => !e.funding);
    box.innerHTML = `<div class="stats">${[...FUNDS.map((f) => [f, emps.filter((e) => e.funding === f).length]), ["غير محدد", miss.length]].map(([l, v]) => `<div class="stat"><b>${v.toLocaleString("ar-EG")}</b><span>${l}</span></div>`).join("")}</div>
      <div class="no-print" style="margin:8px 0">${FUNDS.map((f, i) => `<button class="btn light" data-fx="${i}">كشف ${f}</button>`).join(" ")} <button class="btn light" data-fx="m">كشف غير المحدد</button></div>
      ${bars("نوع التعيين حسب جهة العمل (أكبر 15 جهة)", countBy(emps, (e) => e.work_entity), 15)}`;
    box.querySelectorAll("[data-fx]").forEach((b) => b.onclick = () => {
      const f = b.dataset.fx === "m" ? null : FUNDS[+b.dataset.fx], L = emps.filter((e) => (f ? e.funding === f : !e.funding)), w = openDoc("كشف");
      fillDoc(w, "كشف " + (f || "غير محدد نوع التعيين"), [reportPage({ key: "admin", title: "كشف العاملين: " + (f || "غير محدد نوع التعيين"), sub: `حتى ${dm(today())}`, cols: ["الاسم", "الرقم القومي", "الوظيفة", "جهة العمل"], rows: L.map((e) => [e.full_name, e.national_id, e.job_title, e.work_entity]) })], { landscape: true });
    });
  }
  function wagesRaise(box) {
    const y = new Date().getFullYear();
    box.innerHTML = `<p class="hint">بيحسب العلاوة الدورية لكل العاملين بالخدمة (ماعدا الكادر الطبي لأن أجرهم أساسي ومتغير). الأجر الجديد = آخر أجر وظيفي + النسبة، وبحد أدنى للعلاوة. اعمل <b>معاينة</b> الأول، وبعدين <b>تطبيق</b> مرة واحدة.</p>
      <form id="rf2" class="filters" style="grid-template-columns:repeat(4,1fr) auto"><label>تاريخ الاستحقاق<input type="date" name="d" value="${y}-07-01"></label><label>النسبة %<input type="number" step="0.1" name="pct" value="7"></label>
        <label>الحد الأدنى للعلاوة (جنيه)<input type="number" step="0.01" name="min" value="0"></label><label>ملاحظة<input name="note" value="العلاوة الدورية ${y}"></label><button class="btn">معاينة</button></form><div id="rp"></div>`;
    $("#rf2").onsubmit = async (e) => {
      e.preventDefault(); const f = e.target, d = f.d.value, pct = +f.pct.value / 100, mn = +f.min.value || 0; $("#rp").innerHTML = `<div class="empty">جاري الحساب على كل العاملين…</div>`;
      const emps = await fetchAll("employees", "id,full_name,national_id,funding,job_level,wage_source", (q) => q.eq("archived", false).eq("service_status", "بالخدمة").lte("appointment_date", d));
      const ents = await fetchAll("salary_entries", "id,employee_id,eff_date,mode,value,min_amount,supplement,kind", (q) => q.lte("eff_date", d));
      const pws = new Map(((await sb.from("payroll_wages").select("employee_id,wage,as_of").lte("as_of", d).limit(20000).then((r) => r, () => ({ data: [] }))).data || []).map((p) => [p.employee_id, p]));
      const byE = new Map(), last = new Map(), done = new Set();
      ents.forEach((x) => { if (!byE.has(x.employee_id)) byE.set(x.employee_id, []); byE.get(x.employee_id).push(x); if (x.eff_date === d && x.kind === "دورية") done.add(x.employee_id); });
      const srcE = new Map(emps.map((em) => [em.id, em]));
      new Set([...byE.keys(), ...pws.keys()]).forEach((k) => { const L = (byE.get(k) || []).sort((a, b) => a.eff_date < b.eff_date ? -1 : a.eff_date > b.eff_date ? 1 : a.id - b.id), em = srcE.get(k);
        const c = salCompute(entsBySource(L, pws.get(k), em ? srcOf(em, L, pws.get(k)) : "system"), d).cur; if (c) last.set(k, { value: c.nw, supplement: c.supp }); });
      const plan = [], skip = { med: 0, nodata: 0, done: 0 };
      emps.forEach((em) => {
        if (em.funding === "معين على الكادر الطبي") return skip.med++;
        if (/^متعاقد/.test(em.funding || "")) return skip.ctr = (skip.ctr || 0) + 1;
        if (done.has(em.id)) return skip.done++;
        const l = last.get(em.id); if (!l) return skip.nodata++;
        const inc = Math.max(+l.value * pct, mn), nv = Math.round((+l.value + inc) * 100) / 100;
        plan.push({ em, old: +l.value, inc: Math.round(inc * 100) / 100, nv, supp: l.supplement });
      });
      $("#rp").innerHTML = `<div class="msg">هيتسجل علاوة لـ <b>${plan.length}</b> موظف. مستبعد: كادر طبي ${skip.med}، متعاقدين ${skip.ctr || 0}، مالهمش حركات مرتب ${skip.nodata}، اتسجلت لهم العلاوة دي قبل كده ${skip.done}.</div>
        <div class="no-print" style="margin:8px 0">${plan.length ? `<button class="btn gold" id="rpA">تطبيق على الكل</button> ` : ""}<button class="btn light" id="rpC">Excel للمعاينة</button></div>
        <div class="table-wrap" style="max-height:420px;overflow:auto"><table><thead><tr><th>الاسم</th><th>الأجر الحالي</th><th>العلاوة</th><th>الأجر بعد العلاوة</th></tr></thead><tbody>
        ${plan.slice(0, 300).map((p) => `<tr><td>${esc(p.em.full_name)}</td><td>${money(p.old)}</td><td>${money(p.inc)}</td><td><b>${money(p.nv)}</b></td></tr>`).join("")}</tbody></table></div>${plan.length > 300 ? `<p class="hint">ظاهر أول 300، وملف Excel فيه الكل.</p>` : ""}`;
      $("#rpC").onclick = () => downloadCsv("معاينة العلاوة الدورية", ["الاسم", "الرقم القومي", "الأجر الحالي", "العلاوة", "الأجر بعد العلاوة"], plan.map((p) => [p.em.full_name, p.em.national_id, p.old, p.inc, p.nv]));
      const ap = $("#rpA"); if (ap) ap.onclick = async () => {
        if (!confirm(`تسجيل العلاوة الدورية لـ ${plan.length} موظف بتاريخ ${dm(d)}؟`)) return;
        const batch = "raise-" + Date.now();
        for (let i = 0; i < plan.length; i += 500) {
          const { error } = await sb.from("salary_entries").insert(plan.slice(i, i + 500).map((p) => ({ employee_id: p.em.id, eff_date: d, kind: "دورية", mode: "نسبة", value: +f.pct.value, min_amount: mn || null, level_label: p.em.job_level, supplement: p.supp, note: f.note.value, batch })));
          if (error) return alertBox(`توقف عند ${i}: ${error.message}`);
          ap.textContent = `جاري التطبيق… ${Math.min(i + 500, plan.length)}`;
        }
        alertBox(`تم تسجيل العلاوة لـ ${plan.length} موظف ✓`); route();
      };
    };
  }

  // ================================================================ استمارة 5: الوظائف الممولة والمشغولة والخالية
  const BORD = { "اول": 1, "الاول": 1, "اولي": 1, "ثان": 2, "ثاني": 2, "الثاني": 2, "ثانيه": 2, "ثالث": 3, "الثالث": 3, "ثالثه": 3, "رابع": 4, "الرابع": 4, "رابعه": 4, "خامس": 5, "الخامس": 5, "خامسه": 5, "سادس": 6, "السادس": 6, "سادسه": 6 };
  const bnk = (s) => norm(s).replace(/[ؤ]/g, "و").replace(/[ئ]/g, "ي").replace(/[()\-/،.:_]/g, " ").replace(/\s+/g, " ").trim();
  const blk = (s) => { let n = null, l = null; bnk(s).split(" ").forEach((w) => { if (BORD[w]) n = BORD[w]; else if (["ا", "ب", "ج"].includes(w)) l = w; }); return n && l ? `${n}|${l}` : ""; };
  const btk = (s) => bnk(s).split(" ").filter((w) => !BORD[w] && !["ا", "ب", "ج"].includes(w)).join(" ");
  const LVLN = { "1|ا": "الأول (أ)", "1|ب": "الأول (ب)", "2|ا": "الثاني (أ)", "2|ب": "الثاني (ب)", "3|ا": "الثالث (أ)", "3|ب": "الثالث (ب)", "3|ج": "الثالث (ج)", "4|ا": "الرابع (أ)", "4|ب": "الرابع (ب)", "5|ا": "الخامس (أ)", "5|ب": "الخامس (ب)", "6|ا": "السادس (أ)", "6|ب": "السادس (ب)" };
  async function pageBudget(params) {
    if (!hrView()) { location.hash = "#/home"; return; }
    document.title = "استمارة 5 — نظام عمليات الموارد البشرية";
    const asOf = params.get("d") || `${new Date().getMonth() >= 6 ? new Date().getFullYear() : new Date().getFullYear()}-06-30`, tab = params.get("t") || "rep";
    shell("#/budget", `<div class="card"><h2>استمارة 5: الوظائف الممولة والمشغولة والخالية</h2>
      <form id="bf" class="filters no-print" style="grid-template-columns:1fr auto"><label>تاريخ الحساب<input type="date" name="d" value="${asOf}"></label><button class="btn">احسب</button></form>
      <div class="tabs no-print">${[["rep", "الوظائف التكرارية"], ["lead", "القيادي والإشرافي"], ["lvl", "إجمالي الممول والشاغر بالمستوى"], ["un", "عاملين مش لاقيين صف في الاستمارة"]].map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/budget?t=${t}&d=${asOf}">${l}</a>`).join("")}</div>
      <div id="bBox"><div class="empty">جاري الحساب من بيانات العاملين…</div></div></div>`);
    $("#bf").onsubmit = (e) => { e.preventDefault(); location.hash = `#/budget?t=${tab}&d=${e.target.d.value}`; };
    let rows, pool, calc, activeN, ce, unmatched = [];
    try {
      [rows, pool, { data: calc, error: ce }, { data: activeN }] = await Promise.all([fetchAll("budget_rows", "*"), fetchAll("budget_pool", "*").catch(() => []),
        sb.rpc("budget_calc", { as_of: asOf }), sb.rpc("budget_active_count", { as_of: asOf })]);
      if (ce) throw ce;
      if (tab === "un") { const r = await sb.rpc("budget_unmatched", { as_of: asOf }); if (r.error) throw r.error; unmatched = r.data || []; }
    } catch (err) { $("#bBox").innerHTML = `<div class="msg err">تعذّر الحساب: ${esc(err.message || err)}. اتأكد إن ملف التحديثات 99_all_updates.sql اتشغل.</div>`; return; }
    const occ = new Map((calc || []).map((c) => [c.row_id, c.occupied])), active = { length: activeN || 0 };
    const box = $("#bBox"), heads = ["المجموعة الوظيفية", "المجموعة النوعية", "المسمى الوظيفي", "المستوى", "الممول", "المشغول", "الخالي"];
    const line = (r) => { const o = occ.get(r.id) || 0; return [r.grp, r.sub, r.title, r.level, r.funded, o, r.funded - o]; };
    const show = (title, data, cols = heads) => {
      box.innerHTML = `<div class="no-print" style="margin-bottom:8px"><button class="btn light" id="bx1">PDF / Word</button> <button class="btn light" id="bx2">Excel</button> <span class="hint">محسوبة في ${dm(asOf)} — ${active.length.toLocaleString("ar-EG")} موظف قائم بالعمل.</span></div>
        <div class="table-wrap" style="max-height:600px;overflow:auto"><table><thead><tr>${cols.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${data.map((r) => `<tr>${r.map((c, i) => `<td${i >= cols.length - 3 && typeof c === "number" ? ` style="text-align:center${i === cols.length - 1 && c < 0 ? ";color:#b42318;font-weight:bold" : ""}"` : ""}>${esc(c ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      $("#bx2").onclick = () => downloadCsv(title, cols, data);
      $("#bx1").onclick = () => { const w = openDoc(title); fillDoc(w, title, [reportPage({ key: "admin", title, sub: `محسوبة في ${dm(asOf)}`, cols, rows: data })], { landscape: true }); };
    };
    if (tab === "lead") return show("استمارة 5 — القيادي والإشرافي والاستشاري", rows.filter((r) => r.sheet === "lead").map(line));
    if (tab === "un") return show("عاملون غير مطابقين لصفوف الاستمارة", unmatched.map((e) => [e.full_name, e.national_id, e.job_title, e.job_level, e.job_group, e.work_entity]), ["الاسم", "الرقم القومي", "المسمى", "المستوى", "المجموعة", "جهة العمل"]);
    if (tab === "lvl") {
      const by = {}; rows.filter((r) => r.sheet === "rep").forEach((r) => { const k = r.lkey || "أخرى"; by[k] = by[k] || { f: 0, o: 0 }; by[k].f += r.funded; by[k].o += occ.get(r.id) || 0; });
      const pm = new Map(pool.map((p) => [p.lkey, p.base]));
      return show("إجمالي الممول والشاغر بالمستوى", Object.keys(LVLN).filter((k) => by[k] || pm.has(k)).map((k) => [LVLN[k], (by[k] || {}).f || 0, (by[k] || {}).o || 0, ((by[k] || {}).f || 0) - ((by[k] || {}).o || 0), pm.get(k) ?? ""]),
        ["المستوى", "الممول", "المشغول", "الخالي", "رصيد الخالي الأصلي بالاستمارة"]);
    }
    const data = rows.filter((r) => r.sheet === "rep").sort((a, b) => a.row_no - b.row_no).map(line);
    const tot = data.reduce((s, r) => [s[0] + r[4], s[1] + r[5], s[2] + r[6]], [0, 0, 0]);
    show("استمارة 5 — الوظائف التكرارية", [...data, ["الإجمالي", "", "", "", tot[0], tot[1], tot[2]]]);
  }


  // ================================================================ الرسائل الداخلية
  const MSG_DEPTS = () => Object.entries(ROLE_LABEL).filter(([k]) => k !== "viewer");
  let msgCache = { t: 0, n: 0 };
  async function msgBadge(force) {
    if (force || Date.now() - msgCache.t > 60000) {
      const { count } = await sb.from("v_my_threads").select("id", { count: "exact", head: true }).eq("unread", true);
      msgCache = { t: Date.now(), n: count || 0 };
    }
    const a = document.querySelector('.topbar a[href="#/msgs"]');
    if (a) { const b = a.querySelector(".badge"); if (b) b.remove(); if (msgCache.n) a.insertAdjacentHTML("beforeend", ` <span class="badge" style="background:#b42318;color:#fff">${msgCache.n}</span>`); }
    return msgCache.n;
  }
  setInterval(() => { if (state.profile) msgBadge(true).catch(() => {}); }, 60000);
  const toLabel = (t) => t.to_user ? "👤 " + esc(staffName(t.to_user)) : "🏢 قسم " + esc(ROLE_LABEL[t.to_role] || t.to_role);

  async function pageMsgs(params) {
    document.title = "الرسائل — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || "in", me = state.profile.id;
    shell("#/msgs", `<div class="card"><div class="emp-head"><h2>الرسائل الداخلية</h2><a class="btn gold no-print" href="#/msgs?t=new">+ رسالة جديدة</a></div>
      <div class="tabs no-print">${[["in", "الواردة"], ["out", "اللي بعتها"], ["closed", "المنتهية"], ["new", "رسالة جديدة"]].map(([t, l]) => `<a class="tab ${t === tab ? "on" : ""}" href="#/msgs?t=${t}">${l}</a>`).join("")}</div>
      <div id="mBox"><div class="empty">جاري التحميل…</div></div></div>`);
    await staff();
    const box = $("#mBox");
    if (tab === "new") return msgForm(box, params);
    let q = sb.from("v_my_threads").select("*").order("last_at", { ascending: false }).limit(200);
    if (tab === "closed") q = q.eq("status", "closed"); else q = q.eq("status", "open");
    if (tab === "out") q = q.eq("created_by", me); else if (tab === "in") q = q.neq("created_by", me);
    const { data, error } = await q;
    if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    box.innerHTML = data.length ? `<div class="table-wrap"><table><thead><tr><th>الموضوع</th><th>من</th><th>إلى</th><th>آخر نشاط</th></tr></thead><tbody>
      ${data.map((t) => `<tr style="${t.unread ? "background:#fff7e6;font-weight:bold" : ""}"><td><a href="#/msg/${t.id}">${t.unread ? "🔴 " : ""}${esc(t.subject)}</a>${t.priority === "عاجل" ? ' <span class="badge bad">عاجل</span>' : ""}</td>
        <td>${esc(staffName(t.created_by))}</td><td>${toLabel(t)}</td><td>${new Date(t.last_at).toLocaleString("ar-EG")}${t.last_by && t.last_by !== me ? `<div class="hint">رد من ${esc(staffName(t.last_by))}</div>` : ""}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">مفيش رسائل هنا.</div>`;
  }
  function msgForm(box, params) {
    const st = (staffCache || []).filter((s) => s.id !== state.profile.id);
    box.innerHTML = `<form id="mf" class="card" style="padding:16px;background:#fbf8ee;border-color:var(--gold)">
      <div class="filters" style="grid-template-columns:1fr 2fr 1fr">
        <label>إرسال إلى<select name="kind"><option value="role">قسم كامل</option><option value="user">شخص بعينه</option></select></label>
        <label id="toRoleW">القسم<select name="to_role">${MSG_DEPTS().map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></label>
        <label id="toUserW" style="display:none">الشخص<select name="to_user">${st.map((s) => `<option value="${s.id}">${esc(s.display_name)} (${s.roles.map((r) => ROLE_LABEL[r] || r).join("، ")})</option>`).join("")}</select></label>
        <label>الأولوية<select name="priority"><option>عادي</option><option>عاجل</option></select></label>
        <label style="grid-column:1/-1">الموضوع<input name="subject" required placeholder="مثال: مطلوب بيان حالة"></label>
        <label style="grid-column:1/-1">الرسالة<textarea name="body" rows="5" required placeholder="اكتب طلبك بالتفصيل، مثلا: محتاج بيان حالة لكل من…"></textarea></label>
        <label style="grid-column:1/-1">بخصوص موظف (اختياري)<input id="mq" autocomplete="off" placeholder="اكتب الاسم أو الرقم القومي"><select id="mqs" size="5" style="display:none"></select></label>
      </div><button class="btn">إرسال</button> <span id="mm"></span></form>`;
    const f = $("#mf"); let empId = params.get("e") ? +params.get("e") : null, timer;
    f.kind.onchange = () => { const u = f.kind.value === "user"; $("#toUserW").style.display = u ? "" : "none"; $("#toRoleW").style.display = u ? "none" : ""; };
    const qi = $("#mq"), sl = $("#mqs");
    qi.oninput = () => { empId = null; clearTimeout(timer); timer = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      let qb = sb.from("employees").select("id,full_name,national_id").eq("archived", false).limit(10);
      qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
      const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
    sl.onchange = () => { const e = sl._d[+sl.value]; empId = e.id; qi.value = e.full_name; sl.style.display = "none"; };
    f.onsubmit = async (e) => {
      e.preventDefault(); const u = f.kind.value === "user";
      const { data, error } = await sb.from("msg_threads").insert({ subject: f.subject.value.trim(), to_user: u ? f.to_user.value : null, to_role: u ? null : f.to_role.value,
        priority: f.priority.value, employee_id: empId, created_by: state.profile.id }).select("id").single();
      if (error) { $("#mm").textContent = "تعذّر: " + error.message; return; }
      const r = await sb.from("msg_posts").insert({ thread_id: data.id, body: f.body.value.trim(), by_user: state.profile.id });
      if (r.error) { $("#mm").textContent = "تعذّر: " + r.error.message; return; }
      location.hash = `#/msg/${data.id}`;
    };
  }
  async function pageMsg(id) {
    const main = shell("#/msgs", `<div class="card"><div class="empty">جاري التحميل…</div></div>`);
    await staff();
    const [{ data: t }, { data: posts }] = await Promise.all([sb.from("msg_threads").select("*, employees(full_name,national_id)").eq("id", id).maybeSingle(), sb.from("msg_posts").select("*").eq("thread_id", id).order("at")]);
    if (!t) { main.innerHTML = `<div class="card"><div class="msg err">الرسالة مش موجودة أو مش متاحة ليك.</div></div>`; return; }
    await sb.from("msg_reads").upsert({ thread_id: t.id, user_id: state.profile.id, read_at: new Date().toISOString() });
    msgBadge(true);
    const me = state.profile.id;
    main.innerHTML = `<div class="card"><div class="emp-head"><div><h2 style="margin:0">${esc(t.subject)}</h2>
        <div class="hint">من ${esc(staffName(t.created_by))} ← ${toLabel(t)} ${t.priority === "عاجل" ? '<span class="badge bad">عاجل</span>' : ""} ${t.status === "closed" ? '<span class="badge ok">منتهية</span>' : ""}
        ${t.employee_id ? ` — بخصوص <a href="#/employee/${t.employee_id}">${esc(t.employees ? t.employees.full_name : "")}</a>` : ""}</div></div>
        <span class="no-print">${t.status === "open" ? `<button class="btn light" id="mClose">تم — إنهاء الطلب</button>` : `<button class="btn light" id="mOpen">إعادة فتح</button>`} <a class="btn light" href="#/msgs">رجوع</a></span></div>
      <div style="margin-top:12px">${posts.map((p) => `<div style="max-width:78%;margin:8px ${p.by_user === me ? "0 8px auto" : "auto 8px 0"};background:${p.by_user === me ? "#e8f1fb" : "#f6f6f6"};border-radius:12px;padding:10px 14px">
        <div class="hint"><b>${esc(staffName(p.by_user))}</b> — ${new Date(p.at).toLocaleString("ar-EG")}</div><div style="white-space:pre-wrap">${esc(p.body)}</div></div>`).join("")}</div>
      <form id="rf3" class="no-print" style="margin-top:12px"><textarea name="body" rows="3" style="width:100%" placeholder="اكتب ردك…" required></textarea><button class="btn">إرسال الرد</button></form></div>`;
    $("#rf3").onsubmit = async (e) => { e.preventDefault(); const { error } = await sb.from("msg_posts").insert({ thread_id: t.id, body: e.target.body.value.trim(), by_user: me }); if (error) return alertBox(error.message); route(); };
    const c = $("#mClose"), o = $("#mOpen");
    if (c) c.onclick = async () => { await sb.from("msg_threads").update({ status: "closed" }).eq("id", t.id); route(); };
    if (o) o.onclick = async () => { await sb.from("msg_threads").update({ status: "open" }).eq("id", t.id); route(); };
  }


  // ================================================================ إضافة موظف جديد / تعديل بيانات موظف (مدير النظام)
  const EMP_LISTS = { gender: ["ذكر", "انثى"], marital_status: ["أعزب", "متزوج", "مطلق", "أرمل"], funding: ["معين على الموازنة", "معين على الفصل المستقل والصناديق الخاصة", "معين على الكادر الطبي", "متعاقد بعقد وظيفي", "متعاقد بعقد استعانة"],
    employment_status: ["مثبت", "متعاقد", "استعانة", "تكليف"], job_level: ["الممتازة", "العالية", "مدير عام", "الاستشارية", "كبير", "الأول (أ)", "الأول (ب)", "الثاني (أ)", "الثاني (ب)", "الثالث (أ)", "الثالث (ب)", "الثالث (ج)", "الرابع (أ)", "الرابع (ب)", "الخامس (أ)", "الخامس (ب)", "السادس (أ)"],
    job_group: ["التخصصية", "الفنية", "الكتابية", "الحرفية", "الخدمات المعاونه", "القيادية"], cadre: ["كادر عام", "كادر خاص"] };
  // المجموعة الوظيفية ← المجموعة النوعية ← المسمى الوظيفي ← المستوى (قوائم منسدلة من بيانات الجامعة + المستويات المقررة)
  let jobTreeCache = null;
  async function jobCascade(f, e) {
    if (!jobTreeCache) { const { data, error } = await sb.rpc("job_tree"); if (error) throw error; jobTreeCache = data || { rows: [], blv: {} }; }
    const R = jobTreeCache.rows || [], BLV = jobTreeCache.blv || {}, K = ["job_group", "job_type_group", "job_title", "job_level"], OTHER = "__other";
    const N = (x) => norm(x || "");
    const sel = {};
    K.forEach((k) => {
      const inp = f[k]; if (!inp) return;
      const s2 = document.createElement("select"); s2.dataset.k = k; s2.style.width = "100%";
      inp.removeAttribute("list"); inp.style.display = "none"; inp.placeholder = "اكتب القيمة";
      inp.parentNode.insertBefore(s2, inp); sel[k] = s2;
    });
    const opts = (k, cond) => { const m = new Map();
      R.forEach(([g, s, t, l, n]) => { if (!cond(g, s, t, l)) return; const v = { job_group: g, job_type_group: s, job_title: t, job_level: l }[k]; if (!v) return; m.set(v, (m.get(v) || 0) + n); });
      return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([v]) => v); };
    const fill = (k, list, keep) => {
      const s2 = sel[k], inp = f[k]; if (!s2) return; const cur = keep ?? inp.value;
      if (cur && !list.some((x) => N(x) === N(cur))) list = [cur, ...list];
      s2.innerHTML = `<option value="">— اختار —</option>${list.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("")}${jobTreeCache.official ? "" : `<option value="${OTHER}">أخرى (اكتبها بإيدك)…</option>`}`;
      const hit = list.find((x) => N(x) === N(cur)); s2.value = hit != null ? hit : ""; inp.value = hit != null ? hit : ""; inp.style.display = "none";
    };
    const v = (k) => f[k].value;
    const levelsFor = () => { const t = v("job_title"); let L = opts("job_level", (g, s, tt) => N(tt) === N(t));
      const b = Object.entries(BLV).find(([tt]) => N(tt) === N(t)); if (b) L = [...new Set([...b[1], ...L])];
      if (!L.length) L = EMP_LISTS.job_level.slice(); const ix = (x) => { const i = EMP_LISTS.job_level.findIndex((y) => N(y) === N(x)); return i < 0 ? 99 : i; };
      return L.sort((a, b) => ix(a) - ix(b)); };
    const step = (from) => {
      const i = K.indexOf(from);
      if (i < 1) fill("job_type_group", opts("job_type_group", (g) => !v("job_group") || N(g) === N(v("job_group"))), i < 0 ? undefined : "");
      if (i < 2) fill("job_title", opts("job_title", (g, s) => (!v("job_group") || N(g) === N(v("job_group"))) && (!v("job_type_group") || N(s) === N(v("job_type_group")))), i < 0 ? undefined : "");
      if (i < 3) fill("job_level", levelsFor(), i < 0 ? undefined : "");
    };
    fill("job_group", opts("job_group", () => true));
    step("init");
    K.forEach((k) => { const s2 = sel[k]; if (!s2) return; s2.onchange = () => {
      if (s2.value === OTHER) { f[k].value = ""; f[k].style.display = ""; f[k].focus(); } else { f[k].value = s2.value; f[k].style.display = "none"; }
      if (k === "job_type_group" && s2.value && s2.value !== OTHER && !v("job_group")) { const r = R.find(([g, s]) => N(s) === N(s2.value) && g); if (r) { fill("job_group", opts("job_group", () => true), r[0]); } }
      if (k === "job_title" && s2.value && s2.value !== OTHER) { const r = R.find(([g, s, t]) => N(t) === N(s2.value) && s); if (r) { if (!v("job_group") && r[0]) fill("job_group", opts("job_group", () => true), r[0]); if (!v("job_type_group")) fill("job_type_group", opts("job_type_group", (g) => !v("job_group") || N(g) === N(v("job_group"))), r[1]); } }
      if (k !== "job_level") step(k); }; });

  }
  const NID_GOV = { "01": "القاهرة", "02": "الإسكندرية", "03": "بورسعيد", "04": "السويس", "11": "دمياط", "12": "الدقهلية", "13": "الشرقية", "14": "القليوبية", "15": "كفر الشيخ", "16": "الغربية", "17": "المنوفية", "18": "البحيرة", "19": "الإسماعيلية", "21": "الجيزة", "22": "بني سويف", "23": "الفيوم", "24": "المنيا", "25": "أسيوط", "26": "سوهاج", "27": "قنا", "28": "أسوان", "29": "الأقصر", "31": "البحر الأحمر", "32": "الوادي الجديد", "33": "مطروح", "34": "شمال سيناء", "35": "جنوب سيناء", "88": "خارج الجمهورية" };
  async function pageEmpForm(id, params) {
    const ext = !id && !!params && params.get("ext") === "1";
    if (!((id ? (hrAdm() || has("service_docs")) : (has("hire_hr") || has("service_docs"))) || (ext && has("secondments")))) { location.hash = "#/employees"; return; }
    const main = shell("#/employees", `<div class="card"><div class="empty">جاري التحميل…</div></div>`);
    let e = {};
    if (id) { const { data } = await sb.from("employees").select("*").eq("id", id).maybeSingle(); if (!data) { main.innerHTML = `<div class="card"><div class="msg err">الموظف غير موجود.</div></div>`; return; } e = data; }
    const ents = (await workEntities().catch(() => [])) || [];
    const F = EMP_FIELDS.filter(([, k]) => !["id", "_unit"].includes(k));
    main.innerHTML = `<div class="card"><div class="emp-head"><h2>${id ? "تعديل بيانات: " + esc(e.full_name) : ext ? "إضافة منتدب من خارج الجامعة" : "إضافة موظف جديد"}</h2><a class="btn light" href="${id ? "#/employee/" + id : "#/employees"}">رجوع</a></div>
      <form id="ef2"><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
        <label style="grid-column:span 2">الاسم رباعي<input name="full_name" value="${esc(e.full_name || "")}" required></label>
        ${F.map(([l, k, kind]) => `<label>${l}<input name="${k}" ${kind === "date" ? 'type="date"' : ""} value="${esc(e[k] ?? "")}" ${EMP_LISTS[k] || k === "work_entity" ? `list="el_${k}"` : ""}>${EMP_LISTS[k] ? `<datalist id="el_${k}">${EMP_LISTS[k].map((o) => `<option value="${o}">`).join("")}</datalist>` : ""}
          ${k === "work_entity" ? `<datalist id="el_work_entity">${ents.map((o) => `<option value="${esc(o)}">`).join("")}</datalist>` : ""}</label>`).join("")}
        <label>حالة الخدمة<select name="service_status"><option ${e.service_status !== "منتهية خدمته" ? "selected" : ""}>بالخدمة</option><option ${e.service_status === "منتهية خدمته" ? "selected" : ""}>منتهية خدمته</option></select></label>
      </div><p class="hint">الرقم القومي لازم يكون 14 رقم، وهو الأساس: تاريخ الميلاد والنوع ومحافظة الميلاد بيتاخدوا منه لوحدهم ومش بيتعدّلوا باليد. نوع التعيين لازم يكون واحد من التلاتة.</p>
      <button class="btn gold">حفظ</button> <span id="efm"></span></form></div>`;
    const f = $("#ef2");
    if (ext && f.employment_status && !f.employment_status.value) f.employment_status.value = "منتدب من خارج الجامعة";
    jobCascade(f, e).then(() => {
      // المتعاقد (عقد وظيفي / استعانة) مالوش مجموعة نوعية ولا مسمى ولا مستوى
      const ctr = () => /^متعاقد/.test((f.funding && f.funding.value) || "");
      const sync = () => { const on = ctr(); ["job_group", "job_type_group", "job_title", "job_level", "grade_date", "appointment_date", "appointment_date_virtual"].forEach((k) => { const el = f[k]; if (!el) return;
        const s2 = el.parentNode.querySelector("select[data-k]"); if (on) { el.value = ""; if (s2) s2.value = ""; }
        (s2 || el).disabled = on; el.closest("label").style.opacity = on ? 0.45 : 1; });
        let n = $("#ctrNote"); if (on && !n) f.funding.closest("label").insertAdjacentHTML("beforeend", `<span id="ctrNote" class="hint" style="display:block;color:#b54708">المتعاقد مالوش مجموعة نوعية ولا مسمى ولا مستوى وظيفي ولا تاريخ مستوى ولا تاريخ تعيين (تاريخه هو بداية التعاقد).</span>`); else if (!on && n) n.remove(); };
      if (f.funding) { f.funding.addEventListener("input", sync); f.funding.addEventListener("change", sync); } sync();
    }).catch((er) => console.warn(er));
    const nidFill = () => {
      const n = toEn(f.national_id.value).trim(); f.national_id.value = n; const ok = /^[23]\d{13}$/.test(n);
      ["birth_date", "gender", "birth_governorate"].forEach((k) => { if (f[k]) { f[k].readOnly = ok; f[k].style.background = ok ? "#eef2f6" : ""; } });
      if (!ok) return; const y = (n[0] === "2" ? 1900 : 2000) + +n.slice(1, 3);
      f.birth_date.value = `${y}-${n.slice(3, 5)}-${n.slice(5, 7)}`; f.gender.value = +n[12] % 2 ? "ذكر" : "انثى";
      if (f.birth_governorate) f.birth_governorate.value = NID_GOV[n.slice(7, 9)] || "";
    };
    f.national_id.addEventListener("input", nidFill); nidFill();
    f.onsubmit = async (ev) => {
      ev.preventDefault(); const rec = { full_name: f.full_name.value.trim(), service_status: f.service_status.value };
      F.forEach(([, k]) => { const x = toEn(f[k].value).trim(); rec[k] = x === "" ? null : x; });
      if (rec.national_id && !/^[23]\d{13}$/.test(rec.national_id)) { $("#efm").innerHTML = `<span style="color:#b42318">الرقم القومي لازم 14 رقم ويبدأ بـ 2 أو 3.</span>`; return; }
      if (rec.funding && !EMP_LISTS.funding.includes(rec.funding)) { $("#efm").innerHTML = `<span style="color:#b42318">اختار نوع التعيين من القائمة.</span>`; return; }
      if (rec.gender && !["ذكر", "انثى"].includes(rec.gender)) rec.gender = /^ان|^أن/.test(rec.gender) ? "انثى" : "ذكر";
      if (!id && rec.national_id) { const { data: dup } = await sb.from("employees").select("id,full_name").eq("national_id", rec.national_id).limit(1);
        if (dup && dup.length) { $("#efm").innerHTML = `<span style="color:#b42318">الرقم القومي ده موجود بالفعل للموظف <a href="#/employee/${dup[0].id}">${esc(dup[0].full_name)}</a>.</span>`; return; } }
      const res = id ? await sb.from("employees").update(rec).eq("id", id).select("id").single() : await sb.from("employees").insert(rec).select("id").single();
      if (res.error) { $("#efm").innerHTML = `<span style="color:#b42318">تعذّر الحفظ: ${esc(res.error.message)}</span>`; return; }
      entityCache = null; location.hash = ext ? "#/secondments" : `#/employee/${res.data.id}`;
    };
  }


  // ================================================================ لوحة الإحصائيات (رسوم بيانية ملونة) + جودة البيانات
  const PAL = ["#1f4e79", "#d4a017", "#2e8b57", "#c0392b", "#6c3fa0", "#e67e22", "#16a085", "#7f8c8d", "#2980b9", "#8e44ad", "#27ae60", "#d35400", "#34495e", "#b03a2e", "#117864", "#7d6608"];
  const fmt = (n) => Number(n || 0).toLocaleString("ar-EG");
  function hbars(title, data, color) {
    data = data || []; const max = Math.max(1, ...data.map((d) => d[1]));
    return `<div class="card chart"><h3>${title}</h3>${data.length ? data.map(([k, v], i) => `<div class="hb"><span class="hb-l" title="${esc(k)}">${esc(k)}</span>
      <span class="hb-t"><span class="hb-f" style="width:${(v / max * 100).toFixed(1)}%;background:${color || PAL[i % PAL.length]}"></span></span><b>${fmt(v)}</b></div>`).join("") : '<p class="hint">لا توجد بيانات.</p>'}</div>`;
  }
  function donut(title, data) {
    data = data || []; const tot = data.reduce((s, d) => s + d[1], 0) || 1; let a = 0;
    const arcs = data.map(([, v], i) => { const s = a / tot * 2 * Math.PI, e = (a += v) / tot * 2 * Math.PI, L = e - s > Math.PI ? 1 : 0;
      const p = (t, r) => `${60 + r * Math.sin(t)},${60 - r * Math.cos(t)}`;
      return data.length === 1 ? `<circle cx="60" cy="60" r="45" fill="none" stroke="${PAL[0]}" stroke-width="22"/>` : `<path d="M${p(s, 45)} A45,45 0 ${L} 1 ${p(e, 45)}" fill="none" stroke="${PAL[i % PAL.length]}" stroke-width="22"/>`; }).join("");
    return `<div class="card chart"><h3>${title}</h3><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 120 120" width="160" height="160">${arcs}<text x="60" y="65" text-anchor="middle" font-size="15" font-weight="bold" fill="#12365a">${fmt(tot)}</text></svg>
      <div>${data.map(([k, v], i) => `<div style="margin:4px 0"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${PAL[i % PAL.length]};margin-left:6px"></span>${esc(k)}: <b>${fmt(v)}</b> <span class="hint">(${(v / tot * 100).toFixed(1)}%)</span></div>`).join("")}</div></div></div>`;
  }
  function columns(title, data, color, note) {
    data = data || []; const max = Math.max(1, ...data.map((d) => d[1]));
    return `<div class="card chart"><h3>${title}</h3>${note ? `<p class="hint">${note}</p>` : ""}${data.length ? `<div class="cols">${data.map(([k, v]) => `<div class="col"><b>${fmt(v)}</b><span class="col-b" style="height:${Math.max(3, v / max * 150)}px;background:${color}"></span><span class="col-l">${esc(k)}</span></div>`).join("")}</div>` : '<p class="hint">لا توجد بيانات.</p>'}</div>`;
  }
  async function pageDash() {
    if (!(hrAdm() || has("viewer") || has("hr_stats"))) { location.hash = "#/home"; return; }
    document.title = "لوحة الإحصائيات — نظام عمليات الموارد البشرية";
    const main = shell("#/dash", `<div class="card"><h2>لوحة الإحصائيات والتحركات الوظيفية</h2><div id="dBoxS"><div class="empty">جاري الحساب…</div></div></div>`);
    const [{ data: S, error }, { data: FU }] = await Promise.all([sb.rpc("stats_dashboard"), sb.rpc("stats_future")]);
    if (!document.body.contains(main)) return;
    if (error) { $("#dBoxS").innerHTML = `<div class="msg err">تعذّر: ${esc(error.message)}. شغّل سكربت التحديث update_all.py.</div>`; return; }
    const kp = [["العاملون الإداريون بالخدمة", S.active, "#1f4e79"], ["منتهية خدمتهم (إداريين)", S.ended, "#7f8c8d"], ["في إجازة الآن", S.on_leave, "#d4a017"], ["منتدبون الآن", S.seconded, "#16a085"], ["يبلغون الستين خلال سنة", S.retire_12m, "#c0392b"]];
    $("#dBoxS").innerHTML = `<div class="no-print" style="text-align:left;margin-bottom:8px"><button class="btn light" onclick="window.print()">طباعة اللوحة</button></div>
      <div class="kpis">${kp.map(([l, v, c]) => `<div class="kpi" style="background:${c}"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      <h3 style="color:#12365a;margin:6px 0">النظرة المستقبلية</h3><div class="dgrid">
        ${columns("المستحقون للترقية بالأقدمية حسب السنة", (FU || {}).promo_due, "#2e8b57", "حسب تاريخ المستوى + 3 سنين (سنة من الأول (ب)).")}
        ${columns("وظائف قيادية وإشرافية تنتهي مدتها (بالشهر)", (FU || {}).posts_end, "#6c3fa0")}
        ${columns("إجازات تنتهي خلال 6 شهور (بالشهر)", (FU || {}).leaves_end, "#d4a017")}
        ${hbars("الوظائف الخالية في استمارة 5 حسب المستوى", (FU || {}).vacant, "#c0392b")}
      </div><h3 style="color:#12365a;margin:14px 0 6px">الوضع الحالي</h3>
      <div class="dgrid">
        ${columns("المحالون للمعاش (بلوغ الستين) في السنين الجاية", S.retire, "#c0392b", "عدد اللي هيبلغوا سن المعاش كل سنة، عشان تخطط للإحلال والتعيين بدري.")}
        ${columns("التعيينات حسب السنة (آخر 15 سنة)", S.hires, "#2e8b57")}
        ${columns("إنهاء الخدمة حسب السنة", S.terms, "#6c3fa0")}
        ${donut("نوع التعيين", S.funding)}
        ${donut("النوع", S.gender)}
        ${donut("الفئات العمرية", S.ages)}
        ${hbars("العاملون حسب المجموعة الوظيفية", S.jgroup)}
        ${hbars("العاملون حسب المستوى الوظيفي", S.level, "#1f4e79")}
        ${hbars("أكبر 15 جهة عمل", S.entity, "#2980b9")}
        ${donut("أسباب إنهاء الخدمة", S.term_types)}
        ${hbars("الإجازات السارية الآن حسب النوع", S.leaves_now, "#d4a017")}
        ${hbars("الجزاءات حسب النوع", S.penalties, "#b03a2e")}
      </div>`;
  }

  const DQ_ACT = { over60: "إنهاء خدمة", term_no_rec: "تسجيل إنهاء الخدمة", leave_noend: "تاريخ العودة", sec_noend: "تاريخ انتهاء الندب", contract_end: "إنهاء خدمة", no_appt: "إنهاء خدمة", no_title: "إنهاء خدمة", no_level: "إنهاء خدمة" };
  const askDate = (msg, def) => { const v = prompt(msg + "\n(اكتبه بالشكل ده: 15/03/2024)", def ? dm(def) : dm(today())); if (v === null) return null;
    const m = toEn(v).trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/) || toEn(v).trim().match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/);
    if (!m) { alert("التاريخ مش مفهوم. اكتبه زي 15/03/2024"); return null; }
    const [d, mo, y] = m[1].length === 4 ? [m[3], m[2], m[1]] : [m[1], m[2], m[3]]; return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`; };
  // إنهاء خدمة من غير رقم قرار (بعد التأكد): بيتسجل سجل في «إنهاء الخدمة» والموظف يبقى «منتهية خدمته»
  async function endService(eid, opt = {}) {
    const { data: e } = await sb.from("employees").select("id,full_name,birth_date,service_status").eq("id", eid).maybeSingle(); if (!e) return false;
    const kinds = ["الإحالة للمعاش", "الاستقالة", "الوفاة", "الانقطاع عن العمل", "النقل لجهة أخرى", "انتهاء العقد", "أخرى"];
    const kind = prompt(`إنهاء خدمة: ${e.full_name}\nالسبب (اكتب واحد من دول):\n${kinds.join(" / ")}`, opt.kind || (e.birth_date && new Date(e.birth_date) <= new Date(Date.now() - 60 * 365.25 * 864e5) ? "الإحالة للمعاش" : "")); if (kind === null || !kind.trim()) return false;
    let def = opt.date; if (!def && kind.trim() === "الإحالة للمعاش" && e.birth_date) { const d = new Date(e.birth_date); d.setFullYear(d.getFullYear() + 60); def = d.toISOString().slice(0, 10); }
    const date = askDate("تاريخ إنهاء الخدمة (لو مش متأكد اكتب التقريبي)", def); if (!date) return false;
    const { error: e1 } = await sb.from("terminations").insert({ employee_id: eid, termination_type: kind.trim(), termination_date: date, notes: "بدون رقم قرار — تم التأكد من إنهاء الخدمة" });
    if (e1) { alertBox(e1.message); return false; }
    if (!opt.onlyRecord && e.service_status !== "منتهية خدمته") { const { error: e2 } = await sb.from("employees").update({ service_status: "منتهية خدمته" }).eq("id", eid); if (e2) { alertBox(e2.message); return false; } }
    return true;
  }
  // عودة من إجازة / انتهاء ندب من غير قرار: بيتسجل تاريخ النهاية للسجل المفتوح
  async function closeOpenRecord(eid, table) {
    const { data: L } = await sb.from(table).select("id,start_date,notes").eq("employee_id", eid).eq("archived", false).is("end_date", null); if (!L || !L.length) return false;
    const date = askDate(table === "leaves" ? "تاريخ العودة من الإجازة" : "تاريخ انتهاء الندب"); if (!date) return false;
    for (const x of L) { if (x.start_date && date < x.start_date) { alert("التاريخ قبل تاريخ البداية (" + dm(x.start_date) + ")"); return false; }
      const upd = table === "leaves" ? { end_date: addDaysTo(date, -1), return_date: date, stage: "عاد للعمل" } : { end_date: date, return_date: addDaysTo(date, 1), stage: "عاد للعمل" };
      const { error } = await sb.from(table).update({ ...upd, notes: [x.notes, "تم إنهاؤه بدون رقم قرار"].filter(Boolean).join(" — ") }).eq("id", x.id); if (error) { alertBox(error.message); return false; } }
    return true;
  }
  async function pageDQ(params) {
    if (!(hrView() || has("hr_dq"))) { location.hash = "#/home"; return; }
    document.title = "جودة البيانات — نظام عمليات الموارد البشرية";
    const code = params.get("c") || "";
    const main = shell("#/dq", `<div class="card"><h2>جودة البيانات</h2><p class="hint">كل مشكلة في البيانات بعددها. اضغط على أي بند تشوف أسماء الموظفين، وتفتح ملف أي واحد وتصلحه، أو تطلع الكشف PDF/Word/Excel.</p><div id="dqBox"><div class="empty">جاري الفحص…</div></div></div>`);
    const { data: sum, error } = await sb.rpc("dq_summary");
    if (!document.body.contains(main)) return;
    if (error) { $("#dqBox").innerHTML = `<div class="msg err">تعذّر: ${esc(error.message)}. شغّل سكربت التحديث update_all.py.</div>`; return; }
    const { count: total } = await sb.from("employees").select("id", { count: "exact", head: true }).eq("archived", false);
    const bad = (sum || []).reduce((s, x) => s + x.cnt, 0);
    const score = Math.max(0, 100 - Math.round(bad / Math.max(1, (total || 1) * 6) * 100));
    $("#dqBox").innerHTML = `<div class="kpis"><div class="kpi" style="background:${score >= 85 ? "#2e8b57" : score >= 65 ? "#d4a017" : "#c0392b"}"><b>${score}%</b><span>مؤشر جودة البيانات</span></div>
      <div class="kpi" style="background:#1f4e79"><b>${fmt(total)}</b><span>إجمالي الموظفين</span></div><div class="kpi" style="background:#c0392b"><b>${fmt(bad)}</b><span>إجمالي الملاحظات</span></div></div>
      <div class="dqgrid">${(sum || []).map((x) => `<a class="dqi ${x.code === code ? "on" : ""}" href="#/dq?c=${x.code}"><b>${fmt(x.cnt)}</b><span>${esc(x.label)}</span></a>`).join("") || '<p class="hint">مفيش ملاحظات. ✓</p>'}</div><div id="dqList"></div>`;
    if (!code) return;
    const label = ((sum || []).find((x) => x.code === code) || {}).label || "";
    const rows = await fetchAll("v_data_quality", "id,full_name,national_id,work_entity,detail", (q) => q.eq("code", code)).catch(() => []);
    const heads = ["الاسم", "الرقم القومي", "جهة العمل", "تفاصيل"], data = rows.map((r) => [r.full_name, r.national_id, r.work_entity, r.detail]);
    $("#dqList").innerHTML = `<div class="card" style="padding:12px"><div class="emp-head"><h3 style="margin:0">${esc(label)} (${fmt(rows.length)})</h3><span class="no-print"><button class="btn light" id="dqP">PDF / Word</button> <button class="btn light" id="dqC">Excel</button></span></div>
      <div class="table-wrap" style="max-height:520px;overflow:auto"><table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>
      ${rows.slice(0, 500).map((r) => `<tr><td><a href="#/employee/${r.id}">${esc(r.full_name)}</a></td><td class="num">${esc(r.national_id || "")}</td><td>${esc(r.work_entity || "")}</td><td>${esc(r.detail || "")}</td>
        <td class="no-print" style="white-space:nowrap">${hrAdm() ? `<a class="btn light sm" href="#/employee/${r.id}/edit">تصليح</a>${DQ_ACT[code] ? `<button class="btn light sm" data-dqa="${r.id}">${DQ_ACT[code]}</button>` : ""}<button class="btn light sm" data-dqi="${r.id}" title="الحالة دي مظبوطة ومش عايزها تظهر تاني">استبعاد</button>` : ""}</td></tr>`).join("")}</tbody></table></div>${rows.length > 500 ? `<p class="hint">ظاهر أول 500، والكشف فيه الكل.</p>` : ""}</div>`;
    $("#dqC").onclick = () => downloadCsv("جودة البيانات - " + label, heads, data);
    const again = () => pageDQ(params);
    $("#dqList").querySelectorAll("[data-dqi]").forEach((b) => b.onclick = async () => {
      const reason = prompt("استبعاد الموظف ده من «" + label + "» بس.\nاكتب السبب (مثلًا: تم التأكد من البيانات):"); if (reason === null) return;
      const { error } = await sb.from("dq_ignore").upsert({ employee_id: +b.dataset.dqi, code, reason: reason.trim() || null }); if (error) return alertBox(error.message); again(); });
    $("#dqList").querySelectorAll("[data-dqa]").forEach((b) => b.onclick = async () => { const eid = +b.dataset.dqa, r = rows.find((x) => x.id === eid) || {};
      let ok = false;
      if (code === "leave_noend" || code === "sec_noend") ok = await closeOpenRecord(eid, code === "leave_noend" ? "leaves" : "secondments");
      else if (code === "term_no_rec") ok = await endService(eid, { onlyRecord: true });
      else if (code === "contract_end") ok = await endService(eid, { kind: "انتهاء العقد", date: r.detail });
      else ok = await endService(eid, code === "over60" ? { kind: "الإحالة للمعاش" } : {});
      if (ok) again(); });
    $("#dqP").onclick = () => { const w = openDoc("جودة البيانات"); fillDoc(w, "جودة البيانات - " + label, [reportPage({ key: "admin", title: "جودة البيانات: " + label, sub: `حتى ${dm(today())}`, cols: heads, rows: data })], { landscape: true }); };
  }


  // ================================================================ أصوات التنبيه وإشعارات سطح المكتب
  let lastAlertN = null;
  function beep() {
    try { const C = new (window.AudioContext || window.webkitAudioContext)(), t = C.currentTime;
      [880, 1175, 1568].forEach((f, i) => { const o = C.createOscillator(), g = C.createGain(); o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.16); g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.16 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.16 + 0.15);
        o.connect(g).connect(C.destination); o.start(t + i * 0.16); o.stop(t + i * 0.16 + 0.16); }); } catch (e) { /* */ }
  }
  async function alertTick() {
    if (!state.profile) return;
    const m = await msgBadge(true).catch(() => 0); inboxCache.t = 0; await inboxBadge().catch(() => {});
    const rq = await reqBadge(true).catch(() => 0);
    const n = (m || 0) + (inboxCache.n || 0) + (rq || 0);
    if (lastAlertN !== null && n > lastAlertN) {
      beep();
      try { if (window.Notification && Notification.permission === "granted") new Notification("نظام عمليات الموارد البشرية", { body: `عندك ${n} تنبيه جديد (رسائل أو موضوعات أو طلبات محتاجة إجراء منك)`, icon: "logo.png" }); } catch (e) { /* */ }
    }
    lastAlertN = n;
  }
  setInterval(alertTick, 60000);
  document.addEventListener("click", () => { try { if (window.Notification && Notification.permission === "default") Notification.requestPermission(); } catch (e) { /* */ } }, { once: true });

  // ================================================================ حاسبة الأجر قبل 2016 (العلاوات الخاصة 1987–2015) — نفس منطق السيستم القديم
  const SPECIAL = { 1987: [20, 0], 1988: [15, 0], 1989: [15, 0], 1990: [15, 0], 1991: [15, 0], 1992: [20, 0], 1993: [10, 0], 1994: [10, 0], 1995: [10, 0], 1996: [10, 0], 1997: [10, 0], 1998: [10, 0],
    1999: [10, 0], 2000: [10, 0], 2001: [10, 0], 2002: [10, 0], 2003: [10, 0], 2004: [10, 0], 2005: [20, 30], 2006: [10, 36], 2007: [15, 0], 2008: [30, 0], 2009: [10, 0], 2010: [10, 0], 2011: [15, 0], 2012: [15, 0], 2013: [10, 0], 2014: [10, 0] };
  const r2 = (x) => Math.round((+x + 1e-9) * 100) / 100;
  // ================================================================ حاسبة ما قبل 2016 (منقولة من منطق السيستم القديم بالتواريخ الفعلية)
  // كل علاوة خاصة = نسبتها × الأجر في «تاريخ الأساس» (أو الأجر عند التعيين لو قبله)، وتتضم في «تاريخ الضم».
  // الدورية مش رقم ثابت: كل سنة ليها سطر بمبلغها (بيتغير بالدرجة وبعد الترقية)، ومعاها الترقيات والتشجيعية بمبالغها.
  // الحساب مقطوع لأقرب مليم (من غير تقريب لأعلى) زي بيانات الحالة.
  const LG_LAWS = [[1987, "قانون 101 لسنة 1987", 20, 0], [1988, "قانون 149 لسنة 1988", 15, 0], [1989, "قانون 123 لسنة 1989", 15, 0], [1990, "قانون 13 لسنة 1990", 15, 0], [1991, "قانون 13 لسنة 1991", 15, 0],
    [1992, "قانون 29 لسنة 1992", 20, 0], [1993, "قانون 174 لسنة 1993", 10, 0], [1994, "قانون 203 لسنة 1994", 10, 0], [1995, "قانون 23 لسنة 1995", 10, 0], [1996, "قانون 85 لسنة 1996", 10, 0],
    [1997, "قانون 82 لسنة 1997", 10, 0], [1998, "قانون 90 لسنة 1998", 10, 0], [1999, "قانون 19 لسنة 1999", 10, 0], [2000, "قانون 84 لسنة 2000", 10, 0], [2001, "قانون 18 لسنة 2001", 10, 0],
    [2002, "قانون 149 لسنة 2002", 10, 0], [2003, "قانون 89 لسنة 2003", 10, 0], [2004, "قانون 86 لسنة 2004", 10, 0], [2005, "قانون 91 لسنة 2005", 20, 30], [2006, "قانون 85 لسنة 2006", 10, 36],
    [2007, "قانون 77 لسنة 2007", 15, 0], [2008, "قانون 114 لسنة 2008", 30, 0], [2009, "قانون 128 لسنة 2009", 10, 0], [2010, "قانون 70 لسنة 2010", 10, 0], [2011, "مرسوم بقانون 2 لسنة 2011", 15, 0],
    [2012, "قانون 82 لسنة 2012", 15, 0], [2013, "قانون 78 لسنة 2013", 10, 0], [2014, "قانون 42 لسنة 2014", 10, 0]];
  const lgBase = (y) => ({ 1987: "1987-07-01", 1991: "1991-05-31", 2008: "2008-04-30", 2011: "2011-03-31" })[y] || `${y}-06-30`;
  const lgMerge = (y) => y === 2008 ? "2013-05-01" : `${y + 5}-07-01`;
  const LG_ABSORB = "2015-07-01";
  const mil = (x) => Math.round((+x || 0) * 1000);           // كل الحساب بالمليم (أرقام صحيحة) عشان ميحصلش فرق كسور
  const unmil = (m) => m / 1000;
  const pctMil = (W, pct, mn) => Math.max(Math.floor((W * pct) / 100 + 1e-7), mil(mn || 0));
  const LG_KINDS = { "دورية": "دورية", "ترقية": "ترقية", "ترقيه": "ترقية", "تشجيعية": "تشجيعية", "تشجيعيه": "تشجيعية", "حافز": "حافز" };
  function lgParseEvents(text) {
    const ev = [], err = [];
    String(text || "").split(/\r?\n/).forEach((ln) => {
      const t = toEn(ln).replace(/[٫،]/g, ".").trim(); if (!t) return;
      const m = t.match(/^(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[/-]\d{1,2}[/-]\d{4})\s*[|,;\t ]\s*([^\d|,;]+?)\s*[|,;\t ]\s*(-?\d+(?:\.\d+)?)\s*$/);
      const d = m && legIso(m[1]);
      if (!m || !d) { err.push(ln.trim()); return; }
      const k = m[2].replace(/علاو[ةه]/g, "").trim();
      ev.push({ date: d, kind: LG_KINDS[k] || "أخرى", label: m[2].trim(), amount: mil(m[3]) });
    });
    return { ev, err };
  }
  function lgCalc(hire, startWage, events, laws, retro, conv) {
    const hy = +hire.slice(0, 4), start = mil(startWage); let W = start;
    const pts = [], absorbed = [], preMerge = [];
    laws.filter((L) => L.on && L.year <= 2014 && (L.pct || L.mn)).forEach((L) => {
      const b = lgBase(L.year), m = lgMerge(L.year);
      if (b < hire) {
        if (L.year < hy && !retro) return;
        const it = { year: L.year, pct: L.pct, amount: pctMil(start, L.pct, L.mn), pre: true };
        if (m <= hire) preMerge.push(it); else if (m > LG_ABSORB) absorbed.push(it); else pts.push([m, 0, "merge", it]);
        return;
      }
      const it = { year: L.year, pct: L.pct, mn: L.mn, amount: null };
      pts.push([b, 2, "calc", it]);
      if (m > LG_ABSORB) absorbed.push(it); else pts.push([m, 0, "merge", it]);
    });
    events.forEach((e) => { if (e.date >= hire && e.date < LG_ABSORB) pts.push([e.date, 1, "event", e]); });
    pts.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]);
    const rows = [{ date: hire, label: "الأجر عند التعيين", amount: null, wage: W }];
    const ents = [{ eff_date: hire, kind: "تعيين", mode: "تحديد", value: unmil(start), note: "الأجر عند التعيين" }];
    if (preMerge.length) { const tot = preMerge.reduce((s, i) => s + i.amount, 0); W += tot;
      const lab = `ضم علاوات خاصة سابقة للتعيين (حتى ${Math.max(...preMerge.map((i) => i.year))})`; rows.push({ date: hire, label: lab, amount: tot, wage: W });
      ents.push({ eff_date: hire, kind: "خاصة", mode: "مبلغ", value: unmil(tot), note: lab }); }
    const late = [];
    for (const [d, , typ, it] of pts) {
      if (conv && d >= LG_ABSORB) { late.push([typ, it]); continue; }
      if (typ === "event") { W += it.amount; rows.push({ date: d, label: it.label, amount: it.amount, wage: W }); ents.push({ eff_date: d, kind: it.kind, mode: "مبلغ", value: unmil(it.amount), note: it.label }); }
      else if (typ === "calc") { it.amount = pctMil(W, it.pct, it.mn); rows.push({ date: d, label: `${it.pct}% علاوة خاصة ${it.year} (من مرتب ${dm(d)})`, amount: it.amount, wage: null, base: W }); }
      else { W += it.amount; rows.push({ date: d, label: `ضم العلاوة الخاصة ${it.year}`, amount: it.amount, wage: W }); ents.push({ eff_date: d, kind: "خاصة", mode: "مبلغ", value: unmil(it.amount), note: `ضم العلاوة الخاصة لسنة ${it.year}` }); }
    }
    absorbed.forEach((i) => { if (i.amount == null) i.amount = pctMil(start, i.pct, i.mn); });
    if (conv) {   // ضم 2015 زي الحالة الورقية: 100% من الأساسي + علاوة الحد الأدنى + غلاء المعيشة + علاوات 2010–2014
      const D0 = "2015-06-30", base = W; let un = 0;
      const parts = [[`ضم ${conv.pct100}% من الأجر الأساسي`, pctMil(base, conv.pct100, 0), "ضم وتسوية"]];
      if (conv.minRaise) parts.push(["علاوة الحد الأدنى", mil(conv.minRaise), "ضم وتسوية"]);
      if (conv.cola) parts.push(["غلاء معيشة", mil(conv.cola), "ضم وتسوية"]);
      late.forEach(([typ, it]) => { if (typ === "merge") { parts.push([`علاوة خاصة ${it.year}`, it.amount, "خاصة"]); un += it.amount; } });
      absorbed.forEach((i) => { parts.push([`علاوة خاصة ${i.year}`, i.amount, "خاصة"]); un += i.amount; });
      parts.forEach(([lab, a, k]) => { if (!a) return; W += a; rows.push({ date: D0, label: lab, amount: a, wage: W }); ents.push({ eff_date: D0, kind: k, mode: "مبلغ", value: unmil(a), note: lab + " — ضم 2015" }); });
      ents.push({ eff_date: D0, kind: "الأجر الوظيفي", mode: "تحديد", value: unmil(W), note: "الأجر الوظيفي في 30/6/2015 (من الحاسبة)" });
      return { rows, ents, before: unmil(base), unmerged: unmil(un), functional: unmil(W), absorbed: absorbed.map((i) => [i.year, unmil(i.amount)]) };
    }
    const un = absorbed.reduce((s, i) => s + i.amount, 0);
    absorbed.forEach((i) => ents.push({ eff_date: LG_ABSORB, kind: "خاصة", mode: "مبلغ", value: unmil(i.amount), note: `علاوة خاصة ${i.year} غير مضمومة — اتدمجت في الوظيفي 1/7/2015` }));
    ents.push({ eff_date: LG_ABSORB, kind: "الأجر الوظيفي", mode: "تحديد", value: unmil(W + un), note: "الأجر الوظيفي المحوّل في 1/7/2015 (من الحاسبة)" });
    return { rows, ents, before: unmil(W), unmerged: unmil(un), functional: unmil(W + un), absorbed: absorbed.map((i) => [i.year, unmil(i.amount)]) };
  }
  const m3 = (v) => (+v).toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  function legacyTab(box) {
    box.innerHTML = `<p class="hint"><b>حاسبة الأجر قبل قانون الخدمة المدنية.</b> كل علاوة خاصة بتتحسب على الأجر في تاريخ أساسها وتتضم بعد 5 سنين في تاريخ ضمها (2008 اتضمت 1/5/2013).
      <b>العلاوة الدورية مش رقم ثابت:</b> اكتب كل حركة في سطر بتاريخها ونوعها ومبلغها (الدورية بتتغير بالدرجة وبعد الترقية)، أو استخدم «توليد الدورية» لكل فترة بمبلغها. الحساب مقطوع لأقرب مليم.</p>
      <label style="display:block;max-width:520px">الموظف (اختياري — بيملأ تاريخ التعيين والترقيات والتشجيعية من ملفه)<input id="lgq" autocomplete="off" style="width:100%"></label><select id="lgs" size="5" style="display:none;max-width:520px;width:100%"></select>
      <form id="lgf" class="filters" style="grid-template-columns:repeat(4,1fr)">
        <label>تاريخ التعيين<input type="date" name="hire" required></label><label>الأجر الأساسي عند التعيين<input type="number" step="0.001" name="basic" required></label>
        <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="retro" checked> احتساب علاوات قبل التعيين على أجر التعيين</label>
        <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="conv" checked> ضم 2015 زي الحالة الورقية (100% + حد أدنى + غلاء)</label>
        <div id="convBox" style="display:grid;grid-column:1/-1;gap:10px" class="filters"><label>نسبة الضم %<input type="number" step="0.01" name="pct100" value="100"></label><label>علاوة الحد الأدنى<input type="number" step="0.01" name="minr" value="170"></label><label>غلاء المعيشة<input type="number" step="0.01" name="cola" value="20"></label></div>
        <fieldset style="grid-column:1/-1;border:1px solid #d0d7e2;border-radius:10px;padding:8px 12px"><legend>توليد الدورية (سطر 1/7 كل سنة)</legend>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label>من سنة<input type="number" id="gpA" style="width:90px"></label><label>لحد سنة<input type="number" id="gpB" style="width:90px"></label><label>المبلغ<input type="number" step="0.001" id="gpV" style="width:100px"></label><button type="button" class="btn light" id="gpGo">أضف السطور</button></div></fieldset>
        <label style="grid-column:1/-1">الحركات بعد التعيين — سطر لكل حركة: <b>التاريخ النوع المبلغ</b> (النوع: دورية / ترقية / تشجيعية / أي اسم تاني)
          <textarea name="events" rows="10" dir="ltr" style="font-family:monospace" placeholder="1991-07-01 دورية 4\n1999-01-01 ترقية 5\n1994-11-01 تشجيعية 4"></textarea></label>
        <details style="grid-column:1/-1"><summary>جدول العلاوات الخاصة (نسبة وحد أدنى كل سنة — تقدر تعدّل للحساب ده بس)</summary><div class="table-wrap"><table><thead><tr><th>السنة</th><th>القانون</th><th>النسبة %</th><th>حد أدنى</th><th>تاريخ الأساس</th><th>تاريخ الضم</th><th>تتحسب</th></tr></thead><tbody>
          ${LG_LAWS.map(([y, l, p, mn]) => `<tr><td>${y}</td><td>${l}</td><td><input type="number" step="0.01" data-lp="${y}" value="${p}" style="width:70px"></td><td><input type="number" step="0.01" data-lm="${y}" value="${mn}" style="width:70px"></td><td>${dm(lgBase(y))}</td><td>${y > 2010 ? "اتدمجت 1/7/2015" : dm(lgMerge(y))}</td><td><input type="checkbox" data-lo="${y}" checked></td></tr>`).join("")}</tbody></table></div></details>
        <button class="btn">احسب</button></form><div id="lgr"></div>`;
    const f = $("#lgf");
    f.conv.onchange = () => { $("#convBox").style.display = f.conv.checked ? "grid" : "none"; };
    $("#gpGo").onclick = () => { const a = +$("#gpA").value, b = +$("#gpB").value, v = $("#gpV").value; if (!a || !b || b < a || v === "") return alertBox("اكتب من سنة ولحد سنة والمبلغ.");
      const lines = []; for (let y = a; y <= Math.min(b, 2015); y++) lines.push(`${y}-07-01 دورية ${v}`);
      f.events.value = (f.events.value.trim() ? f.events.value.trim() + "\n" : "") + lines.join("\n"); };
    let emp = null, t; const qi = $("#lgq"), sl = $("#lgs");
    qi.oninput = () => { emp = null; clearTimeout(t); t = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      let qb = sb.from("employees").select("id,full_name,national_id,appointment_date,legacy").eq("archived", false).limit(10);
      qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
      const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
    sl.onchange = async () => {
      emp = sl._d[+sl.value]; qi.value = emp.full_name; sl.style.display = "none"; if (emp.appointment_date) f.hire.value = emp.appointment_date;
      // الترقيات (من شاشة الترقيات ومن التدرج القديم) والتشجيعية (من الملف القديم) قبل 1/7/2015 — المبلغ بتكتبه إنت
      const { data: pr } = await sb.from("promotions").select("effective_date,to_level").eq("employee_id", emp.id).eq("archived", false).lt("effective_date", LG_ABSORB).then((r) => r, () => ({ data: [] }));
      const lines = [...(pr || []).map((p) => `${p.effective_date} ترقية ?   ← ${p.to_level || ""}`),
        ...legacyEvents("grade_hist", (emp.legacy || {}).grade_hist).filter((x) => x.date && x.date < LG_ABSORB && /ترقية|شغل وظيفة/.test(x.kind)).map((x) => `${x.date} ترقية ?   ← ${x.desc}`),
        ...legacyEvents("incentives_text", (emp.legacy || {}).incentives_text).filter((x) => x.year && +x.year < 2016).map((x) => `${x.year}-07-01 تشجيعية ?`)];
      if (lines.length && !f.events.value.trim()) f.events.value = lines.join("\n");
      if (lines.length) alertBox(`اتملت ${lines.length} حركة من ملف الموظف (ترقيات وعلاوات تشجيعية). اكتب مبلغ كل واحدة مكان علامة «?»، وأضف الدورية بـ «توليد الدورية».`);
    };
    f.onsubmit = (e) => {
      e.preventDefault(); const hire = f.hire.value, hy = +hire.slice(0, 4);
      if (hy >= 2016) { $("#lgr").innerHTML = `<div class="msg">التعيين بعد 2015، فمفيش علاوات خاصة قديمة. الأجر بيتحسب من صحيفة التدرج العادية.</div>`; return; }
      const { ev, err } = lgParseEvents(f.events.value.split(/\r?\n/).map((l) => l.replace(/\s*←.*$/, "")).join("\n"));
      if (err.length) { $("#lgr").innerHTML = `<div class="msg err">السطور دي مش مفهومة أو ناقصها المبلغ (صلّحها وبعدين احسب):<br>${err.slice(0, 15).map(esc).join("<br>")}</div>`; return; }
      const laws = LG_LAWS.map(([y]) => ({ year: y, pct: +f.querySelector(`[data-lp="${y}"]`).value || 0, mn: +f.querySelector(`[data-lm="${y}"]`).value || 0, on: f.querySelector(`[data-lo="${y}"]`).checked }));
      const conv = f.conv.checked ? { pct100: +f.pct100.value || 100, minRaise: +f.minr.value || 0, cola: +f.cola.value || 0 } : null;
      const R = lgCalc(hire, +f.basic.value, ev, laws, f.retro.checked, conv);
      const heads = ["التاريخ", "البيان", "المبلغ", "الأجر بعدها"];
      const data = R.rows.map((r) => [dm(r.date), r.label, r.amount == null ? "" : m3(unmil(r.amount)), r.wage == null ? (r.base != null ? `(على ${m3(unmil(r.base))})` : "") : m3(unmil(r.wage))]);
      $("#lgr").innerHTML = `<div class="kpis"><div class="kpi" style="background:#1f4e79"><b>${m3(R.before)}</b><span>الأجر قبل الضم (30/6/2015)</span></div><div class="kpi" style="background:#d4a017"><b>${m3(R.unmerged)}</b><span>علاوات خاصة غير مضمومة</span></div>
        <div class="kpi" style="background:#2e8b57"><b>${m3(R.functional)}</b><span>الأجر الوظيفي ${conv ? "30/6/2015" : "1/7/2015"}</span></div></div>
        ${R.absorbed.length ? `<p class="hint">العلاوات اللي اتدمجت: ${R.absorbed.map(([y, a]) => `${y}: ${m3(a)}`).join(" — ")}</p>` : ""}
        <div class="no-print" style="margin:6px 0"><button class="btn light" id="lgP">PDF / Word</button> <button class="btn light" id="lgC">Excel</button>${emp && hrAdm() ? ` <button class="btn gold" id="lgS">حفظ ${R.ents.length} حركة في صحيفة ${esc(emp.full_name)}</button>` : ""}</div>
        <div class="table-wrap" style="max-height:520px;overflow:auto"><table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${data.map((r) => `<tr>${r.map((c, j) => `<td${j === 3 ? ' style="font-weight:700"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      $("#lgC").onclick = () => downloadCsv("حاسبة الأجر قبل 2016", heads, data);
      $("#lgP").onclick = () => { const w = openDoc("حاسبة"); fillDoc(w, "حاسبة الأجر قبل 2016", [reportPage({ key: "admin", title: "حساب الأجر والعلاوات الخاصة قبل 2016", sub: emp ? emp.full_name : "", cols: heads, rows: data })], { landscape: true }); };
      const sv = $("#lgS"); if (sv) sv.onclick = async () => {
        const { count } = await sb.from("salary_entries").select("id", { count: "exact", head: true }).eq("employee_id", emp.id).lte("eff_date", LG_ABSORB);
        if (count && !confirm(`الصحيفة فيها ${count} حركة قبل 1/7/2015 بالفعل. الحفظ هيضيف حركات جديدة جنبها (مش هيمسح القديم). تكمّل؟`)) return;
        const batch = "legacy-" + Date.now(), { error } = await sb.from("salary_entries").insert(R.ents.map((x) => Object.assign({ employee_id: emp.id, batch }, x)));
        if (error) return alertBox(error.message); alertBox(`تم حفظ ${R.ents.length} حركة في صحيفة ${emp.full_name} ✓`);
      };
    };
  }

  // ================================================================ استيراد تواريخ الوظائف الإشرافية/القيادية من Excel (لصق)
  function importDates(cat) {
    const box = $("#lForm");
    box.innerHTML = `<div class="card" style="padding:14px;background:#eef6ff"><h3 style="margin-top:0">استيراد تواريخ ${CATN[cat]} من Excel</h3>
      <p class="hint">من ملف Excel انسخ 3 أعمدة بالترتيب: <b>الاسم | تاريخ شغل الوظيفة | تاريخ انتهاء المدة</b> (ممكن عمود رابع: تاريخ التعيين/التكليف)، والصقهم هنا. التاريخ بأي شكل (1/7/2025 أو 2025-07-01). المطابقة بالاسم.</p>
      <textarea id="imT" rows="8" style="width:100%" placeholder="محمد أحمد علي	1/7/2025	30/6/2026"></textarea>
      <button class="btn" id="imP">معاينة</button> <button class="btn light" id="imC">إلغاء</button><div id="imR"></div></div>`;
    $("#imC").onclick = () => { box.innerHTML = ""; };
    const pd = (s) => { s = toEn(String(s || "")).trim(); let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/); if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
      m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/); return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : null; };
    $("#imP").onclick = async () => {
      const rows = (await allPosts(true)).filter((r) => r.cat === cat), plan = [], miss = [];
      $("#imT").value.split("\n").map((l) => l.split("\t")).filter((c) => c[0] && c[0].trim()).forEach((c) => {
        const n = norm(c[0]).replace(/\s+/g, " ").trim(), hit = rows.filter((r) => norm(r.name).replace(/\s+/g, " ").trim() === n);
        const s = pd(c[1]), e = pd(c[2]), d = pd(c[3]);
        if (hit.length === 1 && (s || e)) plan.push({ r: hit[0], s, e, d }); else miss.push(c[0].trim());
      });
      $("#imR").innerHTML = `<div class="msg">هيتحدث ${plan.length} سجل.${miss.length ? ` مش لاقي أو التاريخ غلط: ${miss.length} (${esc(miss.slice(0, 8).join("، "))}${miss.length > 8 ? "…" : ""})` : ""}</div>
        ${plan.length ? `<button class="btn gold" id="imA">تطبيق</button>` : ""}`;
      const a = $("#imA"); if (a) a.onclick = async () => {
        for (const p of plan) { const u = {}; if (p.s) u.start_date = p.s; if (p.e) u.end_date = p.e; if (p.d) u.dec_date = p.d;
          const { error } = await sb.from("posts").update(u).eq("id", p.r.id); if (error) return alertBox(`${p.r.name}: ${error.message}`); }
        alertBox(`تم تحديث ${plan.length} سجل ✓`); route();
      };
    };
  }


  // ================================================================ البحث الشامل
  async function pageSearch(params) {
    const q0 = (params.get("q") || "").trim(), q = toEn(q0).replace(/[%,()]/g, "").trim();
    document.title = "بحث شامل — نظام عمليات الموارد البشرية";
    const main = shell("", `<div class="card"><h2>بحث شامل: «${esc(q0)}»</h2><div id="gsr"><div class="empty">جاري البحث في كل الشاشات…</div></div></div>`);
    if (q.length < 2) { $("#gsr").innerHTML = `<div class="empty">اكتب كلمتين على الأقل.</div>`; return; }
    const words = norm(q).split(" ").filter(Boolean), num = /^\d+$/.test(q);
    const jobs = [];
    let eq = sb.from("employees").select("id,full_name,national_id,work_entity,job_title,current_post,service_status").eq("archived", false).limit(30);
    eq = num ? eq.like("national_id", `%${q}%`) : words.reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), eq);
    jobs.push(["العاملون", eq, (r) => `<a href="#/employee/${r.id}">${esc(r.full_name)}</a> <span class="hint">${esc(r.national_id || "")} — ${esc(JOB(r))} — ${esc(r.work_entity || "")}${r.service_status !== "بالخدمة" ? " — " + esc(r.service_status) : ""}</span>`]);
    if (can("correspondence")) jobs.push(["الصادر والوارد", sb.from("topics").select("id,direction,reg_no,subject,person_name,status").eq("archived", false)
      .or(`subject.ilike.%${q}%,person_name.ilike.%${q}%,reg_no.ilike.%${q}%,person_nid.ilike.%${q}%`).limit(20), (r) => `<a href="#/topic/${r.id}">${esc(r.direction)} ${esc(r.reg_no || "")}: ${esc(r.subject)}</a> <span class="hint">${esc(r.person_name || "")}</span>`]);
    if (can("leadership")) jobs.push(["الوظائف القيادية والإشرافية", sb.from("posts").select("id,name,title,place,end_date").eq("archived", false).or(`name.ilike.%${q}%,title.ilike.%${q}%,place.ilike.%${q}%`).limit(20),
      (r) => `<a href="#/lead?q=${encodeURIComponent(r.name)}">${esc(r.name)}</a> <span class="hint">${esc(r.title || "")} — ${esc(r.place || "")} — حتى ${dmy(r.end_date)}</span>`]);
    if (can("academic")) jobs.push(["المناصب الأكاديمية", sb.from("academic_posts").select("id,name,post_type,faculty,department,end_date").eq("archived", false).or(`name.ilike.%${q}%,faculty.ilike.%${q}%,department.ilike.%${q}%`).limit(20),
      (r) => `<a href="#/acad?q=${encodeURIComponent(r.name)}">${esc(r.name)}</a> <span class="hint">${esc(r.post_type || "")} — ${esc(r.faculty || "")} ${esc(r.department || "")} — حتى ${dmy(r.end_date)}</span>`]);
    jobs.push(["الرسائل", sb.from("v_my_threads").select("id,subject,last_at").ilike("subject", `%${q}%`).limit(20), (r) => `<a href="#/msg/${r.id}">${esc(r.subject)}</a> <span class="hint">${new Date(r.last_at).toLocaleDateString("ar-EG")}</span>`]);
    const res = await Promise.all(jobs.map((j) => j[1].then((x) => x).catch(() => ({ data: [] }))));
    if (!document.body.contains(main)) return;
    const html = jobs.map((j, i) => { const d = (res[i] && res[i].data) || []; return d.length ? `<h3>${j[0]}${j[0] === "المناصب الأكاديمية" ? "" : ` <span class="badge">${d.length}</span>`}</h3><ul style="line-height:2">${d.map((r) => `<li>${j[2](r)}</li>`).join("")}</ul>` : ""; }).join("");
    $("#gsr").innerHTML = html || `<div class="empty">مفيش نتايج.</div>`;
  }

  // ================================================================ التقرير الشهري
  async function pageMonthly(params) {
    if (!(hrView() || has("hr_monthly"))) { location.hash = "#/home"; return; }
    const now = new Date(), def = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`, m = params.get("m") || def;
    const a = `${m}-01`, b = iso(addD(addY(D(a), 0), new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate() - 1));
    document.title = "التقرير الشهري — نظام عمليات الموارد البشرية";
    const main = shell("#/monthly", `<div class="card"><h2>التقرير الشهري</h2><form id="mf2" class="filters no-print" style="grid-template-columns:1fr auto auto"><label>الشهر<input type="month" name="m" value="${m}"></label>
      <button class="btn">عرض</button><button type="button" class="btn light" id="mP">طباعة / PDF / Word</button></form><div id="mR"><div class="empty">جاري التجميع…</div></div></div>`);
    $("#mf2").onsubmit = (e) => { e.preventDefault(); location.hash = "#/monthly?m=" + e.target.m.value; };
    const cnt = (t, f) => f(sb.from(t).select("id", { count: "exact", head: true })).then((r) => r.count || 0).catch(() => 0);
    const items = [
      ["تعيينات جديدة", cnt("employees", (q) => q.gte("appointment_date", a).lte("appointment_date", b)), "#2e8b57"],
      ["قرارات إنهاء خدمة", cnt("terminations", (q) => q.eq("archived", false).gte("termination_date", a).lte("termination_date", b)), "#6c3fa0"],
      ["إجازات بدأت", cnt("leaves", (q) => q.eq("archived", false).gte("start_date", a).lte("start_date", b)), "#d4a017"],
      ["إجازات انتهت", cnt("leaves", (q) => q.eq("archived", false).gte("end_date", a).lte("end_date", b)), "#e67e22"],
      ["ندب بدأ", cnt("secondments", (q) => q.eq("archived", false).gte("start_date", a).lte("start_date", b)), "#16a085"],
      ["جزاءات صدرت", cnt("penalties", (q) => q.eq("archived", false).gte("decision_date", a).lte("decision_date", b)), "#c0392b"],
      ["جزاءات مُحيت", cnt("penalties", (q) => q.eq("archived", false).gte("erasure_date", a).lte("erasure_date", b)), "#7f8c8d"],
      ["ترقيات", cnt("promotions", (q) => q.eq("archived", false).gte("effective_date", a).lte("effective_date", b)), "#1f4e79"],
      ["موضوعات واردة/صادرة", cnt("topics", (q) => q.eq("archived", false).gte("reg_date", a).lte("reg_date", b)), "#2980b9"],
      ["إفادات وبيانات حالة اتطبعت", cnt("service_docs_log", (q) => q.gte("created_at", a).lte("created_at", b + "T23:59:59")), "#8e44ad"],
      ["وظائف قيادية/إشرافية انتهت مدتها", cnt("posts", (q) => q.eq("archived", false).gte("end_date", a).lte("end_date", b)), "#b03a2e"],
      ["مرات دخول المستخدمين", cnt("login_log", (q) => q.gte("at", a).lte("at", b + "T23:59:59")), "#34495e"]];
    const vals = await Promise.all(items.map((x) => x[1]));
    if (!document.body.contains(main)) return;
    const mname = new Date(a).toLocaleDateString("ar-EG", { month: "long", year: "numeric" });
    $("#mR").innerHTML = `<p>ملخص شهر <b>${mname}</b> (من ${dm(a)} إلى ${dm(b)})</p><div class="kpis">${items.map((x, i) => `<div class="kpi" style="background:${x[2]}"><b>${fmt(vals[i])}</b><span>${x[0]}</span></div>`).join("")}</div>`;
    $("#mP").onclick = () => { const w = openDoc("التقرير الشهري");
      fillDoc(w, "التقرير الشهري " + m, [reportPage({ key: "admin", title: `التقرير الشهري — ${mname}`, sub: `من ${dm(a)} إلى ${dm(b)}`, cols: ["البند", "العدد"], rows: items.map((x, i) => [x[0], vals[i]]) })]); };
  }

  // ================================================================ كارنيه الموظف (بطاقة تعريف للطباعة)
  function shrinkImg(file) {
    return new Promise((res, rej) => { const img = new Image(), u = URL.createObjectURL(file);
      img.onload = () => { const W = 360, H = 450, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
        const sc = Math.max(W / img.width, H / img.height), w = img.width * sc, h = img.height * sc; g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
        URL.revokeObjectURL(u); c.toBlob((b) => b ? res(b) : rej(new Error("الصورة مش سليمة")), "image/jpeg", 0.85); };
      img.onerror = () => { URL.revokeObjectURL(u); rej(new Error("الصورة مش سليمة")); }; img.src = u; });
  }
  async function pageCards(params) {
    if (!(hrAdm() || has("hr_cards"))) { location.hash = "#/home"; return; }
    document.title = "كارنيهات العاملين — نظام عمليات الموارد البشرية";
    shell("#/cards", `<div class="card no-print"><h2>صور العاملين</h2><p class="hint">سمّي كل صورة بالرقم القومي بتاع صاحبها (مثال: <bdi>28501010101010.jpg</bdi>)، وبعدين اختار الصور كلها مرة واحدة من هنا. السيستم بيصغّرها لوحده ويربط كل صورة بصاحبها. لو رفعت صورة لنفس الرقم تاني بتحل محل القديمة.</p>
      <label class="btn light" style="cursor:pointer">اختيار الصور ورفعها<input type="file" id="phf" accept="image/jpeg,image/png" multiple style="display:none"></label> <span id="phm"></span></div>
      <div class="card"><h2>طباعة كارنيه الموظف</h2><p class="hint">اختار موظف واحد أو جهة عمل كاملة، وبعدين «طباعة». كل صفحة A4 فيها 10 كارنيهات بمقاس البطاقة (8.6 × 5.4 سم) بالشعار والاسم والوظيفة وجهة العمل والرقم القومي والصورة لو مرفوعة.</p>
      <form id="cf" class="filters" style="grid-template-columns:2fr 2fr auto"><label>موظف (الاسم أو الرقم القومي)<input id="cq" autocomplete="off"><select id="cqs" size="5" style="display:none"></select></label>
        <label>أو جهة عمل كاملة<input name="ent" list="cents"><datalist id="cents"></datalist></label><button class="btn gold">طباعة</button></form><div id="cl" class="hint"></div></div>`);
    $("#phf").onchange = async (ev) => {
      const files = [...ev.target.files]; ev.target.value = ""; if (!files.length) return;
      const m = $("#phm"); let ok = 0; const bad = [], nomatch = [];
      const nids = files.map((x) => toEn(x.name).replace(/\.[^.]+$/, "").replace(/\D/g, ""));
      const known = new Set(); for (let i = 0; i < nids.length; i += 200) { const part = nids.slice(i, i + 200).filter((n) => n.length === 14); if (!part.length) continue; const { data } = await sb.from("employees").select("national_id").in("national_id", part); (data || []).forEach((r) => known.add(r.national_id)); }
      for (let i = 0; i < files.length; i++) {
        const nid = nids[i]; m.textContent = `جاري الرفع… ${i + 1} من ${files.length}`;
        if (nid.length !== 14) { bad.push(files[i].name); continue; }
        if (!known.has(nid)) { nomatch.push(files[i].name); continue; }
        try { const blob = await shrinkImg(files[i]); const { error } = await sb.storage.from("photos").upload(`${nid}.jpg`, blob, { contentType: "image/jpeg", upsert: true }); if (error) throw error; ok++; }
        catch (er) { bad.push(`${files[i].name} (${er.message || er})`); }
      }
      m.innerHTML = `<b style="color:#067647">اترفع ${ok} صورة ✓</b>${nomatch.length ? `<div class="hint" style="color:#b54708">رقم قومي مش موجود في السيستم: ${nomatch.map(esc).join("، ")}</div>` : ""}${bad.length ? `<div class="hint" style="color:#b42318">ما اترفعتش (اسم الملف لازم يكون الرقم القومي 14 رقم): ${bad.map(esc).join("، ")}</div>` : ""}`;
    };
    workEntities().then((l) => { $("#cents").innerHTML = (l || []).map((x) => `<option value="${esc(x)}">`).join(""); }).catch(() => {});
    let picked = []; const qi = $("#cq"), sl = $("#cqs"); let t;
    const show = () => { $("#cl").innerHTML = picked.length ? `المختارين: ${picked.map((e) => esc(e.full_name)).join("، ")} <a href="#" id="cclr">مسح</a>` : ""; const c = $("#cclr"); if (c) c.onclick = (e) => { e.preventDefault(); picked = []; show(); }; };
    qi.oninput = () => { clearTimeout(t); t = setTimeout(async () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      let qb = sb.from("employees").select("id,full_name,national_id,job_title,current_post,job_level,work_entity,insurance_no").eq("archived", false).limit(12);
      qb = /^\d+$/.test(q) ? qb.like("national_id", `${q}%`) : norm(q).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
      const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
    sl.onchange = () => { const e = sl._d[+sl.value]; if (!picked.find((x) => x.id === e.id)) picked.push(e); qi.value = ""; sl.style.display = "none"; show(); };
    const pre = params.get("e");
    if (pre) { const { data } = await sb.from("employees").select("id,full_name,national_id,job_title,current_post,job_level,work_entity,insurance_no").eq("id", pre).maybeSingle(); if (data) { picked = [data]; show(); } }
    $("#cf").onsubmit = async (ev) => {
      ev.preventDefault(); let list = picked.slice();
      const ent = ev.target.ent.value.trim();
      if (ent) list = list.concat(await fetchAll("employees", "id,full_name,national_id,job_title,current_post,job_level,work_entity,insurance_no", (q) => q.eq("archived", false).eq("service_status", "بالخدمة").eq("work_entity", ent)));
      if (!list.length) return alertBox("اختار موظف أو جهة عمل.");
      const w = openDoc("كارنيهات"), ph = {}; const qc = await cardCodes("employees", list.map((e) => e.id));
      for (let i = 0; i < list.length; i += 100) { const paths = list.slice(i, i + 100).filter((e) => e.national_id).map((e) => `${e.national_id}.jpg`);
        if (!paths.length) continue; const { data } = await sb.storage.from("photos").createSignedUrls(paths, 3600); (data || []).forEach((x) => { if (x && x.signedUrl && !x.error) ph[(x.path || "").replace(/\.jpg$/, "")] = x.signedUrl; }); }
      const front = (e) => `<div class="idc"><div class="idh"><img src="${LOGO()}"><div><b>جامعة العاصمة</b><br>الإدارة العامة لعمليات الموارد البشرية</div></div>
        <div class="idb">${ph[e.national_id] ? `<img class="idp" src="${ph[e.national_id]}" style="object-fit:cover;border:1pt solid #12365a">` : '<div class="idp">صورة</div>'}<div class="idt"><b style="font-size:11.5pt">${esc(e.full_name)}</b><br>${e.current_post ? esc(e.current_post) : `${esc(e.job_title || "")} ${esc(e.job_level || "")}`}<br>${esc(e.work_entity || "")}<br>الرقم القومي: <bdi>${esc(e.national_id || "")}</bdi><br>الكود التأميني: <bdi>${esc(e.insurance_no || "—")}</bdi></div></div></div>`;
      const back = (e) => `<div class="idc idk">${cardQrImg(qc[e.id])}<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i><i class="bl b4"></i><div class="disc"></div><img class="lg3d" src="${LOGO()}">
        <div class="idn"><b>الإدارة العامة لعمليات الموارد البشرية</b><span>جامعة العاصمة</span></div></div>`;
      const css = `<style>@page{size:A4;margin:5mm}.idsheet{display:grid;grid-template-columns:86mm 86mm;gap:3mm 6mm;justify-content:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        .cpg{width:178mm;margin:8px auto;page-break-after:always;background:#fff}.idc{box-sizing:border-box;width:86mm;height:54mm;border:1.2pt solid #12365a;border-radius:3mm;overflow:hidden;font-family:Tahoma,Arial;font-size:8.5pt;background:#fff;page-break-inside:avoid;position:relative}
        .idh{background:#12365a;color:#fff;display:flex;gap:2mm;align-items:center;padding:1.5mm 3mm;font-size:8pt;line-height:1.35}.idh img{height:10mm;background:#fff;border-radius:2mm;padding:.5mm}
        .idb{display:flex;gap:3mm;padding:2.5mm 3mm}.idp{width:20mm;height:25mm;border:1pt dashed #999;display:flex;align-items:center;justify-content:center;color:#999;flex:none}.idt{line-height:1.55}
        .idk{background:linear-gradient(135deg,#0d2a4a 0%,#1d5a8a 55%,#0f3f66 100%);border-color:#0d2a4a}.idk .bl{position:absolute;border-radius:50%;filter:blur(6mm);opacity:.9}
        .idk .b1{width:34mm;height:34mm;left:-8mm;top:-10mm;background:#d4b56a}.idk .b2{width:38mm;height:30mm;right:-10mm;bottom:-8mm;background:#19a3a0}.idk .b3{width:26mm;height:26mm;right:6mm;top:-9mm;background:#7a9fd1;opacity:.75}.idk .b4{width:30mm;height:22mm;left:4mm;bottom:-10mm;background:#c0463a;opacity:.55}
        .idk .disc{position:absolute;left:50%;top:5mm;width:31mm;height:31mm;margin-left:-15.5mm;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0%,#eaf0f7 55%,#b7c6d9 100%);box-shadow:0 2mm 3.5mm rgba(0,0,0,.4),inset 0 -1.2mm 2.5mm rgba(0,0,0,.18),inset 0 1mm 1.5mm rgba(255,255,255,.9)}
        .idk .lg3d{position:absolute;left:50%;top:8.5mm;height:24mm;transform:translateX(-50%);filter:drop-shadow(0 1mm .8mm rgba(0,0,0,.4))}
        .idk .idn{position:absolute;left:0;right:0;bottom:0;padding:2mm 3mm 2.2mm;text-align:center;color:#fff;background:linear-gradient(0deg,rgba(6,24,44,.78),rgba(6,24,44,0));text-shadow:0 .3mm .8mm rgba(0,0,0,.6)}.idk .idn b{display:block;font-size:9.5pt;line-height:1.35}.idk .idn span{font-size:7.5pt;opacity:.9}</style>`;
      const pages = []; for (let i = 0; i < list.length; i += 5) pages.push(`<div class="cpg"><div class="idsheet">${list.slice(i, i + 5).map((e) => front(e) + back(e)).join("")}</div></div>`);
      fillDoc(w, "كارنيهات العاملين", [css, ...pages]);
    };
  }

  // ================================================================ سجل الدخول (مدير النظام)
  async function pageLogins() {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    const main = shell("#/admin", `<div class="card">${adminTabs("logins")}<h2>سجل دخول المستخدمين</h2><div id="lgx"><div class="empty">جاري التحميل…</div></div></div>`);
    await staff();
    const { data, error } = await sb.from("login_log").select("*").order("at", { ascending: false }).limit(300);
    if (!document.body.contains(main)) return;
    if (error) { $("#lgx").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    $("#lgx").innerHTML = data.length ? `<div class="table-wrap"><table><thead><tr><th>المستخدم</th><th>الوقت</th><th>الجهاز / المتصفح</th></tr></thead><tbody>
      ${data.map((r) => `<tr><td>${esc(staffName(r.user_id))}</td><td>${new Date(r.at).toLocaleString("ar-EG")}</td><td class="hint">${esc((r.device || "").slice(0, 90))}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">لسه مفيش دخول مسجل.</div>`;
  }

  function pageSoon(hash) {
    const m = MENU.find((x) => x.href === hash);
    if (!m || !m.show()) { location.hash = "#/home"; return; }
    shell(hash, `<div class="card soon-box"><h2>${m.label}</h2>
      <p>هذه الشاشة قيد الإنشاء وستُضاف في الخطوات التالية: تسجيل فردي وجماعي (معاينة ثم تطبيق) ورفع القرارات الممسوحة.</p>
      <p>حاليًا يمكنك الاطلاع على كل ${m.label} لأي موظف من <a href="#/employees">دليل العاملين</a> ← ملف الموظف.</p></div>`);
  }

  // ---------------------------------------------------------------- التوجيه

  // ================================================================ الطلبات الإلكترونية
  // الجهة تقدّم الطلب وترفع المستندات ← المختص يراجع كل مستند ← مدير الإدارة ← المدير العام ← (رئيس الجامعة / اللجنة) ← إصدار القرار
  const RQ_STATUS = { draft: "مسودة — لسه ما اتقدمش", review: "عند المختص للمراجعة", returned: "راجع للجهة للاستيفاء", manager: "عند مدير الإدارة",
    gm: "عند المدير العام", extra: "في انتظار موافقة إضافية", decision: "جاري إصدار القرار", done: "صدر القرار", rejected: "مرفوض", cancelled: "ملغي" };
  const RQ_COLOR = { draft: "#98a2b3", review: "#1f6fb2", returned: "#d9822b", manager: "#6941c6", gm: "#12365a", extra: "#7a5af8", decision: "#0e9384", done: "#067647", rejected: "#b42318", cancelled: "#667085" };
  const RQ_FIELDS = {
    renew: ["نوع الطلب", (v) => `<select name="renew"><option ${v === "منح" ? "selected" : ""}>منح</option><option ${v === "تجديد" ? "selected" : ""}>تجديد</option></select>`],
    direction: ["بالداخل / بالخارج", (v) => `<select name="direction"><option value="">—</option><option ${v === "بالداخل" ? "selected" : ""}>بالداخل</option><option ${v === "بالخارج" ? "selected" : ""}>بالخارج</option></select>`],
    destination: ["الجهة أو الدولة", (v) => `<input name="destination" value="${esc(v || "")}">`],
    start_date: ["من تاريخ", (v) => `<input type="date" name="start_date" value="${esc(v || "")}">`],
    end_date: ["إلى تاريخ", (v) => `<input type="date" name="end_date" value="${esc(v || "")}">`],
    event_date: ["تاريخ الواقعة (الوفاة / بلوغ السن / الاستقالة / بداية الانقطاع)", (v) => `<input type="date" name="event_date" value="${esc(v || "")}">`],
    qualification: ["المؤهل الأعلى", (v) => `<input name="qualification" value="${esc(v || "")}">`],
    month: ["عن شهر", (v) => `<input type="month" name="month" value="${esc(v || "")}">`],
    notes: ["ملاحظات", (v) => `<textarea name="notes" rows="2">${esc(v || "")}</textarea>`],
  };
  const entityOnly = () => !!state.profile && state.profile.roles.length === 1 && state.profile.roles[0] === "entity";
  let rqCache = null;
  async function rqMeta(force) {
    if (rqCache && !force && Date.now() - rqCache.t < 120000) return rqCache;
    const [{ data: types }, { data: mgrs }, { data: eu }] = await Promise.all([
      sb.from("req_types").select("*").order("sort"),
      sb.from("req_section_managers").select("section,user_id"),
      sb.from("entity_users").select("entities").eq("user_id", state.profile.id).maybeSingle()]);
    const T = {}; (types || []).forEach((t) => { T[t.code] = t; });
    return (rqCache = { t: Date.now(), types: types || [], T, mgrs: mgrs || [], mine: (eu && eu.entities) || [] });
  }
  const rqIsRev = (t) => has(t.review_role);
  const rqIsMgr = (M, t) => hrAdm() || M.mgrs.some((m) => m.section === t.section && m.user_id === state.profile.id);
  const rqIsOwn = (M, r) => has("entity") && M.mine.includes(r.entity);
  const rqLate = (r, t) => !["draft", "done", "rejected", "cancelled"].includes(r.status) && (Date.now() - new Date(r.stage_at)) / 864e5 > (t ? t.sla_days : 7);
  const rqDays = (r) => Math.max(0, Math.floor((Date.now() - new Date(r.stage_at)) / 864e5));
  const rqBadge = (s, t) => `<span class="badge" style="background:${RQ_COLOR[s]};color:#fff;white-space:nowrap">${s === "extra" && t && t.extra_label ? "في انتظار: " + esc(t.extra_label) : RQ_STATUS[s]}</span>`;
  function rqStages(M, t) {
    const L = [["draft", "تقديم الطلب"], ["review", "مراجعة المستندات"]];
    if (M.mgrs.some((m) => m.section === t.section)) L.push(["manager", "موافقة مدير الإدارة"]);
    L.push(["gm", "موافقة المدير العام"]);
    if (t.extra_label) L.push(["extra", t.extra_label]);
    L.push(["decision", "إصدار القرار"], ["done", "تم"]);
    return L;
  }
  function rqStepper(M, t, r) {
    const L = rqStages(M, t), cur = r.status === "returned" ? "review" : r.status;
    let idx = L.findIndex(([k]) => k === cur); if (r.status === "done") idx = L.length - 1;
    const stop = ["rejected", "cancelled"].includes(r.status);
    return `<div class="rqstep">${L.map(([k, l], i) => { const st = stop ? (i === 0 ? "ok" : "off") : i < idx || r.status === "done" ? "ok" : i === idx ? (r.status === "returned" ? "warn" : "now") : "off";
      return `<div class="rs ${st}"><span>${st === "ok" ? "✓" : i + 1}</span><b>${esc(l)}</b>${i === idx && r.status === "returned" ? "<i>راجع للاستيفاء</i>" : ""}</div>`; }).join("")}
      ${stop ? `<div class="rs bad"><span>✗</span><b>${RQ_STATUS[r.status]}</b></div>` : ""}</div>`;
  }
  function shrinkDoc(file) {
    if (file.type === "application/pdf") return Promise.resolve(file);
    return new Promise((res, rej) => { const img = new Image(), u = URL.createObjectURL(file);
      img.onload = () => { const M = 1700, sc = Math.min(1, M / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        c.toBlob((b) => b ? res(b) : rej(new Error("الصورة مش سليمة")), "image/jpeg", 0.8); };
      img.onerror = () => { URL.revokeObjectURL(u); rej(new Error("الصورة مش سليمة")); }; img.src = u; });
  }
  async function rqOpenFile(path) {
    const { data, error } = await sb.storage.from("requests").createSignedUrl(path, 600);
    if (error) alertBox("تعذّر فتح الملف: " + error.message); else window.open(data.signedUrl, "_blank", "noopener");
  }

  // ---------- القائمة
  async function pageReq(params) {
    document.title = "الطلبات الإلكترونية — نظام عمليات الموارد البشرية";
    const M = await rqMeta(true).catch(() => null);
    if (!M) { shell("#/req", `<div class="card"><div class="msg err">شاشة الطلبات محتاجة تحديث قاعدة البيانات (الإصدار 25). شغّل update_all.py.</div></div>`); return; }
    const own = has("entity"), tabs = [];
    if (own) tabs.push(["mine", "طلبات جهتي"]);
    if (!entityOnly()) tabs.push(["todo", "محتاج إجراء مني"], ["all", "كل الطلبات"], ["stats", "الإحصائيات"]);
    if (hrAdm()) tabs.push(["settings", "الإعدادات"]);
    const tab = tabs.some(([k]) => k === params.get("t")) ? params.get("t") : tabs[0][0];
    const main = shell("#/req", `<div class="card"><div class="emp-head"><h2>الطلبات الإلكترونية</h2>${own || hrAdm() || M.types.some(rqIsRev) ? `<a class="btn gold no-print" href="#/req/new">+ طلب جديد</a>` : ""}</div>
      <p class="hint">الجهة بتقدّم الطلب وترفع مستنداته، والمختص بيراجع كل مستند، وبعدها الموافقات، وفي الآخر صدور القرار — وكل خطوة متسجلة بالتاريخ واسم اللي عملها.</p>
      <div class="tabs no-print">${tabs.map(([k, l]) => `<a class="tab ${k === tab ? "on" : ""}" href="#/req?t=${k}">${l}</a>`).join("")}</div><div id="rqBox"><div class="empty">جاري التحميل…</div></div></div>`);
    const box = $("#rqBox");
    if (tab === "settings") return rqSettings(box, M);
    if (tab === "stats") return rqStats(box, M);
    const st0 = params.get("s") || "", sec0 = params.get("sec") || "", q0 = params.get("q") || "";
    let q = sb.from("requests").select("id,ref_no,type_code,employee_id,entity,status,stage_at,updated_at,created_at,employees(full_name,national_id)").order("updated_at", { ascending: false }).limit(500);
    if (tab === "mine") q = q.in("entity", M.mine.length ? M.mine : ["—"]);
    if (tab === "todo") { const { data: qq } = await sb.rpc("req_my_queue"); const ids = (qq || []).map((x) => x.id); q = q.in("id", ids.length ? ids : [-1]); }
    if (st0) q = q.eq("status", st0);
    if (sec0) q = q.in("type_code", M.types.filter((t) => t.section === sec0).map((t) => t.code));
    const { data, error } = await q;
    if (error) { box.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    let L = data || [];
    if (q0) { const n = norm(toEn(q0)); L = L.filter((r) => (r.ref_no || "").includes(q0) || norm((r.employees && r.employees.full_name) || "").includes(n) || ((r.employees && r.employees.national_id) || "").includes(toEn(q0)) || norm(r.entity).includes(n)); }
    const secs = [...new Set(M.types.map((t) => t.section))];
    box.innerHTML = `<form id="rqf" class="filters no-print" style="grid-template-columns:2fr 1.2fr 1.2fr auto"><input type="hidden" name="t" value="${tab}">
        <label>بحث (رقم الطلب / الاسم / الرقم القومي / الجهة)<input name="q" value="${esc(q0)}"></label>
        <label>الحالة<select name="s"><option value="">الكل</option>${Object.entries(RQ_STATUS).map(([k, v]) => `<option value="${k}" ${k === st0 ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <label>القسم<select name="sec"><option value="">الكل</option>${secs.map((s) => `<option ${s === sec0 ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      ${L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>رقم الطلب</th><th>النوع</th><th>الموظف</th><th>الجهة</th><th>الحالة</th><th>في المرحلة من</th><th>آخر تحديث</th></tr></thead><tbody>
        ${L.map((r) => { const t = M.T[r.type_code] || {}, late = rqLate(r, t); return `<tr${late ? ' style="background:#fef3f2"' : ""}><td class="num"><a href="#/req/${r.id}"><b>${esc(r.ref_no)}</b></a></td><td class="pt">${esc(t.name || r.type_code)}<div class="hint">${esc(t.section || "")}</div></td>
          <td class="pn">${r.employees ? esc(r.employees.full_name) : "—"}${r.employees ? `<div class="hint">${esc(r.employees.national_id || "")}</div>` : ""}</td><td>${esc(r.entity)}</td><td>${rqBadge(r.status, t)}</td>
          <td class="num">${["done", "rejected", "cancelled"].includes(r.status) ? "—" : `${rqDays(r)} يوم${late ? ' <b style="color:#b42318">متأخر</b>' : ""}`}</td><td class="num">${dmy((r.updated_at || "").slice(0, 10))}</td></tr>`; }).join("")}</tbody></table></div>
        <p class="hint">العدد: ${L.length}${L.length === 500 ? " (ظاهر آخر 500)" : ""}</p>` : `<div class="empty">${tab === "todo" ? "مفيش طلبات مستنية إجراء منك ✓" : "مفيش طلبات."}</div>`}`;
    $("#rqf").onsubmit = (e) => { e.preventDefault(); const u = new URLSearchParams(new FormData(e.target)); [...u.keys()].forEach((k) => { if (!u.get(k)) u.delete(k); }); location.hash = "#/req?" + u; };
  }

  // ---------- طلب جديد
  async function pageReqNew(params) {
    document.title = "طلب جديد — الطلبات الإلكترونية";
    const M = await rqMeta(true);
    const allowed = M.types.filter((t) => t.active && (has("entity") || rqIsRev(t)));
    const code = params.get("type"), t = code && M.T[code];
    if (!t) {
      const secs = [...new Set(allowed.map((x) => x.section))];
      shell("#/req", `<div class="card"><div class="emp-head"><h2>طلب جديد — اختار نوع الطلب</h2><a class="btn light" href="#/req">رجوع</a></div>
        ${secs.map((s) => `<h3 style="margin:14px 0 6px;color:var(--navy)">${esc(s)}</h3><div class="tiles">${allowed.filter((x) => x.section === s).map((x) => `<a class="tile" href="#/req/new?type=${x.code}"><strong>${esc(x.name)}</strong>
          <span>${x.docs.length} مستند (${x.docs.filter((d) => d.req).length} إجباري)${x.extra_label ? ` — يحتاج: ${esc(x.extra_label)}` : ""}</span></a>`).join("")}</div>`).join("") || `<div class="empty">مفيش أنواع طلبات متاحة لحسابك. لو انت مسؤول جهة، اطلب من مدير النظام يربط حسابك بالجهة.</div>`}</div>`);
      return;
    }
    const ents = has("entity") && !hrAdm() ? M.mine : await workEntities();
    const main = shell("#/req", `<div class="card"><div class="emp-head"><h2>طلب جديد: ${esc(t.name)}</h2><a class="btn light" href="#/req/new">تغيير النوع</a></div>
      ${t.lead_note ? `<div class="msg" style="background:#fffaeb;border-color:#fedf89">⏰ ${esc(t.lead_note)}</div>` : ""}
      <div id="nmsg"></div>
      <form id="nf" class="filters" style="grid-template-columns:repeat(3,1fr)">
        <label>الجهة المقدِّمة<select name="entity" required>${ents.length === 1 ? "" : `<option value="">— اختار —</option>`}${ents.map((x) => `<option>${esc(x)}</option>`).join("")}</select></label>
        ${t.per_employee ? `<label style="grid-column:span 2">الموظف (الاسم أو الرقم القومي)<input id="nq" autocomplete="off"><select id="nqs" size="6" style="display:none;width:100%"></select></label>` : ""}
        ${t.fields.map((k) => RQ_FIELDS[k] ? `<label${k === "notes" ? ' style="grid-column:1/-1"' : ""}>${RQ_FIELDS[k][0]}${RQ_FIELDS[k][1]("")}</label>` : "").join("")}
        <div id="nchk" style="grid-column:1/-1"></div>
        <div style="grid-column:1/-1"><button class="btn" id="nbtn">حفظ الطلب والانتقال لرفع المستندات</button></div></form>
      <h3>المستندات المطلوبة</h3><ol>${t.docs.map((d) => `<li>${esc(d.l)}${d.req ? ' <b style="color:#b42318">*</b>' : ' <span class="hint">(حسب الحالة)</span>'}</li>`).join("")}</ol>
      <p class="hint">المستندات بترفعها في الخطوة الجاية: PDF أو صورة (الصور بتتصغّر لوحدها). الطلب بيتحفظ كمسودة لحد ما تدوس «تقديم الطلب».</p></div>`);
    const f = $("#nf"); let emp = null;
    if (t.per_employee) {
      let tm; const qi = $("#nq"), sl = $("#nqs");
      qi.oninput = () => { emp = null; $("#nchk").innerHTML = ""; clearTimeout(tm); tm = setTimeout(async () => { const s = toEn(qi.value).trim(); if (s.length < 2) { sl.style.display = "none"; return; }
        let qb = sb.from("employees").select("id,full_name,national_id,work_entity,job_title,current_post,service_status,birth_date").eq("archived", false).limit(12);
        if (f.entity.value) qb = qb.eq("work_entity", f.entity.value);
        qb = /^\d+$/.test(s) ? qb.like("national_id", `${s}%`) : norm(s).split(" ").reduce((a, w) => a.ilike("full_name_norm", `%${w}%`), qb);
        const { data } = await qb; sl._d = data || []; sl.innerHTML = sl._d.map((e, i) => `<option value="${i}">${esc(e.full_name)} — ${esc(e.national_id || "")} — ${esc(e.work_entity || "")}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; }, 300); };
      sl.onchange = async () => { emp = sl._d[+sl.value]; qi.value = `${emp.full_name} — ${emp.national_id || ""}`; sl.style.display = "none"; if (!f.entity.value && emp.work_entity && [...f.entity.options].some((o) => o.value === emp.work_entity)) f.entity.value = emp.work_entity; $("#nchk").innerHTML = await rqChecks(t, emp); };
    }
    f.onsubmit = async (e) => {
      e.preventDefault(); const btn = $("#nbtn"), msg = $("#nmsg");
      if (t.per_employee && !emp) { msg.innerHTML = `<div class="msg err">اختار الموظف من القائمة اللي بتظهر تحت خانة البحث.</div>`; return; }
      const details = {}; t.fields.forEach((k) => { if (f[k] && String(f[k].value).trim()) details[k] = String(f[k].value).trim(); });
      if (details.start_date && details.end_date && details.end_date < details.start_date) { msg.innerHTML = `<div class="msg err">تاريخ النهاية قبل تاريخ البداية.</div>`; return; }
      btn.disabled = true;
      const { data, error } = await sb.from("requests").insert({ type_code: t.code, employee_id: emp ? emp.id : null, entity: f.entity.value, details, status: "draft" }).select("id").single();
      btn.disabled = false;
      if (error) { msg.innerHTML = `<div class="msg err">${/requests_open_uniq|duplicate/.test(error.message) ? "فيه طلب مفتوح من نفس النوع للموظف ده بالفعل — دوّر عليه في قائمة الطلبات." : esc(error.message)}</div>`; return; }
      location.hash = "#/req/" + data.id;
    };
  }
  // فحص أوتوماتيك من بيانات السيستم قبل التقديم
  async function rqChecks(t, e) {
    const out = [], tdy = today();
    if (e.service_status && e.service_status !== "بالخدمة") out.push(["err", `حالة الموظف في السيستم: «${e.service_status}».`]);
    const { data: open } = await sb.from("requests").select("id,ref_no,status").eq("employee_id", e.id).eq("type_code", t.code).not("status", "in", "(done,rejected,cancelled)");
    (open || []).forEach((r) => out.push(["err", `فيه طلب مفتوح من نفس النوع: <a href="#/req/${r.id}">${esc(r.ref_no)}</a> (${RQ_STATUS[r.status]}).`]));
    if (t.code === "term_pension" && e.birth_date) {
      const d = new Date(e.birth_date); d.setFullYear(d.getFullYear() + 60); const days = Math.round((d - new Date()) / 864e5);
      out.push([days > 120 ? "ok" : "warn", `بلوغ سن الستين يوم ${dm(d.toISOString().slice(0, 10))} (${days >= 0 ? "باقي " + days + " يوم" : "فات من " + -days + " يوم"}).${days < 120 && days >= 0 ? " المستندات المفروض توصل قبلها بـ 4 شهور." : ""}`]);
    }
    if (t.section === "الندب والنقل" && canRead.secondments()) {
      const { data } = await sb.from("secondments").select("start_date,end_date,destination_entity").eq("employee_id", e.id).eq("archived", false).gte("end_date", tdy).limit(3);
      (data || []).forEach((s) => out.push(["warn", `عنده ندب ساري لحد ${dm(s.end_date)}${s.destination_entity ? " — " + esc(s.destination_entity) : ""}.`]));
    }
    if (t.section === "الإجازات الخاصة" && canRead.leaves()) {
      const { data } = await sb.from("leaves").select("leave_type,start_date,end_date").eq("employee_id", e.id).eq("archived", false).gte("end_date", tdy).limit(3);
      (data || []).forEach((s) => out.push(["warn", `عنده إجازة سارية: ${esc(s.leave_type)} لحد ${dm(s.end_date)}.`]));
    }
    if (!out.length) out.push(["ok", "مفيش ملاحظات من بيانات السيستم على الموظف ده."]);
    const C = { ok: ["#ecfdf3", "#067647"], warn: ["#fffaeb", "#b54708"], err: ["#fef3f2", "#b42318"] };
    return `<div style="border-radius:10px;padding:8px 12px;background:#f6f8fb"><b>فحص من بيانات السيستم:</b>${out.map(([k, s]) => `<div style="background:${C[k][0]};color:${C[k][1]};padding:4px 8px;border-radius:6px;margin-top:4px">${s}</div>`).join("")}</div>`;
  }

  // ---------- صفحة الطلب
  async function pageReqOne(id) {
    const main = shell("#/req", `<div class="card"><div class="empty">جاري التحميل…</div></div>`);
    const M = await rqMeta(true);
    const [{ data: r, error }, { data: files }, { data: ev }] = await Promise.all([
      sb.from("requests").select("*,employees(id,full_name,national_id,work_entity,job_title,current_post,job_level,job_group,appointment_date,birth_date,cadre)").eq("id", id).maybeSingle(),
      sb.from("request_files").select("*").eq("request_id", id).order("id"),
      sb.from("request_events").select("*").eq("request_id", id).order("id")]);
    if (error || !r) { main.innerHTML = `<div class="card"><div class="msg err">الطلب مش موجود أو مش من صلاحياتك.</div><a class="btn light" href="#/req">رجوع</a></div>`; return; }
    const t = M.T[r.type_code], e = r.employees;
    document.title = `${r.ref_no} — ${t.name}`;
    const isRev = rqIsRev(t), isMgr = rqIsMgr(M, t), own = rqIsOwn(M, r), canEdit = ["draft", "returned"].includes(r.status) && (own || isRev);
    const latest = {}; (files || []).forEach((x) => { latest[x.doc_key] = x; });
    const older = (k) => (files || []).filter((x) => x.doc_key === k && x !== latest[k]);
    const docRow = (d, i) => { const f = latest[d.k];
      const rv = f && f.review === "ok" ? `<span class="badge" style="background:#067647;color:#fff">✓ سليم</span>` : f && f.review === "bad" ? `<span class="badge" style="background:#b42318;color:#fff">✗ ناقص</span>${f.review_note ? `<div class="hint" style="color:#b42318">${esc(f.review_note)}</div>` : ""}` : f ? `<span class="hint">لسه ما اتراجعش</span>` : "";
      return `<tr${f && f.review === "bad" ? ' style="background:#fef3f2"' : !f && d.req ? ' style="background:#fffaeb"' : ""}><td>${i + 1}</td><td>${esc(d.l)}${d.req ? ' <b style="color:#b42318">*</b>' : ""}</td>
        <td>${f ? `<a href="#" data-of="${esc(f.path)}">📄 ${esc(f.name || "فتح")}</a><div class="hint">${dmy(f.at.slice(0, 10))}</div>${older(d.k).length ? `<div class="hint">نسخ أقدم: ${older(d.k).map((o) => `<a href="#" data-of="${esc(o.path)}">${dmy(o.at.slice(0, 10))}</a>`).join("، ")}</div>` : ""}` : `<span class="hint">${d.req ? "مطلوب — لسه ما اترفعش" : "مش مرفوع"}</span>`}</td>
        <td>${rv}</td><td class="no-print">${canEdit ? `<label class="btn light sm" style="cursor:pointer">${f ? "استبدال" : "رفع"}<input type="file" data-up="${d.k}" accept="application/pdf,image/jpeg,image/png" style="display:none"></label>` : ""}
          ${r.status === "review" && isRev && f ? `<button class="btn light sm" data-ok="${f.id}">✓ سليم</button><button class="btn light sm" data-bad="${f.id}">✗ ناقص</button>` : ""}</td></tr>`; };
    const acts = [];
    if (canEdit) acts.push(["submit", r.status === "returned" ? "إعادة التقديم بعد الاستيفاء" : "تقديم الطلب", ""], ["cancel", "إلغاء الطلب", "light"]);
    if (r.status === "review" && isRev) acts.push(["accept", "قبول المستندات وتحويل للموافقة", ""], ["return", "إرجاع للجهة باستيفاء", "light"], ["reject", "رفض الطلب", "light"]);
    if (r.status === "review" && (own && !isRev)) acts.push(["cancel", "سحب الطلب", "light"]);
    if (r.status === "manager" && isMgr) acts.push(["accept", "موافقة مدير الإدارة", ""], ["return", "إرجاع للمراجعة", "light"], ["reject", "رفض", "light"]);
    if (r.status === "gm" && hrAdm()) acts.push(["accept", "موافقة المدير العام", ""], ["return", "إرجاع للمراجعة", "light"], ["reject", "رفض", "light"]);
    if (r.status === "extra" && (isRev || hrAdm())) acts.push(["accept", `تمت ${t.extra_label}`, ""], ["return", "إرجاع للمراجعة", "light"], ["reject", "رفض", "light"]);
    const dPairs = t.fields.filter((k) => k !== "notes" && r.details[k]).map((k) => [RQ_FIELDS[k] ? RQ_FIELDS[k][0] : k, /date/.test(k) ? dm(r.details[k]) : r.details[k]]);
    main.innerHTML = `<div class="card"><div class="emp-head"><div><h2 style="margin:0">${esc(t.name)}</h2><span class="badge">${esc(r.ref_no)}</span> ${rqBadge(r.status, t)} <span class="hint">${esc(t.section)} — ${esc(r.entity)}</span></div>
        <span class="no-print"><button class="btn light" id="rRc">إيصال استلام</button> ${isRev || hrAdm() ? `<button class="btn light" id="rMemo">مذكرة عرض</button> ` : ""}<a class="btn light" href="#/req">رجوع</a></span></div>
      ${rqStepper(M, t, r)}
      ${t.lead_note ? `<div class="msg" style="background:#fffaeb;border-color:#fedf89">⏰ ${esc(t.lead_note)}</div>` : ""}
      ${rqLate(r, t) ? `<div class="msg err">الطلب في المرحلة دي من ${rqDays(r)} يوم — المهلة ${t.sla_days} أيام.</div>` : ""}
      <div id="rmsg"></div>
      <div class="dgrid" style="grid-template-columns:1fr 1fr;gap:12px">
        <div class="card" style="margin:0;padding:12px"><h3 style="margin-top:0">الموظف</h3>${e ? `<p><a href="#/employee/${e.id}"><b>${esc(e.full_name)}</b></a><br>الرقم القومي: <bdi>${esc(e.national_id || "")}</bdi><br>${e.current_post ? esc(e.current_post) : `${esc(e.job_title || "")} ${esc(e.job_level || "")}`}<br>${esc(e.work_entity || "")}${r.type_code === "lv_cash" && can("leave_balance") ? `<br><a class="btn gold" href="#/leavebal?e=${e.id}">استمارة رصيد الإجازات السابقة</a>` : ""}${/^(settle_|appoint_)/.test(r.type_code || "") && can("admin") ? `<br><a class="btn light" href="#/wages?t=ledger&e=${e.id}">صحيفة المرتب</a>` : ""}</p>` : `<p class="hint">طلب على مستوى الجهة.</p>`}</div>
        <div class="card" style="margin:0;padding:12px"><h3 style="margin-top:0">بيانات الطلب</h3>${dPairs.map(([a, b]) => `<div><b>${esc(a)}:</b> ${esc(b)}</div>`).join("") || `<span class="hint">—</span>`}${r.details.notes ? `<div><b>ملاحظات:</b> ${esc(r.details.notes)}</div>` : ""}
          ${canEdit ? `<details class="no-print" style="margin-top:6px"><summary style="cursor:pointer">تعديل بيانات الطلب</summary><form id="rdf" class="filters" style="grid-template-columns:1fr 1fr">${t.fields.map((k) => RQ_FIELDS[k] ? `<label${k === "notes" ? ' style="grid-column:1/-1"' : ""}>${RQ_FIELDS[k][0]}${RQ_FIELDS[k][1](r.details[k])}</label>` : "").join("")}<button class="btn">حفظ</button></form></details>` : ""}</div></div>
      <h3>المستندات</h3><div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th><th>المستند</th><th>الملف</th><th>المراجعة</th><th class="no-print"></th></tr></thead><tbody>${t.docs.map(docRow).join("")}</tbody></table></div>
      <p class="hint">${canEdit ? "PDF أو صورة لحد 6 ميجا. الصور بتتصغّر لوحدها قبل الرفع. " : ""}* مستند إجباري.</p>
      ${r.status === "decision" && isRev ? `<div class="card no-print" style="background:#f0fdf9;padding:12px"><h3 style="margin-top:0">إصدار القرار وقفل الطلب</h3>
        <form id="rdec" class="filters" style="grid-template-columns:1fr 1fr 2fr auto"><label>رقم القرار<input name="no" required></label><label>تاريخ القرار<input type="date" name="dt" required></label>
        <label>صورة القرار (PDF أو صورة — اختياري)<input type="file" name="file" accept="application/pdf,image/jpeg,image/png"></label><button class="btn">إصدار القرار</button></form>
        <p class="hint">${["الإجازات الخاصة", "إنهاء الخدمة"].includes(t.section) || ["sec_internal", "sec_external"].includes(t.code) ? "بعد الإصدار، القرار بيتسجل لوحده في شاشة " + (t.section === "إنهاء الخدمة" ? "إنهاء الخدمة" : t.section === "الإجازات الخاصة" ? "الإجازات" : "الندب") + " على ملف الموظف." : "الطلب بيتقفل ويتسجل رقم القرار وتاريخه."}</p></div>` : ""}
      ${r.status === "done" ? `<div class="msg" style="background:#ecfdf3;border-color:#abefc6">صدر القرار رقم <b>${esc(r.decision_no || "")}</b> بتاريخ <b>${dm(r.decision_date)}</b>${r.decision_path ? ` — <a href="#" data-of="${esc(r.decision_path)}">صورة القرار</a>` : ""}${r.result_table ? ` — واتسجل في <a href="#/employee/${r.employee_id}">ملف الموظف</a>` : ""}.</div>` : ""}
      ${acts.length ? `<div class="card no-print" style="padding:12px"><h3 style="margin-top:0">الإجراء</h3><label style="display:block">ملاحظة / المطلوب استيفاؤه / سبب الرفض<textarea id="rnote" rows="2" style="width:100%"></textarea></label>
        <div style="margin-top:8px">${acts.map(([a, l, c]) => `<button class="btn ${c}" data-act="${a}">${esc(l)}</button>`).join(" ")}</div></div>` : ""}
      <h3>خط سير الطلب</h3>${(ev || []).length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>التاريخ</th><th>الإجراء</th><th>بواسطة</th><th>ملاحظة</th></tr></thead><tbody>
        ${ev.map((x) => `<tr><td class="num">${new Date(x.at).toLocaleString("ar-EG")}</td><td>${esc(RQ_ACT[x.action] || x.action)} ${x.to_status ? `← ${rqBadge(x.to_status, t)}` : ""}</td><td>${esc(x.by_name || "")}</td><td>${esc(x.note || "")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="hint">لسه ما اتقدمش.</p>`}
    </div>`;
    const msg = $("#rmsg"), err = (m) => { msg.innerHTML = `<div class="msg err">${esc(m)}</div>`; window.scrollTo(0, 0); };
    main.querySelectorAll("[data-of]").forEach((a) => a.onclick = (ev2) => { ev2.preventDefault(); rqOpenFile(a.dataset.of); });
    main.querySelectorAll("[data-up]").forEach((inp) => inp.onchange = async () => {
      const file = inp.files[0]; if (!file) return;
      try { const blob = await shrinkDoc(file); if (blob.size > 6291456) throw new Error("الملف أكبر من 6 ميجا — صغّره أو قسّمه");
        const ext = blob.type === "application/pdf" ? "pdf" : "jpg", path = `${r.id}/${inp.dataset.up}-${Date.now()}.${ext}`;
        msg.innerHTML = `<div class="msg">جاري رفع «${esc(file.name)}»…</div>`;
        const { error: e1 } = await sb.storage.from("requests").upload(path, blob, { contentType: blob.type || "application/pdf" }); if (e1) throw e1;
        const { error: e2 } = await sb.from("request_files").insert({ request_id: r.id, doc_key: inp.dataset.up, path, name: file.name.slice(0, 120), size: blob.size }); if (e2) throw e2;
        pageReqOne(id);
      } catch (x) { err("الرفع ما نجحش: " + (x.message || x)); } });
    main.querySelectorAll("[data-ok],[data-bad]").forEach((b) => b.onclick = async () => {
      const bad = !!b.dataset.bad; let note = null;
      if (bad) { note = prompt("إيه المشكلة في المستند ده؟ (هيظهر للجهة)"); if (note === null) return; if (!note.trim()) return err("اكتب سبب اعتبار المستند ناقص."); }
      const { error: e1 } = await sb.rpc("req_file_review", { fid: +(b.dataset.ok || b.dataset.bad), verdict: bad ? "bad" : "ok", note }); if (e1) return err(e1.message); pageReqOne(id); });
    const rdf = $("#rdf"); if (rdf) rdf.onsubmit = async (ev2) => { ev2.preventDefault(); const d = {}; t.fields.forEach((k) => { if (rdf[k] && String(rdf[k].value).trim()) d[k] = String(rdf[k].value).trim(); });
      const { error: e1 } = await sb.from("requests").update({ details: d }).eq("id", r.id); if (e1) return err(e1.message); pageReqOne(id); };
    main.querySelectorAll("[data-act]").forEach((b) => b.onclick = async () => {
      const act = b.dataset.act, note = ($("#rnote") || {}).value || "";
      if (["return", "reject"].includes(act) && !note.trim()) return err(act === "return" ? "اكتب المطلوب استيفاؤه في خانة الملاحظة." : "اكتب سبب الرفض في خانة الملاحظة.");
      if (["cancel", "reject"].includes(act) && !confirm(act === "cancel" ? "متأكد إنك عايز تلغي الطلب؟" : "متأكد من رفض الطلب؟")) return;
      b.disabled = true; const { error: e1 } = await sb.rpc("req_move", { rid: r.id, act, note: note || null, payload: {} }); b.disabled = false;
      if (e1) return err(e1.message); rqBadgeCache.t = 0; pageReqOne(id); });
    const dec = $("#rdec"); if (dec) dec.onsubmit = async (ev2) => { ev2.preventDefault(); const btn = dec.querySelector("button"); btn.disabled = true;
      try { let path = null; const file = dec.file.files[0];
        if (file) { const blob = await shrinkDoc(file); path = `${r.id}/decision-${Date.now()}.${blob.type === "application/pdf" ? "pdf" : "jpg"}`;
          const { error: e1 } = await sb.storage.from("requests").upload(path, blob, { contentType: blob.type || "application/pdf" }); if (e1) throw e1; }
        const { error: e2 } = await sb.rpc("req_move", { rid: r.id, act: "issue", note: null, payload: { decision_no: dec.no.value.trim(), decision_date: dec.dt.value, decision_path: path || "" } }); if (e2) throw e2;
        pageReqOne(id);
      } catch (x) { btn.disabled = false; err(x.message || String(x)); } };
    $("#rRc").onclick = () => { const w = openDoc("إيصال استلام طلب");
      QRNEXT = { kind: "إيصال استلام طلب", ref: r.ref_no, title: "إيصال استلام " + r.ref_no, subject: e ? e.full_name : null };
      fillDoc(w, "إيصال استلام " + r.ref_no, [`<div class="pg">${letterhead(t.review_role in HEAD_DEF ? t.review_role : "admin")}<p class="t">إيصال استلام طلب إلكتروني</p>
        <table class="d"><tr><td class="l">رقم الطلب</td><td>${esc(r.ref_no)}</td><td class="l">تاريخ التقديم</td><td>${r.submitted_at ? dm(r.submitted_at.slice(0, 10)) : "لم يُقدَّم بعد"}</td></tr>
        <tr><td class="l">نوع الطلب</td><td colspan="3">${esc(t.name)}</td></tr><tr><td class="l">الجهة</td><td colspan="3">${esc(r.entity)}</td></tr>
        ${e ? `<tr><td class="l">الاسم</td><td>${esc(e.full_name)}</td><td class="l">الرقم القومي</td><td>${esc(e.national_id || "")}</td></tr>` : ""}
        <tr><td class="l">الحالة الحالية</td><td colspan="3">${esc(RQ_STATUS[r.status])}</td></tr></table>
        <p><b>المستندات المرفوعة:</b></p><table class="d r"><tr><th>م</th><th>المستند</th><th>مرفوع</th></tr>${t.docs.map((d, i) => `<tr><td>${i + 1}</td><td>${esc(d.l)}</td><td>${latest[d.k] ? "✓" : d.req ? "✗ ناقص" : "—"}</td></tr>`).join("")}</table>
        <p class="j">يمكن متابعة الطلب برقمه من شاشة «الطلبات الإلكترونية».</p></div>`]); };
    const mb = $("#rMemo"); if (mb) mb.onclick = () => { const w = openDoc("مذكرة عرض");
      QRNEXT = { kind: "مذكرة عرض", ref: r.ref_no, title: "مذكرة عرض " + r.ref_no, subject: e ? e.full_name : null };
      fillDoc(w, "مذكرة عرض " + r.ref_no, [memoPage({ key: t.review_role in HEAD_DEF ? t.review_role : "admin", cadre: e && e.cadre, to: /رئيس الجامعة/.test(t.extra_label || "") ? "president" : "secretary",
        title: `${t.name}${e ? " للسيد/ " + e.full_name : ""}`,
        pre: `مقدمه لسيادتكم الطلب الإلكتروني رقم (${r.ref_no}) الوارد من ${r.entity}${r.submitted_at ? " بتاريخ " + dm(r.submitted_at.slice(0, 10)) : ""} بشأن ${t.name}.`,
        rows: e ? [["الاسم", e.full_name], ["الرقم القومي", e.national_id || ""], ["الوظيفة", e.current_post || `${e.job_title || ""} ${e.job_level || ""}`], ["جهة العمل", e.work_entity || ""], ...dPairs] : dPairs,
        findings: [`تم استيفاء المستندات المطلوبة طبقًا لدليل الإجراءات وهي:\n${t.docs.filter((d) => latest[d.k]).map((d, i) => `${i + 1}- ${d.l}`).join("\n")}`],
        closing: "برجاء التفضل بالنظر والموافقة على اتخاذ اللازم.\nوتفضلوا بقبول فائق الاحترام،،،" })]); };
  }
  const RQ_ACT = { submit: "تقديم الطلب", cancel: "إلغاء", return: "إرجاع", accept: "موافقة / تحويل", reject: "رفض", issue: "إصدار القرار" };

  // ---------- الإحصائيات
  async function rqStats(box, M) {
    const L = await fetchAll("requests", "id,type_code,entity,status,stage_at,submitted_at,decision_date,updated_at,created_at");
    const by = (f) => { const m = {}; L.forEach((r) => { const k = f(r); m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
    const open = L.filter((r) => !["done", "rejected", "cancelled", "draft"].includes(r.status)), late = open.filter((r) => rqLate(r, M.T[r.type_code]));
    const done = L.filter((r) => r.status === "done" && r.submitted_at), avg = {};
    done.forEach((r) => { const d = (new Date(r.updated_at) - new Date(r.submitted_at)) / 864e5; (avg[r.type_code] = avg[r.type_code] || []).push(d); });
    const tbl = (h, rows) => `<div class="table-wrap"><table class="ptbl"><thead><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    box.innerHTML = `<div class="kpis"><div class="kpi" style="background:#12365a"><b>${L.length}</b><span>إجمالي الطلبات</span></div><div class="kpi" style="background:#1f6fb2"><b>${open.length}</b><span>جاري العمل عليها</span></div>
      <div class="kpi" style="background:#b42318"><b>${late.length}</b><span>متأخرة عن المهلة</span></div><div class="kpi" style="background:#067647"><b>${L.filter((r) => r.status === "done").length}</b><span>صدر فيها قرار</span></div>
      <div class="kpi" style="background:#d9822b"><b>${L.filter((r) => r.status === "returned").length}</b><span>راجعة للاستيفاء</span></div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px"><div><h3>حسب الحالة</h3>${tbl(["الحالة", "العدد"], by((r) => r.status).map(([k, n]) => [rqBadge(k), n]))}
        <h3>المتأخر حسب المرحلة</h3>${late.length ? tbl(["المرحلة", "العدد"], Object.entries(late.reduce((m, r) => (m[r.status] = (m[r.status] || 0) + 1, m), {})).map(([k, n]) => [rqBadge(k), n])) : `<p class="hint">مفيش متأخر ✓</p>`}</div>
      <div><h3>حسب النوع ومتوسط مدة الإنجاز</h3>${tbl(["النوع", "العدد", "متوسط الإنجاز (يوم)"], by((r) => r.type_code).map(([k, n]) => [esc((M.T[k] || {}).name || k), n, avg[k] ? Math.round(avg[k].reduce((a, b) => a + b, 0) / avg[k].length) : "—"]))}
        <h3>حسب الجهة</h3>${tbl(["الجهة", "العدد", "متأخر"], by((r) => r.entity).slice(0, 30).map(([k, n]) => [esc(k), n, late.filter((r) => r.entity === k).length || ""]))}</div></div>`;
  }

  // ---------- الإعدادات (مدير النظام)
  async function rqSettings(box, M) {
    const [{ data: users }, { data: eus }, ents] = await Promise.all([sb.from("profiles").select("id,display_name,roles,active").order("display_name"), sb.from("entity_users").select("*"), workEntities()]);
    const U = (users || []).filter((u) => u.active), EU = {}; (eus || []).forEach((x) => { EU[x.user_id] = x.entities; });
    const roleOpts = (v) => Object.entries(ROLE_LABEL).filter(([k]) => !["viewer", "entity"].includes(k)).map(([k, l]) => `<option value="${k}" ${k === v ? "selected" : ""}>${l}</option>`).join("");
    const secs = [...new Set(M.types.map((t) => t.section))];
    box.innerHTML = `<h3>1) ربط حسابات الجهات بجهات العمل</h3><p class="hint">اعمل الحساب الأول من «إدارة النظام» بدور «جهة / كلية»، وبعدين اختار هنا الجهة (أو الجهات) بتاعته. الحساب ده بيشوف موظفي جهته وطلباتها بس.</p>
      ${U.filter((u) => u.roles.includes("entity")).map((u) => `<div class="filters" style="grid-template-columns:1fr 3fr auto;align-items:end"><b>${esc(u.display_name)}</b>
        <select multiple size="4" data-eu="${u.id}">${ents.map((x) => `<option ${(EU[u.id] || []).includes(x) ? "selected" : ""}>${esc(x)}</option>`).join("")}</select><button class="btn light" data-eus="${u.id}">حفظ</button></div>`).join("") || `<p class="hint">مفيش حسابات بدور «جهة / كلية» لسه.</p>`}
      <h3>2) مديرو الإدارات (مرحلة «موافقة مدير الإدارة»)</h3><p class="hint">لو قسم مالوش مدير محدد هنا، الطلب بيعدّي من المراجعة للمدير العام على طول.</p>
      ${secs.map((s) => `<div class="filters" style="grid-template-columns:1fr 3fr auto;align-items:end"><b>${esc(s)}</b><select multiple size="3" data-ms="${esc(s)}">${U.filter((u) => !(u.roles.length === 1 && u.roles[0] === "entity")).map((u) => `<option value="${u.id}" ${M.mgrs.some((m) => m.section === s && m.user_id === u.id) ? "selected" : ""}>${esc(u.display_name)}</option>`).join("")}</select><button class="btn light" data-mss="${esc(s)}">حفظ</button></div>`).join("")}
      <h3>3) أنواع الطلبات والمستندات</h3><p class="hint">المستندات: سطر لكل مستند، واللي في أوله * يبقى إجباري.</p>
      ${M.types.map((t) => `<details class="card" style="padding:10px"><summary style="cursor:pointer"><b>${esc(t.name)}</b> <span class="hint">${esc(t.section)} — ${t.docs.length} مستند${t.active ? "" : " — موقوف"}</span></summary>
        <form data-tf="${t.code}" class="filters" style="grid-template-columns:1fr 1fr 1fr 1fr"><label>المختص بالمراجعة<select name="role">${roleOpts(t.review_role)}</select></label><label>مهلة كل مرحلة (يوم)<input type="number" name="sla" min="1" value="${t.sla_days}"></label>
          <label>مرحلة موافقة إضافية (فاضي = مفيش)<input name="extra" value="${esc(t.extra_label || "")}"></label><label>مفعّل<select name="active"><option value="1" ${t.active ? "selected" : ""}>نعم</option><option value="0" ${t.active ? "" : "selected"}>لا</option></select></label>
          <label style="grid-column:1/-1">تنبيه المواعيد<input name="lead" value="${esc(t.lead_note || "")}"></label>
          <label style="grid-column:1/-1">المستندات<textarea name="docs" rows="${t.docs.length + 1}">${esc(t.docs.map((d) => (d.req ? "*" : "") + d.l).join("\n"))}</textarea></label><button class="btn">حفظ</button></form></details>`).join("")}
      <div id="smsg"></div>`;
    const ok = (m) => { $("#smsg").innerHTML = `<div class="msg">${esc(m)}</div>`; }, bad = (m) => { $("#smsg").innerHTML = `<div class="msg err">${esc(m)}</div>`; };
    box.querySelectorAll("[data-eus]").forEach((b) => b.onclick = async () => { const id = b.dataset.eus, sel = [...box.querySelector(`[data-eu="${id}"]`).selectedOptions].map((o) => o.value);
      const { error } = await sb.from("entity_users").upsert({ user_id: id, entities: sel }); error ? bad(error.message) : ok("اتحفظ ✓"); });
    box.querySelectorAll("[data-mss]").forEach((b) => b.onclick = async () => { const s = b.dataset.mss, sel = [...box.querySelector(`[data-ms="${CSS.escape(s)}"]`).selectedOptions].map((o) => o.value);
      const { error: e1 } = await sb.from("req_section_managers").delete().eq("section", s); if (e1) return bad(e1.message);
      if (sel.length) { const { error: e2 } = await sb.from("req_section_managers").insert(sel.map((u) => ({ section: s, user_id: u }))); if (e2) return bad(e2.message); }
      rqCache = null; ok("اتحفظ ✓"); });
    box.querySelectorAll("[data-tf]").forEach((f) => f.onsubmit = async (ev) => { ev.preventDefault();
      const lines = f.docs.value.split("\n").map((s) => s.trim()).filter(Boolean); if (!lines.length) return bad("لازم مستند واحد على الأقل.");
      const old = M.T[f.dataset.tf].docs, docs = lines.map((s, i) => { const req = s.startsWith("*"), l = s.replace(/^\*\s*/, ""); const o = old.find((d) => d.l === l); return { k: o ? o.k : "d" + (Date.now() % 100000) + "_" + i, l, req }; });
      const { error } = await sb.from("req_types").update({ review_role: f.role.value, sla_days: Math.max(1, +f.sla.value || 7), extra_label: f.extra.value.trim() || null, active: f.active.value === "1", lead_note: f.lead.value.trim() || null, docs }).eq("code", f.dataset.tf);
      error ? bad(error.message) : (rqCache = null, ok("اتحفظ ✓")); });
  }

  // ---------- عدّاد الطلبات في القائمة + الصوت
  let rqBadgeCache = { t: 0, n: 0, late: 0 };
  async function reqBadge(force) {
    if (force || Date.now() - rqBadgeCache.t > 60000) {
      const { data, error } = await sb.rpc("req_my_queue");
      rqBadgeCache = { t: Date.now(), n: error ? 0 : (data || []).length, late: error ? 0 : (data || []).filter((x) => x.late).length };
    }
    const a = document.querySelector('.topbar a[href="#/req"]');
    if (a) { const b = a.querySelector(".badge"); if (b) b.remove(); if (rqBadgeCache.n) a.insertAdjacentHTML("beforeend", ` <span class="badge" style="background:${rqBadgeCache.late ? "#b42318" : "#d4b56a"};color:#fff">${rqBadgeCache.n}</span>`); }
    return rqBadgeCache.n;
  }

  // ---------- المسميات الوظيفية الرسمية (مدير النظام)
  async function pageJobTitles(params) {
    if (!hrAdm()) { location.hash = "#/home"; return; }
    document.title = "المسميات الوظيفية — إدارة النظام";
    const main = shell("#/admin", `${adminTabs("titles")}<div class="card"><h2>المسميات الوظيفية الرسمية</h2><p class="hint">دي القائمة اللي بتظهر في «إضافة موظف» (المجموعة الوظيفية ← المجموعة النوعية ← المسمى). المسمى اللي يتوقف ما يظهرش في القوائم، لكن الموظفين اللي عليه ما يتأثروش.</p>
      <form id="jtf" class="filters" style="grid-template-columns:1fr 1fr 2fr auto"><label>المجموعة الوظيفية<input name="g" list="jtg" required></label><label>المجموعة النوعية<input name="s" list="jts" required></label><label>المسمى الوظيفي (بدون درجة)<input name="t" required></label><button class="btn">إضافة</button></form>
      <div id="jtm"></div><input id="jtq" placeholder="فلترة…" style="width:300px;margin:8px 0"><div id="jtl"></div></div>`);
    const load = async () => {
      const { data } = await sb.from("job_titles").select("*").order("sort", { nullsFirst: false }).order("title");
      const L = data || [];
      $("#jtf").insertAdjacentHTML("beforeend", `<datalist id="jtg">${[...new Set(L.map((x) => x.job_group))].map((x) => `<option value="${esc(x)}">`).join("")}</datalist><datalist id="jts">${[...new Set(L.map((x) => x.job_type_group))].map((x) => `<option value="${esc(x)}">`).join("")}</datalist>`);
      const draw = () => { const q = norm($("#jtq").value); const F = L.filter((x) => !q || norm(x.title + " " + x.job_group + " " + x.job_type_group).includes(q));
        $("#jtl").innerHTML = `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th><th>المجموعة الوظيفية</th><th>المجموعة النوعية</th><th>المسمى</th><th>الحالة</th><th></th></tr></thead><tbody>
          ${F.map((x, i) => `<tr${x.active ? "" : ' style="color:#98a2b3"'}><td>${i + 1}</td><td>${esc(x.job_group)}</td><td>${esc(x.job_type_group)}</td><td><b>${esc(x.title)}</b></td><td>${x.active ? "مفعّل" : "موقوف"}</td>
            <td><button class="btn light sm" data-jt="${x.id}" data-a="${x.active ? 0 : 1}">${x.active ? "إيقاف" : "تفعيل"}</button><button class="btn light sm" data-je="${x.id}">تعديل</button></td></tr>`).join("")}</tbody></table></div><p class="hint">${F.length} مسمى</p>`;
        $("#jtl").querySelectorAll("[data-jt]").forEach((b) => b.onclick = async () => { await sb.from("job_titles").update({ active: b.dataset.a === "1" }).eq("id", b.dataset.jt); jobTreeCache = null; load(); });
        $("#jtl").querySelectorAll("[data-je]").forEach((b) => b.onclick = async () => { const x = L.find((y) => String(y.id) === b.dataset.je);
          const g = prompt("المجموعة الوظيفية", x.job_group); if (g === null) return; const s = prompt("المجموعة النوعية", x.job_type_group); if (s === null) return; const t = prompt("المسمى", x.title); if (t === null) return;
          const { error } = await sb.from("job_titles").update({ job_group: g.trim(), job_type_group: s.trim(), title: t.trim() }).eq("id", x.id); if (error) $("#jtm").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; jobTreeCache = null; load(); }); };
      $("#jtq").oninput = draw; draw();
    };
    $("#jtf").onsubmit = async (e) => { e.preventDefault(); const f = e.target;
      const { error } = await sb.from("job_titles").insert({ job_group: f.g.value.trim(), job_type_group: f.s.value.trim(), title: f.t.value.trim(), sort: 9999 });
      $("#jtm").innerHTML = error ? `<div class="msg err">${/duplicate|unique/.test(error.message) ? "المسمى ده موجود بالفعل." : esc(error.message)}</div>` : `<div class="msg">اتضاف ✓</div>`; if (!error) { f.t.value = ""; jobTreeCache = null; load(); } };
    load();
  }

  // ================================================================ شاشة محرك القواعد (الإصدار 40)
  // القواعد اللي اتفقنا عليها من دليل الإجراءات وقانون الخدمة المدنية 81 لسنة 2016، وإزاي كل واحدة متطبقة في السيستم
  const RULES = [
    ["FX-01", "الأجور", "أي حركة في صحيفة تدرج المرتب تتعدّل أو تتحذف زي ما بتتضاف", "زراير «تعديل» و«حذف» جنب كل حركة + «الحركات المحذوفة» واسترجاعها", "#/wages?t=ledger"],
    ["FX-02 / IN-02", "العلاوة التشجيعية", "مرة كل 3 سنين على الأكثر (المادة 38)", "تنبيه وقت الحفظ (من غير منع) + كشف «فحص العلاوات التشجيعية»", "#/wages?t=incchk"],
    ["IN-01", "العلاوة التشجيعية", "5% من الأجر الوظيفي، والسيستم مش بيمنحها لوحده", "القيمة الافتراضية 5% في الصحيفة", "#/wages?t=ledger"],
    ["IN-03", "العلاوة التشجيعية", "كفاية بمرتبة كفء على الأقل آخر سنتين", "تذكير تحت الصحيفة (تقارير الكفاية مش متسجلة كبيانات)", ""],
    ["IN-04", "العلاوة التشجيعية", "حد أقصى لعدد الحاصلين عليها في السنة (10%)", "جدول بعدد العلاوات في كل سنة داخل كشف الفحص", "#/wages?t=incchk"],
    ["IN-05", "حافز التميز العلمي", "مرة واحدة عن نفس المستوى العلمي، والمؤهل أثناء وظيفة دائمة ممولة", "شاشة الحوافز (مراجعة يدوية للمستندات)", "#/wages?t=inc"],
    ["AL-01", "العلاوة الدورية", "مفيش نسبة ثابتة: النسبة والحد الأدنى من قرار كل سنة", "الشاشة الجماعية بتسألك عن النسبة والحد الأدنى كل سنة", "#/wages?t=raise"],
    ["AL-02", "العلاوة الدورية", "موقف الجزاءات أو الإيقاف لو بيأثر قانونًا", "مراجعة يدوية", ""],
    ["PR-01", "الترقيات", "لا ترقية بدون وظيفة خالية ممولة في المستوى", "تحذير وقت تسجيل الترقية لو استمارة 5 مفيهاش خالي", "#/budget?t=lvl"],
    ["PR-02", "الترقيات", "3 سنين بين الترقيات، وسنة من الأول (ب) للأول (أ)، والموظف مثبت", "كشف المستحقين + تحذير وقت التسجيل لو المدة مش مكتملة", "#/promotions?t=alerts"],
    ["PR-03", "الترقيات", "الاستحقاق في تقييم 30/6 والأثر 1/7", "حساب تلقائي في كشف المستحقين", "#/promotions?t=alerts"],
    ["PR-04", "الترقيات", "ج ← ب ← أ ثم المستوى الأدنى التالي، وفي الأول (أ) منح حافز بعد 3 سنين", "حساب المستوى التالي + تحذير لو المستوى المكتوب مش التالي", "#/promotions?t=alerts"],
    ["PR-05", "الترقيات", "مستوى تقييم الأداء المطلوب", "مراجعة يدوية", ""],
    ["PR-06", "الترقيات", "موانع المادة 65: جزاء خصم أكتر من 10 أيام أو أشد قبل محوه، والإعارة والإجازة بدون أجر لحد العودة، والإحالة للمحاكمة أو الوقف", "عمود «مانع» في كشف المستحقين + تحذير وقت التسجيل (الإحالة والوقف مش متسجلين في السيستم: يدوي)", "#/promotions?t=alerts"],
    ["PR-07", "الترقيات", "الترقية بالاختيار بالنسب والمعايير القانونية", "مرجعي", ""],
    ["PR-08", "الترقيات", "كل ترقية بعد 1/7/2015 ليها حركة في صحيفة التدرج", "تنبيه داخل صحيفة كل موظف", "#/wages?t=ledger"],
    ["MV-01", "النقل والندب", "لا نقل لوظيفة أدنى، ولا يفوّت دور الترقية إلا بطلبه", "مرجعي (مفيش شاشة نقل في السيستم)", ""],
    ["MV-02", "النقل والندب", "الندب الداخلي لنفس المستوى أو الأعلى منه مباشرة", "مرجعي (الندب مش متسجل فيه مستوى)", ""],
    ["MV-03", "النقل والندب", "الندب خارج الجامعة بطلب الموظف وبحد أقصى 4 سنين", "تحذير وقت الحفظ لو الإجمالي عدّى 4 سنين", "#/secondments"],
    ["LV-01", "الإجازات", "العارضة 7 أيام في السنة ويومين في المرة", "مرجعي (السيستم مش بيسجل الإجازات العارضة)", ""],
    ["LV-02", "الإجازات", "الاعتيادية 15 / 21 / 30 / 45 يوم، والترحيل في حدود الثلث ولمدة 3 سنين", "حساب تلقائي في رصيد الإجازات السابقة", "#/leavebal"],
    ["LV-03", "الإجازات", "مفيش تداخل بين إجازتين لنفس الموظف", "موجود: قاعدة البيانات بتوقف التعارض وتسأل", "#/leaves"],
    ["LV-04", "الإجازات", "رعاية الطفل: سنتين في المرة و6 سنين طول الخدمة، للموظفة", "تحذير وقت الحفظ بالمدة والمتبقي", "#/leaves"],
    ["LV-05", "الإجازات", "مرافقة الزوج: سفر 6 شهور على الأقل للعمل أو الدراسة", "تحذير لو الدولة مش مكتوبة", "#/leaves"],
    ["LV-06", "الإجازات", "الخاصة لأسباب أخرى جوازية ومن غير حدود الأنواع التانية", "مفيش حدود آلية", ""],
    ["LV-07", "الإجازات", "الإعارة تحت الإجازات بدون مرتب، ولا تبدأ قبل تحديد الأجر والمدة كتابة", "تحذير لو الاتفاق مش مكتوب في الملاحظات", "#/leaves"],
    ["LV-08", "الإجازات", "تحسين الدخل: القاهرة = داخل، أي بلد تاني = خارج", "حساب تلقائي (موجود)", ""],
    ["DS-01", "الجزاءات", "المحو: سنة / سنتين / 3 / 4 سنين من تاريخ توقيع الجزاء", "حساب تاريخ المحو + كشف المستحقين + تحذير لو المحو قبل ميعاده", "#/penalties?t=alerts"],
    ["DS-02", "الجزاءات", "الفصل والإحالة للمعاش لا يُمحيان", "منع", "#/penalties"],
    ["DS-03", "الجزاءات", "الجزاء بيتسجل بقرار (رقم وتاريخ ومعتمد)", "منع حفظ جزاء جديد من غيرهم", "#/penalties"],
    ["TR-01", "إنهاء الخدمة", "بلوغ الستين (الإنهاء من اليوم التالي زي ما السيستم شغال)", "كشف من يبلغون الستين + تحذير لو التاريخ مختلف", "#/terminations?t=alerts"],
    ["TR-02", "إنهاء الخدمة", "المعاش المبكر: تجاوز الخمسين ومفيش إجراءات تأديبية مانعة", "منع لو أقل من 50 + تحذير لو عليه جزاء ساري", "#/terminations"],
    ["TR-03", "إنهاء الخدمة", "الاستقالة مش مقبولة بمجرد تقديمها", "تحذير لو مفيش رقم قرار", "#/terminations"],
    ["TR-04 / TR-05", "إنهاء الخدمة", "الانقطاع 15 يوم متتالية أو 30 غير متصلة: مهلة العذر والإنذار", "تذكير وقت الحفظ", "#/terminations"],
    ["TR-06", "إنهاء الخدمة", "الوفاة واللياقة والجنسية والحكم والفصل: بمستند رسمي نهائي", "تحذير لو مفيش رقم قرار", "#/terminations"],
    ["TR-07", "إنهاء الخدمة", "منتهي الخدمة يخرج من الأعداد من غير ما سجله يتمسح", "موجود", ""],
    ["LD-01", "القيادات والإشرافية", "التجديد قبل نهاية المدة بـ60 يوم على الأقل، وبدء الإجراء قبل 90 يوم", "مجموعة تنبيه جديدة «باقي 90 يوم» جنب تنبيهات 60/30", "#/lead?t=alerts"],
    ["LD-02", "القيادات والإشرافية", "الإعلان 15 يوم على الأقل والاختيار خلال 3 شهور", "مرجعي", ""],
    ["GN-01", "عام", "الدليل مسودة، والمدد التشغيلية مقترحة", "مؤشرات متابعة مش منع", ""],
  ];
  async function pageRules() {
    if (!hrView()) { location.hash = "#/home"; return; }
    document.title = "محرك القواعد — نظام عمليات الموارد البشرية";
    const main = shell("#/rules", `<div class="card"><h2>محرك القواعد</h2>
      <p class="hint">القواعد المعتمدة من دليل إجراءات الموارد البشرية (العاملون الإداريون) وقانون الخدمة المدنية 81 لسنة 2016. السيستم بينبّه وبيعرض الكشوف، والقرار في الآخر ليك: مفيش حاجة بتتمنح أو بتتحذف لوحدها.</p>
      <h3>مخالفات موجودة في البيانات دلوقتي</h3><div class="kpis" id="rlK"><div class="kpi" style="background:#667085"><b>…</b><span>جاري الفحص</span></div></div>
      <h3 style="margin-top:14px">القواعد وإزاي متطبقة</h3>
      <div class="no-print" style="margin-bottom:6px"><button class="btn light" id="rlP">PDF / Word</button> <button class="btn light" id="rlX">Excel</button></div>
      <div class="table-wrap"><table><thead><tr><th>الكود</th><th>المجال</th><th>القاعدة</th><th>التطبيق في السيستم</th><th class="no-print"></th></tr></thead><tbody>
      ${RULES.map((r) => `<tr><td class="num">${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td class="no-print">${r[4] ? `<a class="btn light" href="${r[4]}">افتح</a>` : ""}</td></tr>`).join("")}</tbody></table></div></div>`);
    const heads = ["الكود", "المجال", "القاعدة", "التطبيق في السيستم"], rowsX = RULES.map((r) => r.slice(0, 4));
    $("#rlX").onclick = () => downloadCsv("محرك القواعد", heads, rowsX);
    $("#rlP").onclick = () => { const w = openDoc("محرك القواعد"); fillDoc(w, "محرك القواعد", [reportPage({ key: "admin", title: "قواعد محرك القواعد", sub: `الإصدار 40 — ${dm(today())}`, cols: heads, rows: rowsX })], { landscape: true }); };
    const sumBy = (L, f) => { const m = new Map(); L.forEach((x) => m.set(x.employee_id, (m.get(x.employee_id) || 0) + f(x))); return m; };
    const checks = [
      ["علاوة تشجيعية قبل 3 سنين من السابقة", "#/wages?t=incchk", async () => {
        const L = await fetchAll("salary_entries", "id,employee_id,eff_date,kind", (q) => q.ilike("kind", "%تشجيع%"));
        const by = new Map(); L.forEach((x) => { if (!by.has(x.employee_id)) by.set(x.employee_id, []); by.get(x.employee_id).push(x); });
        let n = 0; by.forEach((X) => { n += incGaps(X).size; }); return n; }],
      ["جزاءات مستحقة المحو ولسه ساري", "#/penalties?t=alerts", async () => (await computeAlerts("penalties")).groups[0].rows.length],
      ["تجاوزوا الستين ولسه «بالخدمة»", "#/terminations?t=alerts", async () => (await computeAlerts("terminations")).groups[0].rows.length],
      ["رعاية طفل أكتر من 6 سنين إجمالي", "#/leaves", async () => {
        const L = (await fetchAll("leaves", "id,employee_id,leave_type,start_date,end_date,return_date", (q) => q.eq("archived", false))).filter((x) => leaveKind(x.leave_type) === "child");
        return [...sumBy(L, spanDays).values()].filter((d) => d > Math.round(6 * 365.25) + 1).length; }],
      ["ندب خارج الجامعة أكتر من 4 سنين إجمالي", "#/secondments", async () => {
        const L = (await fetchAll("secondments", "id,employee_id,direction,start_date,end_date,return_date", (q) => q.eq("archived", false))).filter((x) => /^من الجامعة/.test(x.direction || ""));
        return [...sumBy(L, spanDays).values()].filter((d) => d > Math.round(4 * 365.25) + 1).length; }],
    ];
    const res = await Promise.all(checks.map((c) => c[2]().catch(() => null)));
    if (!document.body.contains(main)) return;
    $("#rlK").innerHTML = checks.map((c, i) => `<a class="kpi" href="${c[1]}" style="text-decoration:none;background:${res[i] == null ? "#667085" : res[i] ? "#b42318" : "#067647"}"><b>${res[i] == null ? "—" : res[i].toLocaleString("ar-EG")}</b><span>${c[0]}</span></a>`).join("");
  }


  // ================================================================ هيئة التدريس — منطق البيانات (قراءة ملفات الفاروق وتوحيدها)
  const FAC_RANKS = ["أستاذ", "أستاذ مساعد", "مدرس", "مدرس مساعد", "معيد"];
  const FAC_GROUPS = [["أستاذ", "الأساتذة"], ["أستاذ مساعد", "الأساتذة المساعدون"], ["مدرس", "المدرسون"]];
  const FAC_KINDS = ["إجازة", "إعارة", "ندب", "مهمة علمية", "بعثة"];
  const FAC_OTHER = "جهات إدارية أخرى بالجامعة";
  // أقسام الفاروق اللي مفيهاش اسم الكلية: تخمين تلقائي (بيتقدم عليه أي تحديد يدوي من شاشة جودة البيانات). الترتيب مهم.
  const FAC_GUESS = [
    ["كلية الحقوق", /قانون|مرافعات|شريعه|اقتصاد والماليه|فلسفه القانون/],
    ["كلية الخدمة الاجتماعية", /خدمه الفرد|خدمه الجماعه|تخطيط اجتماعي|مجالات|تشريعات اجتماعيه/],
    ["كلية التمريض", /^تمريض|اداره تمريض/],
    ["كلية الصيدلة", /عقاقير|صيدلانيات|كيمياء صيدليه|ادويه والسموم|ممارسه صيدليه|كيمياء عضويه صيدليه|كيمياء تحليليه/],
    ["كلية السياحة والفنادق", /سياحيه|ارشاد سياحي|فندقيه/],
    ["كلية الفنون التطبيقية", /غزل|طباعه المنسوجات|تصميم داخلي|تصميم صناعي|طباعه والنشر|^زخرفه|ملابس جاهزه|^زجاج|^خزف|منتجات معدنيه|اثاثات|^اعلان|فوتوغرافيا|صناعات جلديه/],
    ["كلية الفنون الجميلة", /نحت|جرافيك|ديكور|^عماره|^تصوير/],
    ["كلية التربية الموسيقية", /صولفيج|اداء، الغناء|اداء الغناء|موسيقي عربيه|نظريات والتاليف|بيانو/],
    ["كلية الاقتصاد المنزلي", /ملابس والنسيج|ملابس و نسيج|^علوم التغذيه|^التغذيه|اقتصاد منزلي|اداره مؤسسات الاسره/],
    ["كلية التكنولوجيا والتعليم", /تعليم صناعي|تكنولوجيا (الالكترونيات|السيارات|الانتاج|الكهرباء)/],
    ["كلية التربية", /اصول التربيه|مناهج وطرق|تربيه مقارنه|^الصحه النفسيه|علم النفس التربوي|رياض الاطفال|تكنولوجيا التعليم/],
    ["كلية التجارة وإدارة الأعمال", /^محاسبه|اقتصاديات التجاره|اداره الاعمال|علوم سياسيه|رياضه والتامين|^عربي -|^لغات -|^اقتصاد$/],
    ["كلية الحاسبات والذكاء الاصطناعي", /علوم الحاسب|تكنولوجيا المعلومات|^نظم المعلومات/],
    ["كلية الطب", /الميكروبيولوجيا والمناعه/],
    ["كلية العلوم", /^الكيمياء|^كيمياء|فيزياء|فيزيائيه|^الرياضيات|جيولوجيا|^ارض|نبات|ميكروبيولوجي|علم الحيوان|بيولوجيه|احصاء|بصريات/],
    ["كلية الآداب", /لغه (الانجليزيه|العربيه|الفرنسيه|الالمانيه|الايطاليه|الاسبانيه)|لغات الشرقيه|جغرافيا|^الاجتماع|علم النفس|مكتبات|اثار|^التاريخ|^الفلسفه|علوم المسرح|^الاعلام/],
    ["كلية الهندسة (يحتاج تحديد: حلوان / المطرية)", /هندسه|تصميم ميكانيكي|فيزيقا/],
    [FAC_OTHER, /جامعه حلوان|مستشفي|مركز|اداره عامه/],
  ];
  const facTxt = (s) => String(s ?? "").replace(/_+/g, " ").replace(/\s+/g, " ").trim();
  const facDate = (s) => {
    s = toEn(String(s || "")).trim(); let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s), y, mo, d;
    if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; } else { m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s); if (!m) return null; d = +m[1]; mo = +m[2]; y = +m[3]; }
    if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1) return null;
    d = Math.min(d, new Date(Date.UTC(y, mo, 0)).getUTCDate());
    return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  };
  function facParseHtml(text) {
    const rows = String(text).split(/<TR/i).slice(1), out = rows.map((r) => {
      const cells = r.split(/<\/TD>/i); cells.pop();
      return cells.map((c) => { c = c.replace(/^[^<]*>/, ""); const m = /<img[^>]*src=['"]([^'"]+)['"]/i.exec(c);
        return (m ? m[1] : c.replace(/<[^>]+>/g, "")).replace(/&nbsp;|\u00a0/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim(); });
    });
    if (!out.length) return [];
    const hdr = out.shift().map((h) => h.replace(/^.*>\s*/, "").trim());
    return out.filter((r) => r.length >= 3).map((r) => { const o = {}; hdr.forEach((h, i) => { if (h) o[h] = r[i] ?? ""; }); return o; });
  }
  function facRankOf(raw) {
    let t = norm(facTxt(raw)); if (!t) return { rank: "", kind: "عادي" };
    const kind = /غير متفرغ/.test(t) ? "عادي" : /متفرغ/.test(t) ? "متفرغ" : /لقب علمي/.test(t) ? "لقب علمي" : "عادي";
    t = t.replace(/غير متفرغ|متفرغ|لقب علمي/g, "").replace(/\s+/g, " ").trim();
    const rank = /^استاذ مساعد/.test(t) ? "أستاذ مساعد" : /^استاذ/.test(t) ? "أستاذ" : /^مدرس مساعد/.test(t) ? "مدرس مساعد" : /^مدرس/.test(t) ? "مدرس" : /^معيد/.test(t) ? "معيد" : /^زميل/.test(t) ? "زميل"
      : /^استشاري مساعد/.test(t) ? "استشاري مساعد" : /^استشاري/.test(t) ? "استشاري" : facTxt(raw);
    return { rank, kind };
  }
  function facSplitName(n) {
    n = facTxt(n); const m = /^((?:أ\.?\s*م\.?\s*د|أ\.?\s*د|م\.?\s*د|د|أ|م\.?\s*م)\s*\.?)\s*\/\s*(.+)$/.exec(n);
    return m ? [m[1].replace(/\s+/g, ""), m[2].trim()] : ["", n];
  }
  const facCanonCollege = (c) => { c = facTxt(c).replace(/ و /g, " و").replace(/ى(?=\s|$)/g, "ي").replace(/\s*-\s*$/, ""); if (/كلية التجارة وإدارة الأعمال|كلية التجارة و إدارة الأعمال/.test(c)) return "كلية التجارة وإدارة الأعمال";
    if (/السياحه?\s*و\s*الفنادق|السياحة والفنادق/.test(norm(c))) return "كلية السياحة والفنادق"; return c; };
  // الكلية والقسم من «الجهة» و«القسم» في الفاروق. overrides: {dept_key: college} من جدول fac_dept_map
  function facUnit(jh, qsm, overrides) {
    jh = facTxt(jh); qsm = facTxt(qsm); overrides = overrides || {};
    let college = "", dept = "", m;
    if ((m = /^(كلية[^-]+?)\s*-\s*(.+)$/.exec(jh))) { college = facCanonCollege(m[1]); dept = m[2].replace(/^قسم\s+/, "").trim(); }
    else if (/^كلية/.test(jh)) { college = facCanonCollege(jh); dept = qsm && !/^كلية/.test(qsm) && norm(qsm) !== norm(jh) ? qsm.replace(/^قسم\s+/, "") : ""; }
    else if (/^(الإدارة العامة|الادارة العامة)/.test(jh)) { college = FAC_OTHER; dept = jh.replace(/^الإدارة العامة ل\s*/, ""); }
    else {
      dept = (qsm || jh).replace(/^قسم\s+/, "").trim(); const k = norm(dept);
      if (overrides[k]) college = overrides[k];
      else { const g = FAC_GUESS.find(([, rx]) => rx.test(k)); college = g ? g[0] : ""; }
      if (/^كلية الفنون التطبيقية$|^التربية الفنية$/.test(dept)) dept = "";
    }
    if (norm(dept) === "التربيه الفنيه" && (!college || /التربية الفنية/.test(college))) { college = "كلية التربية الفنية"; dept = ""; }
    return { college, dept };
  }
  function facLeaveKind(t) {
    t = norm(t);
    if (/اعار/.test(t)) return ["إعارة", /داخلي|داخليه/.test(t) ? "بالداخل" : "بالخارج"];
    if (/ندب/.test(t)) return ["ندب", /داخل/.test(t) ? "بالداخل" : ""];
    if (/مهمات علميه|مهمه علميه|اشراف مشترك/.test(t)) return ["مهمة علمية", /داخلي/.test(t) ? "بالداخل" : ""];
    if (/بعثات|بعثه/.test(t)) return ["بعثة", /داخليه/.test(t) ? "بالداخل" : "بالخارج"];
    if (/العمل بالخارج/.test(t)) return ["إعارة", "بالخارج"];
    return ["إجازة", ""];
  }
  // سجل واحد من ملف الفاروق الكبير (b) + بيانات الملف الإضافي لو موجودة (a)
  function facMakePerson(b, a, overrides) {
    const nid = toEn(b["رقم البطاقة"] || "").replace(/\D/g, ""), [prefix, name] = facSplitName(b["الإسم"]);
    const rk = facRankOf(b["الوظيفة"]), gr = facRankOf(b["الدرجة المالية الحالية"]).rank;
    const u = facUnit(b["الجهة"], b["القسم"], overrides), ok = /^[23]\d{13}$/.test(nid);
    const y = ok ? (nid[0] === "2" ? 1900 : 2000) + +nid.slice(1, 3) : null;
    const nidBirth = ok ? facDate(`${y}-${nid.slice(3, 5)}-${nid.slice(5, 7)}`) : null;
    const rec = { nid, name, title_prefix: prefix || null, rank: rk.rank || gr || "", rank_kind: rk.kind, grade: gr || rk.rank || "", college: u.college || null, dept: u.dept || null,
      entity_raw: facTxt(b["الجهة"]) || null, spec_general: facTxt(b["التخصص العام"]) || null, spec_fine: facTxt(b["التخصص الدقيق"]) || null,
      gender: ok ? (+nid[12] % 2 ? "ذكر" : "أنثى") : (facTxt(b["النوع"]) || null), birth_date: nidBirth || facDate(b["تاريخ الميلاد"]), birth_place: facTxt(b["محل الميلاد"]) || null,
      religion: facTxt(b["الديانة"]) || null, nationality: facTxt(b["الجنسية"]) || null, marital: facTxt(b["الحالة الإجتماعية"]) || null,
      governorate: (ok && NID_GOV[nid.slice(7, 9)]) || facTxt(b["المحافظة"]) || null, address: facTxt(b["العنوان"]) || null, phone: toEn(facTxt(b["الموبايل"])) || null,
      insurance_no: facTxt(b["الرقم التأميني"]) || null, hire_date: facDate(b["تاريخ التعيين"]), hire_virtual_date: facDate(b["تاريخ التعيين الفرضي"]), receive_date: facDate(b["تاريخ استلام العمل"]),
      rank_date: facDate(b["تاريخ شغل الدرجة"]), title_date: facDate(b["تاريخ اللقب العلمى"]), pension_date: facDate(b["تاريخ الخروج على المعاش"]),
      qualification: facTxt(b["المؤهل الحالى"] || b["المؤهل"]) || null, qual_year: facTxt(b["سنة المؤهل الحالي"] || b["سنة المؤهل"]) || null, last_qual_spec: facTxt(b["تخصص آخر مؤهل"]) || null, qual_entity: facTxt(b["جهة المؤهل"]) || null,
      assigned_work: facTxt(b["العمل القائم به"]) || null, military: facTxt(b["الموقف من التجنيد"]) || null, status: "بالخدمة", source: "الفاروق", extra: {} };
    const ex = rec.extra;
    if (b["الصورة الشخصية"] && !/no-image/i.test(b["الصورة الشخصية"])) ex.photo_ref = b["الصورة الشخصية"];
    if (facTxt(b["الدورات التدريبية"])) ex.courses = facTxt(b["الدورات التدريبية"]);
    if (a) {
      ["بيانات الدكتوراه", "ببيانات الماجستير", "عنوان الرسالة"].forEach((k, i) => { const v = facTxt(a[k]); if (v) ex[["phd", "master", "thesis"][i]] = v; });
      if (facTxt(a["حالة الانتداب او الالحاق والإعارة"])) ex.pos_status = facTxt(a["حالة الانتداب او الالحاق والإعارة"]);
      if (facTxt(a["نوع الجزاء"])) ex.penalty = facTxt(a["نوع الجزاء"]);
      if (!rec.military && facTxt(a["الموقف من التجنيد"])) rec.military = facTxt(a["الموقف من التجنيد"]);
      if (!rec.last_qual_spec && facTxt(a["تخصص آخر مؤهل"])) rec.last_qual_spec = facTxt(a["تخصص آخر مؤهل"]);
    }
    return rec;
  }
  // الإجازات/الإعارات/الندب/المهمات: من أعمدة الإجازة في الملف الكبير ومن نصوص الملف الإضافي
  function facMakeLeaves(b, a) {
    const out = [], push = (kind, type, dir, dest, s, e, src) => { if (type) out.push({ kind, leave_type: type, direction: dir || null, destination: dest || null, start_date: s, end_date: e, source: src }); };
    const t = facTxt(b["نوع الأجازة"]);
    if (t) { const [k, d] = facLeaveKind(t); push(k, t, d, null, facDate(b["من"]), facDate(b["إلى"]), "الفاروق"); }
    if (a) {
      const rx = /-\s*([^]*?)\s*-\s*من\s+(\d{1,2}\/\d{1,2}\/\d{4})\s+إل[يى]\s+(\d{1,2}\/\d{1,2}\/\d{4})/g; let m;
      const txt = (s, isNdb) => { rx.lastIndex = 0; while ((m = rx.exec(s))) { const name = facTxt(m[1]); if (!name) continue;
        if (isNdb) push("ندب", "ندب", "بالخارج", /^\d+$/.test(name) ? null : name, facDate(m[2]), facDate(m[3]), "الفاروق (ملف إضافي)");
        else { const [k, d] = facLeaveKind(name); push(k, name, d, null, facDate(m[2]), facDate(m[3]), "الفاروق (ملف إضافي)"); } } };
      txt(a["بيانات الإنتدابات"] || "", true); txt(a["البعثات والاعارة والمهمات العلمية"] || "", false);
    }
    return out;
  }
  // تجميع الملفين (التعرف على الملف من عناوين الأعمدة)
  function facBuild(filesRows, overrides) {
    let big = [], extra = [];
    filesRows.forEach((rows) => { if (!rows.length) return; if ("الصورة الشخصية" in rows[0] || "الدرجة المالية الحالية" in rows[0]) big = big.concat(rows); else if ("بيانات الدكتوراه" in rows[0] || "نوع الجزاء" in rows[0]) extra = extra.concat(rows); });
    const ex = new Map(); extra.forEach((r) => { const n = toEn(r["رقم البطاقة"] || "").replace(/\D/g, ""); if (n) ex.set(n, r); });
    const people = new Map(), leaves = [], dup = [], bad = [];
    big.forEach((b) => {
      const nid = toEn(b["رقم البطاقة"] || "").replace(/\D/g, "");
      if (!/^\d{14}$/.test(nid)) { bad.push(b["الإسم"] || "—"); return; }
      const rec = facMakePerson(b, ex.get(nid), overrides);
      if (people.has(nid)) { dup.push(rec.name); const o = people.get(nid); Object.keys(rec).forEach((k) => { if (k !== "extra" && (o[k] == null || o[k] === "") && rec[k] != null && rec[k] !== "") o[k] = rec[k]; }); return; }
      people.set(nid, rec); facMakeLeaves(b, ex.get(nid)).forEach((l) => leaves.push(Object.assign({ nid }, l)));
    });
    // ناس موجودين في الملف الإضافي بس
    const onlyExtra = [...ex.keys()].filter((n) => !people.has(n));
    return { people: [...people.values()], leaves, dup, bad, onlyExtra, extraCount: ex.size };
  }
  // ---------- حسابات مشتركة على بيانات هيئة التدريس
  const facActive = (p) => !p.archived && (p.status || "بالخدمة") === "بالخدمة";
  const facTitleRank = (p) => p.rank || "";
  const facSeniority = (p) => (p.rank_kind === "لقب علمي" ? (p.title_date || p.rank_date) : p.rank_date) || "";
  const facGradeRank = (p) => { const g = facRankOf(p.grade).rank; return FAC_RANKS.includes(g) ? g : (FAC_RANKS.includes(p.rank) ? p.rank : ""); };
  const facFullName = (p) => `${p.title_prefix ? p.title_prefix + " " : ""}${p.name}`;
  function facOnLeave(leaves, pid, day) {
    return leaves.filter((l) => l.person_id === pid && !l.archived && l.start_date && l.start_date <= day && (!l.end_date || l.end_date >= day))
      .sort((a, b) => (b.start_date || "").localeCompare(a.start_date || ""));
  }
  const facLeaveTxt = (l) => `${l.leave_type}${l.destination ? " — " + l.destination : ""}${l.end_date ? " حتى " + dm(l.end_date) : " (بدون تاريخ نهاية)"}`;
  const facCmpAr = (a, b) => String(a || "").localeCompare(String(b || ""), "ar");
  // ترتيب أعضاء مجلس الكلية: القسم، ثم الأقدمية في الوظيفة الحالية (الأقدم أولًا)، ثم تاريخ التعيين، ثم الاسم
  function facCouncilSort(list, order) {
    const byName = (a, b) => facCmpAr(a.name, b.name);
    const sen = (a, b) => (facSeniority(a) || "9999").localeCompare(facSeniority(b) || "9999") || (a.hire_date || "9999").localeCompare(b.hire_date || "9999") || byName(a, b);
    const hire = (a, b) => (a.hire_date || "9999").localeCompare(b.hire_date || "9999") || sen(a, b);
    const f = order === "hire" ? hire : order === "name" ? byName : sen;
    return list.slice().sort((a, b) => facCmpAr(a.dept || "ي", b.dept || "ي") || f(a, b));
  }

  // ================================================================ هيئة التدريس — الشاشات
  HEAD_DEF.faculty = "الإدارة العامة لعمليات الموارد البشرية\nهيئات تدريس";
  const FAC_ROLES_ONLY = ["faculty", "faculty_view", "academic", "admin_fac", "fac_correspondence", "hire_fac", "fac_stats", "fac_dq", "fac_leaves", "fac_balance", "fac_vac", "fac_req", "fac_penalties", "fac_terminations", "fac_promotions", "fac_cards", "fac_monthly", "fac_scans"];
  const facOnly = () => !!state.profile && !isAdmin() && state.profile.roles.length > 0 && state.profile.roles.every((r) => FAC_ROLES_ONLY.includes(r)) && facAny();
  const canFac = () => facAny();
  const facW = () => has("faculty");
  const FAC_TABS = [["dash", "الإحصائيات"], ["dir", "الدليل"], ["councils", "مجالس الكليات"], ["leaves", "الإجازات والإعارات والانتدابات"], ["lb", "رصيد الإجازات"], ["vac", "الوظائف"], ["hire", "التعيينات"],
    ["acad", "المناصب الأكاديمية", "#/acad"], ["dq", "جودة البيانات"], ["pen", "الجزاءات"], ["promo", "الترقيات"], ["term", "إنهاء الخدمة"], ["monthly", "التقرير الشهري"], ["cards", "الكارنيهات"], ["scans", "القرارات الممسوحة"], ["req", "الطلبات الإلكترونية"], ["wages", "الأجور"], ["sadir", "الصادر والوارد", "#/sadir"], ["inbox", "موضوعاتي", "#/inbox"], ["msgs", "الرسائل", "#/msgs"], ["import", "الاستيراد من الفاروق"]];
  let FAC = null;
  async function facLoad(force) {
    if (!force && FAC && Date.now() - FAC.t < 45000) return FAC;
    const [people, leaves, maps, vac, posts] = await Promise.all([
      fetchAll("fac_people", "*", (q) => q.eq("archived", false)), fetchAll("fac_leaves", "*", (q) => q.eq("archived", false)),
      sb.from("fac_dept_map").select("*").then((r) => r.data || [], () => []), fetchAll("fac_vacancies", "*", null).catch(() => []),
      fetchAll("academic_posts", "*", (q) => q.eq("archived", false)).catch(() => [])]);
    const byId = new Map(people.map((p) => [p.id, p])), overrides = {}; maps.forEach((m) => { overrides[m.dept_key] = m.college; });
    const postBy = new Map(); const day = today();
    posts.forEach((r) => { if (r.left_date || (r.start_date && r.start_date > day) || (r.end_date && r.end_date < day)) return; const k = norm(facSplitName(r.name)[1]); (postBy.get(k) || postBy.set(k, []).get(k)).push(r); });
    FAC = { t: Date.now(), people, leaves, byId, overrides, vac, posts, postBy, maps };
    return FAC;
  }
  const facColleges = (F) => [...new Set(F.people.map((p) => p.college).filter(Boolean))].sort(facCmpAr);
  const facPostOf = (F, p) => (F.postBy.get(norm(p.name)) || []).filter((r) => !r.faculty || !p.college || norm(r.faculty).includes(norm(p.college).replace(/^كليه /, "")) || norm(p.college).includes(norm(r.faculty).replace(/^كليه /, "")));
  const facStatusTxt = (F, p, day) => {
    const L = facOnLeave(F.leaves, p.id, day).map(facLeaveTxt), P = facPostOf(F, p).map((r) => `${r.post_type}${r.end_date ? " حتى " + dm(r.end_date) : ""}`);
    return [...L, ...P];
  };
  const facSel = (name, opts, cur, all) => `<select name="${name}">${all === false ? "" : `<option value="">${all || "الكل"}</option>`}${opts.map((o) => `<option ${o === cur ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
  const facTabsStrip = (tab) => `<div class="tabs no-print">${FAC_TABS.filter(([t]) => facTabOk(t)).map(([t, l, href]) => `<a class="tab ${t === tab ? "on" : ""}" href="${href || "#/fac?t=" + t}">${l}</a>`).join("")}</div>`;
  function facShell(tab, inner) {
    const main = shell("#/fac", `<div class="card"><div class="emp-head"><h2>هيئة التدريس ومعاونيهم${facW() || !facAll() ? "" : ' <span class="badge">اطلاع فقط</span>'}</h2></div>
      ${facTabsStrip(tab)}
      <div id="fBox">${inner || '<div class="empty">جاري التحميل…</div>'}</div></div>`);
    return main;
  }
  const facPrint = (title, pages, opt) => { const w = openDoc(title); fillDoc(w, title, pages, opt || {}); };
  const facCss = `<style>table.d{width:100%}table.d thead{display:table-header-group}table.d tr{page-break-inside:avoid}table.d td.dv{background:#e8edf3;font-weight:bold}table.d.r{font-size:10.5pt}table.d.r td,table.d.r th{line-height:1.4;padding:2px 5px}</style>`;
  const facNames = (F, ids) => ids.map((i) => F.byId.get(i)).filter(Boolean);
  async function pageFac(params) {
    if (!canFac()) { location.hash = "#/home"; return; }
    document.title = "هيئة التدريس — نظام عمليات الموارد البشرية";
    const tab = params.get("t") || facFirstTab();
    if (!facTabOk(tab)) { location.hash = "#/fac?t=" + facFirstTab(); return; }
    facShell(tab);
    const box = $("#fBox");
    let F; try { F = await facLoad(tab === "import"); } catch (err) { box.innerHTML = `<div class="msg err">${/fac_|relation|schema cache/i.test(err.message || "") ? "محتاج تحديث قاعدة البيانات: شغّل الملف 100_faculty.sql في Supabase (SQL Editor) مرة واحدة." : esc(err.message)}</div>`; return; }
    if (!document.body.contains(box)) return;
    const pid = params.get("p");
    if (tab === "dir" && pid) return facPerson(box, F, +pid);
    ({ dash: (b, f, p) => { facDash(b, f, p); facDashExtra(b, f); homeDept(b).catch(() => {}); homeVideo(b); }, dir: facDir, councils: facCouncils, leaves: facLeaves, lb: facLeaveBal, pen: (b, f, p) => facExt("pen", b, f, p), promo: (b, f, p) => facExt("promo", b, f, p), term: (b, f, p) => facExt("term", b, f, p),
      monthly: facMonthly, cards: facCards, scans: facScans, req: facReq, wages: facWages, vac: facVac, hire: facHire, dq: facDq, import: facImport }[tab] || facDash)(box, F, params);
  }

  // ---------------- الإحصائيات
  function facDash(box, F) {
    const day = today(), act = F.people.filter(facActive), body = act.filter((p) => p.rank_kind !== "متفرغ"), staff = body.filter((p) => ["أستاذ", "أستاذ مساعد", "مدرس"].includes(p.rank));
    const lv = act.map((p) => [p, facOnLeave(F.leaves, p.id, day)]).filter(([, l]) => l.length);
    const in60 = F.leaves.filter((l) => l.end_date && l.end_date >= day && l.end_date <= iso(addD(D(day), 60)) && F.byId.get(l.person_id) && facActive(F.byId.get(l.person_id)));
    const cards = [["إجمالي المقيّدين بالخدمة", act.length], ["أعضاء هيئة التدريس (أستاذ / مساعد / مدرس)", staff.length], ["الهيئة المعاونة (مدرس مساعد / معيد)", body.filter((p) => ["مدرس مساعد", "معيد"].includes(p.rank)).length],
      ["متفرغون", act.filter((p) => p.rank_kind === "متفرغ").length], ["في إجازة / إعارة / ندب حاليًا", lv.length], ["تنتهي خلال 60 يومًا", in60.length], ["بدون كلية محددة", act.filter((p) => !p.college || /يحتاج تحديد/.test(p.college)).length]];
    const recent = F.people.filter((p) => p.hire_date && p.hire_date >= iso(addD(D(day), -365)));
    box.innerHTML = `<div class="stats">${cards.map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px">
        ${donut("حسب الوظيفة (بدون المتفرغين)", FAC_RANKS.map((r) => [r, body.filter((p) => p.rank === r).length]).filter((x) => x[1]))}
        ${donut("النوع", countBy(body, (p) => p.gender))}
        ${hbars("حسب الكلية (بدون المتفرغين)", countBy(body, (p) => p.college).slice(0, 25))}
        ${hbars("الموقف الحالي: إجازات وإعارات وندب", countBy(lv.map(([p, l]) => l[0]), (l) => l.kind + " — " + l.leave_type))}
        ${hbars("التعيينات خلال آخر 12 شهرًا (حسب الكلية)", countBy(recent, (p) => p.college).slice(0, 15), "#2e8b57")}
      </div>
      <p class="hint">آخر تحديث للبيانات: ${new Date(F.t).toLocaleTimeString("ar-EG")} — الأرقام هنا لهيئة التدريس فقط ومفيش علاقة بأرقام الموارد البشرية.</p>`;
  }

  // ---------------- الدليل + ملف العضو
  function facDir(box, F, params) {
    const q = params.get("q") || "", col = params.get("col") || "", dep = params.get("dep") || "", rk = params.get("rk") || "", st = params.get("st") || "بالخدمة";
    const cols = facColleges(F), depts = [...new Set(F.people.filter((p) => !col || p.college === col).map((p) => p.dept).filter(Boolean))].sort(facCmpAr);
    const day = today(), qn = norm(q);
    let L = F.people.filter((p) => (!col || p.college === col) && (!dep || p.dept === dep) && (!rk || p.rank === rk) && (st === "الكل" || (st === "متفرغ" ? p.rank_kind === "متفرغ" : st === "بالخدمة" ? facActive(p) : (p.status || "") !== "بالخدمة"))
      && (!qn || norm(p.name).includes(qn) || (p.nid || "").startsWith(toEn(q))));
    L = L.sort((a, b) => facCmpAr(a.college || "ي", b.college || "ي") || facCmpAr(a.dept || "ي", b.dept || "ي") || FAC_RANKS.indexOf(a.rank) - FAC_RANKS.indexOf(b.rank) || facCmpAr(a.name, b.name));
    const row = (p) => [facFullName(p), p.nid, p.college || "", p.dept || "", p.rank + (p.rank_kind !== "عادي" ? ` (${p.rank_kind})` : ""), dm(facSeniority(p)), facStatusTxt(F, p, day).join(" | ")];
    const H = ["الاسم", "الرقم القومي", "الكلية", "القسم", "الوظيفة", "الأقدمية في الوظيفة", "الموقف الحالي"];
    box.innerHTML = `<form id="dirf" class="filters" style="grid-template-columns:1.5fr 1.2fr 1.2fr 1fr 1fr auto"><label>بحث (الاسم أو الرقم القومي)<input name="q" value="${esc(q)}"></label>
      <label>الكلية${facSel("col", cols, col)}</label><label>القسم${facSel("dep", depts, dep)}</label><label>الوظيفة${facSel("rk", FAC_RANKS, rk)}</label>
      <label>الحالة${facSel("st", ["بالخدمة", "متفرغ", "منتهية خدمته", "الكل"], st, false)}</label><button class="btn">عرض</button></form>
      <div class="no-print" style="margin:4px 0 10px">${fmt(L.length)} عضو — <button class="btn light" id="dx1">PDF / Word</button> <button class="btn light" id="dx2">Excel</button></div>
      ${L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${L.slice(0, 300).map((p, i) => { const r = row(p);
        return `<tr><td>${i + 1}</td><td><a href="#/fac?t=dir&p=${p.id}"><b>${esc(r[0])}</b></a></td><td class="num">${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td class="num">${esc(r[5])}</td><td>${esc(r[6])}</td></tr>`; }).join("")}</tbody></table></div>
      ${L.length > 300 ? `<p class="hint">معروض أول 300 بس من ${fmt(L.length)} — ضيّق البحث أو استخدم التصدير للكل.</p>` : ""}` : `<div class="empty">لا توجد نتائج.</div>`}`;
    $("#dirf").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=dir&" + new URLSearchParams(new FormData(e.target)); };
    $("#dx1").onclick = () => facPrint("دليل هيئة التدريس", [reportPage({ key: "faculty", title: "بيان بأعضاء هيئة التدريس ومعاونيهم", sub: [col, dep, rk].filter(Boolean).join(" — ") || `حتى ${dm(today())}`, cols: H, rows: L.map(row) })], { landscape: true });
    $("#dx2").onclick = () => downloadCsv("دليل هيئة التدريس", H, L.map(row));
  }
  const FAC_FIELDS = [["الاسم", "name"], ["اللقب", "title_prefix"], ["الوظيفة", "rank", "list", FAC_RANKS], ["نوع الوظيفة", "rank_kind", "select", ["عادي", "لقب علمي", "متفرغ"]], ["الدرجة المالية الفعلية", "grade", "list", FAC_RANKS],
    ["الكلية", "college", "text"], ["القسم", "dept", "text"], ["الحالة", "status", "select", ["بالخدمة", "منتهية خدمته"]], ["تاريخ التعيين", "hire_date", "date"], ["تاريخ شغل الدرجة (الأقدمية)", "rank_date", "date"],
    ["تاريخ اللقب العلمي", "title_date", "date"], ["تاريخ استلام العمل", "receive_date", "date"], ["تاريخ المعاش", "pension_date", "date"], ["المؤهل", "qualification"], ["سنة المؤهل", "qual_year"], ["الموبايل", "phone"],
    ["العنوان", "address"], ["الحالة الاجتماعية", "marital"], ["العمل القائم به", "assigned_work"], ["الرقم التأميني", "insurance_no"], ["التخصص العام", "spec_general"], ["التخصص الدقيق", "spec_fine"]];
  function facPerson(box, F, id) {
    const p = F.byId.get(id); if (!p) { box.innerHTML = `<div class="msg err">العضو غير موجود.</div>`; return; }
    const day = today(), L = F.leaves.filter((l) => l.person_id === id).sort((a, b) => (b.start_date || "").localeCompare(a.start_date || "")), ex = p.extra || {};
    const kv = [["الرقم القومي", p.nid], ["الكلية", p.college], ["القسم", p.dept], ["الوظيفة", p.rank + (p.rank_kind !== "عادي" ? ` (${p.rank_kind})` : "")], ["الدرجة المالية الفعلية", p.grade], ["الحالة", p.status],
      ["تاريخ التعيين", dm(p.hire_date)], ["تاريخ شغل الدرجة (الأقدمية)", dm(p.rank_date)], ["تاريخ اللقب العلمي", dm(p.title_date)], ["تاريخ استلام العمل", dm(p.receive_date)], ["تاريخ الميلاد", dm(p.birth_date)], ["محل الميلاد", p.birth_place],
      ["النوع", p.gender], ["تاريخ المعاش", dm(p.pension_date)], ["المؤهل", [p.qualification, p.qual_year].filter(Boolean).join(" — ")], ["التخصص", [p.spec_general, p.spec_fine].filter(Boolean).join(" — ")], ["العمل القائم به", p.assigned_work],
      ["الموبايل", p.phone], ["العنوان", p.address], ["الرقم التأميني", p.insurance_no], ["الموقف من التجنيد", p.military], ["الدكتوراه", ex.phd], ["الماجستير", ex.master], ["عنوان الرسالة", ex.thesis], ["الموقف الحالي", facStatusTxt(F, p, day).join(" | ")]];
    box.innerHTML = `<p class="no-print"><a href="#/fac?t=dir">→ الدليل</a></p><div class="card"><div class="emp-head"><h2>${esc(facFullName(p))}</h2><span class="no-print">
      ${has("service_docs") ? `<a class="btn light" href="#/docs?f=1&t=afada&e=${p.id}">إفادة</a> <a class="btn light" href="#/docs?f=1&t=status&e=${p.id}">بيان حالة</a>` : ""}
      <a class="btn light" href="#/fac?t=lb&p=${p.id}">رصيد الإجازات</a> ${facWR("leaves") ? `<a class="btn light" href="#/fac?t=leaves&add=${p.id}">+ إجازة / إعارة / ندب</a> <button class="btn" id="pEdit">تعديل</button>` : ""}</span></div><div id="pForm"></div>
      <table class="st kv" style="width:100%">${kv.filter(([, v]) => v).reduce((rows, x, i) => { if (i % 2 === 0) rows.push([x]); else rows[rows.length - 1].push(x); return rows; }, [])
        .map((r) => `<tr>${r.map(([l, v]) => `<th>${l}</th><td>${esc(v)}</td>`).join("")}${r.length < 2 ? "<th></th><td></td>" : ""}</tr>`).join("")}</table></div>
      <div class="card"><h3>الإجازات والإعارات والانتدابات</h3>${L.length ? `<div class="table-wrap"><table><thead><tr><th>النوع</th><th>التفصيل</th><th>الجهة</th><th>من</th><th>إلى</th><th>القرار</th><th>المصدر</th></tr></thead><tbody>
        ${L.map((l) => `<tr><td>${esc(l.kind)}</td><td>${esc(l.leave_type)}${l.direction ? ` <span class="hint">(${esc(l.direction)})</span>` : ""}</td><td>${esc(l.destination || "")}</td><td class="num">${dm(l.start_date)}</td><td class="num">${dm(l.end_date) || "—"}</td><td>${esc([l.decision_no, dm(l.decision_date)].filter(Boolean).join(" — "))}</td><td class="hint">${esc(l.source || "")}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">لا يوجد.</div>`}</div>`;
    facPersonDecisions(box, id);
    if (facW()) $("#pEdit").onclick = () => {
      const f = $("#pForm"); f.innerHTML = `<form id="pef" class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">تعديل البيانات</h3><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        ${FAC_FIELDS.map(([l, k, t, o]) => `<label>${l}${t === "select" ? `<select name="${k}">${o.map((x) => `<option ${p[k] === x ? "selected" : ""}>${x}</option>`).join("")}</select>` : `<input name="${k}" ${t === "date" ? 'type="date"' : ""} value="${esc(p[k] ?? "")}" ${t === "list" ? 'list="fl_' + k + '"' : ""}>${t === "list" ? `<datalist id="fl_${k}">${o.map((x) => `<option value="${x}">`).join("")}</datalist>` : ""}`}</label>`).join("")}</div>
        <p class="hint">الرقم القومي أساس: تاريخ الميلاد والنوع ومحافظة الميلاد بتتاخد منه. التعديل بيغيّر الخانات اللي اتغيرت بس.</p><button class="btn">حفظ</button> <button type="button" class="btn light" id="pEc">إلغاء</button> <span id="pEm"></span></form>`;
      $("#pEc").onclick = () => { f.innerHTML = ""; };
      $("#pef").onsubmit = async (e) => { e.preventDefault(); const rec = {};
        FAC_FIELDS.forEach(([, k, t]) => { let v = toEn(e.target[k].value).trim(); if (k === "name") v = e.target[k].value.trim(); if (v === "") v = null; if (t === "date" && v && !facDate(v)) v = p[k]; if ((p[k] ?? null) !== v) rec[k] = v; });
        if (rec.name === null) { $("#pEm").textContent = "الاسم مطلوب."; return; }
        if (!Object.keys(rec).length) { f.innerHTML = ""; return; }
        rec.updated_at = new Date().toISOString(); const { error } = await sb.from("fac_people").update(rec).eq("id", id);
        if (error) { $("#pEm").innerHTML = `<span style="color:#b42318">تعذّر الحفظ: ${esc(error.message)}</span>`; return; } FAC = null; route(); };
    };
  }

  // ---------------- مجالس الكليات
  function facCouncilPage(F, college, groups, o) {
    const day = today();
    const sections = groups.map(([rk, label]) => {
      const L = facCouncilSort(F.people.filter((p) => facActive(p) && p.college === college && facTitleRank(p) === rk && (o.emeritus || p.rank_kind !== "متفرغ")), o.order);
      if (!L.length) return "";
      let n = 0, last = null; const rows = L.map((p) => { let dv = ""; if (o.order !== "hire" && o.order !== "name" && (p.dept || "") !== last) { last = p.dept || ""; dv = `<tr><td class="dv" colspan="6">${esc(last || "(بدون قسم محدد)")}</td></tr>`; }
        return dv + `<tr><td>${++n}</td><td>${esc(facFullName(p))}</td><td>${esc(p.dept || "—")}</td><td>${dm(facSeniority(p))}</td><td>${esc(p.rank + (p.rank_kind !== "عادي" ? ` (${p.rank_kind})` : ""))}</td><td>${esc(facStatusTxt(F, p, day).join(" | "))}</td></tr>`; }).join("");
      return `<h4 style="margin:10px 0 4px">${label} <span class="hint">(${L.length})</span></h4><table class="d r"><thead><tr><th style="width:5%">م</th><th style="width:30%">الاسم</th><th style="width:19%">القسم العلمي</th><th style="width:12%">الأقدمية في الوظيفة</th><th style="width:13%">الوظيفة</th><th style="width:21%">الموقف (إجازة / منصب ونهايته)</th></tr></thead><tbody>${rows}</tbody></table>`;
    }).join("");
    return sections ? { college, html: `<div class="pg">${facCss}${letterhead("faculty")}<p class="t">${esc(college)}</p><p class="c">بيان بأعضاء مجلس الكلية مرتبين بالأقدمية في الوظيفة الحالية داخل كل قسم — حتى ${dm(day)}</p>${sections}${signs(signOf("report"))}</div>` } : null;
  }
  function facCouncils(box, F, params) {
    const col = params.get("col") || "", grp = params.get("g") || "all", ord = params.get("o") || "sen", em = params.get("em") === "1";
    const cols = facColleges(F), groups = grp === "all" ? FAC_GROUPS : FAC_GROUPS.filter(([r]) => r === grp), list = col ? [col] : cols;
    const pages = list.map((c) => facCouncilPage(F, c, groups, { order: ord, emeritus: em })).filter(Boolean);
    box.innerHTML = `<form id="cof" class="filters" style="grid-template-columns:2fr 1.3fr 1.5fr auto auto"><label>الكلية<select name="col"><option value="">كل الكليات (كل كلية في صفحة)</option>${cols.map((c) => `<option ${c === col ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
      <label>الفئة<select name="g"><option value="all" ${grp === "all" ? "selected" : ""}>الأساتذة + المساعدون + المدرسون</option>${FAC_GROUPS.map(([r, l]) => `<option value="${r}" ${r === grp ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label>الترتيب داخل القسم<select name="o"><option value="sen" ${ord === "sen" ? "selected" : ""}>الأقدمية في الوظيفة الحالية</option><option value="hire" ${ord === "hire" ? "selected" : ""}>تاريخ التعيين (بدون تقسيم بالأقسام)</option><option value="name" ${ord === "name" ? "selected" : ""}>أبجديًا (بدون تقسيم بالأقسام)</option></select></label>
      <label style="align-self:end"><input type="checkbox" name="em" value="1" ${em ? "checked" : ""} style="width:auto"> إدراج المتفرغين</label><button class="btn">عرض</button></form>
      <div class="no-print" style="margin:4px 0 10px">${pages.length} كلية — <button class="btn gold" id="cop">طباعة / PDF / Word</button> <button class="btn light" id="cox">Excel</button></div>
      ${pages.length ? pages.map((p) => p.html.replace('class="pg"', 'class="card" style="padding:14px"').replace(/<table class="lh">[\s\S]*?<\/table><hr>/, "")).join("") : `<div class="empty">لا توجد بيانات لهذه الاختيارات.</div>`}`;
    $("#cof").onsubmit = (e) => { e.preventDefault(); const u = new URLSearchParams(new FormData(e.target)); location.hash = "#/fac?t=councils&" + u; };
    $("#cop").onclick = () => pages.length && facPrint("مجالس الكليات" + (col ? " — " + col : ""), pages.map((p) => p.html));
    $("#cox").onclick = () => { const rows = []; pages.forEach(({ college }) => groups.forEach(([rk, label]) => { let n = 0; facCouncilSort(F.people.filter((p) => facActive(p) && p.college === college && facTitleRank(p) === rk && (em || p.rank_kind !== "متفرغ")), ord)
        .forEach((p) => rows.push([college, label, ++n, facFullName(p), p.dept || "", dm(facSeniority(p)), p.rank + (p.rank_kind !== "عادي" ? ` (${p.rank_kind})` : ""), facStatusTxt(F, p, today()).join(" | ")])); }));
      downloadCsv("مجالس الكليات", ["الكلية", "الفئة", "م", "الاسم", "القسم العلمي", "الأقدمية في الوظيفة", "الوظيفة", "الموقف"], rows); };
  }

  // ---------------- الإجازات والإعارات والانتدابات
  function facPicker(F, inp, sel, onPick) {
    inp.oninput = () => { const q = toEn(inp.value).trim(), qn = norm(q); if (q.length < 2) { sel.style.display = "none"; return; }
      const L = F.people.filter((p) => norm(p.name).includes(qn) || p.nid.startsWith(q)).slice(0, 12); sel._d = L;
      sel.innerHTML = L.map((p, i) => `<option value="${i}">${esc(facFullName(p))} — ${esc(p.nid)} — ${esc(p.college || "")}</option>`).join(""); sel.style.display = L.length ? "" : "none"; };
    sel.onchange = () => { const p = sel._d[+sel.value]; inp.value = `${facFullName(p)} — ${p.nid}`; sel.style.display = "none"; onPick(p); };
  }
  function facLeaveForm(F, row, pre, host, done) {
    let pick = row ? F.byId.get(row.person_id) : pre || null; const v = (k) => esc(row ? row[k] ?? "" : "");
    const types = [...new Set(F.leaves.map((l) => l.leave_type))].sort(facCmpAr);
    host.innerHTML = `<form id="lvf" class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">${row ? "تعديل" : "تسجيل"} إجازة / إعارة / ندب</h3><div id="lvm"></div>
      <div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        <label style="grid-column:1/-1">العضو (الاسم أو الرقم القومي)<input id="lvq" autocomplete="off" ${row ? "disabled" : "required"} value="${pick ? esc(facFullName(pick) + " — " + pick.nid) : ""}"><select id="lvs" size="5" style="display:none"></select></label>
        <label>النوع<select name="kind">${FAC_KINDS.map((k) => `<option ${row && row.kind === k ? "selected" : ""}>${k}</option>`).join("")}</select></label>
        <label>التفصيل (نوع الإجازة…)<input name="leave_type" list="lvt" required value="${v("leave_type")}"><datalist id="lvt">${types.map((t) => `<option value="${esc(t)}">`).join("")}</datalist></label>
        <label>الاتجاه (للإعارة والندب)<select name="direction">${["", "بالداخل", "بالخارج"].map((k) => `<option value="${k}" ${row && (row.direction || "") === k ? "selected" : ""}>${k || "—"}</option>`).join("")}</select></label>
        <label>الجهة / الدولة<input name="destination" value="${v("destination")}"></label>
        <label>من<input type="date" name="start_date" required value="${v("start_date")}"></label><label>إلى<input type="date" name="end_date" value="${v("end_date")}"></label>
        <label>رقم القرار<input name="decision_no" value="${v("decision_no")}"></label><label>تاريخ القرار<input type="date" name="decision_date" value="${v("decision_date")}"></label>
        <label style="grid-column:1/-1">ملاحظات<input name="notes" value="${v("notes")}"></label></div>
      <button class="btn">حفظ</button> <button type="button" class="btn light" id="lvc">إلغاء</button>${row ? ` <button type="button" class="btn light" id="lva">حذف (أرشفة)</button>` : ""}</form>`;
    if (!row) facPicker(F, $("#lvq"), $("#lvs"), (p) => { pick = p; });
    $("#lvc").onclick = () => { host.innerHTML = ""; };
    if (row) $("#lva").onclick = async () => { if (!confirm("أرشفة السجل ده؟")) return; await sb.from("fac_leaves").update({ archived: true }).eq("id", row.id); FAC = null; done(); };
    $("#lvf").onsubmit = async (e) => { e.preventDefault(); if (!pick) { $("#lvm").innerHTML = `<div class="msg err">اختار العضو من القائمة.</div>`; return; }
      const f = e.target, rec = {}; ["kind", "leave_type", "direction", "destination", "start_date", "end_date", "decision_no", "decision_date", "notes"].forEach((k) => { const x = f[k].value.trim(); rec[k] = x === "" ? null : x; });
      ["start_date", "end_date", "decision_date"].forEach((k) => { if (rec[k] && !facDate(rec[k])) rec[k] = null; });
      if (rec.start_date && rec.end_date && rec.end_date < rec.start_date) { $("#lvm").innerHTML = `<div class="msg err">تاريخ النهاية قبل البداية.</div>`; return; }
      rec.updated_at = new Date().toISOString();
      const res = row ? await sb.from("fac_leaves").update(rec).eq("id", row.id) : await sb.from("fac_leaves").insert(Object.assign(rec, { person_id: pick.id, source: "يدوي" }));
      if (res.error) { $("#lvm").innerHTML = `<div class="msg err">تعذّر الحفظ: ${esc(res.error.message)}</div>`; return; } FAC = null; done(); };
  }
  function facLeaves(box, F, params) {
    const day = today(), q = params.get("q") || "", kind = params.get("k") || "", typ = params.get("ty") || "", dir = params.get("d") || "", col = params.get("col") || "", dst = params.get("dst") || "",
      from = params.get("f") || "", to = params.get("to") || "", now = params.get("now") === "1";
    const types = [...new Set(F.leaves.map((l) => l.leave_type))].sort(facCmpAr), qn = norm(q), dn = norm(dst);
    let L = F.leaves.filter((l) => { const p = F.byId.get(l.person_id); if (!p || !facActive(p)) return false;
      return (!kind || l.kind === kind) && (!typ || l.leave_type === typ) && (!dir || l.direction === dir) && (!col || p.college === col) && (!qn || norm(p.name).includes(qn) || p.nid.startsWith(toEn(q)))
        && (!dn || norm(`${l.destination || ""} ${l.leave_type}`).includes(dn)) && (!now || (l.start_date && l.start_date <= day && (!l.end_date || l.end_date >= day)))
        && (!from || !l.end_date || l.end_date >= from) && (!to || (l.start_date && l.start_date <= to)); });
    L.sort((a, b) => (a.end_date || "9999").localeCompare(b.end_date || "9999"));
    const H = ["الاسم", "الكلية", "القسم", "الوظيفة", "النوع", "التفصيل", "الاتجاه", "الجهة / الدولة", "من", "إلى", "المتبقي (يوم)", "القرار"];
    const row = (l) => { const p = F.byId.get(l.person_id), rem = l.end_date ? Math.round((D(l.end_date) - D(day)) / 864e5) : ""; return [facFullName(p), p.college || "", p.dept || "", p.rank, l.kind, l.leave_type, l.direction || "", l.destination || "", dm(l.start_date), dm(l.end_date), rem, [l.decision_no, dm(l.decision_date)].filter(Boolean).join(" — ")]; };
    const cnt = countBy(L, (l) => l.kind + " — " + l.leave_type).slice(0, 12);
    box.innerHTML = `${facWR("leaves") ? `<div class="no-print" style="margin-bottom:8px"><button class="btn gold" id="lvAdd">+ تسجيل إجازة / إعارة / ندب</button></div>` : ""}<div id="lvForm"></div>
      <form id="lvfl" class="filters" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><label>بحث بالاسم / الرقم القومي<input name="q" value="${esc(q)}"></label><label>النوع${facSel("k", FAC_KINDS, kind)}</label>
        <label>التفصيل${facSel("ty", types, typ)}</label><label>الاتجاه${facSel("d", ["بالداخل", "بالخارج"], dir)}</label><label>الكلية${facSel("col", facColleges(F), col)}</label>
        <label>الجهة / الدولة (جزء من الاسم)<input name="dst" value="${esc(dst)}"></label><label>الفترة من<input type="date" name="f" value="${esc(from)}"></label><label>إلى<input type="date" name="to" value="${esc(to)}"></label>
        <label style="align-self:end"><input type="checkbox" name="now" value="1" ${now ? "checked" : ""} style="width:auto"> ساري اليوم فقط</label><button class="btn" style="align-self:end">عرض</button></form>
      <div class="no-print" style="margin:6px 0 10px">${fmt(L.length)} سجل — <button class="btn light" id="lx1">PDF / Word</button> <button class="btn light" id="lx2">Excel</button></div>
      ${cnt.length ? hbars("ملخص النتائج", cnt) : ""}
      ${L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${h}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>${L.slice(0, 400).map((l, i) => { const r = row(l);
        return `<tr><td>${i + 1}</td><td><a href="#/fac?t=dir&p=${l.person_id}"><b>${esc(r[0])}</b></a></td>${r.slice(1).map((x, j) => `<td ${j >= 7 ? 'class="num"' : ""}>${esc(x)}</td>`).join("")}<td class="no-print">${facWR("leaves") ? `<button class="btn light sm" data-le="${l.id}">تعديل</button>` : ""}</td></tr>`; }).join("")}</tbody></table></div>${L.length > 400 ? `<p class="hint">معروض أول 400 من ${fmt(L.length)} — التصدير بيشمل الكل.</p>` : ""}` : `<div class="empty">لا توجد سجلات.</div>`}`;
    $("#lvfl").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=leaves&" + new URLSearchParams(new FormData(e.target)); };
    const sub = [kind, typ, dir, col, dst && "جهة: " + dst, from && "من " + dm(from), to && "إلى " + dm(to), now && "ساري اليوم"].filter(Boolean).join(" — ");
    $("#lx1").onclick = () => facPrint("بيان الإجازات والإعارات والانتدابات", [reportPage({ key: "faculty", title: "بيان الإجازات والإعارات والانتدابات — هيئة التدريس", sub: sub || `حتى ${dm(day)}`, cols: H, rows: L.map(row) })], { landscape: true });
    $("#lx2").onclick = () => downloadCsv("إجازات وإعارات وانتدابات هيئة التدريس", H, L.map(row));
    if (facWR("leaves")) { $("#lvAdd").onclick = () => facLeaveForm(F, null, null, $("#lvForm"), () => route());
      box.querySelectorAll("[data-le]").forEach((b) => { b.onclick = () => facLeaveForm(F, F.leaves.find((x) => x.id === +b.dataset.le), null, $("#lvForm"), () => route()); });
      const add = params.get("add"); if (add && F.byId.get(+add)) facLeaveForm(F, null, F.byId.get(+add), $("#lvForm"), () => { location.hash = "#/fac?t=leaves"; route(); }); }
  }

  // ---------------- الوظائف: المقرر / الممول / الشاغل / الخالي
  function facVac(box, F, params) {
    const col = params.get("col") || "", cols = facColleges(F), occ = new Map(), vk = (c, d, r) => `${c}||${d || ""}||${r}`;
    F.people.filter((p) => facActive(p) && p.rank_kind !== "متفرغ" && p.college && facGradeRank(p)).forEach((p) => { const k = vk(p.college, p.dept, facGradeRank(p)); occ.set(k, (occ.get(k) || 0) + 1); });
    const vac = new Map(F.vac.map((v) => [vk(v.college, v.dept, v.rank), v])), keys = new Set([...occ.keys(), ...vac.keys()]);
    let rows = [...keys].map((k) => { const [c, d, r] = k.split("||"), v = vac.get(k); return { college: c, dept: d, rank: r, occ: occ.get(k) || 0, approved: v ? v.approved : 0, funded: v ? v.funded : 0 }; })
      .sort((a, b) => facCmpAr(a.college, b.college) || facCmpAr(a.dept || "ي", b.dept || "ي") || FAC_RANKS.indexOf(a.rank) - FAC_RANKS.indexOf(b.rank));
    const view = col ? rows.filter((r) => r.college === col) : rows;
    const tot = (L) => L.reduce((s, r) => ({ occ: s.occ + r.occ, approved: s.approved + r.approved, funded: s.funded + r.funded, vac: s.vac + Math.max(0, r.approved - r.occ), vacF: s.vacF + Math.max(0, r.funded - r.occ) }), { occ: 0, approved: 0, funded: 0, vac: 0, vacF: 0 });
    const T = tot(view);
    const sumRows = col ? [] : cols.map((c) => { const t = tot(rows.filter((r) => r.college === c)); return [c, t.approved, t.funded, t.occ, t.vac, t.vacF]; });
    const H = ["الكلية", "القسم", "الوظيفة", "المقرر", "الممول", "الشاغل", "الخالي (مقرر − شاغل)", "خالي ممول (ممول − شاغل)"];
    const out = (L) => L.map((r) => [r.college, r.dept, r.rank, r.approved, r.funded, r.occ, Math.max(0, r.approved - r.occ), Math.max(0, r.funded - r.occ)]);
    box.innerHTML = `<form id="vcf" class="filters" style="grid-template-columns:2fr auto"><label>الكلية<select name="col"><option value="">كل الكليات (ملخص)</option>${cols.map((c) => `<option ${c === col ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      <div class="stats">${[["المقرر", T.approved], ["الممول", T.funded], ["الشاغل", T.occ], ["الخالي (مقرر − شاغل)", T.vac], ["خالي ممول", T.vacF]].map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      <p class="hint">الشاغل بيتحسب تلقائيًا من بيانات الأعضاء بالخدمة (بالدرجة المالية الفعلية، بدون المتفرغين). المقرر والممول بتكتبهم أنت${facW() ? " وبعدين «حفظ»" : ""}.</p>
      <div class="no-print" style="margin:4px 0 10px"><button class="btn light" id="vx1">PDF / Word</button> <button class="btn light" id="vx2">Excel</button></div>
      ${col ? `<form id="vsf"><div class="table-wrap"><table class="ptbl"><thead><tr><th>القسم</th><th>الوظيفة</th><th>المقرر</th><th>الممول</th><th>الشاغل</th><th>الخالي</th><th>خالي ممول</th></tr></thead><tbody>
        ${view.map((r, i) => `<tr><td>${esc(r.dept || "—")}</td><td>${esc(r.rank)}</td><td><input type="number" min="0" name="a${i}" value="${r.approved}" style="width:70px" ${facWR("vac") ? "" : "disabled"}></td><td><input type="number" min="0" name="f${i}" value="${r.funded}" style="width:70px" ${facWR("vac") ? "" : "disabled"}></td>
          <td class="num"><b>${r.occ}</b></td><td class="num" style="${r.approved < r.occ ? "color:#b42318" : ""}">${Math.max(0, r.approved - r.occ)}${r.approved < r.occ ? " ⚠" : ""}</td><td class="num">${Math.max(0, r.funded - r.occ)}</td></tr>`).join("")}</tbody></table></div>
        ${facWR("vac") ? `<p><button class="btn">حفظ الأرقام</button> <span id="vsm"></span></p>` : ""}</form>`
      : `<div class="table-wrap"><table class="ptbl"><thead><tr><th>الكلية</th><th>المقرر</th><th>الممول</th><th>الشاغل</th><th>الخالي</th><th>خالي ممول</th></tr></thead><tbody>${sumRows.map((r) => `<tr><td><a href="#/fac?t=vac&col=${encodeURIComponent(r[0])}">${esc(r[0])}</a></td>${r.slice(1).map((x) => `<td class="num">${fmt(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}`;
    $("#vcf").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=vac&" + new URLSearchParams(new FormData(e.target)); };
    $("#vx1").onclick = () => facPrint("الوظائف المقررة والممولة والخالية", [reportPage({ key: "faculty", title: "الوظائف المقررة والممولة والخالية — هيئة التدريس", sub: col || `حتى ${dm(today())}`, cols: H, rows: out(view) })], { landscape: true });
    $("#vx2").onclick = () => downloadCsv("وظائف هيئة التدريس", H, out(view));
    if (col && facWR("vac")) $("#vsf").onsubmit = async (e) => { e.preventDefault(); const f = e.target, recs = [];
      view.forEach((r, i) => { const a = Math.max(0, +f["a" + i].value || 0), fu = Math.max(0, +f["f" + i].value || 0); if (a !== r.approved || fu !== r.funded) recs.push({ college: r.college, dept: r.dept || "", rank: r.rank, approved: a, funded: fu, updated_at: new Date().toISOString() }); });
      if (!recs.length) { $("#vsm").textContent = "مفيش تغيير."; return; }
      const { error } = await sb.from("fac_vacancies").upsert(recs, { onConflict: "college,dept,rank" });
      if (error) { $("#vsm").innerHTML = `<span style="color:#b42318">تعذّر الحفظ: ${esc(error.message)}</span>`; return; } FAC = null; $("#vsm").textContent = `تم حفظ ${recs.length} صف ✓`; setTimeout(route, 700); };
  }

  // ---------------- التعيينات الجديدة
  function facHire(box, F, params) {
    const yr = params.get("y") || String(new Date().getFullYear()), L = F.people.filter((p) => p.hire_date && p.hire_date.startsWith(yr)).sort((a, b) => (b.hire_date || "").localeCompare(a.hire_date || ""));
    const yrs = [...new Set(F.people.map((p) => (p.hire_date || "").slice(0, 4)).filter(Boolean))].sort().reverse(), cols = facColleges(F), depts = [...new Set(F.people.map((p) => p.dept).filter(Boolean))].sort(facCmpAr);
    const H = ["الاسم", "الكلية", "القسم", "الوظيفة", "تاريخ التعيين", "الرقم القومي"], row = (p) => [facFullName(p), p.college || "", p.dept || "", p.rank, dm(p.hire_date), p.nid];
    box.innerHTML = `${facW() ? `<div class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">تسجيل تعيين جديد</h3><div id="hm"></div><form id="hf"><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        <label>الرقم القومي<input name="nid" class="ltr" inputmode="numeric" maxlength="14" required></label><label>اللقب (أ.د / د …)<input name="title_prefix"></label><label style="grid-column:span 2">الاسم<input name="name" required></label>
        <label>الوظيفة<input name="rank" list="hrk" required value="معيد"><datalist id="hrk">${FAC_RANKS.map((r) => `<option value="${r}">`).join("")}</datalist></label>
        <label>الكلية<input name="college" list="hcl" required><datalist id="hcl">${cols.map((r) => `<option value="${esc(r)}">`).join("")}</datalist></label><label>القسم<input name="dept" list="hdp"><datalist id="hdp">${depts.map((r) => `<option value="${esc(r)}">`).join("")}</datalist></label>
        <label>تاريخ التعيين<input type="date" name="hire_date" required></label><label>تاريخ استلام العمل<input type="date" name="receive_date"></label><label>تاريخ شغل الدرجة (يتساوى مع التعيين لو فاضي)<input type="date" name="rank_date"></label>
        <label>المؤهل<input name="qualification"></label><label>سنة المؤهل<input name="qual_year"></label><label>الموبايل<input name="phone"></label><label style="grid-column:span 2">العنوان<input name="address"></label></div>
        <p class="hint">تاريخ الميلاد والنوع ومحافظة الميلاد بيتاخدوا من الرقم القومي لوحدهم.</p><button class="btn">حفظ التعيين</button></form></div>` : ""}
      <form id="hyf" class="filters" style="grid-template-columns:1fr auto"><label>سنة التعيين${facSel("y", yrs, yr, false)}</label><button class="btn">عرض</button></form>
      <div class="no-print" style="margin:6px 0 10px">${fmt(L.length)} تعيين في ${esc(yr)} — <button class="btn light" id="hx1">PDF / Word</button> <button class="btn light" id="hx2">Excel</button></div>
      ${L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${L.slice(0, 400).map((p, i) => `<tr><td>${i + 1}</td>${row(p).map((x, j) => `<td>${j === 0 ? `<a href="#/fac?t=dir&p=${p.id}">${esc(x)}</a>` : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="empty">لا توجد تعيينات.</div>`}`;
    $("#hyf").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=hire&" + new URLSearchParams(new FormData(e.target)); };
    $("#hx1").onclick = () => facPrint("التعيينات الجديدة", [reportPage({ key: "faculty", title: `التعيينات الجديدة بهيئة التدريس — ${yr}`, cols: H, rows: L.map(row) })], { landscape: true });
    $("#hx2").onclick = () => downloadCsv("تعيينات هيئة التدريس " + yr, H, L.map(row));
    if (!facW()) return;
    const f = $("#hf"); f.nid.oninput = () => { f.nid.value = toEn(f.nid.value).replace(/\D/g, ""); };
    f.onsubmit = async (e) => { e.preventDefault(); const nid = toEn(f.nid.value).trim(), m = $("#hm");
      if (!/^[23]\d{13}$/.test(nid)) { m.innerHTML = `<div class="msg err">الرقم القومي لازم 14 رقم ويبدأ بـ 2 أو 3.</div>`; return; }
      const dup = F.people.find((p) => p.nid === nid); if (dup) { m.innerHTML = `<div class="msg err">الرقم القومي ده موجود بالفعل: <a href="#/fac?t=dir&p=${dup.id}">${esc(facFullName(dup))}</a></div>`; return; }
      const rec = { nid, name: f.name.value.trim(), title_prefix: f.title_prefix.value.trim() || null, rank: f.rank.value.trim(), rank_kind: "عادي", grade: f.rank.value.trim(), college: f.college.value.trim(), dept: f.dept.value.trim() || null,
        hire_date: facDate(f.hire_date.value), receive_date: facDate(f.receive_date.value), rank_date: facDate(f.rank_date.value) || facDate(f.hire_date.value), qualification: f.qualification.value.trim() || null, qual_year: f.qual_year.value.trim() || null,
        phone: toEn(f.phone.value).trim() || null, address: f.address.value.trim() || null, status: "بالخدمة", source: "إدخال يدوي", extra: {} };
      const y = (nid[0] === "2" ? 1900 : 2000) + +nid.slice(1, 3); rec.birth_date = facDate(`${y}-${nid.slice(3, 5)}-${nid.slice(5, 7)}`); rec.gender = +nid[12] % 2 ? "ذكر" : "أنثى"; rec.governorate = NID_GOV[nid.slice(7, 9)] || null;
      const { error } = await sb.from("fac_people").insert(rec); if (error) { m.innerHTML = `<div class="msg err">تعذّر الحفظ: ${esc(error.message)}</div>`; return; }
      FAC = null; m.innerHTML = `<div class="msg ok">تم تسجيل التعيين.</div>`; f.reset(); setTimeout(route, 700); };
  }

  // ---------------- جودة البيانات
  function facChecks(F) {
    const day = today(), act = F.people.filter(facActive), noCol = (p) => !p.college || /يحتاج تحديد/.test(p.college);
    return [
      ["بدون كلية محددة", act.filter(noCol), (p) => p.entity_raw || ""], ["بدون قسم علمي", act.filter((p) => p.college && !noCol(p) && !p.dept && p.rank_kind !== "متفرغ"), (p) => p.college],
      ["وظيفة غير محددة أو غير أكاديمية", act.filter((p) => !FAC_RANKS.includes(p.rank) && !/زميل|استشاري/.test(p.rank || "")), (p) => p.rank || "بدون وظيفة"],
      ["بدون تاريخ شغل الدرجة (الأقدمية)", act.filter((p) => !p.rank_date && p.rank_kind !== "متفرغ"), (p) => p.rank],
      ["بدون تاريخ تعيين", act.filter((p) => !p.hire_date), (p) => p.rank],
      ["تاريخ شغل الدرجة قبل تاريخ التعيين", act.filter((p) => p.rank_date && p.hire_date && p.rank_date < p.hire_date), (p) => `${dm(p.rank_date)} < ${dm(p.hire_date)}`],
      ["تاريخ الميلاد لا يطابق الرقم القومي", act.filter((p) => { const n = p.nid; if (!/^[23]\d{13}$/.test(n)) return true; const y = (n[0] === "2" ? 1900 : 2000) + +n.slice(1, 3); return p.birth_date !== facDate(`${y}-${n.slice(3, 5)}-${n.slice(5, 7)}`); }), (p) => dm(p.birth_date)],
      ["تجاوز تاريخ المعاش ولسه «بالخدمة» (غير متفرغ)", act.filter((p) => p.rank_kind === "عادي" && p.pension_date && p.pension_date < day), (p) => dm(p.pension_date)],
      ["إجازة/إعارة/ندب بدون تاريخ نهاية", F.leaves.filter((l) => !l.end_date && F.byId.get(l.person_id) && facActive(F.byId.get(l.person_id))).map((l) => F.byId.get(l.person_id)), (p) => p.college || ""],
      ["بدون رقم موبايل", act.filter((p) => !p.phone), (p) => p.college || ""], ["بدون مؤهل مسجل", act.filter((p) => !p.qualification), (p) => p.college || ""]];
  }
  function facDq(box, F, params) {
    const checks = facChecks(F), sel = +(params.get("c") ?? -1), mapRows = countBy(F.people.filter((p) => facActive(p) && !p.college && p.dept), (p) => p.dept).filter(([k]) => k !== "غير محدد");
    const cols = facColleges(F).filter((c) => !/يحتاج تحديد/.test(c));
    let detail = "";
    if (sel >= 0 && checks[sel]) { const [l, L, info] = checks[sel]; const H = ["الاسم", "الكلية", "القسم", "الوظيفة", "التفصيل"], row = (p) => [facFullName(p), p.college || "", p.dept || "", p.rank, info(p)];
      detail = `<div class="card"><div class="emp-head"><h3>${esc(l)} <span class="badge">${L.length}</span></h3><span class="no-print"><button class="btn light" id="qx">Excel</button></span></div><div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>
        ${L.slice(0, 300).map((p, i) => `<tr><td>${i + 1}</td>${row(p).map((x, j) => `<td>${j === 0 ? `<a href="#/fac?t=dir&p=${p.id}">${esc(x)}</a>` : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${L.length > 300 ? `<p class="hint">أول 300 من ${L.length}.</p>` : ""}</div>`; box._ex = [l, H, L.map(row)]; }
    box.innerHTML = `<div class="stats">${checks.map(([l, L], i) => `<a class="stat" href="#/fac?t=dq&c=${i}" style="${L.length ? "" : "opacity:.55"}"><b>${fmt(L.length)}</b><span>${l}</span></a>`).join("")}</div>${detail}
      ${facW() && mapRows.length ? `<div class="card"><h3>أقسام من غير كلية <span class="badge">${mapRows.length}</span></h3><p class="hint">اكتب الكلية لكل قسم (أو سيبه فاضي)، اضغط «معاينة»، وبعدها «تطبيق» مرة واحدة. بيتعبّى بس لمن كليته فاضية، ومش بيغيّر أي كلية متسجلة، والاختيار بيتحفظ لاستيراد الفاروق الجاي.</p>
        <form id="dmf"><div class="table-wrap"><table class="ptbl"><thead><tr><th>القسم</th><th>عدد الأعضاء</th><th>الكلية</th></tr></thead><tbody>${mapRows.map(([d, n], i) => `<tr><td>${esc(d)}</td><td class="num">${n}</td><td><input name="c${i}" list="dml" style="width:100%"></td></tr>`).join("")}</tbody></table></div>
        <datalist id="dml">${cols.map((c) => `<option value="${esc(c)}">`).join("")}</datalist><p><button class="btn light" type="button" id="dmp">معاينة</button> <button class="btn gold" id="dma" disabled>تطبيق</button> <span id="dmm"></span></p></form></div>` : ""}`;
    if (box._ex) $("#qx").onclick = () => downloadCsv("جودة بيانات هيئة التدريس — " + box._ex[0], box._ex[1], box._ex[2]);
    const f = $("#dmf"); if (!f) return; let plan = [];
    $("#dmp").onclick = () => { plan = mapRows.map(([d, n], i) => [d, n, f["c" + i].value.trim()]).filter((x) => x[2]); $("#dmm").innerHTML = plan.length ? `هيتعبّى ${fmt(plan.reduce((s, x) => s + x[1], 0))} عضو في ${plan.length} قسم.` : "مفيش حاجة مكتوبة."; $("#dma").disabled = !plan.length; };
    f.onsubmit = async (e) => { e.preventDefault(); if (!plan.length) return; $("#dma").disabled = true; let done = 0;
      const mp = plan.map(([d, , c]) => ({ dept_key: norm(d), dept: d, college: c, updated_at: new Date().toISOString() })); const r1 = await sb.from("fac_dept_map").upsert(mp, { onConflict: "dept_key" });
      if (r1.error) { $("#dmm").innerHTML = `<span style="color:#b42318">${esc(r1.error.message)}</span>`; return; }
      const undo = [];
      for (const [d, , c] of plan) { const ids = F.people.filter((p) => !p.college && p.dept === d).map((p) => p.id); for (let i = 0; i < ids.length; i += 200) { const { error } = await sb.from("fac_people").update({ college: c, updated_at: new Date().toISOString() }).in("id", ids.slice(i, i + 200)).is("college", null); if (error) { $("#dmm").innerHTML = `<span style="color:#b42318">${esc(error.message)}</span>`; return; } } undo.push(...ids); done += ids.length; }
      try { localStorage.setItem("fac_last_map", JSON.stringify({ ids: undo, t: Date.now() })); } catch (er) {}
      FAC = null; $("#dmm").innerHTML = `تم تعبئة ${fmt(done)} عضو ✓`; setTimeout(route, 900); };
  }

  // ---------------- الاستيراد من الفاروق (معاينة ثم تطبيق واحد — بيعبّي الفاضي بس)
  const FAC_FILL = ["title_prefix", "rank", "grade", "college", "dept", "entity_raw", "spec_general", "spec_fine", "gender", "birth_date", "birth_place", "religion", "nationality", "marital", "governorate", "address", "phone", "insurance_no",
    "hire_date", "hire_virtual_date", "receive_date", "rank_date", "title_date", "pension_date", "qualification", "qual_year", "last_qual_spec", "qual_entity", "assigned_work", "military"];
  function facImport(box, F) {
    if (!facW()) { box.innerHTML = `<div class="msg err">الاستيراد لصاحب صلاحية «هيئة التدريس» أو مدير النظام.</div>`; return; }
    box.innerHTML = `<div class="card"><h3 style="margin-top:0">استيراد ملفات الفاروق (ListOfNamesAndData.xls)</h3>
      <p class="hint">اختار الملفين مع بعض (الكبير فيه البيانات الأساسية، والصغير فيه الدكتوراه والماجستير والانتدابات). السيستم بيتعرّف على كل ملف لوحده. <b>بيضيف الأعضاء الجداد بس، وللموجودين بيعبّي الخانات الفاضية بس</b> ومش بيغيّر أي قيمة مسجلة.</p>
      <label class="btn light" style="cursor:pointer">اختيار الملفات<input type="file" id="fif" accept=".xls,.html,.htm" multiple style="display:none"></label> <span id="fim"></span><div id="fip"></div></div>`;
    $("#fif").onchange = async (ev) => {
      const files = [...ev.target.files]; ev.target.value = ""; if (!files.length) return; const m = $("#fim"); m.textContent = "جاري قراءة الملفات…"; await new Promise((r) => setTimeout(r, 30));
      let built; try { built = facBuild(await Promise.all(files.map(async (f) => facParseHtml(await f.text()))), F.overrides); } catch (er) { m.innerHTML = `<span style="color:#b42318">تعذّر قراءة الملفات: ${esc(er.message)}</span>`; return; }
      if (!built.people.length) { m.innerHTML = `<span style="color:#b42318">مفيش بيانات أعضاء في الملفات دي (محتاج الملف الكبير).</span>`; return; }
      const exist = new Map(F.people.map((p) => [p.nid, p])), toIns = [], toUpd = [], lvKey = new Set(F.leaves.map((l) => `${F.byId.get(l.person_id) ? F.byId.get(l.person_id).nid : ""}|${l.kind}|${l.leave_type}|${l.start_date}|${l.end_date}`));
      built.people.forEach((r) => { const e = exist.get(r.nid); if (!e) { toIns.push(r); return; } const patch = {}; FAC_FILL.forEach((k) => { if ((e[k] == null || e[k] === "") && r[k] != null && r[k] !== "") patch[k] = r[k]; });
        const ex = Object.assign({}, r.extra, e.extra || {}); if (JSON.stringify(ex) !== JSON.stringify(e.extra || {})) patch.extra = ex; if (Object.keys(patch).length) toUpd.push({ id: e.id, nid: r.nid, patch }); });
      const newL = built.leaves.filter((l) => !lvKey.has(`${l.nid}|${l.kind}|${l.leave_type}|${l.start_date}|${l.end_date}`));
      const noCol = toIns.filter((r) => !r.college || /يحتاج/.test(r.college)).length;
      m.innerHTML = ""; $("#fip").innerHTML = `<h4>المعاينة</h4><div class="stats">${[["أعضاء جداد", toIns.length], ["موجودين هيتعبّى الفاضي عندهم", toUpd.length], ["إجازات / إعارات / ندب جديدة", newL.length], ["من غير كلية محددة (من الجداد)", noCol], ["رقم قومي مكرر في الملف", built.dup.length], ["رقم قومي ناقص أو غلط", built.bad.length]].map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
        ${built.onlyExtra.length ? `<p class="hint">${built.onlyExtra.length} شخص في الملف الصغير بس ومش في الكبير (مش هيتضافوا).</p>` : ""}
        <p><button class="btn gold" id="fia" ${toIns.length + toUpd.length + newL.length ? "" : "disabled"}>تطبيق الاستيراد</button> <span id="fiq"></span></p>`;
      $("#fia").onclick = async () => { const b = $("#fia"), q = $("#fiq"); b.disabled = true; const say = (t) => { q.textContent = t; };
        try {
          const idByNid = new Map(F.people.map((p) => [p.nid, p.id])); let n = 0;
          for (let i = 0; i < toIns.length; i += 300) { const part = toIns.slice(i, i + 300); const { data, error } = await sb.from("fac_people").insert(part).select("id,nid"); if (error) throw error; data.forEach((d) => idByNid.set(d.nid, d.id)); n += part.length; say(`إضافة الأعضاء… ${fmt(n)} من ${fmt(toIns.length)}`); }
          let u = 0; const run = async () => { while (toUpd.length) { const x = toUpd.pop(); const { error } = await sb.from("fac_people").update(Object.assign({ updated_at: new Date().toISOString() }, x.patch)).eq("id", x.id); if (error) throw error; say(`تعبئة الخانات الفاضية… ${fmt(++u)}`); } };
          await Promise.all([run(), run(), run(), run()]);
          const lrows = newL.map((l) => ({ person_id: idByNid.get(l.nid), kind: l.kind, leave_type: l.leave_type, direction: l.direction, destination: l.destination, start_date: l.start_date, end_date: l.end_date, source: l.source })).filter((l) => l.person_id);
          for (let i = 0; i < lrows.length; i += 400) { const { error } = await sb.from("fac_leaves").insert(lrows.slice(i, i + 400)); if (error) throw error; say(`إضافة الإجازات والإعارات… ${fmt(Math.min(i + 400, lrows.length))} من ${fmt(lrows.length)}`); }
          FAC = null; q.innerHTML = `<b style="color:#067647">تم الاستيراد ✓</b> — <a href="#/fac?t=dash">الإحصائيات</a> · <a href="#/fac?t=dq">جودة البيانات</a>`;
        } catch (er) { q.innerHTML = `<span style="color:#b42318">توقف الاستيراد: ${esc(er.message || er)} — اللي اتسجل قبل كده مش هيتكرر لو شغّلته تاني.</span>`; b.disabled = false; } };
    };
  }

  // ---------------- رصيد الإجازات (نفس استمارة العاملين QF-06/PSA/PR-01، بنفس معادلة الحساب)
  function facLbKind(l) {   // نوع الفترة اللي بتتستبعد من مدة الاستحقاق (نفس قائمة العاملين)
    const raw = String(l.leave_type || ""), t = raw.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
    const txt = l.kind === "إعارة" ? "اعارة " + raw : l.kind === "بعثة" ? "بعثة " + raw : raw;
    const k = lbKind({ leave_type: txt, direction: l.direction || (/خارج/.test(raw) ? "بالخارج" : ""), destination_country: "" }, false);
    if (k === "إجازة خاصة بدون مرتب" && !/خاص|بدون|مرتب|اجر|رعايه|مرافق|ظروف|تحسين|دراس|بعث|منحه|اعار/.test(t) && l.kind !== "إعارة" && l.kind !== "بعثة") return null;   // «إجازة اعتيادية/مرضية…» ما بتتشالش
    return k;
  }
  async function facLeaveBal(box, F, params) {
    const ro = !facWR("lb"), pid = params.get("p");
    box.innerHTML = `<div class="card"><h2>رصيد إجازات عضو هيئة التدريس</h2>
      <p class="hint">استمارة بحث رصيد أجازات سنوات سابق (QF-06/PSA/PR-01) — نفس شاشة العاملين ونفس المعادلة: الحساب من تاريخ التعيين الفعلي، أول 6 شهور مستقصاة، أول سنة 15 يوم، وبعدها 21، وبعد 10 سنين خدمة 30، ومن سن 50 بيبقى 45. النسب تقدر تغيّرها من «إعدادات الحساب».</p>
      <form id="lbF" class="filters no-print" style="grid-template-columns:2fr 1fr"><label>عضو هيئة التدريس (الاسم أو الرقم القومي ثم اختر)<input id="lq" autocomplete="off"><select id="ls" size="6" style="display:none"></select></label>
        <label>نهاية الاستمارة<input type="date" id="lend" value="${today()}"></label></form><div id="lbBox"></div></div>`;
    const qi = $("#lq"), sl = $("#ls");
    qi.oninput = () => { const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; }
      const ws = norm(q).split(" ").filter(Boolean);
      sl._d = F.people.filter((p) => (/^\d+$/.test(q) ? (p.nid || "").startsWith(q) : ws.every((w) => norm(p.name).includes(w)))).slice(0, 12);
      sl.innerHTML = sl._d.map((p, i) => `<option value="${i}">${esc(facFullName(p))} — ${esc(p.nid || "")} — ${esc([p.rank, p.college].filter(Boolean).join(" — "))}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; };
    sl.onchange = () => { const p = sl._d[+sl.value]; location.hash = "#/fac?t=lb&p=" + p.id; };
    const out = $("#lbBox");
    const p = pid && F.byId.get(+pid);
    if (!p) { out.innerHTML = `<div class="empty">اختار عضو هيئة التدريس عشان تتحسب الاستمارة.</div>`; return; }
    qi.value = facFullName(p);
    out.innerHTML = `<div class="empty">جاري الحساب…</div>`;
    const fm = await sb.from("fac_leave_balance").select("*").eq("person_id", p.id).maybeSingle().then((r) => r, () => ({ data: null, error: { message: "fac_leave_balance" } }));
    if (fm.error) { out.innerHTML = `<div class="msg err">${/fac_leave_balance|relation|schema cache/i.test(fm.error.message || "") ? "الشاشة دي محتاجة تشغيل ملف 104_fac_leave_balance.sql في Supabase." : esc(fm.error.message)}</div>`; return; }
    const saved = fm.data || {}, P = Object.assign({ tenBase: "actual", r1: 15, r2: 21, r3: 30, r4: 45, exclKinds: LB_EXCL_DEF, manual: [] }, saved.params || {});
    if (saved.end_date) $("#lend").value = saved.end_date;
    const taken = Object.assign({}, saved.taken || {}), notes = Object.assign({}, saved.notes || {});
    const auto = F.leaves.filter((l) => l.person_id === p.id && l.start_date).map((l) => ({ r: l, k: facLbKind(l) })).filter((x) => x.k);
    const actual = p.hire_date || p.receive_date;
    const render = () => {
      const end = $("#lend").value, endE = end;
      const excl = [...auto.filter((x) => P.exclKinds.includes(x.k) && x.r.start_date <= endE).map((x) => ({ from: x.r.start_date, to: x.r.end_date || endE, label: `${x.k} (قرار ${x.r.decision_no || "-"})` })), ...P.manual.filter((m) => m.from)];
      const c = lbCompute({ actual, virtual: p.hire_virtual_date, birth: p.birth_date, end: endE, tenBase: P.tenBase, r1: P.r1, r2: P.r2, r3: P.r3, r4: P.r4, excl });
      if (c.err) { out.innerHTML = `<div class="msg err">${esc(c.err.replace("للموظف", "لعضو هيئة التدريس"))}</div>`; return; }
      const rows = c.rows.map((r) => ({ ...r, taken: +taken[r.year] || 0, left: r.due - (+taken[r.year] || 0), note2: notes[r.year] || "" }));
      const tot = rows.reduce((a, r) => (a.due += r.due, a.taken += r.taken, a.left += r.left, a), { due: 0, taken: 0, left: 0 });
      const exTxt = excl.map((x) => `${x.label || "فترة مستبعدة"}: ${dm(x.from)} ← ${dm(x.to)}`);
      out.innerHTML = `
        <table class="st kv" style="width:100%;margin:10px 0"><tbody>
          <tr><th>الاسم</th><td>${esc(facFullName(p))}</td><th>تاريخ الميلاد</th><td>${dm(p.birth_date)}</td></tr>
          <tr><th>تاريخ التعيين الفعلي</th><td>${dm(actual) || "<b style='color:#b00'>مش متسجل</b>"}</td><th>المؤهل</th><td>${esc(p.qualification || "")}</td></tr>
          <tr><th>تاريخ التعيين الافتراضي</th><td>${dm(p.hire_virtual_date) || "-"}</td><th>الوظيفة</th><td>${esc(p.rank || "")}${p.rank_kind && p.rank_kind !== "عادي" ? " (" + esc(p.rank_kind) + ")" : ""}</td></tr>
          <tr><th>الكلية</th><td>${esc(p.college || "")}</td><th>القسم</th><td>${esc(p.dept || "")}</td></tr>
          <tr><th>الحالة</th><td colspan="3">${esc(p.status || "")}</td></tr>
          <tr><th>أجازات مؤثرة على الرصيد</th><td colspan="3">${exTxt.length ? exTxt.map(esc).join("<br>") : "لا يوجد"}</td></tr></tbody></table>
        <details class="no-print" style="margin:8px 0"><summary><b>إعدادات الحساب والفترات المستبعدة</b></summary>
          <div class="filters" style="grid-template-columns:repeat(5,1fr);margin-top:8px">
            <label>أول سنة<input type="number" id="r1" value="${P.r1}"></label><label>حتى 10 سنين<input type="number" id="r2" value="${P.r2}"></label>
            <label>بعد 10 سنين<input type="number" id="r3" value="${P.r3}"></label><label>من سن 50<input type="number" id="r4" value="${P.r4}"></label>
            <label>الـ10 سنين بتتحسب من<select id="tb"><option value="actual" ${P.tenBase === "actual" ? "selected" : ""}>التعيين الفعلي</option><option value="virtual" ${P.tenBase === "virtual" ? "selected" : ""}>التعيين الافتراضي</option></select></label></div>
          <p><b>أنواع الإجازات اللي بتتستبعد من المدة (من شاشة الإجازات والإعارات):</b> ${LB_EXCL_ALL.map((k) => `<label style="display:inline-block;margin-left:12px"><input type="checkbox" class="xk" value="${k}" ${P.exclKinds.includes(k) ? "checked" : ""}> ${k}</label>`).join("")}</p>
          <p><b>فترات مستبعدة يدوي</b> (لو مش متسجلة في الإجازات والإعارات):</p>
          <div id="mn">${P.manual.map((m, i) => `<div style="margin:4px 0">من <input type="date" class="mf" data-i="${i}" value="${esc(m.from || "")}"> إلى <input type="date" class="mt" data-i="${i}" value="${esc(m.to || "")}"> السبب <input class="ml" data-i="${i}" value="${esc(m.label || "")}"> <button type="button" class="btn light" data-mx="${i}">حذف</button></div>`).join("")}</div>
          <button type="button" class="btn light" id="mAdd">+ فترة</button></details>
        <div class="table-wrap"><table><thead><tr><th>السنة</th><th>المستحق</th><th>حصل على</th><th>المتبقي</th><th>ملاحظات</th></tr></thead><tbody>
          <tr><td>بداية التعيين<br>${dm(actual)}</td><td></td><td></td><td></td><td>السنة الأولى من تاريخ التعيين الفعلي وليس الافتراضي بعد مضي ستة أشهر من تاريخ التعيين (${dm(c.start)})</td></tr>
          ${rows.map((r) => `<tr><td>${r.year}</td><td>${r.due}</td><td><input type="number" min="0" class="tk" data-y="${r.year}" value="${taken[r.year] ?? ""}" style="width:70px" ${ro ? "disabled" : ""}></td>
            <td><b>${r.left}</b></td><td>${esc(r.note)}<br><input class="nt" data-y="${r.year}" value="${esc(r.note2)}" placeholder="ملاحظة" style="width:95%" ${ro ? "disabled" : ""}></td></tr>`).join("")}
          <tr style="background:#eef2f7"><td><b>${dm(endE)}</b></td><td><b>${tot.due}</b></td><td><b>${tot.taken}</b></td><td><b>${tot.left}</b></td><td><b>إجمالي عدد الأيام المتبقية (${tot.left} يوم)</b></td></tr></tbody></table></div>
        <p class="no-print">${ro ? "" : `<button class="btn" id="lbS">حفظ الاستمارة</button> `}<button class="btn light" id="lbP">طباعة / PDF / Word</button>
          ${saved.updated_at ? `<span class="hint"> — آخر حفظ: ${new Date(saved.updated_at).toLocaleString("ar-EG")}</span>` : ""}</p>`;
      const rer = () => render();
      ["r1", "r2", "r3", "r4"].forEach((k) => $("#" + k).onchange = (ev) => { P[k] = +ev.target.value; rer(); });
      $("#tb").onchange = (ev) => { P.tenBase = ev.target.value; rer(); };
      out.querySelectorAll(".xk").forEach((x) => x.onchange = () => { P.exclKinds = [...out.querySelectorAll(".xk:checked")].map((y) => y.value); rer(); });
      out.querySelectorAll(".mf,.mt,.ml").forEach((x) => x.onchange = () => { const m = P.manual[+x.dataset.i]; m[x.classList.contains("mf") ? "from" : x.classList.contains("mt") ? "to" : "label"] = x.value; rer(); });
      out.querySelectorAll("[data-mx]").forEach((b) => b.onclick = () => { P.manual.splice(+b.dataset.mx, 1); rer(); });
      $("#mAdd").onclick = () => { P.manual.push({ from: "", to: "", label: "" }); rer(); out.querySelector("details").open = true; };
      out.querySelector("details").open = !!P._open; out.querySelector("details").ontoggle = (ev) => { P._open = ev.target.open; };
      out.querySelectorAll(".tk").forEach((x) => x.onchange = () => { taken[x.dataset.y] = x.value === "" ? undefined : +x.value; rer(); });
      out.querySelectorAll(".nt").forEach((x) => x.onchange = () => { notes[x.dataset.y] = x.value; });
      $("#lend").onchange = rer;
      if ($("#lbS")) $("#lbS").onclick = async () => {
        const p2 = Object.assign({}, P); delete p2._open;
        const rec = { person_id: p.id, end_date: $("#lend").value, params: p2, taken, notes, total_due: tot.due, total_taken: tot.taken, total_left: tot.left };
        const { data, error } = await sb.from("fac_leave_balance").upsert(rec, { onConflict: "person_id" }).select().single();
        if (error) return alertBox(error.message);
        saved.updated_at = (data && data.updated_at) || new Date().toISOString(); alertBox("اتحفظت الاستمارة ✓");
      };
      $("#lbP").onclick = () => {
        const w = openDoc("استمارة بحث رصيد"); if (!w) return;
        const kv = (a, b, c, d) => `<tr><td class="l">${a}</td><td>${b || ""}</td>${c ? `<td class="l">${c}</td><td>${d || ""}</td>` : `<td colspan="2"></td>`}</tr>`;
        fillDoc(w, "استمارة بحث رصيد أجازات سنوات سابق", [`<div class="pg lbf">
          <table class="lh"><tr><td style="width:30%"><img src="${LOGO()}" style="height:18mm"><br><b>الإدارة العامة لعمليات الموارد البشرية<br>هيئة تدريس / الإجازات</b></td>
          <td class="c"><b style="font-size:15pt">استمارة بحث رصيد<br>أجازات سنوات سابق</b><br><b>QF-06/PSA/PR-01</b></td><td style="width:20%"></td></tr></table>
          <table class="d">${kv("الاسم", esc(facFullName(p)), "تاريخ الميلاد", dm(p.birth_date))}${kv("تاريخ التعيين", dm(actual), "المؤهل", esc(p.qualification || ""))}
            <tr><td class="l">الوظيفة</td><td colspan="3">${esc(p.rank || "")}</td></tr>${kv("الكلية", esc(p.college || ""), "القسم", esc(p.dept || ""))}
            <tr><td class="l">أجازات مؤثرة ع الرصيد</td><td colspan="3" style="font-size:11pt">${exTxt.length ? exTxt.map(esc).join("<br>") : "لا يوجد"}</td></tr></table>
          <p class="c" style="margin:4px 0"><b><u>بيان حساب المستحق من الاجازات</u></b></p>
          <table class="d r"><tr><th>السنة</th><th>المستحق</th><th>حصل علي</th><th>المتبقي</th><th>ملاحظات</th></tr>
            <tr><td>بداية التعيين</td><td></td><td></td><td></td><td style="font-size:10.5pt"><b>السنة الاولي من تاريخ التعيين الفعلي وليس الافتراضي بعد مضي ستة أشهر من تاريخ التعيين</b></td></tr>
            ${rows.map((r) => `<tr><td>${r.year}</td><td>${r.due}</td><td>${r.taken || ""}</td><td>${r.left}</td><td style="font-size:10pt">${esc(r.note2 || "")}</td></tr>`).join("")}
            <tr><td><b>${dm(endE)}</b></td><td><b>${tot.due}</b></td><td><b>${tot.taken}</b></td><td><b>${tot.left}</b></td><td><b>( إجمالي عدد الأيام المتبقية ${tot.left} يوم )</b></td></tr></table>
          <table class="sg"><tr><td>الموظف المختص...</td><td>رئيس القسم ،،،</td><td>مدير الادارة ...</td><td>المدير العام ،،،</td></tr></table>
          <p style="font-size:9pt;margin-top:8px">رقم الإصدار / التعديل ( 03 / ) — تاريخ الإصدار 30/7/2018</p></div>`], { fit: true });
      };
    };
    render();
  }


  const FAC_MENU = ["#/fac", "#/acad", "#/msgs", "#/inbox", "#/sadir", "#/facadd", "#/bin", "#/legal", "#/help", "#/activity"];
  async function facDocData(id) {
    const F = await facLoad(), p = F.byId.get(+id); if (!p) return null;
    const L = F.leaves.filter((l) => l.person_id === p.id).sort((a, b) => (a.start_date || "").localeCompare(b.start_date || ""));
    const rankTxt = `${p.rank}${p.rank_kind === "لقب علمي" ? " (لقب علمي)" : p.rank_kind === "متفرغ" ? " متفرغ" : ""}`;
    const e = { id: p.id, full_name: facFullName(p), national_id: p.nid, birth_date: p.birth_date, birth_place: p.birth_place, qualification: p.qualification, qualification_year: p.qual_year, appointment_date: p.hire_date,
      job_title: rankTxt, work_entity: [p.dept ? "قسم " + p.dept : "", p.college].filter(Boolean).join(" - "), grade_date: facSeniority(p), address: p.address, job_level: p.rank, job_group: "", job_type_group: "",
      insurance_no: p.insurance_no, service_status: p.status, marital_status: p.marital, gender: p.gender, department: p.dept, cadre: "هيئة تدريس", employment_status: p.status, job_group: "أعضاء هيئة التدريس", legacy: {}, fac: p };
    const fem = /^ان|^أن/.test(norm(p.gender || "")), warns = [];
    if (!p.hire_date) warns.push("تاريخ التعيين مش متسجل.");
    if (!p.college) warns.push("الكلية مش متسجلة.");
    if ((p.status || "بالخدمة") !== "بالخدمة") warns.push("العضو مش «بالخدمة»: عبارة «وما زال يعمل» غلط هنا.");
    const t = today(), act = facOnLeave(F.leaves, p.id, t)[0]; if (act) warns.push(`العضو حاليًا في «${act.leave_type}» حتى ${dm(act.end_date) || "—"}: اتأكد من صيغة العمل بالجامعة.`);
    const lv = (l) => ({ leave_type: l.leave_type, start_date: l.start_date, end_date: l.end_date, destination_country: l.destination, direction: l.direction, decision_number: l.decision_no, decision_date: l.decision_date, status: "" });
    const fw = await facWageOf(p.id); if (fw) e.fac_wage_asof = fw.as_of; else warns.push("إجمالي المرتب مش مسجل للعضو (استورد ملف الأجور من شاشة هيئة التدريس ← الأجور، أو اكتبه بنفسك).");
    return { e, fem, job: rankTxt, warns, term: null, leaves: L.filter((l) => l.kind !== "ندب").map(lv), secs: L.filter((l) => l.kind === "ندب").map((l) => ({ secondment_type: "ندب", destination_entity: l.destination, start_date: l.start_date, end_date: l.end_date, decision_number: l.decision_no, decision_date: l.decision_date })),
      pens: [], proms: [], terms: [], incs: [], posts: [], photo: await photoUrl(p.nid), wage: fw ? fw.total_salary : null };
  }

  // ================================================================ تقارير وبيانات: إجازات / ندب / جزاءات / إنهاء خدمة (فلاتر + تجميع + تصدير)
  const HR_REP_KEYS = [["leaves", "الإجازات والإعارات"], ["secondments", "الندب"], ["penalties", "الجزاءات"], ["terminations", "إنهاء الخدمة"]];
  const HR_REP_PERSON = [["الاسم", (r) => r.employees ? r.employees.full_name : ""], ["الرقم القومي", (r) => r.employees ? r.employees.national_id || "" : ""], ["جهة العمل", (r) => r.employees ? r.employees.work_entity || "" : ""], ["المسمى", (r) => r.employees ? r.employees.job_title || "" : ""]];
  async function pageHrRep(params) {
    const avail = HR_REP_KEYS.filter(([k]) => can(k)); if (!avail.length) { location.hash = "#/home"; return; }
    document.title = "تقارير وبيانات — نظام عمليات الموارد البشرية";
    const key = avail.some(([k]) => k === params.get("k")) ? params.get("k") : avail[0][0], sec = SECTIONS.find((s) => s.key === key);
    const q = params.get("q") || "", typ = params.get("ty") || "", dir = params.get("d") || "", ent = params.get("ent") || "", place = params.get("pl") || "", from = params.get("f") || "", to = params.get("to") || "", now = params.get("now") === "1", grp = params.get("g") || "";
    const tcol = sec.cols[0][1], dcol = (sec.cols.find((c) => c[2] === "date") || [])[1], span = key === "leaves" || key === "secondments";
    const main = shell("#/hrrep", `<div class="card"><h2>تقارير وبيانات</h2><div class="tabs no-print">${avail.map(([k, l]) => `<a class="tab ${k === key ? "on" : ""}" href="#/hrrep?k=${k}">${l}</a>`).join("")}</div><div id="hrBox"><div class="empty">جاري التحميل…</div></div></div>`);
    let rows; try { rows = await fetchAll(key, "*, employees(full_name,national_id,work_entity,job_title)", (x) => x.eq("archived", false)); } catch (err) { $("#hrBox").innerHTML = `<div class="msg err">${esc(err.message)}</div>`; return; }
    if (!document.body.contains(main)) return;
    const day = today(), types = [...new Set(rows.map((r) => r[tcol]).filter(Boolean))].sort(facCmpAr), ents = [...new Set(rows.map((r) => r.employees && r.employees.work_entity).filter(Boolean))].sort(facCmpAr);
    const placeOf = (r) => [r.destination_country, r.destination_entity, r.source_entity].filter(Boolean).join(" — ");
    const qn = norm(q), pn = norm(place);
    let L = rows.filter((r) => { const e = r.employees || {}; if (typ && r[tcol] !== typ) return false; if (dir && r.direction !== dir) return false; if (ent && e.work_entity !== ent) return false;
      if (qn && !(norm(e.full_name || "").includes(qn) || (e.national_id || "").startsWith(toEn(q)))) return false; if (pn && !norm(placeOf(r)).includes(pn)) return false;
      if (span) { if (now && !(r.start_date && r.start_date <= day && (!r.end_date || r.end_date >= day))) return false; if (from && r.end_date && r.end_date < from) return false; if (to && (!r.start_date || r.start_date > to)) return false; }
      else { const d = r[dcol]; if (from && (!d || d < from)) return false; if (to && (!d || d > to)) return false; } return true; });
    L.sort((a, b) => (a[dcol] || "").localeCompare(b[dcol] || ""));
    const colsDef = [...HR_REP_PERSON, ...sec.cols.map(([l, k, kind]) => [l, (r) => kind === "date" ? dm(r[k]) : (r[k] ?? "")])], H = colsDef.map((c) => c[0]);
    const gfn = { "": null, type: (r) => r[tcol] || "غير محدد", ent: (r) => (r.employees && r.employees.work_entity) || "غير محدد", dir: (r) => r.direction || "غير محدد", place: (r) => placeOf(r) || "غير محدد", year: (r) => ((r[dcol] || "").slice(0, 4)) || "غير محدد" }[grp] || null;
    const groups = gfn ? [...L.reduce((m, r) => { const k = gfn(r); (m.get(k) || m.set(k, []).get(k)).push(r); return m; }, new Map())].sort((a, b) => b[1].length - a[1].length) : [["", L]];
    const rowOf = (r) => colsDef.map((c) => c[1](r));
    const sub = [typ, dir, ent, place && "جهة: " + place, from && "من " + dm(from), to && "إلى " + dm(to), now && "ساري اليوم"].filter(Boolean).join(" — ");
    const title = `بيان ${avail.find(([k]) => k === key)[1]}`;
    $("#hrBox").innerHTML = `<form id="hrf" class="filters" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><input type="hidden" name="k" value="${key}">
        <label>بحث بالاسم / الرقم القومي<input name="q" value="${esc(q)}"></label><label>${esc(sec.cols[0][0])}${facSel("ty", types, typ)}</label>
        ${span ? `<label>الاتجاه${facSel("d", key === "secondments" ? ["من الجامعة إلى جهة أخرى", "إلى الجامعة", "داخلي"] : ["بالداخل", "بالخارج", "غير محدد"], dir)}</label><label>الجهة / الدولة (جزء من الاسم)<input name="pl" value="${esc(place)}"></label>` : ""}
        <label>جهة العمل${facSel("ent", ents, ent)}</label><label>${span ? "الفترة من" : "التاريخ من"}<input type="date" name="f" value="${esc(from)}"></label><label>إلى<input type="date" name="to" value="${esc(to)}"></label>
        <label>تجميع حسب<select name="g">${[["", "بدون"], ["type", sec.cols[0][0]], ["ent", "جهة العمل"], ...(span ? [["dir", "الاتجاه"], ["place", "الجهة / الدولة"]] : []), ["year", "السنة"]].map(([v, l]) => `<option value="${v}" ${v === grp ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        ${span ? `<label style="align-self:end"><input type="checkbox" name="now" value="1" ${now ? "checked" : ""} style="width:auto"> ساري اليوم فقط</label>` : ""}<button class="btn" style="align-self:end">عرض</button></form>
      <div class="no-print" style="margin:6px 0 10px">${fmt(L.length)} سجل — <button class="btn light" id="hx1">PDF / Word</button> <button class="btn light" id="hx2">Excel</button></div>
      ${gfn ? hbars("عدد السجلات حسب التجميع", groups.map(([k, v]) => [k, v.length]).slice(0, 20)) : ""}
      ${L.length ? groups.map(([k, g]) => `${gfn ? `<h3>${esc(k)} <span class="badge">${g.length}</span></h3>` : ""}<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
        ${g.slice(0, 300).map((r, i) => `<tr><td>${i + 1}</td>${rowOf(r).map((x, j) => `<td>${j === 0 && r.employee_id ? `<a href="#/employee/${r.employee_id}">${esc(x)}</a>` : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${g.length > 300 ? `<p class="hint">أول 300 من ${g.length} — التصدير بيشمل الكل.</p>` : ""}`).join("") : `<div class="empty">لا توجد سجلات.</div>`}`;
    $("#hrf").onsubmit = (e) => { e.preventDefault(); const u = new URLSearchParams(new FormData(e.target)); [...u.keys()].forEach((k) => { if (u.get(k) === "") u.delete(k); }); location.hash = "#/hrrep?" + u; };
    $("#hx1").onclick = () => { const pages = groups.map(([k, g]) => reportPage({ key, title, sub: [sub, k].filter(Boolean).join(" — ") || `حتى ${dm(day)}`, cols: H, rows: g.map(rowOf) })); const w = openDoc(title); fillDoc(w, title, pages, { landscape: true }); };
    $("#hx2").onclick = () => downloadCsv(title, gfn ? ["المجموعة", ...H] : H, gfn ? groups.flatMap(([k, g]) => g.map((r) => [k, ...rowOf(r)])) : L.map(rowOf));
  }


  // ================================================================ الطلبات الإلكترونية — هيئة التدريس
  const FR_STATUS = { review: "مراجعة المستندات", returned: "راجع للاستيفاء", approval: "في انتظار الموافقة", approved: "تمت الموافقة", rejected: "مرفوض", done: "تم", cancelled: "ملغي" };
  const FR_COLOR = { review: "#1d4ed8", returned: "#b54708", approval: "#7a2e9e", approved: "#067647", rejected: "#b42318", done: "#475467", cancelled: "#98a2b3" };
  const FR_OPEN = ["review", "returned", "approval", "approved"];
  const frBadge = (s) => `<span class="badge" style="background:${FR_COLOR[s] || "#667085"};color:#fff;white-space:nowrap">${FR_STATUS[s] || esc(s)}</span>`;
  const frRemain = (r) => (r.due_date && FR_OPEN.includes(r.status) ? Math.round((D(r.due_date) - D(today())) / 864e5) : null);
  const frLate = (r) => { const x = frRemain(r); return x !== null && x < 0; };
  const frDue = (r) => { const x = frRemain(r); return x === null ? "" : x < 0 ? `<b style="color:#b42318">متأخر ${-x} يوم</b>` : x === 0 ? `<b style="color:#b54708">النهاردة</b>` : `باقي ${x} يوم`; };
  async function frTypes() { const { data, error } = await sb.from("fac_req_types").select("*").order("sort").order("id"); if (error) throw error; return data || []; }
  const frDocsOf = (t) => (Array.isArray(t.docs) ? t.docs : []).map((d) => (typeof d === "string" ? { name: d, required: true } : d)).filter((d) => d && d.name);
  const frDocsTxt = (docs) => docs.map((d) => d.name + (d.required === false ? " *" : "")).join("\n");
  const frParseDocs = (txt) => txt.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => (/\*\s*$/.test(l) ? { name: l.replace(/\*\s*$/, "").trim(), required: false } : { name: l, required: true }));
  async function frEvent(id, act, from, to, note) {
    await sb.from("fac_req_events").insert({ request_id: id, act, from_status: from || null, to_status: to || null, note: note || null, by_name: (state.profile && state.profile.display_name) || "" });
  }

  async function facReq(box, F, params) {
    const s = params.get("s") || "open", rid = params.get("r");
    let T; try { T = await frTypes(); } catch (er) { box.innerHTML = `<div class="msg err">${/fac_req|relation|schema cache/i.test(er.message || "") ? "الشاشة دي محتاجة تشغيل ملف 105_departments.sql في Supabase." : esc(er.message)}</div>`; return; }
    if (rid) return frOne(box, F, T, +rid);
    if (params.get("new")) return frNew(box, F, T, params);
    const subs = [["open", "المفتوحة"], ["late", "المتأخرة"], ["all", "كل الطلبات"], ["stats", "الإحصائيات"], ...(facAdm() ? [["types", "الإعدادات (الأنواع والمستندات)"]] : [])];
    const head = `<div class="emp-head" style="margin-top:0"><h3 style="margin:0">الطلبات الإلكترونية</h3>${facWR("req") ? `<a class="btn gold no-print" href="#/fac?t=req&new=1">+ طلب جديد</a>` : ""}</div>
      <p class="hint">الطلب بيتسجّل باسم عضو هيئة التدريس، وبتترفع مستنداته، وبتتراجع واحد واحد، وبعدها موافقة مدير هيئة التدريس ثم التسليم. كل طلب ليه مدة زمنية بتتحدد من نوعه، والمتأخر بيظهر باللون الأحمر.</p>
      <div class="tabs no-print">${subs.map(([k, l]) => `<a class="tab ${k === s ? "on" : ""}" href="#/fac?t=req&s=${k}">${l}</a>`).join("")}</div>`;
    if (s === "types") { box.innerHTML = head + `<div id="frb"></div>`; return frTypesUi($("#frb"), T); }
    box.innerHTML = head + `<div id="frb"><div class="empty">جاري التحميل…</div></div>`;
    let rows; try { rows = await fetchAll("fac_requests", "*"); } catch (er) { $("#frb").innerHTML = `<div class="msg err">${esc(er.message)}</div>`; return; }
    if (!document.body.contains($("#frb"))) return;
    rows.sort((a, b) => String(b.submitted_at).localeCompare(String(a.submitted_at)));
    if (s === "stats") return frStats($("#frb"), F, rows);
    const q = params.get("q") || "", ty = params.get("ty") || "", st = params.get("st") || "", qn = norm(q);
    const L = rows.filter((r) => (s === "all" || (s === "late" ? frLate(r) : FR_OPEN.includes(r.status))) && (!ty || r.type_name === ty) && (!st || r.status === st)
      && (!qn || (() => { const p = F.byId.get(r.person_id); return p && (norm(p.name).includes(qn) || (p.nid || "").startsWith(toEn(q))); })()));
    $("#frb").innerHTML = `<form id="frf" class="filters no-print" style="grid-template-columns:2fr 1fr 1fr auto"><label>بحث (الاسم / الرقم القومي)<input name="q" value="${esc(q)}"></label>
        <label>النوع<select name="ty"><option value="">الكل</option>${T.map((t) => `<option ${t.name === ty ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>
        <label>الحالة<select name="st"><option value="">الكل</option>${Object.entries(FR_STATUS).map(([k, v]) => `<option value="${k}" ${k === st ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <span style="align-self:end"><button class="btn">عرض</button></span></form>
      <div class="stats">${[["مفتوحة", rows.filter((r) => FR_OPEN.includes(r.status)).length], ["متأخرة", rows.filter(frLate).length], ["مستنية موافقة", rows.filter((r) => r.status === "approval").length], ["راجعة للاستيفاء", rows.filter((r) => r.status === "returned").length]]
        .map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      ${L.length ? `<div class="table-wrap"><table><thead><tr><th>رقم</th><th>العضو</th><th>الكلية</th><th>النوع</th><th>الحالة</th><th>تاريخ التقديم</th><th>المدة</th></tr></thead><tbody>
        ${L.slice(0, 500).map((r) => { const p = F.byId.get(r.person_id); return `<tr ${frLate(r) ? 'style="background:#fff4f2"' : ""}><td><a href="#/fac?t=req&r=${r.id}">${r.id}</a></td><td>${p ? `<a href="#/fac?t=dir&p=${p.id}">${esc(facFullName(p))}</a>` : "—"}</td><td>${esc(p ? p.college || "" : "")}</td>
          <td>${esc(r.type_name)}</td><td>${frBadge(r.status)}</td><td class="num">${dm(String(r.submitted_at).slice(0, 10))}</td><td>${frDue(r)}</td></tr>`; }).join("")}</tbody></table></div>` : `<div class="empty">مفيش طلبات بالشكل ده.</div>`}`;
    $("#frf").onsubmit = (e) => { e.preventDefault(); const u = new URLSearchParams({ t: "req", s }); new FormData(e.target).forEach((v, k) => { if (v) u.set(k, v); }); location.hash = "#/fac?" + u; };
  }

  function frStats(el, F, rows) {
    const done = rows.filter((r) => r.status === "done"), avg = done.length ? Math.round(done.reduce((a, r) => a + (new Date(r.stage_at) - new Date(r.submitted_at)) / 864e5, 0) / done.length * 10) / 10 : 0;
    el.innerHTML = `<div class="stats">${[["إجمالي الطلبات", rows.length], ["مفتوحة", rows.filter((r) => FR_OPEN.includes(r.status)).length], ["متأخرة", rows.filter(frLate).length], ["تم إنجازها", done.length], ["متوسط مدة الإنجاز (يوم)", avg]]
      .map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px">${donut("حسب الحالة", countBy(rows, (r) => FR_STATUS[r.status] || r.status))}${hbars("حسب النوع", countBy(rows, (r) => r.type_name).slice(0, 15))}
      ${hbars("حسب الكلية", countBy(rows, (r) => (F.byId.get(r.person_id) || {}).college || "غير محدد").slice(0, 15), "#2e8b57")}</div>`;
  }

  function frTypesUi(el, T) {
    const row = (t) => `<tr><td><b>${esc(t.name)}</b>${t.active ? "" : ' <span class="badge bad">موقوف</span>'}</td><td class="num">${t.sla_days}</td><td>${frDocsOf(t).map((d) => esc(d.name) + (d.required === false ? " <i>(اختياري)</i>" : "")).join("<br>") || "—"}</td><td class="no-print"><button class="btn light" data-te="${t.id}">تعديل</button></td></tr>`;
    el.innerHTML = `<p class="hint">أنواع الطلبات والمستندات المطلوبة لكل نوع، والمدة بالأيام لإنجاز الطلب. الأنواع دي مبدئية وتقدر تعدّلها وتضيف عليها. النوع اللي بيتوقف مش بيظهر في الطلبات الجديدة وبيفضل في القديمة.</p>
      <p><button class="btn" id="tAdd">+ نوع جديد</button></p><div id="tForm"></div>
      <div class="table-wrap"><table><thead><tr><th>النوع</th><th>المدة (يوم)</th><th>المستندات المطلوبة</th><th></th></tr></thead><tbody>${T.map(row).join("")}</tbody></table></div>`;
    const form = (t) => {
      $("#tForm").innerHTML = `<form id="tf2" class="card" style="padding:14px;background:#fbf8ee;border-color:var(--gold)"><h3 style="margin-top:0">${t ? "تعديل نوع" : "نوع جديد"}</h3><div id="tfm"></div>
        <div class="filters" style="grid-template-columns:2fr 1fr 1fr"><label>اسم الطلب<input name="name" required value="${esc(t ? t.name : "")}"></label><label>المدة (بالأيام)<input type="number" min="1" name="sla" required value="${t ? t.sla_days : 14}"></label>
        <label>الترتيب<input type="number" name="sort" value="${t ? t.sort : 100}"></label>
        <label style="grid-column:1/-1">المستندات المطلوبة (مستند في كل سطر — ضع علامة * في آخر السطر لو المستند اختياري)<textarea name="docs" rows="5">${esc(t ? frDocsTxt(frDocsOf(t)) : "طلب العضو")}</textarea></label>
        <label><input type="checkbox" name="active" ${!t || t.active ? "checked" : ""} style="width:auto"> نوع فعّال</label></div><button class="btn">حفظ</button> <button type="button" class="btn light" id="tc">إلغاء</button></form>`;
      $("#tc").onclick = () => { $("#tForm").innerHTML = ""; };
      $("#tf2").onsubmit = async (e) => { e.preventDefault(); const f = e.target;
        const rec = { name: f.name.value.trim(), sla_days: Math.max(1, +f.sla.value || 14), sort: +f.sort.value || 100, docs: frParseDocs(f.docs.value), active: f.active.checked };
        const r = t ? await sb.from("fac_req_types").update(rec).eq("id", t.id) : await sb.from("fac_req_types").insert(rec);
        if (r.error) { $("#tfm").innerHTML = `<div class="msg err">${/duplicate|unique/i.test(r.error.message) ? "فيه نوع بنفس الاسم." : esc(r.error.message)}</div>`; return; }
        setTimeout(route, 300); };
    };
    $("#tAdd").onclick = () => form(null);
    el.querySelectorAll("[data-te]").forEach((b) => { b.onclick = () => { form(T.find((t) => String(t.id) === b.dataset.te)); window.scrollTo(0, 0); }; });
  }

  function frNew(box, F, T, params) {
    if (!facWR("req")) { box.innerHTML = `<div class="msg err">تسجيل الطلبات لصاحب صلاحية «هيئة التدريس».</div>`; return; }
    const act = T.filter((t) => t.active), pre = F.byId.get(+params.get("p"));
    box.innerHTML = `<p class="no-print"><a href="#/fac?t=req">→ الطلبات</a></p><div class="card"><h3 style="margin-top:0">طلب جديد</h3><div id="rnm"></div>
      <form id="rnf"><div class="filters" style="grid-template-columns:2fr 1fr"><label>عضو هيئة التدريس (الاسم أو الرقم القومي ثم اختر)<input id="rq" autocomplete="off" value="${pre ? esc(facFullName(pre)) : ""}"><select id="rs" size="6" style="display:none"></select></label>
        <label>نوع الطلب<select name="type" required>${act.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></label>
        <label style="grid-column:1/-1">الموضوع / تفاصيل (اختياري)<input name="subject"></label><label style="grid-column:1/-1">ملاحظات<input name="notes"></label></div>
        <div id="rdocs" class="hint" style="margin:8px 0"></div><button class="btn">تسجيل الطلب ورفع المستندات ←</button></form></div>`;
    let pid = pre ? pre.id : null; const qi = $("#rq"), sl = $("#rs"), f = $("#rnf");
    qi.oninput = () => { pid = null; const q = toEn(qi.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; } const ws = norm(q).split(" ").filter(Boolean);
      sl._d = F.people.filter((p) => (/^\d+$/.test(q) ? (p.nid || "").startsWith(q) : ws.every((w) => norm(p.name).includes(w)))).slice(0, 12);
      sl.innerHTML = sl._d.map((p, i) => `<option value="${i}">${esc(facFullName(p))} — ${esc(p.nid || "")} — ${esc([p.rank, p.college].filter(Boolean).join(" — "))}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; };
    sl.onchange = () => { const p = sl._d[+sl.value]; pid = p.id; qi.value = facFullName(p); sl.style.display = "none"; };
    const showDocs = () => { const t = act.find((x) => String(x.id) === f.type.value); $("#rdocs").innerHTML = t ? `<b>المستندات المطلوبة (${t.sla_days} يوم لإنجاز الطلب):</b><br>${frDocsOf(t).map((d) => "• " + esc(d.name) + (d.required === false ? " (اختياري)" : "")).join("<br>")}` : ""; };
    f.type.onchange = showDocs; showDocs();
    f.onsubmit = async (e) => { e.preventDefault(); if (!pid) { $("#rnm").innerHTML = `<div class="msg err">اختار عضو هيئة التدريس من القائمة.</div>`; return; }
      const t = act.find((x) => String(x.id) === f.type.value), due = iso(addD(D(today()), t.sla_days));
      const { data, error } = await sb.from("fac_requests").insert({ person_id: pid, type_id: t.id, type_name: t.name, docs: frDocsOf(t), sla_days: t.sla_days, due_date: due, status: "review", subject: f.subject.value.trim() || null, notes: f.notes.value.trim() || null }).select("id").single();
      if (error) { $("#rnm").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
      await frEvent(data.id, "تقديم الطلب", null, "review", null); location.hash = `#/fac?t=req&r=${data.id}`; };
  }

  async function frOne(box, F, T, id) {
    const [{ data: r, error }, { data: files }, { data: evs }] = await Promise.all([sb.from("fac_requests").select("*").eq("id", id).maybeSingle(),
      sb.from("fac_req_files").select("*").eq("request_id", id).order("id"), sb.from("fac_req_events").select("*").eq("request_id", id).order("at").order("id")]);
    if (error || !r) { box.innerHTML = `<p><a href="#/fac?t=req">→ الطلبات</a></p><div class="msg err">الطلب مش موجود.</div>`; return; }
    const p = F.byId.get(r.person_id), docs = Array.isArray(r.docs) && r.docs.length ? r.docs.map((d) => (typeof d === "string" ? { name: d, required: true } : d)) : frDocsOf(T.find((t) => t.id === r.type_id) || {});
    const fl = (files || []).map((x) => ({ ...x, review: x.review || "pending" })), byDoc = (n) => fl.filter((x) => x.doc_name === n), extra = fl.filter((x) => !docs.some((d) => d.name === x.doc_name));
    const open = FR_OPEN.includes(r.status), canEdit = facWR("req") && ["review", "returned"].includes(r.status);
    const reqOk = docs.filter((d) => d.required !== false).every((d) => byDoc(d.name).some((x) => x.review === "ok"));
    const REV = { pending: ["لم تُراجع", "#667085"], ok: ["سليم", "#067647"], missing: ["ناقص / غير سليم", "#b42318"] };
    const fileRow = (x) => `<div style="margin:3px 0"><a href="#" data-of="${esc(x.file_path)}">📎 ${esc(x.file_name || "ملف")}</a> <span class="badge" style="background:${REV[x.review][1]};color:#fff">${REV[x.review][0]}</span>${x.review_note ? ` <span class="hint">— ${esc(x.review_note)}</span>` : ""}
      ${canEdit ? ` <button class="btn light sm" data-rv="${x.id}|ok">✓ سليم</button> <button class="btn light sm" data-rv="${x.id}|missing">✗ ناقص</button> <button class="btn light sm" data-rd="${x.id}" title="حذف الملف">🗑</button>` : ""}</div>`;
    const docRow = (d) => `<tr><td><b>${esc(d.name)}</b>${d.required === false ? ' <span class="hint">(اختياري)</span>' : ""}</td><td>${byDoc(d.name).map(fileRow).join("") || '<span class="hint">لم يُرفع بعد</span>'}</td>
      <td class="no-print">${canEdit ? `<label class="btn light sm" style="cursor:pointer">رفع<input type="file" accept="application/pdf,image/*" multiple data-up="${esc(d.name)}" style="display:none"></label>` : ""}</td></tr>`;
    const steps = [["review", "مراجعة المستندات"], ["approval", "موافقة مدير هيئة التدريس"], ["approved", "صدور القرار"], ["done", "التسليم"]];
    const idx = r.status === "returned" ? 0 : Math.max(0, steps.findIndex(([k]) => k === r.status)), stop = ["rejected", "cancelled"].includes(r.status);
    const stepper = `<div class="rqstep">${steps.map(([k, l], i) => { const st = stop ? (i === 0 ? "ok" : "off") : r.status === "done" || i < idx ? "ok" : i === idx ? (r.status === "returned" ? "warn" : "now") : "off"; return `<div class="rs ${st}"><span>${st === "ok" ? "✓" : i + 1}</span><b>${l}</b>${i === idx && r.status === "returned" ? "<i>راجع للاستيفاء</i>" : ""}</div>`; }).join("")}${stop ? `<div class="rs bad"><span>✗</span><b>${FR_STATUS[r.status]}</b></div>` : ""}</div>`;
    const acts = [];
    if (facWR("req")) {
      if (r.status === "review") acts.push(["approval", "المستندات مكتملة ← للموافقة", "", !reqOk, reqOk ? "" : "لازم كل مستند مطلوب يكون مرفوع ومعلّم «سليم»."], ["returned", "إرجاع للاستيفاء", "light", false, "", true], ["rejected", "رفض الطلب", "light", false, "", true]);
      if (r.status === "returned") acts.push(["review", "تم الاستيفاء ← للمراجعة", ""]);
      if (r.status === "approval" && facAdm()) acts.push(["approved", "موافقة", ""], ["review", "إرجاع للمراجعة", "light", false, "", true], ["rejected", "رفض الطلب", "light", false, "", true]);
      if (r.status === "approved") acts.push(["done", "تم التسليم / الإنجاز", ""]);
      if (open) acts.push(["cancelled", "إلغاء الطلب", "light", false, "", true]);
    }
    box.innerHTML = `<p class="no-print"><a href="#/fac?t=req">→ الطلبات</a></p><div class="card"><div class="emp-head"><h3 style="margin:0">طلب رقم ${r.id} — ${esc(r.type_name)} ${frBadge(r.status)}</h3><span>${frDue(r)}</span></div>
      <table class="st kv" style="width:100%;margin:8px 0"><tbody><tr><th>العضو</th><td>${p ? `<a href="#/fac?t=dir&p=${p.id}">${esc(facFullName(p))}</a>` : "—"}</td><th>الرقم القومي</th><td>${esc(p ? p.nid : "")}</td></tr>
        <tr><th>الوظيفة</th><td>${esc(p ? p.rank || "" : "")}</td><th>الكلية / القسم</th><td>${esc(p ? [p.college, p.dept].filter(Boolean).join(" — ") : "")}</td></tr>
        <tr><th>تاريخ التقديم</th><td>${dm(String(r.submitted_at).slice(0, 10))}</td><th>آخر موعد للإنجاز</th><td>${dm(r.due_date)} (${r.sla_days} يوم)</td></tr>
        ${r.subject ? `<tr><th>الموضوع</th><td colspan="3">${esc(r.subject)}</td></tr>` : ""}${r.notes ? `<tr><th>ملاحظات</th><td colspan="3">${esc(r.notes)}</td></tr>` : ""}
        ${r.decision_no || r.decision_date ? `<tr><th>القرار</th><td colspan="3">${esc(r.decision_no || "")} ${r.decision_date ? "— " + dm(r.decision_date) : ""} ${esc(r.decision_notes || "")}</td></tr>` : ""}</tbody></table>${stepper}</div>
      <div class="card"><h3 style="margin-top:0">المستندات</h3><div id="rdm"></div><div class="table-wrap"><table><thead><tr><th>المستند</th><th>الملفات</th><th></th></tr></thead><tbody>${docs.map(docRow).join("")}
        ${extra.length ? `<tr><td><b>مستندات إضافية</b></td><td>${extra.map((x) => `<div class="hint">${esc(x.doc_name)}</div>${fileRow(x)}`).join("")}</td><td></td></tr>` : ""}</tbody></table></div>
        ${canEdit ? `<p class="no-print"><label class="btn light" style="cursor:pointer">+ مستند إضافي<input type="file" accept="application/pdf,image/*" multiple data-up="مستند إضافي" style="display:none"></label></p>` : ""}</div>
      ${acts.length ? `<div class="card no-print"><h3 style="margin-top:0">الإجراء</h3><div id="ram"></div>${r.status === "approval" ? `<div class="filters" style="grid-template-columns:1fr 1fr"><label>رقم القرار<input id="dno"></label><label>تاريخ القرار<input type="date" id="ddt" value="${today()}"></label></div>` : ""}
        <label style="display:block;margin-bottom:8px">ملاحظة (إجبارية عند الإرجاع أو الرفض أو الإلغاء)<input id="rnote" style="width:100%"></label>
        ${acts.map(([to, l, cls, dis, why, need]) => `<button class="btn ${cls}" data-to="${to}" ${dis ? "disabled" : ""} ${need ? 'data-need="1"' : ""} title="${esc(why || "")}">${l}</button>`).join(" ")}${acts.some((a) => a[3]) ? `<p class="hint">${esc(acts.find((a) => a[3])[4])}</p>` : ""}</div>` : ""}
      <div class="card"><h3 style="margin-top:0">سجل الطلب</h3>${(evs || []).length ? `<div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الإجراء</th><th>بواسطة</th><th>ملاحظة</th></tr></thead><tbody>${evs.map((x) => `<tr><td class="num">${new Date(x.at).toLocaleString("ar-EG")}</td><td>${esc(x.act)}${x.to_status ? " ← " + (FR_STATUS[x.to_status] || x.to_status) : ""}</td><td>${esc(x.by_name || "")}</td><td>${esc(x.note || "")}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">—</div>`}</div>`;
    box.querySelectorAll("[data-of]").forEach((a) => { a.onclick = async (ev) => { ev.preventDefault(); const { data, error: er } = await sb.storage.from("fac_requests").createSignedUrl(a.dataset.of, 600); if (er || !data) alertBox("تعذّر فتح الملف."); else window.open(data.signedUrl, "_blank", "noopener"); }; });
    box.querySelectorAll("[data-up]").forEach((inp) => { inp.onchange = async () => { const m = $("#rdm"); m.innerHTML = `<div class="msg">جاري رفع الملفات…</div>`; const doc = inp.dataset.up;
      try { for (const [i, f0] of [...inp.files].entries()) { const f = await shrinkDoc(f0), ext = f.type === "application/pdf" ? "pdf" : "jpg", path = `${id}/${Date.now()}-${i}.${ext}`;
          const up = await sb.storage.from("fac_requests").upload(path, f, { contentType: f.type || "application/pdf" }); if (up.error) throw new Error(up.error.message);
          const ins = await sb.from("fac_req_files").insert({ request_id: id, doc_name: doc, file_path: path, file_name: f0.name }); if (ins.error) throw new Error(ins.error.message); }
        await frEvent(id, "رفع مستند: " + doc, r.status, r.status, null); route(); } catch (er) { m.innerHTML = `<div class="msg err">${esc(er.message)}</div>`; } }; });
    box.querySelectorAll("[data-rv]").forEach((b) => { b.onclick = async () => { const [fid, v] = b.dataset.rv.split("|"); let note = null;
      if (v === "missing") { note = prompt("سبب النقص / عدم السلامة:"); if (note === null) return; }
      const { error: er } = await sb.from("fac_req_files").update({ review: v, review_note: note }).eq("id", fid); if (er) return alertBox(er.message); route(); }; });
    box.querySelectorAll("[data-rd]").forEach((b) => { b.onclick = async () => { if (!confirm("حذف الملف ده؟")) return; const x = fl.find((y) => String(y.id) === b.dataset.rd);
      const { error: er } = await sb.from("fac_req_files").delete().eq("id", b.dataset.rd); if (er) return alertBox(er.message); if (x) { try { await sb.storage.from("fac_requests").remove([x.file_path]); } catch (e2) {} } route(); }; });
    box.querySelectorAll("[data-to]").forEach((b) => { b.onclick = async () => { const to = b.dataset.to, note = ($("#rnote") || {}).value ? $("#rnote").value.trim() : "";
      if (b.dataset.need && !note) { $("#ram").innerHTML = `<div class="msg err">اكتب ملاحظة الأول (سبب الإرجاع / الرفض / الإلغاء).</div>`; return; }
      if (["rejected", "cancelled"].includes(to) && !confirm(to === "rejected" ? "رفض الطلب؟" : "إلغاء الطلب؟")) return;
      const upd = { status: to, stage_at: new Date().toISOString() };
      if (to === "approved") { upd.decision_no = ($("#dno") || {}).value ? $("#dno").value.trim() : null; upd.decision_date = ($("#ddt") || {}).value || null; }
      if (["rejected", "returned"].includes(to) || (to === "review" && r.status === "approval")) upd.decision_notes = note || null;
      b.disabled = true; const { error: er } = await sb.from("fac_requests").update(upd).eq("id", id); if (er) { b.disabled = false; return alertBox(er.message); }
      await frEvent(id, b.textContent.trim(), r.status, to, note); route(); }; });
  }

  // ================================================================ أجور أعضاء هيئة التدريس (ملف الأجور) — بتظهر في بيان الذمة المالية
  const fwDate = (v) => {
    if (v == null || v === "") return null;
    if (v instanceof Date && !isNaN(v)) return `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}`;
    if (typeof v === "number" && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10);
    const s = toEn(String(v)).trim(), m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/) || null;
    if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
    const m2 = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/); return m2 ? `${m2[3]}-${m2[2].padStart(2, "0")}-${m2[1].padStart(2, "0")}` : null;
  };
  const fwNum = (v) => { const n = typeof v === "number" ? v : parseFloat(toEn(String(v ?? "")).replace(/[,\s]/g, "")); return isFinite(n) ? n : null; };
  const fwNorm = (s) => norm(String(s || "").replace(/^(أ\.?\s?م\.?\s?د\.?|أ\.?\s?د\.?|د\.?)\s+/, "")).replace(/[ًٌٍَُِّْ]/g, "").replace(/\s+/g, " ").trim();
  const fwJac = (a, b) => { const A = new Set(a.split(" ")), B = new Set(b.split(" ")); let i = 0; A.forEach((x) => { if (B.has(x)) i++; }); return i / Math.max(1, A.size + B.size - i); };

  // قراءة الصفوف + مطابقة (اسم + تاريخ الميلاد = مؤكد؛ غير كده بيتحوّل للمراجعة)
  function fwBuild(rows, people, asOf) {
    let hi = rows.findIndex((r) => (r || []).some((c) => /مرتب/.test(String(c || ""))) && (r || []).some((c) => /الاسم|اسم/.test(String(c || ""))));
    if (hi < 0) throw new Error("مش لاقي صف العناوين (لازم يكون فيه «الاسم» و«المرتب»).");
    const H = rows[hi].map((c) => norm(String(c || "")));
    const col = (re) => H.findIndex((h) => re.test(h));
    const C = { name: col(/^الاسم|^اسم/), job: col(/الوظيف/), col: col(/كليه/), dept: col(/القسم/), wage: col(/مرتب/), sen: col(/اقدمي/), birth: col(/ميلاد/) };
    if (C.name < 0 || C.wage < 0) throw new Error("أعمدة الاسم والمرتب مش موجودة.");
    const hm = String(rows[hi][C.wage] || "").match(/(\d{4})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{1,2})/); if (hm) asOf = `${hm[1]}-${hm[2].padStart(2, "0")}-${hm[3].padStart(2, "0")}`;
    const byName = new Map(), byBirth = new Map();
    people.forEach((p) => { const k = fwNorm(p.name); (byName.get(k) || byName.set(k, []).get(k)).push(p); if (p.birth_date) (byBirth.get(p.birth_date) || byBirth.set(p.birth_date, []).get(p.birth_date)).push(p); });
    const out = { asOf, ok: [], review: [], none: [], bad: 0 }, used = new Set();
    rows.slice(hi + 1).forEach((r) => {
      if (!r || !r[C.name]) return; const wage = fwNum(r[C.wage]); if (wage == null || wage <= 0) { out.bad++; return; }
      const src = { name: String(r[C.name]).trim(), job: C.job >= 0 ? String(r[C.job] || "").trim() : "", college: C.col >= 0 ? String(r[C.col] || "").trim() : "", dept: C.dept >= 0 ? String(r[C.dept] || "").trim() : "",
        wage, sen: C.sen >= 0 ? fwDate(r[C.sen]) : null, birth: C.birth >= 0 ? fwDate(r[C.birth]) : null }, k = fwNorm(src.name);
      const exact = (byName.get(k) || []).filter((p) => src.birth && p.birth_date === src.birth);
      if (exact.length === 1 && !used.has(exact[0].id)) { used.add(exact[0].id); out.ok.push({ src, p: exact[0] }); return; }
      if (exact.length === 1) { out.review.push({ src, p: exact[0], reason: "مكرر في الملف (نفس العضو ظهر قبل كده)" }); return; }
      const sim = (byBirth.get(src.birth) || []).filter((p) => fwJac(fwNorm(p.name), k) >= 0.6);
      if (sim.length === 1) { out.review.push({ src, p: sim[0], reason: "اسم مشابه + نفس تاريخ الميلاد" }); return; }
      const nm = byName.get(k) || [];
      if (nm.length === 1) { out.review.push({ src, p: nm[0], reason: "نفس الاسم لكن تاريخ الميلاد مختلف" }); return; }
      out.none.push({ src, reason: nm.length > 1 || sim.length > 1 ? "أكتر من عضو محتمل" : "الاسم مش موجود في بيانات هيئة التدريس" });
    });
    return out;
  }

  async function facWages(box, F, params) {
    if (!facAdm()) { box.innerHTML = `<div class="msg err">أجور هيئة التدريس لمدير نظام هيئة التدريس فقط.</div>`; return; }
    const s = params.get("s") || "status";
    const subs = [["status", "حالة الربط"], ["import", "استيراد ملف الأجور"], ["review", "مراجعة غير المتطابق"]];
    box.innerHTML = `<div class="tabs no-print">${subs.map(([k, l]) => `<a class="tab ${k === s ? "on" : ""}" href="#/fac?t=wages&s=${k}">${l}</a>`).join("")}</div><div id="fwb"><div class="empty">جاري التحميل…</div></div>`;
    const el = $("#fwb");
    let W, P; try { [W, P] = await Promise.all([fetchAll("fac_wages", "*"), fetchAll("fac_wage_pending", "*")]); } catch (er) { el.innerHTML = `<div class="msg err">${/fac_wage|relation|schema cache/i.test(er.message || "") ? "الشاشة دي محتاجة تشغيل ملف 105_departments.sql في Supabase." : esc(er.message)}</div>`; return; }
    const wBy = new Map(W.map((w) => [w.person_id, w])), pend = P.filter((x) => !x.status || x.status === "pending");
    if (s === "status") {
      const act = F.people.filter(facActive), linked = act.filter((p) => wBy.has(p.id));
      el.innerHTML = `<div class="stats">${[["أعضاء بالخدمة", act.length], ["لهم أجر مسجل", linked.length], ["بدون أجر مسجل", act.length - linked.length], ["في انتظار المراجعة", pend.length]].map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
        <p class="hint">الأجر بيظهر تلقائيًا في «بيان الحالة» الخاص بالذمة المالية (إجمالي المرتب في تاريخ الملف). ابدأ من «استيراد ملف الأجور».</p>
        <p class="no-print"><button class="btn light" id="fwx">تصدير الأعضاء بدون أجر (Excel)</button></p>`;
      $("#fwx").onclick = () => downloadCsv("أعضاء بدون أجر مسجل", ["الاسم", "الرقم القومي", "الكلية", "القسم", "الوظيفة", "تاريخ الميلاد"], act.filter((p) => !wBy.has(p.id)).map((p) => [facFullName(p), p.nid, p.college || "", p.dept || "", p.rank || "", p.birth_date || ""]));
      return;
    }
    if (s === "import") {
      el.innerHTML = `<div class="card"><h3 style="margin-top:0">استيراد ملف الأجور</h3>
        <p class="hint">الملف فيه (الاسم – الوظيفة – الكلية – القسم – إجمالي المرتب – تاريخ الأقدمية – تاريخ الميلاد) ومفيهوش رقم قومي، فالمطابقة بالاسم مع تاريخ الميلاد. المؤكد بيتربط، والباقي بيتحط في «مراجعة غير المتطابق» عشان تراجعه. <b>الأجر اللي مسجل قبل كده مش بيتغيّر</b> إلا لو علّمت الخيار تحت.</p>
        <label class="btn light" style="cursor:pointer">اختيار الملف<input type="file" id="fwf" accept=".xls,.xlsx,.csv" style="display:none"></label> <span id="fwm"></span><div id="fwp"></div></div>`;
      $("#fwf").onchange = async (ev) => {
        const f = ev.target.files[0]; ev.target.value = ""; if (!f) return; const m = $("#fwm"); m.textContent = "جاري قراءة الملف…";
        let B; try { const X = await loadXLSX(), wb = X.read(await f.arrayBuffer(), { type: "array" }), ws = wb.Sheets[wb.SheetNames[0]]; B = fwBuild(X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "" }), F.people, "2026-07-01"); }
        catch (er) { m.innerHTML = `<span style="color:#b42318">تعذّر قراءة الملف: ${esc(er.message)}</span>`; return; }
        m.textContent = f.name;
        const exist = B.ok.filter((x) => wBy.has(x.p.id)), fresh = B.ok.filter((x) => !wBy.has(x.p.id));
        $("#fwp").innerHTML = `<div class="stats" style="margin-top:10px">${[["صفوف مؤكدة المطابقة", B.ok.length], ["منها أجر جديد", fresh.length], ["منها أجر مسجل قبل كده", exist.length], ["للمراجعة (مقترح مطابقة)", B.review.length], ["غير موجودين", B.none.length], ["صفوف بدون مرتب صالح", B.bad]].map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
          <p>تاريخ الأجر: <b>${dm(B.asOf)}</b></p><label style="display:block;margin:6px 0"><input type="checkbox" id="fwr" style="width:auto"> استبدل الأجور المسجلة قبل كده بالجديدة (${fmt(exist.length)})</label>
          <button class="btn gold" id="fwa">تطبيق</button> <span id="fwam"></span>`;
        $("#fwa").onclick = async () => { $("#fwa").disabled = true; const say = (t) => { $("#fwam").innerHTML = t; }; const rep = $("#fwr").checked, batch = "w-" + Date.now();
          try {
            const rows = (rep ? B.ok : fresh).map((x) => ({ person_id: x.p.id, total_salary: x.src.wage, as_of: B.asOf, src_name: x.src.name, matched_by: "اسم + تاريخ الميلاد" }));
            for (let i = 0; i < rows.length; i += 300) { say(`حفظ الأجور… ${Math.min(i + 300, rows.length)}/${rows.length}`); const { error } = await sb.from("fac_wages").upsert(rows.slice(i, i + 300), { onConflict: "person_id" }); if (error) throw error; }
            const have = new Set(P.map((x) => `${x.src_name}|${x.birth_date || ""}`)), pr = [...B.review.map((x) => ({ ...x, sid: x.p.id })), ...B.none.map((x) => ({ ...x, sid: null }))]
              .filter((x) => !have.has(`${x.src.name}|${x.src.birth || ""}`)).map((x) => ({ src_name: x.src.name, src_job: x.src.job, src_college: x.src.college, src_dept: x.src.dept, total_salary: x.src.wage, seniority_date: x.src.sen, birth_date: x.src.birth, as_of: B.asOf, suggest_id: x.sid, reason: x.reason, batch }));
            for (let i = 0; i < pr.length; i += 300) { say(`حفظ قائمة المراجعة… ${Math.min(i + 300, pr.length)}/${pr.length}`); const { error } = await sb.from("fac_wage_pending").insert(pr.slice(i, i + 300)); if (error) throw error; }
            say(`<b style="color:#067647">تم ✓</b> — اتربط ${fmt(rows.length)} أجر، وفي المراجعة ${fmt(pr.length)}. <a href="#/fac?t=wages&s=review">افتح المراجعة</a>`);
          } catch (er) { say(`<span style="color:#b42318">توقف الاستيراد: ${esc(er.message || er)} — اللي اتسجل مش هيتكرر لو شغّلته تاني.</span>`); } };
      };
      return;
    }
    // ---- مراجعة غير المتطابق
    const people = (id) => F.byId.get(id);
    const sug = pend.filter((x) => x.suggest_id && people(x.suggest_id)), none = pend.filter((x) => !x.suggest_id || !people(x.suggest_id));
    const link = async (x, pid, how) => { const { error } = await sb.from("fac_wages").upsert({ person_id: pid, total_salary: x.total_salary, as_of: x.as_of, src_name: x.src_name, matched_by: how }, { onConflict: "person_id" }); if (error) throw error;
      const r2 = await sb.from("fac_wage_pending").update({ status: "linked" }).eq("id", x.id); if (r2.error) throw r2.error; };
    el.innerHTML = `<p class="hint">راجع كل صف: «قبول» بيربط الأجر بالعضو المقترح، «ربط يدوي» بتدوّر على العضو الصح بنفسك، و«تخطي» بيشيله من القائمة (مش هيتربط).</p><div id="fwm2"></div>
      <h3>فيها مقترح (${fmt(sug.length)})</h3>${sug.length ? `<p class="no-print"><button class="btn light" id="fwall1">قبول كل «اسم مشابه + نفس الميلاد» (${fmt(sug.filter((x) => x.reason === "اسم مشابه + نفس تاريخ الميلاد").length)})</button></p>
        <div class="table-wrap"><table><thead><tr><th>الاسم في الملف</th><th>كلية / قسم الملف</th><th>الميلاد</th><th>المرتب</th><th>السبب</th><th>المقترح في السيستم</th><th></th></tr></thead><tbody>
        ${sug.slice(0, 300).map((x) => { const p = people(x.suggest_id); return `<tr><td>${esc(x.src_name)}</td><td>${esc([x.src_college, x.src_dept].filter(Boolean).join(" / "))}</td><td class="num">${dm(x.birth_date)}</td><td class="num">${fmt(x.total_salary)}</td><td>${esc(x.reason || "")}</td>
          <td><b>${esc(facFullName(p))}</b><div class="hint">${esc([p.college, p.dept].filter(Boolean).join(" / "))} — ميلاد ${dm(p.birth_date)}</div></td>
          <td class="no-print" style="white-space:nowrap"><button class="btn light sm" data-ac="${x.id}">قبول</button> <button class="btn light sm" data-sk="${x.id}">تخطي</button></td></tr>`; }).join("")}</tbody></table></div>${sug.length > 300 ? `<p class="hint">معروض أول 300 — بعد ما تخلصهم هتظهر الباقي.</p>` : ""}` : `<div class="empty">مفيش.</div>`}
      <h3>مش لاقي ليهم عضو (${fmt(none.length)})</h3>${none.length ? `<p class="no-print"><button class="btn light" id="fwnx">تصدير القائمة (Excel)</button></p><div class="table-wrap"><table><thead><tr><th>الاسم في الملف</th><th>كلية / قسم</th><th>الوظيفة</th><th>الميلاد</th><th>المرتب</th><th>السبب</th><th></th></tr></thead><tbody>
        ${none.slice(0, 200).map((x) => `<tr><td>${esc(x.src_name)}</td><td>${esc([x.src_college, x.src_dept].filter(Boolean).join(" / "))}</td><td>${esc(x.src_job || "")}</td><td class="num">${dm(x.birth_date)}</td><td class="num">${fmt(x.total_salary)}</td><td>${esc(x.reason || "")}</td>
          <td class="no-print" style="white-space:nowrap"><input data-q="${x.id}" placeholder="ابحث بالاسم أو الرقم القومي" style="width:190px"><select data-qs="${x.id}" style="display:none;max-width:300px"></select> <button class="btn light sm" data-sk="${x.id}">تخطي</button></td></tr>`).join("")}</tbody></table></div>${none.length > 200 ? `<p class="hint">معروض أول 200.</p>` : ""}` : `<div class="empty">مفيش.</div>`}`;
    const msg = (t, err) => { $("#fwm2").innerHTML = `<div class="msg ${err ? "err" : "ok"}">${t}</div>`; };
    const run = async (fn) => { try { await fn(); setTimeout(route, 400); } catch (er) { msg(esc(er.message || er), true); } };
    el.querySelectorAll("[data-ac]").forEach((b) => { b.onclick = () => run(async () => { const x = pend.find((y) => String(y.id) === b.dataset.ac); await link(x, x.suggest_id, "مراجعة (مقترح)"); }); });
    el.querySelectorAll("[data-sk]").forEach((b) => { b.onclick = () => run(async () => { const { error } = await sb.from("fac_wage_pending").update({ status: "skipped" }).eq("id", b.dataset.sk); if (error) throw error; }); });
    if ($("#fwall1")) $("#fwall1").onclick = () => { const L = sug.filter((x) => x.reason === "اسم مشابه + نفس تاريخ الميلاد"); if (!L.length || !confirm(`ربط ${L.length} أجر بالأعضاء المقترحين؟`)) return; run(async () => { for (const x of L) await link(x, x.suggest_id, "مراجعة (اسم مشابه + ميلاد)"); }); };
    if ($("#fwnx")) $("#fwnx").onclick = () => downloadCsv("أجور غير متطابقة", ["الاسم", "الكلية", "القسم", "الوظيفة", "الميلاد", "المرتب", "السبب"], none.map((x) => [x.src_name, x.src_college || "", x.src_dept || "", x.src_job || "", x.birth_date || "", x.total_salary, x.reason || ""]));
    el.querySelectorAll("[data-q]").forEach((inp) => { const sl = el.querySelector(`[data-qs="${inp.dataset.q}"]`); inp.oninput = () => { const q = toEn(inp.value).trim(); if (q.length < 2) { sl.style.display = "none"; return; } const ws = norm(q).split(" ").filter(Boolean);
      sl._d = F.people.filter((p) => (/^\d+$/.test(q) ? (p.nid || "").startsWith(q) : ws.every((w) => norm(p.name).includes(w)))).slice(0, 8);
      sl.innerHTML = `<option value="">اختر العضو…</option>` + sl._d.map((p, i) => `<option value="${i}">${esc(facFullName(p))} — ${esc(p.college || "")} — ${dm(p.birth_date)}</option>`).join(""); sl.style.display = sl._d.length ? "" : "none"; };
      sl.onchange = () => { if (sl.value === "") return; const p = sl._d[+sl.value], x = pend.find((y) => String(y.id) === inp.dataset.q); if (confirm(`ربط أجر ${x.src_name} (${fmt(x.total_salary)}) بالعضو ${facFullName(p)}؟`)) run(() => link(x, p.id, "ربط يدوي")); }; });
  }
  async function facWageOf(id) { const r = await sb.from("fac_wages").select("total_salary,as_of").eq("person_id", id).maybeSingle().then((x) => x, () => ({ data: null })); return (r && r.data) || null; }


  // ---------------- إضافة عضو هيئة تدريس (لصاحب صلاحية «إضافة عضو هيئة تدريس» من غير ما يدخل شاشات هيئة التدريس)
  async function pageFacAdd() {
    if (!(has("hire_fac") || facW())) { location.hash = "#/home"; return; }
    document.title = "إضافة عضو هيئة تدريس — نظام عمليات الموارد البشرية";
    const main = shell("#/facadd", `<div class="card"><h2>+ إضافة عضو هيئة تدريس</h2><div id="hm"></div><div class="empty">جاري التحميل…</div></div>`);
    const { data: cl } = await sb.from("fac_people").select("college,dept").limit(10000).then((r) => r, () => ({ data: [] }));
    if (!document.body.contains(main)) return;
    const cols = [...new Set((cl || []).map((x) => x.college).filter(Boolean))].sort(facCmpAr), depts = [...new Set((cl || []).map((x) => x.dept).filter(Boolean))].sort(facCmpAr);
    main.innerHTML = `<div class="card"><h2>+ إضافة عضو هيئة تدريس</h2><div id="hm"></div><form id="hf"><div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        <label>الرقم القومي<input name="nid" class="ltr" inputmode="numeric" maxlength="14" required></label><label>اللقب (أ.د / د …)<input name="title_prefix"></label><label style="grid-column:span 2">الاسم<input name="name" required></label>
        <label>الوظيفة<input name="rank" list="hrk" required value="معيد"><datalist id="hrk">${FAC_RANKS.map((r) => `<option value="${r}">`).join("")}</datalist></label>
        <label>الكلية<input name="college" list="hcl" required><datalist id="hcl">${cols.map((r) => `<option value="${esc(r)}">`).join("")}</datalist></label><label>القسم<input name="dept" list="hdp"><datalist id="hdp">${depts.map((r) => `<option value="${esc(r)}">`).join("")}</datalist></label>
        <label>تاريخ التعيين<input type="date" name="hire_date" required></label><label>تاريخ استلام العمل<input type="date" name="receive_date"></label><label>تاريخ شغل الدرجة (يتساوى مع التعيين لو فاضي)<input type="date" name="rank_date"></label>
        <label>المؤهل<input name="qualification"></label><label>سنة المؤهل<input name="qual_year"></label><label>الموبايل<input name="phone"></label><label style="grid-column:span 2">العنوان<input name="address"></label></div>
        <p class="hint">تاريخ الميلاد والنوع ومحافظة الميلاد بيتاخدوا من الرقم القومي لوحدهم.</p><button class="btn">حفظ</button></form></div>`;
    const f = $("#hf"); f.nid.oninput = () => { f.nid.value = toEn(f.nid.value).replace(/\D/g, ""); };
    f.onsubmit = async (e) => { e.preventDefault(); const nid = toEn(f.nid.value).trim(), m = $("#hm");
      if (!/^[23]\d{13}$/.test(nid)) { m.innerHTML = `<div class="msg err">الرقم القومي لازم 14 رقم ويبدأ بـ 2 أو 3.</div>`; return; }
      const dup = await sb.from("fac_people").select("id,name").eq("nid", nid).maybeSingle(); if (dup.data) { m.innerHTML = `<div class="msg err">الرقم القومي ده موجود بالفعل: ${esc(dup.data.name)}</div>`; return; }
      const rec = { nid, name: f.name.value.trim(), title_prefix: f.title_prefix.value.trim() || null, rank: f.rank.value.trim(), rank_kind: "عادي", grade: f.rank.value.trim(), college: f.college.value.trim(), dept: f.dept.value.trim() || null,
        hire_date: facDate(f.hire_date.value), receive_date: facDate(f.receive_date.value), rank_date: facDate(f.rank_date.value) || facDate(f.hire_date.value), qualification: f.qualification.value.trim() || null, qual_year: f.qual_year.value.trim() || null,
        phone: toEn(f.phone.value).trim() || null, address: f.address.value.trim() || null, status: "بالخدمة", source: "إدخال يدوي", extra: {} };
      const y = (nid[0] === "2" ? 1900 : 2000) + +nid.slice(1, 3); rec.birth_date = facDate(`${y}-${nid.slice(3, 5)}-${nid.slice(5, 7)}`); rec.gender = +nid[12] % 2 ? "ذكر" : "أنثى"; rec.governorate = NID_GOV[nid.slice(7, 9)] || null;
      const { error } = await sb.from("fac_people").insert(rec); if (error) { m.innerHTML = `<div class="msg err">تعذّر الحفظ: ${esc(error.message)}</div>`; return; }
      FAC = null; m.innerHTML = `<div class="msg ok">تم تسجيل العضو ${esc(rec.name)}.</div>`; f.reset(); }; }

  // ================================================================ هيئة التدريس: صلاحيات الشاشات + الجزاءات / إنهاء الخدمة / الترقيات / الكارنيهات / التقرير الشهري / القرارات الممسوحة
  const FAC_SCR = { dash: "fac_stats", councils: "fac_stats", leaves: "fac_leaves", lb: "fac_balance", vac: "fac_vac", dq: "fac_dq", req: "fac_req", pen: "fac_penalties", term: "fac_terminations",
    promo: "fac_promotions", cards: "fac_cards", monthly: "fac_monthly", scans: "fac_scans" };
  const FAC_SCR_ROLES = [...new Set(Object.values(FAC_SCR))];
  const facAll = () => has("faculty") || has("faculty_view");           // هيئة التدريس الكاملة (إدخال أو اطلاع)
  const facAny = () => facAll() || FAC_SCR_ROLES.some((r) => has(r));    // أي شاشة من شاشات هيئة التدريس
  const facWR = (t) => has("faculty") || (!!FAC_SCR[t] && has(FAC_SCR[t]));   // يكتب على الشاشة دي
  const facTabOk = (t) => t === "dir" ? facAny() : t === "import" ? facW() : t === "wages" ? facAdm() : t === "sadir" ? has("fac_correspondence") : t === "acad" ? (facAll() || has("academic"))
    : (t === "inbox" || t === "msgs") ? facAny() : t === "hire" ? facAll() : (facAll() || (!!FAC_SCR[t] && has(FAC_SCR[t])));
  const facFirstTab = () => (FAC_TABS.find(([t, , href]) => !href && facTabOk(t)) || ["dir"])[0];
  const facNeedSql = (m) => /fac_penalties|fac_terminations|fac_promotions|fac_scans|fac_decisions|relation|schema cache|bucket/i.test(m || "") ? "محتاج تشغيل ملف 106_screens.sql في Supabase (SQL Editor) مرة واحدة. " + m : m;

  // ---------------- الجزاءات / إنهاء الخدمة / الترقيات (نفس فكرة شاشات الموارد البشرية)
  const FX_AUTH = ["رئيس الجامعة", "نائب رئيس الجامعة", "مجلس الجامعة", "مجلس الكلية", "عميد الكلية"];
  const FX = {
    pen: { table: "fac_penalties", title: "الجزاءات", single: "جزاء", order: "decision_date", typeKey: "penalty_type", datePick: "decision_date",
      fields: [["penalty_type", "الجزاء", "list", ["لفت نظر", "إنذار", "لوم", "خصم من المرتب", "تأجيل علاوة", "حرمان من العلاوة", "تأجيل الترقية", "الإحالة للمعاش", "العزل من الوظيفة"], true], ["deduction_days", "أيام الخصم", "number"],
        ["reason", "السبب", "text"], ["decision_no", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"], ["penalty_date", "تاريخ توقيع الجزاء", "date"],
        ["authority_signed_by", "المعتمد", "list", FX_AUTH], ["authority_approval_date", "تاريخ الاعتماد", "date"], ["status", "الحالة", "select", ["ساري", "ممحو"]],
        ["erasure_date", "تاريخ المحو", "date"], ["notes", "ملاحظات", "textarea"]],
      cols: [["penalty_type", "الجزاء"], ["deduction_days", "أيام"], ["reason", "السبب"], ["decision_no", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"], ["status", "الحالة"]],
      filters: [["", "الكل"], ["ساري", "سارية"], ["ممحو", "ممحوة"]], filterKey: "status", defaults: { status: "ساري" },
      note: "أنواع الجزاءات في القائمة اقتراحات، تقدر تكتب أي نوع تاني." },
    term: { table: "fac_terminations", title: "إنهاء الخدمة", single: "قرار إنهاء خدمة", order: "termination_date", typeKey: "termination_type", datePick: "termination_date",
      fields: [["termination_type", "سبب الإنهاء", "list", ["بلوغ سن المعاش", "الاستقالة", "الوفاة", "عدم اللياقة الصحية", "الانقطاع عن العمل", "قرار تأديبي", "النقل لجهة أخرى", "أخرى"], true],
        ["termination_date", "تاريخ الإنهاء", "date", null, true], ["decision_no", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة المختصة", "list", FX_AUTH], ["notes", "ملاحظات", "textarea"]],
      cols: [["termination_type", "السبب"], ["termination_date", "تاريخ الإنهاء", "date"], ["decision_no", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة"]],
      note: "تسجيل الإنهاء يجعل حالة العضو «منتهية خدمته» تلقائيًا، وأرشفة القرار تعيده «بالخدمة»." },
    promo: { table: "fac_promotions", title: "الترقيات", single: "ترقية", order: "effective_date", typeKey: "to_rank", datePick: "effective_date",
      fields: [["from_rank", "من وظيفة", "list", FAC_RANKS], ["to_rank", "إلى وظيفة", "list", FAC_RANKS, true], ["effective_date", "تاريخ السريان", "date", null, true],
        ["decision_no", "رقم القرار", "text"], ["decision_date", "تاريخ القرار", "date"], ["authority", "السلطة المختصة", "list", FX_AUTH], ["notes", "ملاحظات", "textarea"]],
      cols: [["from_rank", "من"], ["to_rank", "إلى"], ["effective_date", "السريان", "date"], ["decision_no", "رقم القرار"], ["decision_date", "تاريخ القرار", "date"]],
      note: "تسجيل الترقية يحدّث وظيفة العضو وتاريخ شغل الدرجة في ملفه تلقائيًا (لو التاريخ أحدث من الحالي)." },
  };
  const fxCell = (v, kind) => v == null || v === "" ? "" : kind === "date" ? dm(v) : esc(v);

  function fxForm(key, F, row, pre, host, done) {
    const c = FX[key]; let pick = row ? F.byId.get(row.person_id) : pre || null;
    const fld = ([k, l, kind, opts, req]) => {
      const v = row ? row[k] ?? "" : (c.defaults && c.defaults[k] !== undefined ? c.defaults[k] : ""), r = req ? "required" : "";
      if (kind === "select") return `<label>${l}<select name="${k}" ${r}>${opts.map((o) => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`;
      if (kind === "list") return `<label>${l}<input name="${k}" list="fx_${k}" value="${esc(v)}" ${r}><datalist id="fx_${k}">${opts.map((o) => `<option value="${esc(o)}">`).join("")}</datalist></label>`;
      if (kind === "textarea") return `<label style="grid-column:1/-1">${l}<input name="${k}" value="${esc(v)}"></label>`;
      return `<label>${l}<input type="${kind === "number" ? "number" : kind === "date" ? "date" : "text"}" ${kind === "number" ? 'step="any" min="0"' : ""} name="${k}" value="${esc(v)}" ${r}></label>`;
    };
    host.innerHTML = `<form id="fxf" class="card" style="background:#fbf8ee;border-color:var(--gold);padding:16px"><h3 style="margin-top:0">${row ? "تعديل" : "تسجيل"} ${c.single}</h3><div id="fxm"></div>
      <div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        <label style="grid-column:1/-1">العضو (الاسم أو الرقم القومي)<input id="fxq" autocomplete="off" ${row ? "disabled" : "required"} value="${pick ? esc(facFullName(pick) + " — " + pick.nid) : ""}"><select id="fxs" size="5" style="display:none"></select></label>
        ${c.fields.map(fld).join("")}</div>
      <button class="btn">حفظ</button> <button type="button" class="btn light" id="fxc">إلغاء</button>${row ? ` <button type="button" class="btn light" id="fxa">حذف (أرشفة)</button>` : ""}</form>`;
    const f = $("#fxf");
    if (!row) facPicker(F, $("#fxq"), $("#fxs"), (p) => { pick = p; if (key === "promo" && f.from_rank && !f.from_rank.value) f.from_rank.value = p.rank || ""; });
    $("#fxc").onclick = () => { host.innerHTML = ""; };
    if (row) $("#fxa").onclick = async () => { if (!confirm("أرشفة السجل ده؟")) return; const r = await sb.from(c.table).update({ archived: true, updated_at: new Date().toISOString() }).eq("id", row.id);
      if (r.error) { $("#fxm").innerHTML = `<div class="msg err">${esc(facNeedSql(r.error.message))}</div>`; return; } FAC = null; done(); };
    f.onsubmit = async (e) => {
      e.preventDefault(); if (!pick) { $("#fxm").innerHTML = `<div class="msg err">اختار العضو من القائمة.</div>`; return; }
      const rec = {}; c.fields.forEach(([k, , kind]) => { const x = String(f.elements[k].value).trim(); rec[k] = x === "" ? null : kind === "number" ? +x : x; });
      if (key === "pen" && rec.status === "ممحو" && !rec.erasure_date) rec.erasure_date = null;
      rec.updated_at = new Date().toISOString();
      const res = row ? await sb.from(c.table).update(rec).eq("id", row.id) : await sb.from(c.table).insert(Object.assign(rec, { person_id: pick.id }));
      if (res.error) { $("#fxm").innerHTML = `<div class="msg err">تعذّر الحفظ: ${esc(facNeedSql(res.error.message))}</div>`; return; }
      FAC = null; done();
    };
  }

  async function facExt(key, box, F, params) {
    const c = FX[key], wr = facWR(key);
    let rows; try { rows = await fetchAll(c.table, "*", (q) => q.eq("archived", false)); } catch (err) { box.innerHTML = `<div class="msg err">${esc(facNeedSql(err.message))}</div>`; return; }
    if (!document.body.contains(box)) return;
    const q = params.get("q") || "", col = params.get("col") || "", ty = params.get("ty") || "", fl = params.get("f") || "", yr = params.get("y") || "", qn = norm(q);
    const years = [...new Set(rows.map((r) => (r[c.datePick] || "").slice(0, 4)).filter(Boolean))].sort().reverse();
    const types = [...new Set(rows.map((r) => r[c.typeKey]).filter(Boolean))].sort(facCmpAr);
    let L = rows.filter((r) => { const p = F.byId.get(r.person_id); if (!p) return false;
      return (!col || p.college === col) && (!ty || r[c.typeKey] === ty) && (!fl || r[c.filterKey] === fl) && (!yr || (r[c.datePick] || "").startsWith(yr)) && (!qn || norm(p.name).includes(qn) || (p.nid || "").startsWith(toEn(q))); });
    L.sort((a, b) => (b[c.order] || "").localeCompare(a[c.order] || ""));
    const H = ["الاسم", "الكلية", "القسم", "الوظيفة", ...c.cols.map((x) => x[1])];
    const row = (r) => { const p = F.byId.get(r.person_id); return [facFullName(p), p.college || "", p.dept || "", p.rank || "", ...c.cols.map(([k, , kind]) => kind === "date" ? dm(r[k]) : r[k] ?? "")]; };
    const cnt = countBy(L, (r) => r[c.typeKey]).slice(0, 12);
    box.innerHTML = `${c.note ? `<p class="hint">${c.note}</p>` : ""}${wr ? `<div class="no-print" style="margin-bottom:8px"><button class="btn gold" id="fxAdd">+ تسجيل ${c.single}</button></div>` : ""}<div id="fxForm"></div>
      <form id="fxfl" class="filters" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><label>بحث بالاسم / الرقم القومي<input name="q" value="${esc(q)}"></label><label>الكلية${facSel("col", facColleges(F), col)}</label>
        <label>النوع${facSel("ty", types, ty)}</label>${c.filters ? `<label>الحالة<select name="f">${c.filters.map(([v, l]) => `<option value="${v}" ${v === fl ? "selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}
        <label>السنة${facSel("y", years, yr)}</label><button class="btn" style="align-self:end">عرض</button></form>
      <div class="no-print" style="margin:6px 0 10px">${fmt(L.length)} سجل — <button class="btn light" id="fxx1">PDF / Word</button> <button class="btn light" id="fxx2">Excel</button></div>
      ${cnt.length ? hbars("ملخص النتائج", cnt) : ""}
      ${L.length ? `<div class="table-wrap"><table class="ptbl"><thead><tr><th>م</th>${H.map((h) => `<th>${h}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>${L.slice(0, 400).map((r, i) => { const v = row(r);
        return `<tr><td>${i + 1}</td><td><a href="#/fac?t=dir&p=${r.person_id}"><b>${esc(v[0])}</b></a></td>${v.slice(1).map((x) => `<td>${esc(x)}</td>`).join("")}<td class="no-print">${wr ? `<button class="btn light sm" data-fx="${r.id}">تعديل</button>` : ""}</td></tr>`; }).join("")}</tbody></table></div>
      ${L.length > 400 ? `<p class="hint">معروض أول 400 بس من ${fmt(L.length)} — التصدير فيه الكل.</p>` : ""}` : `<div class="empty">لا توجد سجلات.</div>`}`;
    $("#fxfl").onsubmit = (e) => { e.preventDefault(); location.hash = `#/fac?t=${key}&` + new URLSearchParams(new FormData(e.target)); };
    const sub = [col, ty, fl, yr && "سنة " + yr, q && "بحث: " + q].filter(Boolean).join(" — ") || `حتى ${dm(today())}`;
    $("#fxx1").onclick = () => facPrint(`بيان ${c.title} — هيئة التدريس`, [reportPage({ key: "faculty", title: `بيان ${c.title} — هيئة التدريس`, sub, cols: ["م", ...H], rows: L.map((r, i) => [i + 1, ...row(r)]) })], { landscape: true });
    $("#fxx2").onclick = () => downloadCsv(`${c.title} هيئة التدريس`, H, L.map(row));
    if (wr) {
      $("#fxAdd").onclick = () => fxForm(key, F, null, null, $("#fxForm"), () => route());
      box.querySelectorAll("[data-fx]").forEach((b) => { b.onclick = () => fxForm(key, F, rows.find((x) => x.id === +b.dataset.fx), null, $("#fxForm"), () => route()); });
      const add = params.get("add"); if (add && F.byId.get(+add)) fxForm(key, F, null, F.byId.get(+add), $("#fxForm"), () => { location.hash = `#/fac?t=${key}`; route(); });
    }
  }

  // ---------------- إحصائيات إضافية في لوحة هيئة التدريس: حركة القرارات
  async function facDashExtra(box, F) {
    const yr = iso(addD(D(today()), -365)), get = (t) => fetchAll(t, "*", (q) => q.eq("archived", false)).catch(() => null);
    const [pen, term, promo] = await Promise.all([get("fac_penalties"), get("fac_terminations"), get("fac_promotions")]);
    if (!document.body.contains(box) || (!pen && !term && !promo)) return;
    const ok = (r) => F.byId.has(r.person_id), P = (pen || []).filter(ok), T = (term || []).filter(ok), R = (promo || []).filter(ok);
    const cards = [["جزاءات سارية", P.filter((r) => r.status !== "ممحو").length], ["جزاءات صدرت آخر 12 شهر", P.filter((r) => r.decision_date >= yr).length],
      ["ترقيات آخر 12 شهر", R.filter((r) => r.effective_date >= yr).length], ["إنهاء خدمة آخر 12 شهر", T.filter((r) => r.termination_date >= yr).length]];
    const el = document.createElement("div");
    el.innerHTML = `<h3 style="color:#12365a;margin:14px 0 6px">حركة القرارات</h3><div class="stats">${cards.map(([l, v]) => `<div class="stat"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:12px">${hbars("الجزاءات حسب النوع", countBy(P, (r) => r.penalty_type).slice(0, 12), "#c0392b")}
      ${hbars("إنهاء الخدمة حسب السبب", countBy(T, (r) => r.termination_type).slice(0, 12), "#6c3fa0")}${hbars("الترقيات (إلى وظيفة)", countBy(R, (r) => r.to_rank).slice(0, 12), "#1f4e79")}</div>`;
    box.appendChild(el);
  }

  // ---------------- التقرير الشهري
  async function facMonthly(box, F, params) {
    const now = new Date(), def = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`, m = params.get("m") || def;
    const a = `${m}-01`, b = `${m}-${String(new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate()).padStart(2, "0")}`, inR = (d) => !!d && d >= a && d <= b;
    const get = (t) => fetchAll(t, "*", (q) => q.eq("archived", false)).catch(() => []);
    const [pen, term, promo] = await Promise.all([get("fac_penalties"), get("fac_terminations"), get("fac_promotions")]);
    const reqs = (facAll() || has("fac_req")) ? await fetchAll("fac_requests", "*", null).catch(() => null) : null;
    if (!document.body.contains(box)) return;
    const ok = (r) => F.byId.has(r.person_id), Ls = F.leaves.filter((l) => F.byId.has(l.person_id));
    const items = [["تعيينات جديدة", F.people.filter((p) => inR(p.hire_date)).length, "#2e8b57"],
      ["قرارات إنهاء خدمة", term.filter(ok).filter((r) => inR(r.termination_date)).length, "#6c3fa0"],
      ...FAC_KINDS.map((k, i) => [`${k} بدأت`, Ls.filter((l) => l.kind === k && inR(l.start_date)).length, ["#d4a017", "#16a085", "#e67e22", "#2980b9", "#8e44ad"][i % 5]]),
      ["إجازات وإعارات وندب انتهت", Ls.filter((l) => inR(l.end_date)).length, "#7f8c8d"],
      ["جزاءات صدرت", pen.filter(ok).filter((r) => inR(r.decision_date)).length, "#c0392b"], ["جزاءات مُحيت", pen.filter(ok).filter((r) => inR(r.erasure_date)).length, "#95a5a6"],
      ["ترقيات", promo.filter(ok).filter((r) => inR(r.effective_date)).length, "#1f4e79"]];
    if (reqs) items.push(["طلبات إلكترونية جديدة", reqs.filter((r) => inR((r.created_at || "").slice(0, 10))).length, "#34495e"], ["طلبات إلكترونية اتنجزت", reqs.filter((r) => r.status === "done" && inR((r.updated_at || "").slice(0, 10))).length, "#27ae60"]);
    const mname = new Date(a).toLocaleDateString("ar-EG", { month: "long", year: "numeric" });
    box.innerHTML = `<form id="fmf" class="filters no-print" style="grid-template-columns:1fr auto auto"><label>الشهر<input type="month" name="m" value="${m}"></label><button class="btn">عرض</button><button type="button" class="btn light" id="fmP">طباعة / PDF / Word</button></form>
      <p>ملخص شهر <b>${mname}</b> (من ${dm(a)} إلى ${dm(b)})</p><div class="kpis">${items.map(([l, v, c]) => `<div class="kpi" style="background:${c}"><b>${fmt(v)}</b><span>${l}</span></div>`).join("")}</div>`;
    $("#fmf").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=monthly&m=" + e.target.m.value; };
    $("#fmP").onclick = () => facPrint("التقرير الشهري — هيئة التدريس", [reportPage({ key: "faculty", title: `التقرير الشهري — هيئة التدريس — ${mname}`, sub: `من ${dm(a)} إلى ${dm(b)}`, cols: ["البند", "العدد"], rows: items.map(([l, v]) => [l, v]) })]);
  }

  // ---------------- الكارنيهات
  const FAC_CARD_CSS = `<style>@page{size:A4;margin:5mm}.idsheet{display:grid;grid-template-columns:86mm 86mm;gap:3mm 6mm;justify-content:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        .cpg{width:178mm;margin:8px auto;page-break-after:always;background:#fff}.idc{box-sizing:border-box;width:86mm;height:54mm;border:1.2pt solid #12365a;border-radius:3mm;overflow:hidden;font-family:Tahoma,Arial;font-size:8.5pt;background:#fff;page-break-inside:avoid;position:relative}
        .idh{background:#12365a;color:#fff;display:flex;gap:2mm;align-items:center;padding:1.5mm 3mm;font-size:8pt;line-height:1.35}.idh img{height:10mm;background:#fff;border-radius:2mm;padding:.5mm}
        .idb{display:flex;gap:3mm;padding:2.5mm 3mm}.idp{width:20mm;height:25mm;border:1pt dashed #999;display:flex;align-items:center;justify-content:center;color:#999;flex:none}.idt{line-height:1.55}
        .idk{background:linear-gradient(135deg,#0d2a4a 0%,#1d5a8a 55%,#0f3f66 100%);border-color:#0d2a4a}.idk .bl{position:absolute;border-radius:50%;filter:blur(6mm);opacity:.9}
        .idk .b1{width:34mm;height:34mm;left:-8mm;top:-10mm;background:#d4b56a}.idk .b2{width:38mm;height:30mm;right:-10mm;bottom:-8mm;background:#19a3a0}.idk .b3{width:26mm;height:26mm;right:6mm;top:-9mm;background:#7a9fd1;opacity:.75}.idk .b4{width:30mm;height:22mm;left:4mm;bottom:-10mm;background:#c0463a;opacity:.55}
        .idk .disc{position:absolute;left:50%;top:5mm;width:31mm;height:31mm;margin-left:-15.5mm;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0%,#eaf0f7 55%,#b7c6d9 100%);box-shadow:0 2mm 3.5mm rgba(0,0,0,.4),inset 0 -1.2mm 2.5mm rgba(0,0,0,.18),inset 0 1mm 1.5mm rgba(255,255,255,.9)}
        .idk .lg3d{position:absolute;left:50%;top:8.5mm;height:24mm;transform:translateX(-50%);filter:drop-shadow(0 1mm .8mm rgba(0,0,0,.4))}
        .idk .idn{position:absolute;left:0;right:0;bottom:0;padding:2mm 3mm 2.2mm;text-align:center;color:#fff;background:linear-gradient(0deg,rgba(6,24,44,.78),rgba(6,24,44,0));text-shadow:0 .3mm .8mm rgba(0,0,0,.6)}.idk .idn b{display:block;font-size:9.5pt;line-height:1.35}.idk .idn span{font-size:7.5pt;opacity:.9}</style>`;
  const facCardBack = (q) => `<div class="idc idk">${cardQrImg(q)}<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i><i class="bl b4"></i><div class="disc"></div><img class="lg3d" src="${LOGO()}">
        <div class="idn"><b>الإدارة العامة لعمليات الموارد البشرية</b><span>جامعة العاصمة</span></div></div>`;
  async function facCards(box, F, params) {
    const known = new Set(F.people.map((p) => p.nid)), colleges = facColleges(F);
    box.innerHTML = `<div class="card no-print"><h3 style="margin-top:0">صور الأعضاء</h3><p class="hint">سمّي كل صورة بالرقم القومي بتاع صاحبها (مثال: <bdi>28501010101010.jpg</bdi>)، وبعدين اختار الصور كلها مرة واحدة. الصور بتتصغّر وتتحفظ لوحدها، ولو الصورة موجودة بتتبدّل.</p>
      <label class="btn light" style="cursor:pointer">اختيار الصور ورفعها<input type="file" id="fcph" accept="image/jpeg,image/png" multiple style="display:none"></label> <span id="fcpm"></span></div>
      <div class="card"><h3 style="margin-top:0">طباعة كارنيه العضو</h3><p class="hint">اختار عضو أو أكتر أو كلية كاملة، وبعدين «طباعة». كل صفحة A4 فيها 5 كارنيهات (وش وضهر) بمقاس البطاقة.</p>
      <form id="fcf" class="filters" style="grid-template-columns:2fr 2fr auto"><label>عضو (الاسم أو الرقم القومي)<input id="fcq" autocomplete="off"><select id="fcs" size="5" style="display:none"></select></label>
        <label>أو كلية كاملة (بالخدمة)${facSel("col", colleges, "")}</label><button class="btn gold">طباعة</button></form><div id="fcl" class="hint"></div></div>`;
    $("#fcph").onchange = async (ev) => {
      const files = [...ev.target.files]; ev.target.value = ""; if (!files.length) return; const m = $("#fcpm"); let ok = 0; const bad = [], nomatch = [];
      for (let i = 0; i < files.length; i++) {
        const nid = toEn(files[i].name).replace(/\.[^.]+$/, "").replace(/\D/g, ""); m.textContent = `جاري الرفع… ${i + 1} من ${files.length}`;
        if (nid.length !== 14) { bad.push(files[i].name); continue; } if (!known.has(nid)) { nomatch.push(files[i].name); continue; }
        try { const blob = await shrinkImg(files[i]); const { error } = await sb.storage.from("photos").upload(`${nid}.jpg`, blob, { contentType: "image/jpeg", upsert: true }); if (error) throw error; ok++; } catch (er) { bad.push(`${files[i].name} (${er.message || er})`); }
      }
      m.innerHTML = `<b style="color:#067647">اترفع ${ok} صورة ✓</b>${nomatch.length ? `<div class="hint" style="color:#b54708">رقم قومي مش موجود في أعضاء هيئة التدريس: ${nomatch.map(esc).join("، ")}</div>` : ""}${bad.length ? `<div class="hint" style="color:#b42318">ما اترفعش: ${bad.map(esc).join("، ")}</div>` : ""}`;
    };
    let picked = []; const show = () => { $("#fcl").innerHTML = picked.length ? `المختارين: ${picked.map((p) => esc(facFullName(p))).join("، ")} <a href="#" id="fcclr">مسح</a>` : ""; const c = $("#fcclr"); if (c) c.onclick = (e) => { e.preventDefault(); picked = []; show(); }; };
    facPicker(F, $("#fcq"), $("#fcs"), (p) => { if (!picked.find((x) => x.id === p.id)) picked.push(p); $("#fcq").value = ""; show(); });
    $("#fcf").onsubmit = async (ev) => {
      ev.preventDefault(); let list = picked.slice(); const col = ev.target.col.value;
      if (col) list = list.concat(F.people.filter((p) => facActive(p) && p.college === col && !list.find((x) => x.id === p.id)));
      if (!list.length) return alertBox("اختار عضو أو كلية.");
      const w = openDoc("كارنيهات هيئة التدريس"), ph = {}; const qc = await cardCodes("fac_people", list.map((p) => p.id));
      for (let i = 0; i < list.length; i += 100) { const paths = list.slice(i, i + 100).filter((e) => e.nid).map((e) => `${e.nid}.jpg`); if (!paths.length) continue;
        const { data } = await sb.storage.from("photos").createSignedUrls(paths, 3600); (data || []).forEach((x) => { if (x && x.signedUrl && !x.error) ph[(x.path || "").replace(/\.jpg$/, "")] = x.signedUrl; }); }
      const front = (p) => `<div class="idc"><div class="idh"><img src="${LOGO()}"><div><b>جامعة العاصمة</b><br>الإدارة العامة لعمليات الموارد البشرية — هيئة التدريس</div></div>
        <div class="idb">${ph[p.nid] ? `<img class="idp" src="${ph[p.nid]}" style="object-fit:cover;border:1pt solid #12365a">` : '<div class="idp">صورة</div>'}<div class="idt"><b style="font-size:11.5pt">${esc(facFullName(p))}</b><br>${esc(p.rank || "")}${p.dept ? " — " + esc(p.dept) : ""}<br>${esc(p.college || "")}<br>الرقم القومي: <bdi>${esc(p.nid || "")}</bdi><br>الكود التأميني: <bdi>${esc(p.insurance_no || "—")}</bdi></div></div></div>`;
      const pages = []; for (let i = 0; i < list.length; i += 5) pages.push(`<div class="cpg"><div class="idsheet">${list.slice(i, i + 5).map((p) => front(p) + facCardBack(qc[p.id])).join("")}</div></div>`);
      fillDoc(w, "كارنيهات هيئة التدريس", [FAC_CARD_CSS, ...pages]);
    };
  }

  // ---------------- القرارات الممسوحة
  const FAC_SCAN_CATS = ["الإجازات والإعارات والانتدابات", "الجزاءات", "الترقيات", "إنهاء الخدمة", "التعيينات", "المناصب الأكاديمية", "عام"];
  async function facScans(box, F, params) {
    const wr = facWR("scans");
    box.innerHTML = `${wr ? `<form id="fsf" class="filters card" style="grid-template-columns:repeat(4,1fr);padding:12px"><h3 style="grid-column:1/-1;margin:0">رفع قرار ممسوح</h3>
      <p class="hint" style="grid-column:1/-1;margin:0">ارفع القرار (PDF أو صورة)، والسيستم يقرأه ويقترح الأعضاء اللي أساميهم أو أرقامهم القومية مذكورة. راجعهم وبعدين احفظ.</p>
      <label>الفئة<select name="cat">${FAC_SCAN_CATS.map((c) => `<option>${c}</option>`).join("")}</select></label><label>رقم القرار<input name="no"></label><label>تاريخ القرار<input type="date" name="date"></label><label>الموضوع<input name="title"></label>
      <label style="grid-column:1/-1">ملف القرار<input type="file" name="file" accept="application/pdf,image/*" required></label>
      <div style="grid-column:1/-1"><button class="btn gold" type="button" id="fsRead">قراءة واقتراح الأسماء</button> <span id="fsMsg" class="hint"></span></div><div id="fsNames" style="grid-column:1/-1"></div></form>` : ""}
      <h3>القرارات المرفوعة</h3><form id="fsq" class="filters" style="grid-template-columns:2fr 1fr auto"><label>بحث (الموضوع أو الرقم أو نص القرار)<input name="q" value="${esc(params.get("q") || "")}"></label>
        <label>الفئة<select name="c"><option value="">الكل</option>${FAC_SCAN_CATS.map((c) => `<option ${params.get("c") === c ? "selected" : ""}>${c}</option>`).join("")}</select></label><button class="btn">عرض</button></form>
      <div id="fsList"><div class="empty">جاري التحميل…</div></div>`;
    $("#fsq").onsubmit = (e) => { e.preventDefault(); location.hash = "#/fac?t=scans&" + new URLSearchParams(new FormData(e.target)); };
    const f = $("#fsf"); let picked = new Map(), ocr = "";
    const drawNames = () => {
      $("#fsNames").innerHTML = `<div class="card" style="padding:10px;background:#f6f8fb"><b>الأعضاء المرتبطين بالقرار (${picked.size})</b>
        <div>${[...picked.values()].map((p) => `<label style="display:inline-flex;gap:4px;margin:3px 6px"><input type="checkbox" checked data-pk="${p.id}"> ${esc(facFullName(p))} <span class="hint">${esc(p.nid || "")}</span></label>`).join("") || '<span class="hint">لسه مفيش</span>'}</div>
        <label>إضافة عضو بالاسم أو الرقم القومي<input id="fsAdd" autocomplete="off"></label><select id="fsAddS" size="5" style="display:none;width:100%"></select>
        <div style="margin-top:8px"><button class="btn" type="button" id="fsSave">حفظ القرار وربطه بالملفات</button></div></div>`;
      $("#fsNames").querySelectorAll("[data-pk]").forEach((c) => { c.onchange = () => { if (!c.checked) picked.delete(+c.dataset.pk); drawNames(); }; });
      facPicker(F, $("#fsAdd"), $("#fsAddS"), (p) => { picked.set(p.id, p); drawNames(); });
      $("#fsSave").onclick = saveScan;
    };
    if (f) {
      $("#fsRead").onclick = async () => {
        const file = f.file.files[0]; if (!file) return alertBox("اختار ملف القرار الأول."); const msg = (t) => { $("#fsMsg").textContent = t; }; msg("جاري القراءة…");
        try {
          ocr = await readFileText(file, msg);
          const n = toEn(ocr).match(/رقم\s*\(?\s*(\d{1,6})\s*\)?/); if (n && !f.no.value) f.no.value = n[1];
          const d = toEn(ocr).match(/(\d{1,2})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(20\d\d)/); if (d && !f.date.value) f.date.value = `${d[3]}-${d[2].padStart(2, "0")}-${d[1].padStart(2, "0")}`;
          const T = " " + norm(toEn(ocr)).replace(/[^ء-ي0-9 ]/g, " ").replace(/\s+/g, " ") + " "; const ids = new Set(toEn(ocr).match(/[23]\d{13}/g) || []);
          F.people.forEach((p) => { const w = norm(p.name).split(" "); if (ids.has(p.nid) || (w.length >= 3 && T.includes(" " + w.slice(0, 3).join(" ") + " "))) picked.set(p.id, p); });
          msg(`تمت القراءة: لقيت ${picked.size} اسم. راجعهم وضيف أي حد ناقص.`);
        } catch (err) { msg("تعذّرت القراءة الآلية، ضيف الأسماء بنفسك. (" + (err.message || err) + ")"); }
        drawNames();
      };
    }
    async function saveScan() {
      const file = f.file.files[0]; if (!file) return alertBox("اختار ملف القرار.");
      const ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z0-9]/g, ""), path = `${(f.date.value || today()).slice(0, 4)}/${Date.now()}.${ext}`;
      const up = await sb.storage.from("fac_decisions").upload(path, file, { contentType: file.type });
      if (up.error) return alertBox("تعذّر رفع الملف: " + facNeedSql(up.error.message));
      const { error } = await sb.from("fac_scans").insert({ category: f.cat.value, title: f.title.value.trim() || null, decision_no: f.no.value.trim() || null, decision_date: f.date.value || null, file_path: path, file_size: file.size, ocr_text: (ocr || "").slice(0, 60000) || null, person_ids: [...picked.keys()] });
      if (error) return alertBox("تعذّر الحفظ: " + facNeedSql(error.message));
      alertBox(`تم حفظ القرار وربطه بـ ${picked.size} عضو ✓`); route();
    }
    let q = sb.from("fac_scans").select("*").eq("archived", false).order("created_at", { ascending: false }).limit(200);
    if (params.get("c")) q = q.eq("category", params.get("c"));
    const s = (params.get("q") || "").replace(/[%,()]/g, ""); if (s) q = q.or(`title.ilike.%${s}%,decision_no.ilike.%${s}%,ocr_text.ilike.%${s}%`);
    const { data, error } = await q; const lb = $("#fsList"); if (!lb) return;
    if (error) { lb.innerHTML = `<div class="msg err">${esc(facNeedSql(error.message))}</div>`; return; }
    lb.innerHTML = data.length ? `<div class="table-wrap"><table><thead><tr><th>الفئة</th><th>رقم القرار</th><th>التاريخ</th><th>الموضوع</th><th>الأعضاء</th><th></th></tr></thead><tbody>
      ${data.map((d) => { const ns = (d.person_ids || []).map((i) => F.byId.get(i)).filter(Boolean); return `<tr><td>${esc(d.category)}</td><td>${esc(d.decision_no || "")}</td><td>${dm(d.decision_date)}</td><td>${esc(d.title || "")}</td>
        <td>${ns.slice(0, 3).map((p) => `<a href="#/fac?t=dir&p=${p.id}">${esc(facFullName(p))}</a>`).join("، ")}${ns.length > 3 ? ` +${ns.length - 3}` : ""}</td>
        <td style="white-space:nowrap"><button class="btn light" data-f="${esc(d.file_path)}">فتح</button>${wr ? ` <button class="btn light" data-a="${d.id}">حذف (أرشفة)</button>` : ""}</td></tr>`; }).join("")}</tbody></table></div>` : `<div class="empty">لا توجد قرارات.</div>`;
    lb.querySelectorAll("[data-f]").forEach((b) => { b.onclick = async () => { const { data: u } = await sb.storage.from("fac_decisions").createSignedUrl(b.dataset.f, 900); if (u) window.open(u.signedUrl, "_blank"); }; });
    lb.querySelectorAll("[data-a]").forEach((b) => { b.onclick = async () => { if (!confirm("أرشفة القرار ده؟")) return; await sb.from("fac_scans").update({ archived: true }).eq("id", +b.dataset.a); route(); }; });
  }

  // ---------------- قرارات العضو في ملفه (جزاءات / ترقيات / إنهاء خدمة) — حسب صلاحية كل شاشة
  async function facPersonDecisions(box, id) {
    const cards = await Promise.all(["pen", "promo", "term"].filter((k) => facTabOk(k)).map(async (k) => {
      const c = FX[k], { data, error } = await sb.from(c.table).select("*").eq("person_id", id).eq("archived", false).order(c.order, { ascending: false });
      if (error) return "";
      return `<div class="card"><div class="emp-head"><h3 style="margin:0">${c.title}</h3>${facWR(k) ? `<a class="btn light no-print" href="#/fac?t=${k}&add=${id}">+ تسجيل ${c.single}</a>` : ""}</div>
        ${(data || []).length ? `<div class="table-wrap"><table><thead><tr>${c.cols.map((x) => `<th>${x[1]}</th>`).join("")}</tr></thead><tbody>${data.map((r) => `<tr>${c.cols.map(([f, , kind]) => `<td>${fxCell(r[f], kind)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<p class="hint">لا يوجد.</p>`}</div>`;
    }));
    if (!document.body.contains(box)) return;
    const h = cards.join(""); if (h) box.insertAdjacentHTML("beforeend", h);
  }

  // ================================================================ مولّد QR داخلي (بايت، تصحيح M، إصدارات 1–10) — بدون أي مكتبة خارجية
  const QR = (() => {
    const EXP = new Array(512), LOG = new Array(256); { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; }
    const mul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);
    const rsGen = (n) => { let g = [1]; for (let i = 0; i < n; i++) { const ng = new Array(g.length + 1).fill(0); g.forEach((c, j) => { ng[j] ^= c; ng[j + 1] ^= mul(c, EXP[i]); }); g = ng; } return g; };
    const rsEnc = (data, n) => { const g = rsGen(n), r = new Array(n).fill(0); data.forEach((d) => { const f = d ^ r[0]; r.shift(); r.push(0); if (f) g.slice(1).forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; };
    // [إجمالي الكلمات، كلمات التصحيح للبلوك، [[عدد، كلمات بيانات]...]]
    const VER = { 1: [26, 10, [[1, 16]]], 2: [44, 16, [[1, 28]]], 3: [70, 26, [[1, 44]]], 4: [100, 18, [[2, 32]]], 5: [134, 24, [[2, 43]]], 6: [172, 16, [[4, 27]]], 7: [196, 18, [[4, 31]]],
      8: [242, 22, [[2, 38], [2, 39]]], 9: [292, 22, [[3, 36], [2, 37]]], 10: [346, 26, [[4, 43], [1, 44]]] };
    const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };
    const bch = (v, poly, bits) => { let d = v << bits; const hb = (x) => 31 - Math.clz32(x); while (hb(d) >= hb(poly)) d ^= poly << (hb(d) - hb(poly)); return (v << bits) | d; };
    function make(text) {
      const bytes = [...new TextEncoder().encode(text)];
      let ver = 0; for (let v = 1; v <= 10; v++) { const dc = VER[v][2].reduce((s, [n, k]) => s + n * k, 0); if (bytes.length + 2 + (v > 9 ? 1 : 0) <= dc) { ver = v; break; } }
      if (!ver) throw new Error("النص أطول من سعة الـQR");
      const [total, ecn, grp] = VER[ver], dataCw = grp.reduce((s, [n, k]) => s + n * k, 0), bits = [];
      const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
      put(4, 4); put(bytes.length, ver > 9 ? 16 : 8); bytes.forEach((b) => put(b, 8));
      put(0, Math.min(4, dataCw * 8 - bits.length)); while (bits.length % 8) bits.push(0);
      const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
      for (let p = 0; cw.length < dataCw; p++) cw.push(p % 2 ? 17 : 236);
      const blocks = []; let o = 0; grp.forEach(([n, k]) => { for (let i = 0; i < n; i++) { blocks.push(cw.slice(o, o + k)); o += k; } });
      const ecs = blocks.map((b) => rsEnc(b, ecn)), fin = [], mx = Math.max(...blocks.map((b) => b.length));
      for (let i = 0; i < mx; i++) blocks.forEach((b) => { if (i < b.length) fin.push(b[i]); }); for (let i = 0; i < ecn; i++) ecs.forEach((e) => fin.push(e[i]));
      const fb = []; fin.forEach((c) => { for (let i = 7; i >= 0; i--) fb.push((c >> i) & 1); }); if (ver >= 2 && ver <= 6) for (let i = 0; i < 7; i++) fb.push(0);
      const N = 17 + 4 * ver, M = Array.from({ length: N }, () => new Array(N).fill(null)), F = Array.from({ length: N }, () => new Array(N).fill(false));
      const set = (r, c, v) => { M[r][c] = v ? 1 : 0; F[r][c] = true; };
      const finder = (r0, c0) => { for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) { const rr = r0 + r, cc = c0 + c; if (rr < 0 || cc < 0 || rr >= N || cc >= N) continue;
        set(rr, cc, (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6)) || (r >= 2 && r <= 4 && c >= 2 && c <= 4)); } };
      finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
      const ap = ALIGN[ver]; ap.forEach((r) => ap.forEach((c) => { if (F[r][c]) return; for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1); }));
      for (let i = 8; i < N - 8; i++) { if (!F[6][i]) set(6, i, i % 2 === 0); if (!F[i][6]) set(i, 6, i % 2 === 0); }
      set(N - 8, 8, 1);
      const fmtPos = []; for (let i = 0; i <= 5; i++) fmtPos.push([[i, 8], [8, N - 1 - i]]); fmtPos.push([[7, 8], [8, N - 7]], [[8, 8], [8, N - 8]], [[8, 7], [N - 7, 8]]); for (let i = 9; i <= 14; i++) fmtPos.push([[8, 14 - i], [N - 15 + i, 8]]);
      fmtPos.forEach(([[a, b], [c, d]]) => { F[a][b] = true; F[c][d] = true; });   // نحجزهم، وهنكتبهم بعد القناع
      if (ver >= 7) { const vi = bch(ver, 0x1f25, 12); for (let i = 0; i < 18; i++) { const bt = (vi >> i) & 1, a = Math.floor(i / 3), b = i % 3 + N - 11; set(a, b, bt); set(b, a, bt); } }
      const place = (mask) => {
        const G = M.map((r) => r.slice()); let k = 0, up = true;
        for (let c = N - 1; c > 0; c -= 2) { if (c === 6) c = 5; for (let i = 0; i < N; i++) { const r = up ? N - 1 - i : i; for (let d = 0; d < 2; d++) { const cc = c - d; if (F[r][cc]) continue;
          let v = k < fb.length ? fb[k] : 0; k++; const m = [(r + cc) % 2 === 0, r % 2 === 0, cc % 3 === 0, (r + cc) % 3 === 0, (Math.floor(r / 2) + Math.floor(cc / 3)) % 2 === 0, (r * cc) % 2 + (r * cc) % 3 === 0, ((r * cc) % 2 + (r * cc) % 3) % 2 === 0, ((r + cc) % 2 + (r * cc) % 3) % 2 === 0][mask];
          G[r][cc] = v ^ (m ? 1 : 0); } } up = !up; }
        const f = bch(mask, 0x537, 10) ^ 0x5412;   // تصحيح M = 00
        fmtPos.forEach(([p1, p2], i) => { const bit = (f >> i) & 1; G[p1[0]][p1[1]] = bit; G[p2[0]][p2[1]] = bit; });
        return G;
      };
      const pen = (G) => { let s = 0;
        for (let t = 0; t < 2; t++) for (let i = 0; i < N; i++) { let run = 1; for (let j = 1; j < N; j++) { const a = t ? G[j][i] : G[i][j], b = t ? G[j - 1][i] : G[i][j - 1]; if (a === b) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; } }
        for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) if (G[r][c] === G[r][c + 1] && G[r][c] === G[r + 1][c] && G[r][c] === G[r + 1][c + 1]) s += 3;
        const pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pr = pat.slice().reverse();
        for (let t = 0; t < 2; t++) for (let i = 0; i < N; i++) for (let j = 0; j <= N - 11; j++) { const seg = []; for (let k = 0; k < 11; k++) seg.push(t ? G[j + k][i] : G[i][j + k]); if (seg.every((v, k) => v === pat[k]) || seg.every((v, k) => v === pr[k])) s += 40; }
        let dark = 0; G.forEach((r) => r.forEach((v) => { dark += v; })); s += Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N)) * 10; return s; };
      let best = null, bs = 1e9; for (let m = 0; m < 8; m++) { const G = place(m), s = pen(G); if (s < bs) { bs = s; best = G; } }
      return best;
    }
    // صورة PNG (data URL) — الوحدة px بكسل، والهامش الهادئ 4 وحدات
    function png(text, px = 4) { const G = make(text), n = G.length + 8, c = document.createElement("canvas"); c.width = c.height = n * px; const g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#000"; G.forEach((r, y) => r.forEach((v, x) => { if (v) g.fillRect((x + 4) * px, (y + 4) * px, px, px); })); return c.toDataURL("image/png"); }
    return { make, png };
  })();

  // ================================================================ الإصدار 46: سلة المحذوفات + QR التحقق + تأمين الحسابات + تقرير الصلاحيات + ملخص كل مدير + تثبيت التطبيق
  const setCfg = (k, v) => { SETTINGS[k] = v; return sb.from("app_settings").upsert({ key: k, value: v }); };
  const fdt = (s) => (s ? dm(String(s).slice(0, 10)) : "");

  // تنسيقات الموبايل والتثبيت (بتتحط من هنا عشان ما نحتاجش نغيّر style.css)
  (() => { const st = document.createElement("style"); st.textContent = `
    @media (max-width:760px){
      .topbar{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;gap:2px;padding:4px 8px;scrollbar-width:none}
      .topbar::-webkit-scrollbar{display:none}
      .topbar a.nav,.topbar .ver{white-space:nowrap;flex:none}.topbar .spacer{display:none}
      #gsf{display:none!important}
      main#main{padding:10px 8px}.card{padding:12px 10px}
      .table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
      .stats{grid-template-columns:repeat(2,1fr)}
      input,select,textarea{font-size:16px}
      .btn{padding:10px 14px}
    }
    @media (display-mode:standalone){.site-foot{font-size:11px}}`; document.head.appendChild(st); })();

  // ---------------- سلة المحذوفات (كل اللي اتأرشف، مع الاسترجاع حسب صلاحية صاحبه)
  const BIN_SRC = [
    { t: "leaves", label: "إجازات", role: "leaves", emp: true, f: ["leave_type", "start_date", "end_date", "decision_number"] },
    { t: "secondments", label: "ندب", role: "secondments", emp: true, f: ["destination_entity", "start_date", "end_date", "decision_number"] },
    { t: "penalties", label: "جزاءات", role: "penalties", emp: true, f: ["penalty_type", "decision_number", "decision_date"] },
    { t: "promotions", label: "ترقيات", role: "promotions", emp: true, f: ["from_level", "to_level", "effective_date"] },
    { t: "terminations", label: "إنهاء خدمة", role: "terminations", emp: true, f: ["termination_type", "termination_date", "decision_number"] },
    { t: "posts", label: "قيادية وإشرافية", role: "leadership", emp: true, f: ["post_type", "start_date", "end_date"] },
    { t: "employees", label: "عاملون", role: "admin_hr", self: "full_name", f: ["national_id", "work_entity"] },
    { t: "academic_posts", label: "مناصب أكاديمية", role: "academic", self: "name", f: ["post_type", "faculty", "department"] },
    { t: "decisions", label: "قرارات ممسوحة (موارد بشرية)", role: "hr_scans", self: "title", f: ["category", "decision_number", "decision_date"] },
    { t: "fac_people", label: "أعضاء هيئة التدريس", role: "admin_fac", self: "name", f: ["nid", "college", "rank"] },
    { t: "fac_leaves", label: "إجازات/إعارات/ندب (تدريس)", role: "fac_leaves", fac: true, f: ["kind", "leave_type", "start_date", "end_date"] },
    { t: "fac_penalties", label: "جزاءات (تدريس)", role: "fac_penalties", fac: true, f: ["penalty_type", "decision_no", "decision_date"] },
    { t: "fac_terminations", label: "إنهاء خدمة (تدريس)", role: "fac_terminations", fac: true, f: ["termination_type", "termination_date", "decision_no"] },
    { t: "fac_promotions", label: "ترقيات (تدريس)", role: "fac_promotions", fac: true, f: ["from_rank", "to_rank", "effective_date"] },
    { t: "fac_scans", label: "قرارات ممسوحة (تدريس)", role: "fac_scans", self: "title", f: ["category", "decision_no", "decision_date"] },
  ];
  const binSources = () => BIN_SRC.filter((s) => has(s.role));
  async function pageBin(params) {
    const src = binSources(); if (!src.length) { location.hash = "#/home"; return; }
    document.title = "سلة المحذوفات — نظام عمليات الموارد البشرية";
    const cur = src.find((s) => s.t === params.get("s")) || src[0], q = params.get("q") || "";
    const main = shell("#/bin", `<div class="card"><h2>🗑 سلة المحذوفات</h2><p class="hint">أي سجل اتحذف (اتأرشف) من شاشاتك بيظهر هنا، وتقدر ترجّعه بضغطة. الموضوعات اللي بتتحذف من الصادر والوارد بتتمسح نهائيًا ومش بتظهر هنا.</p>
      <div class="tabs no-print">${src.map((s) => `<a class="tab ${s.t === cur.t ? "on" : ""}" href="#/bin?s=${s.t}">${s.label}</a>`).join("")}</div>
      <form id="bnf" class="filters" style="grid-template-columns:2fr auto"><label>بحث بالاسم أو الرقم القومي<input name="q" value="${esc(q)}"></label><button class="btn" style="align-self:end">بحث</button></form>
      <div id="bnL"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#bnf").onsubmit = (e) => { e.preventDefault(); location.hash = `#/bin?s=${cur.t}&q=` + encodeURIComponent(e.target.q.value.trim()); };
    const emb = cur.emp ? ", employees(full_name,national_id)" : cur.fac ? ", fac_people(name,nid)" : "";
    let r = await sb.from(cur.t).select("*" + emb).eq("archived", true).order("updated_at", { ascending: false }).limit(300);
    if (r.error) r = await sb.from(cur.t).select("*").eq("archived", true).limit(300);
    if (!document.body.contains(main)) return;
    if (r.error) { $("#bnL").innerHTML = `<div class="msg err">${esc(r.error.message)}</div>`; return; }
    const nameOf = (x) => cur.self ? x[cur.self] || "" : cur.emp ? (x.employees ? x.employees.full_name : "") : (x.fac_people ? x.fac_people.name : "");
    const nidOf = (x) => cur.t === "employees" ? x.national_id : cur.t === "fac_people" ? x.nid : cur.emp ? (x.employees || {}).national_id : cur.fac ? (x.fac_people || {}).nid : "";
    const qn = norm(q); let L = (r.data || []).filter((x) => !qn || norm(nameOf(x) + " " + (nidOf(x) || "")).includes(qn));
    const desc = (x) => cur.f.map((k) => (/date/.test(k) ? fdt(x[k]) : x[k])).filter(Boolean).join(" — ");
    $("#bnL").innerHTML = L.length ? `<div class="table-wrap"><table><thead><tr><th>الاسم / البند</th><th>التفاصيل</th><th>وقت الحذف</th><th class="no-print"></th></tr></thead><tbody>
      ${L.map((x) => `<tr><td><b>${esc(nameOf(x) || "#" + x.id)}</b><div class="hint">${esc(nidOf(x) || "")}</div></td><td>${esc(desc(x))}</td><td class="num">${fdt(x.updated_at || x.created_at)}</td>
        <td class="no-print"><button class="btn light" data-rs="${x.id}">↩ استرجاع</button></td></tr>`).join("")}</tbody></table></div>${(r.data || []).length >= 300 ? `<p class="hint">معروض أحدث 300 بس.</p>` : ""}` : `<div class="empty">السلة فاضية. ✓</div>`;
    $("#bnL").querySelectorAll("[data-rs]").forEach((b) => { b.onclick = async () => {
      if (!confirm("استرجاع السجل ده؟")) return; b.disabled = true;
      const u = await sb.from(cur.t).update({ archived: false }).eq("id", +b.dataset.rs);
      if (u.error) { b.disabled = false; alertBox("تعذّر الاسترجاع: " + u.error.message); return; }
      FAC = null; route(); }; });
  }

  // ---------------- QR التحقق من المستندات
  const verifyBase = () => location.origin + location.pathname.replace(/index\.html$/, "");
  async function qrStamp(kind, ref, title, subject) {
    try { const { data, error } = await sb.rpc("doc_stamp", { p_kind: kind, p_ref: ref || null, p_title: title || null, p_subject: subject || null }); return error || !data ? null : data; } catch (e) { return null; }
  }
  const qrBlock = (code) => `<div class="qrb" style="display:flex;gap:10px;align-items:center;margin-top:10px;font:9pt Tahoma,Arial;line-height:1.5;direction:rtl;text-align:right;page-break-inside:avoid">
    <img src="${QR.png(`${verifyBase()}#/verify/${code}`, 5)}" style="width:26mm;height:26mm;flex:none;image-rendering:pixelated"><div>للتحقق من صحة هذا المستند امسح الرمز، أو افتح: <bdi dir="ltr">${verifyBase()}#/verify/${code}</bdi><br>رمز التحقق: <b dir="ltr">${code}</b></div></div>`;
  // بيتحط في آخر كل صفحة رسمية بعد ما المستند يتفتح (لو التسجيل فشل المستند بيتطبع عادي من غير رمز)
  async function addQr(w, q) {
    const code = await qrStamp(q.kind, q.ref, q.title, q.subject); if (!code || !w || w.closed) return;
    const html = qrBlock(code);
    w.document.querySelectorAll("#doc .pg, #doc .afp, #doc .stm, #doc .shp").forEach((p) => (p.querySelector(":scope > .fi") || p).insertAdjacentHTML("beforeend", html));
  }
  async function cardCodes(table, ids) {
    const out = {}; try { for (let i = 0; i < ids.length; i += 200) { const { data } = await sb.rpc("card_stamp", { p_table: table, p_ids: ids.slice(i, i + 200) }); (data || []).forEach((x) => { out[x.pid] = x.code; }); } } catch (e) { /* من غير رمز */ }
    return out;
  }
  const cardQrImg = (code) => code ? `<img class="idq" src="${QR.png(`${verifyBase()}#/verify/${code}`, 6)}" style="position:absolute;right:3.5mm;top:3.5mm;width:19mm;height:19mm;image-rendering:pixelated;border-radius:1mm">` : "";
  let QRNEXT = null;

  // صفحة التحقق العامة (من غير تسجيل دخول)
  async function pageVerify() {
    const code = decodeURIComponent((location.hash.split("/verify/")[1] || "").split("?")[0]).trim();
    document.title = "التحقق من مستند — جامعة العاصمة"; state.verifyShown = true;
    app.innerHTML = `<div class="banner"><img src="banner.jpg" alt="جامعة العاصمة"></div><main id="main" style="max-width:640px;margin:18px auto"><div class="card" id="vbox"><h2>التحقق من صحة مستند</h2><div class="empty">جاري التحقق…</div></div></main>${FOOTER()}`;
    const { data, error } = await sb.rpc("verify_doc", { p_code: code });
    const box = $("#vbox"); if (!box) return;
    const link = `<p class="hint" style="margin-top:14px"><a href="${verifyBase()}">فتح نظام عمليات الموارد البشرية</a></p>`;
    if (error) { box.innerHTML = `<h2>التحقق من صحة مستند</h2><div class="msg err">تعذّر التحقق الآن. حاول مرة تانية بعد قليل.</div>${link}`; return; }
    if (!data || !data.found) { box.innerHTML = `<h2>التحقق من صحة مستند</h2><div class="msg err" style="font-size:18px">✗ هذا الرمز غير مسجّل لدينا. المستند غير موثّق أو الرمز غير صحيح.</div><p class="hint">رمز التحقق: <bdi>${esc(code)}</bdi></p>${link}`; return; }
    const ok = data.valid;
    box.innerHTML = `<h2>التحقق من صحة مستند</h2><div class="msg ${ok ? "ok" : "err"}" style="font-size:18px">${ok ? (data.dynamic ? "✓ البطاقة سارية" : "✓ مستند صحيح وصادر من الإدارة العامة لعمليات الموارد البشرية") : "✗ " + (data.dynamic ? "البطاقة غير سارية" : "هذا المستند ملغى")}${!ok && data.revoked_reason ? `<br><small>${esc(data.revoked_reason)}</small>` : ""}</div>
      <table class="st kv" style="width:100%;margin-top:10px"><tr><th>نوع المستند</th><td>${esc(data.kind || "")}</td></tr>${data.title ? `<tr><th>العنوان</th><td>${esc(data.title)}</td></tr>` : ""}${data.ref ? `<tr><th>الرقم</th><td>${esc(data.ref)}</td></tr>` : ""}
      ${data.subject ? `<tr><th>صاحب الشأن</th><td>${esc(data.subject)}</td></tr>` : ""}${data.entity ? `<tr><th>جهة العمل</th><td>${esc(data.entity)}</td></tr>` : ""}<tr><th>تاريخ الإصدار</th><td>${fdt(data.issued_at)}</td></tr></table>
      <p class="hint">لحماية الخصوصية بيظهر الاسم مختصرًا. اطابق الرقم والنوع مع المستند الورقي.</p>${link}`;
  }

  // المستندات الموثّقة (مدير النظام): بحث وإلغاء
  async function pageAdminStamps(params) {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    document.title = "المستندات الموثّقة — إدارة النظام";
    const q = params.get("q") || "", main = shell("#/admin", `${adminTabs("stamps")}<div class="card"><h2>المستندات الموثّقة بـQR</h2><p class="hint">كل قرار أو مذكرة أو إفادة أو كارنيه بيتطبع بيتسجل هنا. لو مستند صدر بالخطأ تقدر تلغيه، وصفحة التحقق هتقول «ملغى».</p>
      <form id="sqf" class="filters" style="grid-template-columns:2fr auto"><label>بحث (الكود أو الرقم أو العنوان أو الاسم)<input name="q" value="${esc(q)}"></label><button class="btn" style="align-self:end">بحث</button></form><div id="sqL"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#sqf").onsubmit = (e) => { e.preventDefault(); location.hash = "#/admin/stamps?q=" + encodeURIComponent(e.target.q.value.trim()); };
    let qb = sb.from("doc_verifications").select("*").order("issued_at", { ascending: false }).limit(200);
    const s = q.replace(/[%,()]/g, ""); if (s) qb = qb.or(`code.ilike.%${s}%,ref.ilike.%${s}%,title.ilike.%${s}%,subject.ilike.%${s}%`);
    const { data, error } = await qb; if (!document.body.contains(main)) return;
    if (error) { $("#sqL").innerHTML = `<div class="msg err">${/relation|schema cache/i.test(error.message) ? "محتاج تشغيل ملف 107_security_qr.sql." : esc(error.message)}</div>`; return; }
    const L = (data || []).filter((x) => !s || [x.code, x.ref, x.title, x.subject].some((v) => String(v || "").toLowerCase().includes(s.toLowerCase())));
    $("#sqL").innerHTML = L.length ? `<div class="table-wrap"><table><thead><tr><th>الكود</th><th>النوع</th><th>الرقم</th><th>العنوان</th><th>صاحب الشأن</th><th>أصدره</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead><tbody>
      ${L.map((x) => `<tr><td class="num"><bdi>${esc(x.code)}</bdi></td><td>${esc(x.kind)}</td><td>${esc(x.ref || "")}</td><td>${esc(x.title || "")}</td><td>${esc(x.subject || "")}</td><td>${esc(x.issued_by_name || "")}</td><td class="num">${fdt(x.issued_at)}</td>
        <td><span class="badge ${x.revoked ? "bad" : "ok"}">${x.revoked ? "ملغى" : "ساري"}</span></td><td><button class="btn light" data-rv="${esc(x.code)}" data-un="${x.revoked ? 1 : 0}">${x.revoked ? "إعادة التفعيل" : "إلغاء"}</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">لا توجد مستندات.</div>`;
    $("#sqL").querySelectorAll("[data-rv]").forEach((b) => { b.onclick = async () => {
      const undo = b.dataset.un === "1", why = undo ? "" : (prompt("سبب الإلغاء (يظهر في صفحة التحقق):") || ""); if (!undo && !why) return;
      const r = await sb.rpc("doc_revoke", { p_code: b.dataset.rv, p_reason: why, p_undo: undo }); if (r.error) return alertBox(r.error.message); route(); }; });
  }

  // ---------------- تأمين الحسابات: تغيير كلمة المرور الإجباري + التحقق بخطوتين (TOTP)
  const MFA_DEF_ROLES = ["admin", "admin_hr", "admin_fac", "admin_docs"];
  const mfaRoles = () => String(SETTINGS["mfa.roles"] || MFA_DEF_ROLES.join(",")).split(",").map((x) => x.trim()).filter(Boolean);
  const mfaNeeded = () => SETTINGS["mfa.enforce"] === "on" && !!state.profile && (mfaRoles().includes("*") || state.profile.roles.some((r) => mfaRoles().includes(r)));
  // بترجّع null لو خدمة التحقق مش متاحة (عشان ما نقفلش الدخول على حد بسبب عطل)
  async function mfaFactors() { try { const { data, error } = await sb.auth.mfa.listFactors(); if (error || !data) return null; return (data.totp || []).filter((f) => f.status === "verified"); } catch (e) { return null; } }
  // بعد الدخول بكلمة المرور: لو معاه تحقق مفعّل لازم يدخل الرمز
  async function mfaGate() {
    try {
      const { data: a, error } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
      if (error || !a) return true;
      if (a.nextLevel === "aal2" && a.currentLevel !== "aal2") return await new Promise((resolve) => mfaChallengeUi(resolve));
    } catch (e) { /* لو الخدمة مش متاحة ما نقفلش الدخول */ }
    return true;
  }
  function mfaChallengeUi(done) {
    app.innerHTML = `<div class="login-wrap"><div class="login-card"><div class="top"><img src="logo.png" alt=""><h1>التحقق بخطوتين</h1><p>افتح تطبيق المصادقة على موبايلك واكتب الرمز (6 أرقام)</p></div>
      <form id="mf"><div id="mfm"></div><label>رمز التحقق<input id="mfc" class="ltr" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required></label>
      <button class="btn block" id="mfb">تأكيد</button><p class="hint" style="margin-top:12px"><a href="#" id="mfx">خروج</a> — لو فقدت الموبايل كلّم مدير النظام يعيد ضبط التحقق.</p></form></div>${FOOTER()}</div>`;
    $("#mfc").focus(); $("#mfx").onclick = async (e) => { e.preventDefault(); await sb.auth.signOut().catch(() => {}); done(false); renderLogin(); };
    $("#mf").onsubmit = async (e) => {
      e.preventDefault(); const b = $("#mfb"); b.disabled = true;
      try {
        const { data: f } = await sb.auth.mfa.listFactors(), fac = ((f && f.totp) || []).find((x) => x.status === "verified") || (f && f.totp && f.totp[0]);
        const { data: ch, error: e1 } = await sb.auth.mfa.challenge({ factorId: fac.id }); if (e1) throw e1;
        const { error: e2 } = await sb.auth.mfa.verify({ factorId: fac.id, challengeId: ch.id, code: toEn($("#mfc").value).trim() }); if (e2) throw e2;
        done(true);
      } catch (er) { b.disabled = false; $("#mfm").innerHTML = `<div class="msg err">الرمز غير صحيح أو انتهت صلاحيته. جرّب الرمز الحالي من التطبيق.</div>`; }
    };
  }
  async function pageSecurity() {
    document.title = "الأمان — نظام عمليات الموارد البشرية";
    const main = shell("#/security", `<div class="card" style="max-width:640px"><h2>التحقق بخطوتين</h2><div id="scM"></div><div id="scB"><div class="empty">جاري التحميل…</div></div></div>`);
    const draw = async () => {
      const fs0 = await mfaFactors(), box = $("#scB"); if (!box) return;
      if (fs0 === null) { box.innerHTML = `<div class="msg err">خدمة التحقق بخطوتين غير متاحة حاليًا. اتأكد إنها مفعّلة في إعدادات Supabase (Authentication ← Multi-Factor).</div>`; return; }
      const fs = fs0;
      state.mfaEnrolled = fs.length > 0;
      const need = mfaNeeded() && !fs.length;
      $("#scM").innerHTML = need ? `<div class="msg err">لازم تفعّل التحقق بخطوتين عشان تكمل استخدام النظام (إلزامي لدورك).</div>` : "";
      box.innerHTML = fs.length ? `<div class="msg ok">التحقق بخطوتين مفعّل على حسابك ✓</div><p class="hint">كل مرة تدخل بتكتب الرمز من تطبيق المصادقة. لو غيّرت الموبايل: فعّل من جديد بعد ما تلغي القديم.</p>
          <button class="btn light" id="scOff">إلغاء التحقق بخطوتين</button>`
        : `<p>التحقق بخطوتين بيحمي حسابك حتى لو حد عرف كلمة المرور. محتاج تطبيق مصادقة على موبايلك (Google Authenticator أو Microsoft Authenticator).</p><button class="btn gold" id="scOn">تفعيل التحقق بخطوتين</button><div id="scE"></div>`;
      const off = $("#scOff"); if (off) off.onclick = async () => { if (!confirm("إلغاء التحقق بخطوتين؟")) return; const e0 = await sb.auth.mfa.unenroll({ factorId: fs[0].id }); if (e0.error) { $("#scM").innerHTML = `<div class="msg err">${esc(e0.error.message)}</div>`; return; } draw(); };
      const on = $("#scOn"); if (on) on.onclick = async () => {
        on.disabled = true;
        const { data, error } = await sb.auth.mfa.enroll({ factorType: "totp", friendlyName: "موبايل " + new Date().toISOString().slice(0, 10) });
        if (error) { on.disabled = false; $("#scM").innerHTML = `<div class="msg err">تعذّر التفعيل: ${esc(error.message)}. اتأكد إن «Multi-Factor» مفعّل في إعدادات Supabase (Authentication).</div>`; return; }
        $("#scE").innerHTML = `<ol><li>افتح تطبيق المصادقة واختار «إضافة حساب» ثم امسح الرمز:<div style="margin:8px 0"><img src="${esc(data.totp.qr_code)}" alt="QR" style="width:200px;height:200px;background:#fff"></div>
          أو اكتب المفتاح يدويًا: <bdi dir="ltr"><b>${esc(data.totp.secret)}</b></bdi></li><li>اكتب الرمز اللي ظهر في التطبيق:
          <form id="scV" class="filters" style="grid-template-columns:1fr auto"><label><input id="scC" class="ltr" inputmode="numeric" maxlength="6" required></label><button class="btn">تأكيد</button></form></li></ol>`;
        $("#scV").onsubmit = async (e) => { e.preventDefault();
          const r = await sb.auth.mfa.challengeAndVerify({ factorId: data.id, code: toEn($("#scC").value).trim() });
          if (r.error) { $("#scM").innerHTML = `<div class="msg err">الرمز غير صحيح. جرّب تاني.</div>`; return; }
          $("#scM").innerHTML = `<div class="msg ok">تم تفعيل التحقق بخطوتين ✓</div>`; state.mfaEnrolled = true; draw(); };
      };
    };
    draw();
  }
  async function pageAdminSecurity() {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    document.title = "الأمان — إدارة النظام";
    const main = shell("#/admin", `${adminTabs("security")}<div class="card"><h2>التحقق بخطوتين</h2>
      <p class="hint">الإلزام بيتفعّل بعد ما تفعّل التحقق على حسابك أنت الأول وتجرّبه، عشان ما يتقفلش عليك الدخول. دالة التحقق نفسها بتشتغل من إعدادات Supabase (Authentication ← Multi-Factor ← TOTP). الإلزام هنا بيتحكم في واجهة النظام.</p>
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="msOn" style="width:auto" ${SETTINGS["mfa.enforce"] === "on" ? "checked" : ""}> <b>إلزام التحقق بخطوتين للأدوار المختارة</b></label>
      <div style="margin:8px 0">${[["admin", "مدير النظام"], ["admin_hr", "مدير نظام الموارد البشرية"], ["admin_fac", "مدير نظام هيئة التدريس"], ["admin_docs", "مدير نظام وثائق الخدمة"], ["*", "كل المستخدمين"]].map(([k, l]) =>
        `<label style="display:inline-flex;gap:4px;margin:0 0 0 14px;font-weight:400"><input type="checkbox" name="msr" value="${k}" style="width:auto" ${mfaRoles().includes(k) ? "checked" : ""}>${l}</label>`).join("")}</div>
      <button class="btn" id="msSave">حفظ</button> <span id="msMsg"></span></div>
      <div class="card"><h2>كلمات المرور</h2><p class="hint">«فرض التغيير» يخلي المستخدم ما يقدرش يكمل قبل ما يغيّر كلمة المرور. الحسابات الجديدة وإعادة التعيين بيتفرض عليها التغيير تلقائيًا.</p>
      <button class="btn light" id="fpAll">فرض تغيير كلمة المرور على كل المستخدمين (ما عدا حسابي)</button> <span id="fpMsg"></span></div>
      <div class="card"><h2>حالة المستخدمين</h2><div id="msL"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#msSave").onclick = async () => { const rs = [...main.querySelectorAll('input[name="msr"]:checked')].map((x) => x.value), on = $("#msOn").checked;
      if (on && !state.mfaEnrolled && !((await mfaFactors()) || []).length) return alertBox("فعّل التحقق بخطوتين على حسابك الأول من «التحقق بخطوتين» في أعلى الصفحة، وبعدين فعّل الإلزام.");
      await setCfg("mfa.roles", rs.join(",")); await setCfg("mfa.enforce", on ? "on" : "off"); $("#msMsg").innerHTML = `<span class="badge ok">تم الحفظ</span>`; };
    $("#fpAll").onclick = async () => { if (!confirm("فرض تغيير كلمة المرور على كل المستخدمين؟")) return; const r = await sb.rpc("admin_force_pw", { p_nid: null }); $("#fpMsg").innerHTML = r.error ? `<span class="msg err">${esc(r.error.message)}</span>` : `<span class="badge ok">اتفرض على ${r.data} مستخدم</span>`; };
    const [u, m] = await Promise.all([sb.from("profiles").select("id,national_id,display_name,roles,active,must_change_pw").order("display_name"), sb.rpc("mfa_status")]);
    if (!document.body.contains(main)) return;
    if (u.error) { $("#msL").innerHTML = `<div class="msg err">${/column|schema cache/i.test(u.error.message) ? "محتاج تشغيل ملف 107_security_qr.sql." : esc(u.error.message)}</div>`; return; }
    const enr = new Map(((m && m.data) || []).map((x) => [x.user_id, x.enrolled]));
    $("#msL").innerHTML = `<div class="table-wrap"><table><thead><tr><th>الاسم</th><th>الأدوار</th><th>التحقق بخطوتين</th><th>كلمة المرور</th><th></th></tr></thead><tbody>
      ${(u.data || []).map((x) => `<tr><td>${esc(x.display_name)}<div class="hint">${esc(x.national_id)}</div></td><td>${roleBadges(x.roles)}</td><td>${enr.get(x.id) ? '<span class="badge ok">مفعّل</span>' : '<span class="badge">غير مفعّل</span>'}</td>
        <td>${x.must_change_pw ? '<span class="badge bad">لازم يغيّرها</span>' : '<span class="badge ok">تمام</span>'}</td>
        <td class="no-print" style="white-space:nowrap">${enr.get(x.id) ? `<button class="btn light sm" data-rm="${esc(x.national_id)}">إعادة ضبط التحقق</button> ` : ""}<button class="btn light sm" data-fp="${esc(x.national_id)}">فرض تغيير كلمة المرور</button></td></tr>`).join("")}</tbody></table></div>`;
    $("#msL").querySelectorAll("[data-rm]").forEach((b) => { b.onclick = async () => { if (!confirm("إعادة ضبط التحقق بخطوتين لهذا المستخدم؟ هيفعّله من جديد عند اللزوم.")) return; const r = await sb.rpc("admin_reset_mfa", { p_nid: b.dataset.rm }); if (r.error) return alertBox(r.error.message); route(); }; });
    $("#msL").querySelectorAll("[data-fp]").forEach((b) => { b.onclick = async () => { const r = await sb.rpc("admin_force_pw", { p_nid: b.dataset.fp }); if (r.error) return alertBox(r.error.message); route(); }; });
  }

  // ---------------- تقرير «مين يقدر يشوف إيه»
  function screensOf(roles) {
    const keep = state.profile; state.profile = Object.assign({}, keep, { roles });
    try {
      const out = MENU.filter((m) => m.href !== "#/home" && m.href !== "#/inbox" && m.href !== "#/msgs" && m.show() && (!entityOnly() || ENTITY_MENU.includes(m.href)) && (!facOnly() || FAC_MENU.includes(m.href)))
        .map((m) => m.label.replace(/^\+ /, "")).filter((l) => !/^(الرئيسية)$/.test(l));
      if (facAny()) FAC_TABS.filter(([t, , href]) => !href && facTabOk(t)).forEach(([, l]) => out.push("تدريس ← " + l));
      return [...new Set(out)];
    } finally { state.profile = keep; }
  }
  async function pageAdminAccess(params) {
    if (!isAdmin()) { location.hash = "#/home"; return; }
    document.title = "من يشوف إيه — إدارة النظام";
    const main = shell("#/admin", `${adminTabs("access")}<div class="card"><h2>تقرير الصلاحيات: مين يقدر يشوف إيه</h2><p class="hint">بيتحسب من أدوار كل حساب بنفس قواعد القوائم في النظام. راجعه كل شهر وأوقف أي حساب مش محتاج.</p><div id="acB"><div class="empty">جاري التحميل…</div></div></div>`);
    const { data, error } = await sb.from("profiles").select("national_id,display_name,roles,active").order("display_name");
    if (!document.body.contains(main)) return;
    if (error) { $("#acB").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    const view = params.get("v") || "user", U = (data || []).map((u) => ({ u, scr: screensOf(u.roles) })), act = U.filter((x) => x.u.active);
    const admins = act.filter((x) => x.u.roles.includes("admin")), noScr = act.filter((x) => !x.scr.length);
    const byScr = new Map(); act.forEach(({ u, scr }) => scr.forEach((s) => (byScr.get(s) || byScr.set(s, []).get(s)).push(u.display_name)));
    const rows = view === "user" ? U.map(({ u, scr }) => [u.display_name, u.national_id, u.roles.filter((r) => !u.roles.some((m) => MGR_BUNDLE[m] && MGR_BUNDLE[m].includes(r))).map((r) => ROLE_LABEL[r] || r).join("، "), u.active ? "نشط" : "موقوف", scr.join("، ")])
      : [...byScr.entries()].sort((a, b) => a[0].localeCompare(b[0], "ar")).map(([s, n]) => [s, n.length, n.join("، ")]);
    const H = view === "user" ? ["الاسم", "الرقم القومي", "الأدوار", "الحالة", "الشاشات المتاحة"] : ["الشاشة", "عدد المستخدمين", "المستخدمون"];
    $("#acB").innerHTML = `<div class="stats"><div class="stat"><b>${fmt(act.length)}</b><span>حسابات نشطة</span></div><div class="stat"><b>${fmt(admins.length)}</b><span>مديرو نظام (صلاحية كاملة)</span></div>
        <div class="stat"><b>${fmt(U.length - act.length)}</b><span>حسابات موقوفة</span></div><div class="stat"><b>${fmt(noScr.length)}</b><span>نشطين بدون شاشات</span></div></div>
      ${noScr.length ? `<div class="msg" style="background:#fff7e6;border:1px solid #f0c36d;color:#7a4b00">⚠ حسابات نشطة مالهاش أي شاشة: ${noScr.map((x) => esc(x.u.display_name)).join("، ")}</div>` : ""}
      <div class="no-print" style="margin:8px 0"><a class="btn ${view === "user" ? "" : "light"}" href="#/admin/access?v=user">حسب المستخدم</a> <a class="btn ${view === "scr" ? "" : "light"}" href="#/admin/access?v=scr">حسب الشاشة</a>
        <button class="btn light" id="acX">Excel</button> <button class="btn light" id="acP">PDF / طباعة</button></div>
      <div class="table-wrap"><table><thead><tr>${H.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v, i) => `<td ${i === 4 && view === "user" ? 'style="font-size:12.5px"' : ""}>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    $("#acX").onclick = () => downloadCsv("تقرير الصلاحيات", H, rows);
    $("#acP").onclick = () => { const w = openDoc("تقرير الصلاحيات"); fillDoc(w, "تقرير الصلاحيات", [reportPage({ key: "admin", title: "تقرير الصلاحيات: مين يقدر يشوف إيه", sub: `حتى ${dm(today())}`, cols: H, rows })], { landscape: true }); };
  }

  // ---------------- ملخص إدارتك على الصفحة الرئيسية (تنبيهات تخص كل مدير بس)
  async function homeDept(main) {
    const items = [];
    const push = (label, n, href, color) => { if (n > 0) items.push([label, n, href, color]); };
    const t = today(), in30 = iso(addD(D(t), 30)), in90 = iso(addD(D(t), 90));
    if (facAny()) {
      try {
        const F = await facLoad(), act = (id) => F.byId.get(id) && facActive(F.byId.get(id));
        if (facTabOk("leaves")) push("إجازات / إعارات / ندب هيئة التدريس بتخلص خلال 30 يوم", F.leaves.filter((l) => act(l.person_id) && l.end_date && l.end_date >= t && l.end_date <= in30).length, "#/fac?t=leaves", "#b54708");
        if (facTabOk("term")) push("أعضاء هيئة تدريس يبلغوا سن المعاش خلال 90 يوم", F.people.filter((p) => facActive(p) && p.rank_kind === "عادي" && p.pension_date && p.pension_date >= t && p.pension_date <= in90).length, "#/fac?t=term", "#b54708");
        if (facTabOk("req")) { const r = await fetchAll("fac_requests", "*", null).catch(() => []);
          push("طلبات إلكترونية (تدريس) متأخرة عن مدتها", r.filter(frLate).length, "#/fac?t=req&s=late", "#b42318");
          push("طلبات إلكترونية (تدريس) مستنية موافقة", r.filter((x) => x.status === "approval").length, "#/fac?t=req", "#175cd3"); }
        if (facTabOk("dq")) push("أعضاء هيئة تدريس من غير كلية محددة", F.people.filter((p) => facActive(p) && !p.college).length, "#/fac?t=dq", "#475467");
      } catch (e) { /* الجداول ممكن لسه ما اتعملتش */ }
    }
    if (has("service_docs")) { try { const { count } = await sb.from("service_docs_log").select("id", { count: "exact", head: true }).gte("created_at", t); push("مستندات خدمة اتطبعت النهارده", count || 0, "#/docs", "#475467"); } catch (e) { /* */ } }
    if (!document.body.contains(main) || !items.length) return;
    let el = $("#homeDept"); if (!el || !main.contains(el)) { el = document.createElement("div"); main.prepend(el); }
    el.innerHTML = `<div class="card"><h3 style="margin-top:0">ملخص إدارتك</h3><div class="todo-list">${items.map(([l, n, h, c]) => `<a href="${h}" class="todo-it" style="border-inline-start:5px solid ${c}"><b>${n.toLocaleString("ar-EG")}</b><span>${l}</span></a>`).join("")}</div></div>`;
  }

  // ---------------- تثبيت التطبيق على الموبايل (PWA)
  let installEv = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEv = e; const b = document.getElementById("pwaI"); if (b) b.style.display = ""; });
  function pwaButton() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone, standalone = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
    if (standalone) return "";
    return `<a class="nav" href="#" id="pwaI" style="${installEv || ios ? "" : "display:none"}" onclick="event.preventDefault();window.__pwaInstall&&window.__pwaInstall()">📲 تثبيت التطبيق</a>`;
  }
  window.__pwaInstall = async () => {
    if (installEv) { installEv.prompt(); await installEv.userChoice.catch(() => {}); installEv = null; const b = document.getElementById("pwaI"); if (b) b.style.display = "none"; return; }
    alertBox("على iPhone: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».");
  };
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !window.__HARNESS) navigator.serviceWorker.register("sw.js").catch(() => {});

  // ================================================================ الإصدار 47: نشاط المستخدمين + السند القانوني + شرح الاستخدام (فيديو)
  // ---------------- تسجيل دخول الشاشات (للمديرين: «دخل فين»)
  let LOGSCR_OFF = false;
  function screenInfo(path, params) {
    const area = (a) => (a === "hr" && docsScope() && !hrScope() ? "docs" : a);
    if (["#/home", "#", "", "#/password", "#/security", "#/inbox", "#/msgs", "#/verify"].includes(path) || /^#\/(msg|topic|verify)\//.test(path)) return null;
    let m;
    if ((m = path.match(/^#\/employee\/(\d+)(\/edit)?$/))) return { screen: m[2] ? "تعديل ملف موظف" : "ملف موظف", area: area("hr"), table: "employees", id: m[1] };
    if (path === "#/employee/new") return { screen: "إضافة موظف جديد", area: area("hr") };
    if (path === "#/fac") { const t = params.get("t") || "", f = FAC_TABS.find((x) => x[0] === t) || FAC_TABS[0]; return { screen: "هيئة التدريس ← " + f[1], area: "fac", table: t === "dir" && params.get("p") ? "fac_people" : null, id: t === "dir" ? params.get("p") : null }; }
    if (path === "#/facadd") return { screen: "إضافة عضو هيئة تدريس", area: "fac" };
    if (path === "#/docs") { const t = params.get("t") || "afada", d = (D_TABS.find((x) => x[0] === t) || [t, t])[1], f = params.get("f") === "1";
      return { screen: "وثائق الخدمة ← " + d, area: "docs", table: params.get("e") ? (f ? "fac_people" : "employees") : null, id: params.get("e") || null }; }
    if (path.startsWith("#/admin")) { const t = path.split("/")[2]; return { screen: "إدارة النظام" + (t ? " ← " + ({ audit: "سجل التدقيق", logins: "سجل الدخول", titles: "المسميات", access: "مين يشوف إيه", security: "الأمان", stamps: "المستندات الموثّقة" }[t] || t) : " ← الحسابات"), area: "admin" }; }
    const mi = MENU.find((x) => x.href.split("?")[0] === path);
    if (mi) return { screen: mi.label.replace(/^\+ /, ""), area: area("hr") };
    return null;
  }
  function logScreen(path, params) {
    if (LOGSCR_OFF || !state.profile) return;
    const i = screenInfo(path, params); if (!i) return;
    sb.rpc("log_screen", { p_screen: i.screen, p_area: i.area, p_table: i.table || null, p_id: i.id ? String(i.id) : null }).then((r) => { if (r && r.error && /function|schema cache|does not exist/i.test(r.error.message)) LOGSCR_OFF = true; }, () => {});
  }

  // ---------------- نشاط المستخدمين
  const ACT_TBL = { employees: "ملف موظف", leaves: "إجازة", secondments: "ندب", penalties: "جزاء", promotions: "ترقية", terminations: "إنهاء خدمة", incentives: "حافز / علاوة", posts: "وظيفة قيادية أو إشرافية",
    post_terms: "مدة وظيفة", leave_balance_forms: "استمارة رصيد إجازات", salary_entries: "بند أجر", payroll_wages: "أجر", decisions: "قرار ممسوح", requests: "طلب إلكتروني", academic_posts: "منصب أكاديمي",
    topics: "موضوع (صادر/وارد)", fac_people: "عضو هيئة تدريس", fac_leaves: "إجازة / إعارة / ندب (تدريس)", fac_vacancies: "وظيفة شاغرة", fac_leave_balance: "رصيد إجازات (تدريس)", fac_wages: "أجر (تدريس)",
    fac_penalties: "جزاء (تدريس)", fac_terminations: "إنهاء خدمة (تدريس)", fac_promotions: "ترقية (تدريس)", fac_scans: "قرار ممسوح (تدريس)", fac_requests: "طلب إلكتروني (تدريس)",
    service_docs_log: "مستند خدمة (طباعة)", profiles: "حساب مستخدم" };
  const ACT_VERB = { "إضافة": "أضاف", "تعديل": "عدّل", "حذف (أرشفة)": "حذف (أرشفة)", "استرجاع": "استرجع", "حذف نهائي": "حذف نهائيًا" };
  const ACT_AREA = { hr: "الموارد البشرية", fac: "هيئة التدريس", docs: "وثائق الخدمة", admin: "إدارة النظام" };
  const actLink = (r) => (r.tbl === "employees" && /^\d+$/.test(r.record_id || "") ? `#/employee/${r.record_id}` : r.tbl === "fac_people" && /^\d+$/.test(r.record_id || "") ? `#/fac?t=dir&p=${r.record_id}` : "");
  const actTime = (s) => new Date(s).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const actFields = (c) => String(c || "").split(",").filter(Boolean).map((k) => FIELD_AR[k] || k).join("، ");
  // جملة مفهومة لكل حركة. الحركات الجماعية (أكتر من 3 في 10 دقايق) بتتجمّع في سطر واحد.
  function actSentences(rows) {
    const out = []; let cur = null;
    const same = (a, b, lastAt) => a.user_id === b.user_id && a.kind === "change" && b.kind === "change" && a.tbl === b.tbl && a.action === b.action && Math.abs(new Date(b.at) - new Date(lastAt)) < 600000;
    rows.forEach((r) => { if (cur && same(cur.first, r, cur.last)) { cur.items.push(r); cur.last = r.at; } else { cur = { first: r, items: [r], last: r.at }; out.push(cur); } });
    return out.map((g) => {
      const r = g.first, n = g.items.length;
      if (r.kind === "screen") return { r, time: r.at, text: `دخل شاشة «${esc(r.screen)}»${r.subject ? ` — ${esc(r.subject)}` : ""}`, link: actLink(r), n: 1 };
      const what = ACT_TBL[r.tbl] || r.tbl;
      if (n > 3) return { r, time: r.at, n, text: `${ACT_VERB[r.action] || r.action} <b>${n.toLocaleString("ar-EG")}</b> سجل من نوع «${esc(what)}» خلال ${Math.max(1, Math.round((new Date(g.last) - new Date(r.at)) / 60000)).toLocaleString("ar-EG")} دقيقة — منهم: ${g.items.slice(0, 3).map((x) => esc(x.subject || "—")).join("، ")}…`, link: "" };
      return { r, time: r.at, n: 1, link: actLink(r), text: `${ACT_VERB[r.action] || r.action} ${esc(what)}${r.subject ? ` — <b>${esc(r.subject)}</b>` : ""}${r.detail ? ` (${esc(r.detail)})` : ""}${r.action === "تعديل" && r.changed ? ` — الحقول: ${esc(actFields(r.changed))}` : ""}` };
    });
  }
  const actAllowed = () => isAdmin() || hrAdm() || facAdm() || docsAdm();
  async function pageActivity(params) {
    if (!actAllowed()) { location.hash = "#/home"; return; }
    document.title = "نشاط المستخدمين — نظام عمليات الموارد البشرية";
    const t = today(), d1 = params.get("d") || t, d2 = params.get("d2") || d1, uf = params.get("u") || "", kf = params.get("k") || "", af = params.get("a") || "";
    const main = shell("#/activity", `<div class="card"><h2>نشاط المستخدمين: مين عمل إيه</h2>
      <p class="hint">بيظهر لك دخول الشاشات والإضافة والتعديل والحذف بأسماء المستخدمين والموظفين. ${isAdmin() ? "بصفتك مدير النظام بتشوف كل الإدارات." : "بتشوف نشاط إدارتك بس."} السجل بيبدأ من لحظة تشغيل ملف 108.</p>
      <form id="acf" class="filters" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
        <label>من<input type="date" name="d" value="${esc(d1)}"></label><label>إلى<input type="date" name="d2" value="${esc(d2)}"></label>
        <label>النوع<select name="k"><option value="">الكل</option><option value="screen" ${kf === "screen" ? "selected" : ""}>دخول شاشات</option><option value="change" ${kf === "change" ? "selected" : ""}>إضافة / تعديل / حذف</option></select></label>
        ${isAdmin() ? `<label>الإدارة<select name="a"><option value="">الكل</option>${Object.entries(ACT_AREA).map(([k, v]) => `<option value="${k}" ${af === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>` : ""}
        <button class="btn" style="align-self:end">عرض</button></form>
      <div class="no-print" style="margin:8px 0"><a class="btn light" href="#/activity">النهاردة</a> <a class="btn light" href="#/activity?d=${iso(addD(D(t), -1))}">إمبارح</a> <a class="btn light" href="#/activity?d=${iso(addD(D(t), -6))}&d2=${t}">آخر 7 أيام</a>
        <button class="btn light" id="acX">Excel</button> <button class="btn light" id="acP">PDF / طباعة</button></div><div id="acB"><div class="empty">جاري التحميل…</div></div></div>`);
    $("#acf").onsubmit = (e) => { e.preventDefault(); const f = e.target, q = new URLSearchParams(); ["d", "d2", "k", "a"].forEach((k) => { if (f[k] && f[k].value) q.set(k, f[k].value); }); if (uf) q.set("u", uf); location.hash = "#/activity?" + q; };
    const from = new Date(d1 + "T00:00:00").toISOString(), to = new Date(iso(addD(D(d2), 1)) + "T00:00:00").toISOString();
    let rows;
    try { rows = await fetchAll("activity_log", "*", (q) => { q = q.gte("at", from).lt("at", to); if (kf) q = q.eq("kind", kf); if (af) q = q.eq("area", af); return q.order("id"); }); }
    catch (e) { if (document.body.contains(main)) $("#acB").innerHTML = `<div class="msg err">${/relation|schema cache|does not exist/i.test(e.message || "") ? "محتاج تشغيل ملف 108_activity.sql." : esc(e.message || e)}</div>`; return; }
    if (!document.body.contains(main)) return;
    rows.sort((a, b) => new Date(a.at) - new Date(b.at));
    const users = new Map(); rows.forEach((r) => { const u = users.get(r.user_name) || users.set(r.user_name, { n: r.user_name, s: 0, c: 0, last: r.at }).get(r.user_name); if (r.kind === "screen") u.s++; else u.c++; u.last = r.at; });
    const shown = uf ? rows.filter((r) => r.user_name === uf) : rows, S = actSentences(shown).reverse();
    const lnk = (u) => "#/activity?" + new URLSearchParams(Object.assign({}, d1 !== t ? { d: d1 } : {}, d2 !== d1 ? { d2 } : {}, kf ? { k: kf } : {}, af ? { a: af } : {}, u ? { u } : {}));
    $("#acB").innerHTML = !rows.length ? `<div class="empty">مفيش نشاط مسجّل في الفترة دي.</div>` : `
      <h3 style="margin:10px 0 6px">ملخص المستخدمين ${uf ? `<a class="btn light" href="${lnk("")}">عرض الكل</a>` : ""}</h3>
      <div class="table-wrap"><table><thead><tr><th>المستخدم</th><th>دخل شاشات</th><th>تعديلات</th><th>آخر نشاط</th><th class="no-print"></th></tr></thead><tbody>
      ${[...users.values()].sort((a, b) => b.c + b.s - a.c - a.s).map((u) => `<tr><td><b>${esc(u.n)}</b></td><td class="num">${u.s.toLocaleString("ar-EG")}</td><td class="num">${u.c.toLocaleString("ar-EG")}</td><td class="num">${new Date(u.last).toLocaleString("ar-EG")}</td><td class="no-print"><a class="btn light" href="${lnk(u.n)}">تفاصيله</a></td></tr>`).join("")}</tbody></table></div>
      <h3 style="margin:16px 0 6px">التفاصيل ${uf ? `— ${esc(uf)}` : ""} <span class="hint">(من الأحدث للأقدم)</span></h3>
      <div class="table-wrap"><table><thead><tr><th>الوقت</th><th>المستخدم</th><th>الإدارة</th><th>اللي عمله</th></tr></thead><tbody>
      ${S.slice(0, 1500).map((s) => `<tr><td class="num" style="white-space:nowrap">${d1 !== d2 ? new Date(s.time).toLocaleDateString("ar-EG") + " " : ""}${actTime(s.time)}</td><td>${esc(s.r.user_name)}</td><td>${ACT_AREA[s.r.area] || ""}</td><td>${s.text}${s.link ? ` <a href="${s.link}" class="no-print">فتح</a>` : ""}</td></tr>`).join("")}</tbody></table></div>${S.length > 1500 ? `<p class="hint">معروض أحدث 1500 بس. ضيّق الفترة أو اختار مستخدم.</p>` : ""}`;
    const flat = () => S.map((s) => [new Date(s.time).toLocaleString("ar-EG"), s.r.user_name, ACT_AREA[s.r.area] || "", s.text.replace(/<[^>]+>/g, "")]);
    $("#acX").onclick = () => downloadCsv("نشاط المستخدمين " + d1, ["الوقت", "المستخدم", "الإدارة", "اللي عمله"], flat());
    $("#acP").onclick = () => { const w = openDoc("نشاط المستخدمين"); fillDoc(w, "نشاط المستخدمين", [reportPage({ key: "admin", title: "نشاط المستخدمين", sub: d1 === d2 ? dm(d1) : `من ${dm(d1)} إلى ${dm(d2)}`, cols: ["الوقت", "المستخدم", "الإدارة", "اللي عمله"], rows: flat() })], { landscape: true }); };
  }

  // ---------------- السند القانوني: بحث في مواقع القوانين (من غير ذكاء اصطناعي ومن غير ما نبعت أي بيانات)
  const LEGAL_LAWS = [
    ["قانون الخدمة المدنية 81 لسنة 2016", "https://manshurat.org/node/13128"],
    ["اللائحة التنفيذية لقانون الخدمة المدنية (1216 لسنة 2017)", "https://manshurat.org/node/20910"],
    ["قانون تنظيم الجامعات 49 لسنة 1972", "https://manshurat.org/node/68812"],
    ["اللائحة التنفيذية لقانون تنظيم الجامعات (809 لسنة 1975)", "https://manshurat.org/node/13018"],
  ];
  function pageLegal(params) {
    document.title = "السند القانوني — نظام عمليات الموارد البشرية";
    const q0 = params.get("q") || "";
    shell("#/legal", `<div class="card" style="max-width:820px"><h2>⚖ السند القانوني</h2>
      <p class="hint">اكتب الموضوع أو رقم المادة، والنظام يفتح لك نتايج البحث في مواقع القوانين. <b>ما تكتبش اسم موظف ولا رقم قومي</b>: البحث بيتم على موقع خارجي. السند بيتراجع مع الشؤون القانونية قبل الاعتماد.</p>
      <form id="lgf" class="filters" style="grid-template-columns:1fr"><label>اكتب سؤالك أو موضوعك<input id="lgq" value="${esc(q0)}" placeholder="مثال: مدة الإجازة بدون مرتب لرعاية الطفل المادة"></label></form>
      <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
        <button class="btn gold" data-s="m">بحث في منشورات قانونية (القوانين واللوائح والفتاوى)</button>
        <button class="btn" data-s="u">بحث بمادة قانون تنظيم الجامعات</button>
        <button class="btn" data-s="c">بحث بمادة قانون الخدمة المدنية</button>
        <button class="btn light" data-s="g">بحث عام على الإنترنت</button></div>
      <h3 style="margin:16px 0 6px">القوانين الأساسية (نصوص كاملة)</h3>
      <ul>${LEGAL_LAWS.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a></li>`).join("")}</ul>
      <p class="hint">المصدر: موقع «منشورات قانونية». النص المنشور قد لا يكون آخر تعديل، فراجع الجريدة الرسمية أو الشؤون القانونية.</p></div>`);
    const go = (kind) => {
      const q = $("#lgq").value.trim(); if (!q) return alertBox("اكتب الموضوع الأول.");
      const g = (s) => "https://www.google.com/search?q=" + encodeURIComponent(s);
      const u = { m: g(`site:manshurat.org ${q}`), u: g(`site:manshurat.org "قانون تنظيم الجامعات" ${q}`), c: g(`site:manshurat.org "قانون الخدمة المدنية" ${q}`), g: g(`${q} نص قانوني مصر`) }[kind];
      window.open(u, "_blank", "noopener");
    };
    $("#lgf").onsubmit = (e) => { e.preventDefault(); go("m"); };
    document.querySelectorAll("[data-s]").forEach((b) => { b.onclick = () => go(b.dataset.s); });
  }

  // ---------------- شرح الاستخدام: فيديوهات قصيرة (نص الشاشة + الصوت)، الملفات في مجلد videos على GitHub
  const HELP_VIDEOS = [
    { id: "intro", title: "نظرة عامة على النظام", file: "videos/intro.mp4", show: () => true, desc: "ملخص قصير عن النظام وإزاي تدخل وتتنقل بين الشاشات." },
    { id: "hr", title: "نظام الموارد البشرية", file: "videos/hr.mp4", show: () => hrScope() || hrScr(), desc: "العاملين والإجازات والندب والجزاءات والترقيات وإنهاء الخدمة والصادر والوارد." },
    { id: "fac", title: "نظام هيئة التدريس", file: "videos/fac.mp4", show: () => canFac() || facAny(), desc: "أعضاء هيئة التدريس: الدليل والإجازات والإعارات والرصيد والطلبات والتقارير." },
    { id: "docs", title: "وثائق الخدمة", file: "videos/docs.mp4", show: () => docsScope(), desc: "الإفادات وبيانات الحالة الوظيفية وطباعتها." },
  ];
  function pageHelp(params) {
    document.title = "شرح الاستخدام — نظام عمليات الموارد البشرية";
    const L = HELP_VIDEOS.filter((v) => v.show()), cur = L.find((v) => v.id === params.get("v")) || L[L.length > 1 ? 1 : 0];
    shell("#/help", `<div class="card"><h2>🎬 شرح الاستخدام</h2>
      <div class="tabs no-print">${L.map((v) => `<a class="tab ${v.id === cur.id ? "on" : ""}" href="#/help?v=${v.id}">${v.title}</a>`).join("")}</div>
      <div class="helpbox"><div class="helpv"><video id="hv" controls preload="none" playsinline src="${cur.file}?v=1" style="width:100%;border-radius:10px;background:#0b1b33;aspect-ratio:16/9"></video>
        <div id="hvm" class="hint" style="display:none">الفيديو ده لسه مش مرفوع على الموقع.</div></div>
        <div class="helpd"><h3 style="margin-top:0">${cur.title}</h3><p>${cur.desc}</p>
        <p class="hint">الفيديو بيتحمّل لما تضغط تشغيل بس، فمش بيستهلك نت قبل كده. البيانات المعروضة فيه تجريبية.</p></div></div></div>`);
    const v = $("#hv"); v.onerror = () => { v.style.display = "none"; $("#hvm").style.display = ""; };
  }
  (() => { const st = document.createElement("style"); st.textContent = `.helpbox{display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap}.helpv{flex:1 1 50%;min-width:300px;max-width:50%}.helpd{flex:1 1 40%;min-width:260px}
    @media (max-width:900px){.helpv{max-width:100%;flex-basis:100%}} .intro-v{margin-top:14px;border-top:1px dashed #cfd6df;padding-top:10px}`; document.head.appendChild(st); })();
  const loginIntro = () => `<details class="intro-v no-print"><summary style="cursor:pointer;color:var(--navy2);font-weight:600">🎬 تعرّف على النظام (فيديو قصير)</summary>
    <video controls preload="none" playsinline style="width:100%;margin-top:8px;border-radius:8px;background:#0b1b33" src="videos/intro.mp4?v=1" onerror="this.parentNode.style.display='none'"></video></details>`;

  // ---------------- v48: فيديو الشرح على الشاشة الرئيسية (نص الشاشة)، حسب صلاحيات المستخدم
  const VID_VER = "1";
  (() => { const st = document.createElement("style"); st.textContent = `
    .tvrow{display:flex;gap:22px;align-items:flex-start;flex-wrap:wrap;margin-top:10px}
    .tvwrap{flex:1 1 50%;max-width:50%;min-width:300px}
    .tv{background:#161a22;border-radius:16px;padding:12px 12px 14px;box-shadow:0 8px 20px rgba(0,0,0,.35),inset 0 0 0 2px #2a2f3a}
    .tvscr{position:relative;border-radius:6px;overflow:hidden;background:#000;aspect-ratio:16/9}
    .tvscr video{width:100%;height:100%;display:block;background:#000}
    .tvplay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:linear-gradient(rgba(10,20,40,.25),rgba(10,20,40,.45))}
    .tvplay span{width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.94);color:#12365a;font-size:38px;display:flex;align-items:center;justify-content:center;padding-inline-start:0;box-shadow:0 4px 14px rgba(0,0,0,.4);transition:transform .15s}
    .tvplay:hover span{transform:scale(1.08)}
    .tvstand{width:26%;height:12px;margin:0 auto;background:linear-gradient(#2a2f3a,#161a22);border-radius:0 0 6px 6px}
    .tvbase{width:44%;height:6px;margin:0 auto;background:#161a22;border-radius:6px}
    .tvside{flex:1 1 40%;min-width:240px}
    .tvch{display:flex;flex-direction:column;gap:6px;margin:8px 0}
    .tvch a{display:block;padding:9px 12px;border-radius:8px;background:#eef2f7;color:var(--navy);font-weight:600;text-decoration:none;border:1px solid #d5dce6}
    .tvch a.on{background:var(--navy);color:#fff;border-color:var(--navy)}
    @media (max-width:900px){.tvwrap{max-width:100%;flex-basis:100%}.tvside{flex-basis:100%}}`; document.head.appendChild(st); })();
  function homeVideo(main) {
    let L = []; try { L = HELP_VIDEOS.filter((v) => v.show()); } catch (e) { return; }
    if (!L.length || !main) return;
    let el = main.querySelector("#homeVid");
    if (!el) { el = document.createElement("div"); el.id = "homeVid"; main.prepend(el); }
    let hidden = false; try { hidden = localStorage.getItem("hv_hide") === "1"; } catch (e) { /* مش مهم */ }
    let cur = L.length > 1 ? L[1] : L[0];
    const setHide = (h) => { hidden = h; try { h ? localStorage.setItem("hv_hide", "1") : localStorage.removeItem("hv_hide"); } catch (e) { /* مش مهم */ } draw(); };
    const draw = (autoplay) => {
      if (hidden) {
        el.innerHTML = `<div class="card no-print" style="padding:8px 16px"><a href="#" id="hvShow" style="font-weight:600;color:var(--navy2);text-decoration:none">📺 إظهار شاشة الشرح</a></div>`;
        $("#hvShow").onclick = (e) => { e.preventDefault(); setHide(false); }; return;
      }
      el.innerHTML = `<div class="card no-print" id="hvCard"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="margin:0">📺 شاشة الشرح</h3>
        <span><a href="#/help" class="btn sm" style="text-decoration:none">كل الشروحات</a> <button class="btn sm" id="hvHide" type="button">إخفاء</button></span></div>
        <div class="tvrow"><div class="tvwrap"><div class="tv"><div class="tvscr">
          <video id="hvv" controls preload="metadata" playsinline src="${cur.file}?v=${VID_VER}#t=0.1"></video>
          <div class="tvplay" id="hvp" title="تشغيل"><span>▶</span></div></div></div><div class="tvstand"></div><div class="tvbase"></div></div>
        <div class="tvside"><div class="tvch">${L.map((v) => `<a href="#" data-hv="${v.id}" class="${v.id === cur.id ? "on" : ""}">${v.id === cur.id ? "▶ " : ""}${v.title}</a>`).join("")}</div>
          <p style="margin:6px 0">${cur.desc}</p><p class="hint">اضغط ▶ على الشاشة وهيشتغل على طول. البيانات المعروضة فيه تجريبية.</p></div></div></div>`;
      const v = $("#hvv"), pl = $("#hvp");
      pl.onclick = () => { v.play().catch(() => { pl.style.display = "none"; v.controls = true; }); };
      v.onplay = () => { pl.style.display = "none"; };
      v.onended = () => { pl.style.display = "flex"; };
      $("#hvHide").onclick = () => setHide(true);
      el.querySelectorAll("[data-hv]").forEach((a) => { a.onclick = (e) => { e.preventDefault(); cur = L.find((x) => x.id === a.dataset.hv) || cur; draw(true); }; });
      if (autoplay) v.play().catch(() => { /* المتصفح ممكن يمنع، والمستخدم يدوس ▶ */ });
    };
    // لو ملف الفيديو لسه مش مرفوع، الشاشة ما بتظهرش
    fetch(cur.file + "?v=" + VID_VER, { method: "HEAD" }).then((r) => { if (r.ok) draw(); else el.remove(); }).catch(() => el.remove());
  }


  async function route() {
    if (/^#\/verify\//.test(location.hash)) return pageVerify();
    if (!state.profile) return;
    resetIdle();
    const h = location.hash || "#/home";
    const [path, qs] = h.split("?");
    const params = new URLSearchParams(qs || "");
    window.scrollTo(0, 0);
    // حسابات لازم تغيّر كلمة المرور، أو دور إلزامي له التحقق بخطوتين ومش مفعّله
    if (state.profile.must_change_pw && path !== "#/password") { location.hash = "#/password"; return; }
    if (mfaNeeded() && state.mfaEnrolled === false && !["#/security", "#/password"].includes(path)) { location.hash = "#/security"; return; }
    logScreen(path, params);
    if (facOnly() && !(["#/fac", "#/acad", "#/msgs", "#/password", "#/inbox", "#/sadir", "#/facadd", "#/security", "#/bin", "#/legal", "#/help", "#/activity"].includes(path) || /^#\/(msg|topic)\/\d+$/.test(path))) { location.hash = "#/fac"; return; }
    if (entityOnly() && !["#/home", "#", "", "#/msgs", "#/password", "#/security", "#/help", "#/req", "#/req/new"].includes(path) && !/^#\/(msg|employee|req)\/\d+$/.test(path)) { location.hash = "#/req"; return; }
    if (path === "#/home" || path === "#" || path === "") return pageHome();
    if (path === "#/employees") return pageEmployees(params);
    if (path === "#/dash") return pageDash();
    if (path === "#/fac") return pageFac(params);
    if (path === "#/facadd") return pageFacAdd();
    if (path === "#/hrrep") return pageHrRep(params);
    if (path === "#/dq") return pageDQ(params);
    if (path === "#/employee/new") return pageEmpForm(null, params);
    const ee = path.match(/^#\/employee\/(\d+)\/edit$/);
    if (ee) return pageEmpForm(ee[1]);
    const m = path.match(/^#\/employee\/(\d+)$/);
    if (m) return pageEmployee(m[1]);
    if (path === "#/password") return pagePassword();
    if (path === "#/admin") return pageAdminUsers();
    if (path === "#/admin/audit") return pageAdminAudit(params);
    if (path === "#/admin/logins") return pageLogins();
    if (path === "#/admin/titles") return pageJobTitles(params);
    if (path === "#/admin/access") return pageAdminAccess(params);
    if (path === "#/admin/security") return pageAdminSecurity();
    if (path === "#/admin/stamps") return pageAdminStamps(params);
    if (path === "#/bin") return pageBin(params);
    if (path === "#/security") return pageSecurity();
    if (path === "#/activity") return pageActivity(params);
    if (path === "#/legal") return pageLegal(params);
    if (path === "#/help") return pageHelp(params);
    if (path === "#/req") return pageReq(params);
    if (path === "#/req/new") return pageReqNew(params);
    const rqm = path.match(/^#\/req\/(\d+)$/);
    if (rqm) return pageReqOne(rqm[1]);
    if (path === "#/search") return pageSearch(params);
    if (path === "#/monthly") return pageMonthly(params);
    if (path === "#/cards") return pageCards(params);
    if (path === "#/sadir") return pageSadir(params);
    if (path === "#/inbox") return pageInbox();
    if (path === "#/msgs") return pageMsgs(params);
    const mm = path.match(/^#\/msg\/(\d+)$/);
    if (mm) return pageMsg(mm[1]);
    if (path === "#/docs") return pageDocs(params);
    if (path === "#/lead") return pageLead(params);
    if (path === "#/acad") return pageAcad(params);
    if (path === "#/scans") return pageScans(params);
    if (path === "#/wages") return pageWages(params);
    if (path === "#/budget") return pageBudget(params);
    if (path === "#/rules") return pageRules();
    if (path === "#/leavebal") return pageLeaveBal(params);
    const tm = path.match(/^#\/topic\/(\d+)$/);
    if (tm) return pageTopic(tm[1]);
    const rk = path.replace("#/", "");
    if (ROLE_SCREENS[rk]) return pageRole(rk, params);
    return pageSoon(path);
  }
  window.addEventListener("hashchange", () => {
    if (!state.profile && !/^#\/verify\//.test(location.hash) && state.verifyShown) { state.verifyShown = false; afterLogin(); return; }
    route();
  });

  sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT" && state.profile) { state.profile = null; renderLogin("انتهت الجلسة. سجّل الدخول مرة أخرى."); } });

  // ---------------------------------------------------------------- البداية
  (async () => {
    const { data } = await sb.auth.getSession();
    if (/^#\/verify\//.test(location.hash)) pageVerify();
    else if (data.session) await afterLogin(); else renderLogin();
  })();
})();
