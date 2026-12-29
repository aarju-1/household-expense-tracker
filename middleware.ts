import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
export async function middleware(request: NextRequest) {
  let response=NextResponse.next({request:{headers:request.headers}});
  const supabase=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll(){return request.cookies.getAll()},setAll(cookies:Array<{name:string;value:string;options:CookieOptions}>){cookies.forEach(({name,value,options})=>response.cookies.set(name,value,options))}}});
  const {data:{user}}=await supabase.auth.getUser();
  const publicPaths=["/login","/signup","/reset","/auth/callback"];
  if(!user&&!publicPaths.some(p=>request.nextUrl.pathname.startsWith(p))) { const url=request.nextUrl.clone(); url.pathname="/login"; url.searchParams.set("next",request.nextUrl.pathname); return NextResponse.redirect(url);}
  if(user&&["/login","/signup","/reset"].includes(request.nextUrl.pathname)) { const url=request.nextUrl.clone(); url.pathname="/dashboard"; return NextResponse.redirect(url);}
  return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"]};
