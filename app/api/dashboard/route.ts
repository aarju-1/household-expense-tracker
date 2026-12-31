import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
export async function GET(){
 const supabase=await createClient();
 const{data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const{data,error}=await supabase.from("personal_transactions").select("*").eq("user_id",user.id).order("transaction_date",{ascending:false}).order("created_at",{ascending:false});
 if(error)return NextResponse.json({error:error.message},{status:400});
 const rows=data||[];
 const income=rows.filter(x=>x.type==="income").reduce((a,x)=>a+x.amount_cents,0);
 const expenses=rows.filter(x=>x.type==="expense").reduce((a,x)=>a+x.amount_cents,0);
 const savings=rows.filter(x=>x.type==="saving").reduce((a,x)=>a+x.amount_cents,0);
 const personIncome:Record<string,number>={Aarju:0,Shashank:0,Common:0};
 rows.filter(x=>x.type==="income").forEach(x=>{const person=x.person==="Aarju"||x.person==="Shashank"||x.person==="Common"?x.person:"Aarju";personIncome[person]=(personIncome[person]||0)+x.amount_cents});
 const personSavings:Record<string,number>={Aarju:0,Shashank:0,Common:0};
 rows.filter(x=>x.type==="saving").forEach(x=>{const person=x.person==="Aarju"||x.person==="Shashank"||x.person==="Common"?x.person:"Aarju";personSavings[person]=(personSavings[person]||0)+x.amount_cents});
 const monthlyMap=new Map<string,{income:number;expenses:number;savings:number}>();
 for(let i=11;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);const k=d.toISOString().slice(0,7);monthlyMap.set(k,{income:0,expenses:0,savings:0});}
 rows.forEach(x=>{const k=x.transaction_date.slice(0,7);const current=monthlyMap.get(k)||{income:0,expenses:0,savings:0};if(x.type==="income")current.income+=x.amount_cents;else if(x.type==="expense")current.expenses+=x.amount_cents;else if(x.type==="saving")current.savings+=x.amount_cents;monthlyMap.set(k,current)});
 const monthly=Array.from(monthlyMap.entries()).map(([month,v])=>({month,balance:v.income-v.expenses-v.savings,...v}));
 const categoryMap=new Map<string,number>();
 rows.filter(x=>x.type==="expense").forEach(x=>categoryMap.set(x.category,(categoryMap.get(x.category)||0)+x.amount_cents));
 const categories=Array.from(categoryMap.entries()).map(([name,amount])=>({name,amount}));
 return NextResponse.json({income,expenses,savings,balance:income-expenses-savings,personIncome,personSavings,monthly,categories,recent:rows.slice(0,20)});
}
