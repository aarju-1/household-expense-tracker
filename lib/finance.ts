export type SplitInput={memberId:string;percentage?:number};
export function splitCents(total:number, method:"equal"|"custom"|"individual", members:SplitInput[], payerId:string):{memberId:string;amountCents:number;percentage:number}[]{
 if(!Number.isInteger(total)||total<0) throw new Error("Amount must be a non-negative integer number of cents");
 if(method==="individual") return [{memberId:payerId,amountCents:total,percentage:100}];
 if(method==="equal"){if(!members.length)throw new Error("At least one member required");const base=Math.floor(total/members.length),rem=total%members.length;return members.map((m,i)=>({memberId:m.memberId,amountCents:base+(i<rem?1:0),percentage:100/members.length}));}
 const percentages=members.map(m=>m.percentage??0);if(Math.abs(percentages.reduce((a,b)=>a+b,0)-100)>0.0001)throw new Error("Percentages must total 100");
 let assigned=0;return members.map((m,i)=>{const cents=i===members.length-1?total-assigned:Math.round(total*(percentages[i]/100));assigned+=cents;return{memberId:m.memberId,amountCents:cents,percentage:percentages[i]}});}
export function calculateBalances(expenses:{id:string;amount_cents:number;paid_by:string;split_method:string}[],splits:{expense_id:string;member_id:string;amount_cents:number}[],settlements:{from_member_id:string;to_member_id:string;amount_cents:number}[],memberIds:string[]){
 const balances=new Map(memberIds.map(id=>[id,0]));
 for(const e of expenses){const share=splits.filter(s=>s.expense_id===e.id);const payer=e.paid_by;balances.set(payer,(balances.get(payer)||0)+e.amount_cents);for(const s of share)balances.set(s.member_id,(balances.get(s.member_id)||0)-s.amount_cents);}
 for(const s of settlements){balances.set(s.from_member_id,(balances.get(s.from_member_id)||0)+s.amount_cents);balances.set(s.to_member_id,(balances.get(s.to_member_id)||0)-s.amount_cents);}
 return Object.fromEntries(balances);
}
