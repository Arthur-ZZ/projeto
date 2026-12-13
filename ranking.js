
import { supabase } from './supabase.js';

// Busca o ranking online
export async function carregarRanking() {
  const { data, error } = await supabase
    .from('leaderboard')
    .select('id, nickname, country, coins')
    .order('coins', { ascending: false });

  if (error) {
    console.error('Erro ao carregar ranking:', error);
    return [];
  }

  return data || [];
}
