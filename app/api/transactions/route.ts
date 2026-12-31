import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {z} from "zod";
const schema=z.object({type:z.enum(["expense","income","saving"]),amount_cents:z.number().int().positive().max(100000000),transaction_date:z.string().date(),category:z.string().trim().min(1).max(50),person:z.enum(["Aarju","Shashank","Common"]),notes:z.string().max(500).nullable().optional()});
export async function POST(request:Request){try{const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const body=schema.parse(await request.json());const{data,error}=await supabase.from("personal_transactions").insert({...body,user_id:user.id,notes:body.notes||null}).select().single();if(error)throw error;return NextResponse.json(data,{status:201});}catch(e:any){return NextResponse.json({error:e.message||"Invalid request"},{status:400});}}
