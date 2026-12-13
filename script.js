import { supabase } from './supabase.js'

async function testarConexao() {
  const { data, error } = await supabase
    .from('login')
    .select('*')

  if (error) {
    console.error('Erro:', error.message)
  } else {
    console.log('CONEXÃO FUNCIONANDO!', data)
  }
}

testarConexao()