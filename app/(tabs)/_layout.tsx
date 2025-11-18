// ARQUIVO: app/(tabs)/_layout.tsx
// FUNÇÃO: Layout das tabs principais - protege rotas e define navegação por abas

import { Redirect, Tabs } from 'expo-router'; // Tabs para navegação por abas e Redirect
import React from 'react';

import { HapticTab } from '@/components/haptic-tab'; // Componente que adiciona vibração ao tocar nas tabs
import { IconSymbol } from '@/components/ui/icon-symbol'; // Componente de ícones
import { Colors } from '@/constants/theme'; // Cores do tema
import { useColorScheme } from '@/hooks/use-color-scheme'; // Hook para detectar tema
import { useAuth } from '@/providers/auth'; // Hook de autenticação

// Layout das tabs principais do app
export default function TabLayout() {
  const colorScheme = useColorScheme(); // Detecta tema claro/escuro
  const { user, isLoading } = useAuth(); // Pega dados do usuário

  // PROTEÇÃO DE ROTA: Se não está carregando e não tem usuário, redireciona para login
  if (!isLoading && !user) {
    return <Redirect href="/auth/login" />;
  }

  return (
    <Tabs
      initialRouteName="diary" // Define que a primeira tab a abrir é "diary"
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint, // Cor da tab ativa
        headerShown: false, // Esconde header padrão
        tabBarButton: HapticTab, // Adiciona vibração ao tocar nas tabs
      }}>
      {/* Tab do Diário - tela principal para criar e ver entradas */}
      <Tabs.Screen
        name="diary"
        options={{
          title: 'Diário', // Nome da tab
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="book.fill" color={color} />, // Ícone do livro
        }}
      />
      {/* Tab da Conta - para fazer logout */}
      <Tabs.Screen
        name="account"
        options={{
          title: 'Conta', // Nome da tab
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />, // Ícone de pessoa
        }}
      />
    </Tabs>
  );
}
