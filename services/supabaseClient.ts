import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zizgscpehfnlcyynxmiy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_rmrW8y8s2IJ_PEatV09CJg_UrqmU1Ov';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);