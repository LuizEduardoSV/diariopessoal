// ARQUIVO: lib/supabase.ts
// FUNÇÃO: Configuração do cliente Supabase - conexão com backend (auth, database, storage)

import { AppConfig } from '@/constants/theme'; // Configurações do app (URL e chave do Supabase)
import AsyncStorage from '@react-native-async-storage/async-storage'; // Armazenamento local do React Native
import { createClient } from '@supabase/supabase-js'; // Função para criar cliente Supabase

// Cria e exporta o cliente Supabase configurado
export const supabase = createClient(
  AppConfig.supabaseUrl, // URL do projeto Supabase (vem do app.json)
  AppConfig.supabaseAnonKey, // Chave pública anônima do Supabase (vem do app.json)
  {
    auth: {
      storage: AsyncStorage, // Usa AsyncStorage para salvar sessão localmente (persistência)
      autoRefreshToken: true, // Renova token automaticamente quando expira
      persistSession: true, // Salva sessão no dispositivo (usuário continua logado após fechar app)
      detectSessionInUrl: false, // Não detecta sessão na URL (não é web)
    },
  }
);




