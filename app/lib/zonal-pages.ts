export type Column = { key: string; label: string; format?: 'money' | 'date' | 'boolean' };
export type Page = { id: string; title: string; group: string; description: string; endpoint?: string; columns?: Column[]; metrics?: string[]; note?: string };
const c = (key:string,label:string,format?:Column['format']):Column=>({key,label,format});
const status=c('status','Status'); const state=c('state','State'); const date=c('createdAt','Created','date'); const amount=c('amount','Amount','money');
export const ZONAL_PAGES: Page[] = [
{id:'overview',title:'Overview',group:'Command centre',description:'Regional operational performance and urgent priorities.'},
{id:'notifications',title:'Notifications',group:'Command centre',description:'Headquarters announcements, payment alerts and operational updates.',endpoint:'notifications',columns:[c('title','Notification'),c('message','Message'),status,date]},
{id:'tasks',title:'Tasks & Approvals',group:'Command centre',description:'Pending decisions, assignments and escalations.',endpoint:'tasks',columns:[c('title','Task'),c('priority','Priority'),state,c('dueDate','Due','date'),status]},
{id:'network',title:'Agent Network',group:'Network management',description:'State leadership and the field network within your assigned zone.',endpoint:'team',columns:[c('fullName','Member'),c('agentRoleType','Role'),state,c('parentName','Reports to'),c('isActive','Active','boolean')]},
{id:'representatives',title:'State Representatives',group:'Network management',description:'Direct reports, state assignments and dual-quota performance.',endpoint:'team',columns:[c('fullName','Representative'),state,c('productiveAgents','Producing agents'),c('buyerOrders','Delivered orders'),c('isActive','Active','boolean')],note:'Monthly dual quota: at least five agents producing five verified vendors each, plus 20 delivered orders.'},
{id:'field-agents',title:'Field Agents',group:'Network management',description:'Field agent productivity, assignments and supervision.',endpoint:'team',columns:[c('fullName','Field agent'),state,c('lga','LGA'),c('parentName','Supervisor'),c('verifiedVendors','Verified vendors'),c('isActive','Active','boolean')]},
{id:'recruitment',title:'Recruitment Centre',group:'Network management',description:'Candidate screening, invitations and leadership appointment tracking.',endpoint:'recruitment',columns:[c('fullName','Candidate'),state,c('agentRoleType','Applied role'),status,date]},
{id:'territories',title:'Territories',group:'Network management',description:'State and LGA coverage, vacancies and territory assignments.',endpoint:'territories',columns:[state,c('lga','LGA'),c('representativeName','Representative'),c('activeAgents','Active agents'),c('verifiedVendors','Verified vendors'),status]},
{id:'vendors',title:'Vendor Management',group:'Marketplace operations',description:'Registered businesses, verification, activation and catalog status.',endpoint:'vendors',columns:[c('businessName','Business'),state,c('category','Category'),c('agentName','Agent'),c('paymentStatus','Payment'),status]},
{id:'verifications',title:'Verification Centre',group:'Marketplace operations',description:'Review KYC outcomes, storefront evidence and gateway payment confirmation.',endpoint:'verifications',columns:[c('businessName','Business'),state,c('agentName','Agent'),c('ninVerified','NIN verified','boolean'),c('cacVerified','CAC verified','boolean'),c('gpsVerified','GPS checked','boolean'),c('paymentStatus','Payment'),status],note:'Zonal review does not replace HQ compliance approval or gateway reconciliation.'},
{id:'enterprise',title:'Manufacturers',group:'Marketplace operations',description:'Industrial enterprise leads, negotiations and onboarding.',endpoint:'enterprise',columns:[c('businessName','Manufacturer'),state,c('contactName','Contact'),c('estimatedVerificationFee','Estimated fee','money'),c('stage','Stage')]},
{id:'buyers',title:'Buyer Acquisition',group:'Marketplace operations',description:'Attributed customer orders and first-purchase activity.',endpoint:'buyers',columns:[c('id','Order reference'),state,c('orderValue','Order value','money'),c('firstPurchase','First purchase','boolean'),status,date]},
{id:'partnerships',title:'Partnerships',group:'Marketplace operations',description:'Market associations, trade unions and institutional relationships.',endpoint:'partnerships',columns:[c('name','Organisation'),state,c('category','Category'),c('stage','Stage'),c('nextMeeting','Next meeting','date')]},
{id:'performance',title:'Targets & KPIs',group:'Performance',description:'Monthly vendor quota, quarterly activation and state performance.',endpoint:'performance',columns:[state,c('monthlyVendorCount','Monthly vendors'),c('monthlyBuyerOrders','Delivered orders'),c('productiveAgents','Producing agents'),c('target','Assigned target')]},
{id:'reports',title:'Reports & Analytics',group:'Performance',description:'State and period reports, trend records and exports.',endpoint:'reports',columns:[c('title','Report'),state,c('period','Period'),status,date]},
{id:'earnings',title:'Wallet & Commissions',group:'Finance',description:'Eligible zonal overrides and transaction ledger.',endpoint:'earnings',columns:[c('description','Description'),c('type','Type'),amount,status,date],note:'5% on eligible net verification fees. Chargebacks may reverse affected commissions.'},
{id:'stipends',title:'Stipends & Bonuses',group:'Finance',description:'Monthly stipend eligibility and quarterly activated-vendor bonuses.',endpoint:'stipends',columns:[c('period','Period'),c('type','Type'),amount,status,date]},
{id:'withdrawals',title:'Withdrawals',group:'Finance',description:'Settlement requests and payment history.',endpoint:'withdrawals',columns:[c('reference','Reference'),amount,status,date],note:'Weekly commission settlements are scheduled for Fridays; balances are server-authoritative.'},
{id:'equity',title:'Equity Incentive',group:'Finance',description:'Continuous service and conditional Board evaluation milestones.',endpoint:'equity',columns:[c('title','Milestone'),c('dueDate','Date','date'),status],note:'Potential 0.2% equity only after five years of continuous service and formal Board evaluation. Not automatically vested.'},
{id:'requests',title:'Travel & Expenses',group:'Administration',description:'Interstate mission requests, budgets, approvals and receipts.',endpoint:'travel-requests',columns:[c('destination','Destination'),c('purpose','Purpose'),c('travelDate','Travel date','date'),amount,status],note:'Submit at least seven working days in advance. Mission report and receipts due within five working days after the trip.'},
{id:'compliance',title:'Compliance & Disputes',group:'Administration',description:'Fraud flags, disputes, misconduct and HQ escalations.',endpoint:'compliance',columns:[c('reference','Case'),c('title','Issue'),state,c('priority','Priority'),status,date],note:'Zero-cash policy: use the official gateway only. Permanent sanctions and financial reversals require authorised HQ workflows.'},
{id:'communications',title:'Communications',group:'Administration',description:'HQ messages, state communications and operational support.',endpoint:'communications',columns:[c('subject','Subject'),c('senderName','Sender'),status,date]},
{id:'profile',title:'Profile & Settings',group:'Account',description:'Your verified account, zone, reporting authority and settings.'},
{id:'resources',title:'Documents & Resources',group:'Account',description:'Engagement terms, operating procedures and training resources.',endpoint:'resources',columns:[c('title','Document'),c('category','Category'),c('version','Version'),status,date]},
];
export const ZONAL_GROUPS = Array.from(new Set(ZONAL_PAGES.map(p=>p.group)));
export const monthlyStipend = (n:number)=>Math.min(30000,Math.max(0,Math.floor(n))*2500);
export const quarterlyBonus = (n:number)=>n>=500?160000:n>=350?100000:n>=200?60000:0;
export const ZONE_STATES:Record<string,string[]> = {
 'north central':['Benue','Kogi','Kwara','Nasarawa','Niger','Plateau','FCT'], 'north east':['Adamawa','Bauchi','Borno','Gombe','Taraba','Yobe'], 'north west':['Jigawa','Kaduna','Kano','Katsina','Kebbi','Sokoto','Zamfara'], 'south east':['Abia','Anambra','Ebonyi','Enugu','Imo'], 'south south':['Akwa Ibom','Bayelsa','Cross River','Delta','Edo','Rivers'], 'south west':['Ekiti','Lagos','Ogun','Ondo','Osun','Oyo'],
};
export const zoneKey=(zone:string)=>zone.trim().toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ');

// Some legacy profiles return their geopolitical zone in the state field. Accept only an actual known zone, not an individual state.
export function resolveZone(profile:{assignedGeopoliticalZone?:string;assignedZone?:string;zone?:string;state?:string}):string {
 const explicit=[profile.assignedGeopoliticalZone,profile.assignedZone,profile.zone].filter((v):v is string=>typeof v==='string'&&!!v.trim());
 const keys=explicit.map(zoneKey);
 if(keys.length && (new Set(keys).size!==1 || !ZONE_STATES[keys[0]])) return '';
 const key=keys[0]??(typeof profile.state==='string'?zoneKey(profile.state):'');
 return ZONE_STATES[key]?key.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '):'';
}
