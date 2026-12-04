import axios from './agentAxios';
export type Row = Record<string, unknown>;
export type ReadResult = { kind: 'live'; rows: Row[]; raw: unknown } | { kind: 'unavailable'|'denied'|'error'; message: string };
const endpointSet = new Set(['summary','notifications','tasks','team','recruitment','territories','vendors','verifications','enterprise','buyers','partnerships','performance','reports','earnings','stipends','withdrawals','equity','travel-requests','compliance','communications','resources']);
export async function readZonal(endpoint:string, signal?:AbortSignal):Promise<ReadResult> {
 if(!endpointSet.has(endpoint)) return {kind:'error',message:'Unknown workspace endpoint.'};
 const token=localStorage.getItem('token');
 if(!token) return {kind:'denied',message:'Sign in again to access this workspace.'};
 try {
  const res=await axios.get(`/agents/network/${endpoint}`,{headers:{Authorization:`Bearer ${token}`},signal,timeout:15000});
  const raw=res.data?.data??res.data;
  if(res.data?.success===false || !raw || typeof raw!=='object') return {kind:'error',message:'Unexpected response from server.'};
  const keys=['items','results','members','team','data','transactions','vendors','verifications','buyers','earnings','enterprise','requests','records','rows',endpoint];
  const arr=Array.isArray(raw)?raw:keys.map(k=>raw[k]).find(Array.isArray);
  if(endpoint!=='summary' && !Array.isArray(arr)) return {kind:'error',message:'Server response does not contain a supported record list.'};
  if(endpoint==='summary' && Array.isArray(raw)) return {kind:'error',message:'Expected a summary object.'};
  return {kind:'live',rows:(arr??[]).filter((v:unknown)=>v!==null && typeof v==='object' && !Array.isArray(v)),raw};
 } catch(e:unknown){const code=(e as {response?:{status?:number}})?.response?.status;
  if(code===401||code===403)return {kind:'denied',message:'Server denied access. Check your session or ask HQ to confirm permissions.'};
  if(code===404||code===501)return {kind:'unavailable',message:'This endpoint is not implemented or is not available on the current server.'};
  return {kind:'error',message:'Could not load records from the server. Retry when available.'};
 }
}
