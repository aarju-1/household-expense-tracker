import type { Config } from "tailwindcss";
export default { darkMode:"class", content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme:{extend:{colors:{ink:"#111827",muted:"#64748b",brand:"#2563eb"}}}, plugins:[] } satisfies Config;
