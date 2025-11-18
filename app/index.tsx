// ARQUIVO: app/index.tsx
// FUNÇÃO: Rota inicial do app - redireciona para login ou diário baseado no estado de autenticação

import { useAuth } from '@/providers/auth'; // Hook para acessar dados de autenticação
import { Redirect } from 'expo-router'; // Componente para redirecionar rotas
import React from 'react';

// Componente raiz que é carregado primeiro quando o app abre
export default function RootIndex() {
  const { user, isLoading } = useAuth(); // Pega dados do usuário e estado de carregamento
  
  // Se ainda está carregando a sessão, não renderiza nada (evita flash de tela errada)
  if (isLoading) return null;
  
  // Se usuário está logado, redireciona para o Diário
  // Se não está logado, redireciona para a tela de Login
  return user ? <Redirect href="/(tabs)/diary" /> : <Redirect href="/auth/login" />;
}




