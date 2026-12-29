import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function GET(request:Request){const url=new URL(request.url);const code=url.searchParams.get("code");if(code){const supabase=await createClient();await supabase.auth.exchangeCodeForSession(code);}const recovery=url.searchParams.get("type")==="recovery";return NextResponse.redirect(new URL(recovery?"/reset?type=recovery":"/dashboard",url.origin));}
