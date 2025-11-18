// ARQUIVO: providers/auth.tsx
// FUNÇÃO: Provider de autenticação - gerencia estado de login/logout em todo o app

import { supabase } from '@/lib/supabase'; // Cliente Supabase configurado
import { Session, User } from '@supabase/supabase-js'; // Tipos do Supabase
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Tipo que define o que o contexto de autenticação fornece
type AuthContextValue = {
  session: Session | null; // Sessão completa do Supabase (contém token, refresh token, etc)
  user: User | null; // Dados do usuário logado (email, id, etc)
  isLoading: boolean; // Indica se ainda está carregando a sessão inicial
};

// Cria o contexto React com valores padrão
const AuthContext = createContext<AuthContextValue>({ session: null, user: null, isLoading: true });

// Provider que envolve o app e gerencia autenticação
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null); // Estado da sessão atual
  const [isLoading, setIsLoading] = useState<boolean>(true); // Estado de carregamento

  useEffect(() => {
    let isMounted = true; // Flag para evitar atualizações se componente foi desmontado
    
    // Busca a sessão atual do Supabase (verifica se já está logado)
    supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) return; // Se componente foi desmontado, não atualiza
      setSession(data.session ?? null); // Define a sessão (null se não logado)
      setIsLoading(false); // Marca como carregado
    });

    // Escuta mudanças no estado de autenticação (login, logout, etc)
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession); // Atualiza sessão quando houver mudança
    });

    // Cleanup: remove listener quando componente é desmontado
    return () => {
      isMounted = false;
      subscription?.subscription.unsubscribe(); // Cancela inscrição no listener
    };
  }, []);

  // Memoriza o valor do contexto para evitar re-renders desnecessários
  const value = useMemo<AuthContextValue>(
    () => ({ session, user: session?.user ?? null, isLoading }),
    [session, isLoading]
  );

  // Fornece o contexto para todos os componentes filhos
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook customizado para usar o contexto de autenticação em qualquer componente
export function useAuth() {
  return useContext(AuthContext);
}




