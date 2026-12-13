import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = 'https://vovqcmkcgsonkdiqubud.supabase.co'
const supabaseKey = 'sb_publishable_Tl6xImRmhSrIkvMFTYUaQQ_Vwu8crBp'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)