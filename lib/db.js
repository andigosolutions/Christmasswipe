import {createClient} from '@supabase/supabase-js';
export const db=()=>createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
export async function contest(s){const {data,error}=await s.from('contests').select('*').eq('building','Mirador Gamero').eq('name','Concurso de Puertas Navideñas 2026').single();if(error)throw error;return data;}
export async function admin(req,s){const token=req.headers.get('authorization')?.replace(/^Bearer /,'');if(!token)return false;const {data:{user}}=await s.auth.getUser(token);if(!user)return false;const {data}=await s.from('admins').select('user_id').eq('user_id',user.id).maybeSingle();return !!data;}
