// ARQUIVO: lib/db.ts
// FUNÇÃO: Funções para interagir com o banco de dados Supabase (CRUD de entradas do diário)

import { supabase } from '@/lib/supabase'; // Cliente Supabase configurado

// Tipo que representa uma entrada do diário no banco de dados
export type DiaryEntry = {
  id: string; // ID único da entrada
  user_id: string; // ID do usuário que criou a entrada
  title: string; // Título da entrada
  content: string; // Conteúdo/texto da entrada
  media_url: string | null; // URL da imagem (se houver) ou null
  created_at: string; // Data de criação
};

// FUNÇÃO: Lista todas as entradas do usuário logado
export async function listEntries() {
  const { data, error } = await supabase
    .from('diary_entries') // Tabela no banco de dados
    .select('*') // Seleciona todas as colunas
    .order('created_at', { ascending: false }); // Ordena por data (mais recente primeiro)
  if (error) throw error; // Se houver erro, lança exceção
  return data as DiaryEntry[]; // Retorna array de entradas
}

// FUNÇÃO: Cria uma nova entrada no diário
export async function createEntry(payload: {
  title: string; // Título obrigatório
  content: string; // Conteúdo obrigatório
  media_url?: string | null; // URL da imagem (opcional)
}) {
  const { data, error } = await supabase
    .from('diary_entries') // Tabela no banco
    .insert({ 
      title: payload.title, 
      content: payload.content, 
      media_url: payload.media_url ?? null // Se não tiver URL, salva null
    })
    .select('*') // Retorna os dados inseridos
    .single(); // Retorna um único objeto (não array)
  if (error) throw error; // Se houver erro, lança exceção
  return data as DiaryEntry; // Retorna a entrada criada
}

// FUNÇÃO: Busca uma entrada específica pelo ID
export async function getEntry(id: string) {
  const { data, error } = await supabase
    .from('diary_entries') // Tabela no banco
    .select('*') // Seleciona todas as colunas
    .eq('id', id) // Filtra onde id é igual ao parâmetro
    .single(); // Retorna um único objeto
  if (error) throw error; // Se houver erro, lança exceção
  return data as DiaryEntry; // Retorna a entrada encontrada
}

// FUNÇÃO: Deleta uma entrada pelo ID
export async function deleteEntry(id: string) {
  const { error } = await supabase
    .from('diary_entries') // Tabela no banco
    .delete() // Comando de deletar
    .eq('id', id); // Filtra onde id é igual ao parâmetro
  if (error) throw error; // Se houver erro, lança exceção
}




