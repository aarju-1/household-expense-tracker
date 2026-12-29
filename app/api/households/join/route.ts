import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function POST(request:Request){const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const{invite_code}=await request.json();const{data,error}=await supabase.rpc("join_household",{p_invite_code:String(invite_code||"").toUpperCase()});if(error)return NextResponse.json({error:error.message},{status:400});return NextResponse.json({household:data});}
