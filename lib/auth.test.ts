import {describe,it,expect,vi,beforeEach} from "vitest";
const getUser=vi.fn(),maybeSingle=vi.fn();
vi.mock("@/lib/supabase/server",()=>({createClient:vi.fn(async()=>({auth:{getUser},from:()=>({select:()=>({eq:()=>({eq:()=>({maybeSingle})})})})}))}));
import {requireHousehold} from "./auth";
describe("authorization",()=>{beforeEach(()=>{getUser.mockReset();maybeSingle.mockReset();});it("rejects unauthenticated users",async()=>{getUser.mockResolvedValue({data:{user:null}});await expect(requireHousehold("h")).rejects.toThrow("Unauthorized");});it("rejects non-members",async()=>{getUser.mockResolvedValue({data:{user:{id:"u"}}});maybeSingle.mockResolvedValue({data:null});await expect(requireHousehold("h")).rejects.toThrow("Forbidden");});it("allows members",async()=>{getUser.mockResolvedValue({data:{user:{id:"u"}}});maybeSingle.mockResolvedValue({data:{id:"m"}});await expect(requireHousehold("h")).resolves.toMatchObject({user:{id:"u"}});});});
