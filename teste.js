import { supabase } from './supabase'

async function testarConexao() {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')

  if (error) {
    console.log('ERRO:', error)
  } else {
    console.log('CONEXÃO FUNCIONANDO:', data)
  }
}

testarConexao()