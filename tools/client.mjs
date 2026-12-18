// Optional, dependency-free client for an authorized Ampgent Connect deployment. No external sends.
export class ConnectError extends Error {
  constructor(status, code, retryAfter = null) {
    super(`Ampgent Connect request failed (${status}, ${code})`);
    this.name = 'ConnectError'; this.status = status; this.code = code; this.retryAfter = retryAfter;
  }
}
const check = (ok, message) => { if (!ok) throw new TypeError(message); };
const objectId = x => { check(typeof x === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(x), 'Invalid object identifier'); return x; };
const key = x => { check(typeof x === 'string' && /^[\x21-\x7e]{1,128}$/.test(x), 'Explicit idempotency key required'); return x; };
const token = (x, prefix) => { check(typeof x === 'string' && new RegExp('^'+prefix+'_[a-f0-9]{64}$').test(x), 'Invalid credential shape'); return x; };
function originOf(value) {
  let u; try { u = new URL(value); } catch { throw new TypeError('Invalid authorized origin'); }
  check(!u.username && !u.password && !u.search && !u.hash && u.pathname === '/', 'Supply only the authorized origin');
  check(u.protocol === 'https:' || (u.protocol === 'http:' && ['127.0.0.1','localhost','[::1]'].includes(u.hostname)), 'HTTPS required outside loopback');
  return u.origin;
}
async function parseLimited(response) {
  const reader=response.body?.getReader(); if(!reader) throw new ConnectError(response.status,'invalid_response');
  const decoder=new TextDecoder(); let size=0, text='';
  try { while(true){ const {done,value}=await reader.read(); if(done) break; size+=value.byteLength; if(size>262144){await reader.cancel();throw new ConnectError(response.status,'response_limit');} text+=decoder.decode(value,{stream:true}); } text+=decoder.decode(); return JSON.parse(text); }
  catch(e){ if(e instanceof ConnectError) throw e; throw new ConnectError(response.status,'invalid_response'); }
}
async function request(origin, fetchImpl, path, method, bearer, data, idem) {
  const headers={accept:'application/json'};
  if(bearer) headers.authorization='Bearer '+bearer;
  if(data!==undefined) headers['content-type']='application/json';
  if(idem!==undefined) headers['idempotency-key']=key(idem);
  let response;
  const serialized=data===undefined?undefined:JSON.stringify(data);
  if(serialized!==undefined) check(new TextEncoder().encode(serialized).length<=16384,'Request body too large');
  try { response=await fetchImpl(origin+'/api/v1'+path,{method,headers,body:serialized,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)}); }
  catch { throw new ConnectError(0,'transport_unknown'); }
  if(!response.ok) {
    // Never echo provider/server bodies or URLs into logs or exceptions.
    let code='request_failed'; try { const p=await parseLimited(response); const c=p?.error?.code; if(typeof c==='string' && /^[a-z_]{1,48}$/.test(c)) code=c; } catch {}
    const raw=response.headers.get('retry-after'); const retry=raw&&/^\d{1,8}$/.test(raw)?Number(raw):null;
    throw new ConnectError(response.status,code,retry);
  }
  const result=await parseLimited(response); if(!result||!Object.hasOwn(result,'data'))throw new ConnectError(response.status,'invalid_response'); return result.data;
}
export async function exchangeActivation({origin,activationCode,fetchImpl=fetch}) {
  return request(originOf(origin),fetchImpl,'/credentials/exchange','POST',null,{activation_code:token(activationCode,'activation')});
}
// A client is bound to one origin and one account. Instantiate a new client on switch.
export function createClient({origin,accessToken,accountId,fetchImpl=fetch}) {
  const host=originOf(origin), bearer=token(accessToken,'api'), a=accountId===undefined?null:objectId(accountId);
  const get=path=>request(host,fetchImpl,path,'GET',bearer);
  const post=(path,data,k)=>request(host,fetchImpl,path,'POST',bearer,data,key(k));
  const base=()=>{check(a!==null,'Select an authorized account first');return '/accounts/'+a;};
  const ctx=({section='all',limit=25,cursor}={})=>{
    check(['all','notes','requests','activities','teams','connections'].includes(section),'Invalid section');
    check(Number.isInteger(limit)&&limit>=1&&limit<=100,'Invalid page size');
    const p=new URLSearchParams({section,limit:String(limit),format:'json'});
    if(cursor!==undefined){check(section!=='all'&&typeof cursor==='string'&&/^[\w-]+\.[0-9a-f]{64}$/.test(cursor)&&cursor.length<=512,'Invalid cursor');p.set('cursor',cursor);}
    return get(base()+'/context?'+p);
  };
  const req=(r,action='')=>base()+'/requests/'+objectId(r)+(action?'/'+action:'');
  return Object.freeze({
    listAccounts:()=>get('/accounts'), me:()=>get('/me'), context:ctx,
    getRequest:r=>get(req(r)),
    addNote:(payload,k)=>post(base()+'/notes',payload,k),
    createRequest:(payload,k)=>post(base()+'/requests',payload,k),
    reply:(r,body,k)=>post(req(r,'reply'),{body},k),
    claim:(r,k)=>post(req(r,'claim'),{},k),
    complete:(r,claimToken,k)=>post(req(r,'complete'),{claim_token:claimToken},k),
    release:(r,claimToken,k)=>post(req(r,'release'),{claim_token:claimToken},k),
    recordExternalActivity:(payload,k)=>post(base()+'/activities/external',payload,k)
  });
}
