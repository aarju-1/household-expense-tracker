"use client";
import {useRouter} from "next/navigation";
import {supabase} from "@/lib/supabase/client";
export default function Shell({children}:{children:React.ReactNode}){const router=useRouter();return <div className="min-h-screen bg-slate-50 dark:bg-slate-950"><header className="border-b bg-white/90 px-5 py-4 dark:bg-slate-900/90"><div className="mx-auto flex max-w-5xl items-center justify-between"><span className="text-lg font-bold">Ledger</span><button onClick={async()=>{await supabase.auth.signOut();router.push("/login")}} className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">Sign out</button></div></header><main className="mx-auto max-w-5xl p-5 md:p-8">{children}</main></div>}
