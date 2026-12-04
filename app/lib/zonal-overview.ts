// Overview presentation helpers. Missing values are never treated as zero.
export type OverviewRecord = Record<string, unknown>;
export function asRecord(value: unknown): OverviewRecord {
 return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as OverviewRecord : {};
}
export function count(value: unknown): number | undefined {
 return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}
export function money(value: unknown): number | undefined {
 return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}
export function rows(value: unknown): OverviewRecord[] | undefined {
 if (!Array.isArray(value) || value.some(v => v === null || typeof v !== 'object' || Array.isArray(v))) return undefined;
 return value as OverviewRecord[];
}
export function scopeRows(value: unknown, states: string[]): {state:string; data:OverviewRecord | undefined}[] {
 const entries=rows(value)??[];
 return states.map(state=>{
  const matches=entries.filter(r=>typeof r.state==='string'&&r.state.trim().toLowerCase()===state.toLowerCase());
  return {state,data:matches.length===1?matches[0]:undefined};
 });
}
export function trendRows(value: unknown, months: number): OverviewRecord[] | undefined {
 const entries=rows(value);if(!entries)return undefined;
 const valid=entries.filter(r=>typeof r.period==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(r.period));
 const unique=valid.filter(r=>valid.filter(x=>x.period===r.period).length===1);
 return unique.sort((a,b)=>String(a.period).localeCompare(String(b.period))).slice(-months);
}
export function percent(value: unknown,target: number): number | undefined {
 const n=count(value);return n===undefined||!Number.isFinite(target)||target<=0?undefined:Math.round(n/target*100);
}
export function textValue(value: unknown): string | undefined {
 return typeof value==='string'&&value.trim()?value.trim():undefined;
}
