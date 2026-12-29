import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireHousehold } from "@/lib/auth";
export async function POST(request:Request){try{const b=await request.json();await requireHousehold(b.household_id);const supabase=await createClient();const{data,error}=await supabase.from("recurring_expenses").insert({household_id:b.household_id,name:b.name,amount_cents:b.amount_cents,category:b.category,paid_by:b.paid_by,split_method:b.split_method,notes:b.notes||null,next_date:b.next_date,frequency:b.frequency||"monthly"}).select().single();if(error)throw error;return NextResponse.json(data,{status:201});}catch(e:any){return NextResponse.json({error:e.message},{status:400});}}
