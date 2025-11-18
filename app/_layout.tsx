// ARQUIVO: app/_layout.tsx
// FUNÇÃO: Layout raiz do aplicativo - configura tema, autenticação e rotas principais

import { AuthProvider } from '@/providers/auth'; // Provider que gerencia autenticação em todo o app
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'; // Temas claro/escuro
import { Stack } from 'expo-router'; // Navegação em pilha (stack) do Expo Router
import { StatusBar } from 'expo-status-bar'; // Barra de status do sistema
import 'react-native-reanimated'; // Biblioteca de animações

import { useColorScheme } from '@/hooks/use-color-scheme'; // Hook para detectar tema do sistema (claro/escuro)

// Configuração do Expo Router - define que as tabs são o ponto de ancoragem
export const unstable_settings = {
  anchor: '(tabs)', // Define que as tabs são a rota principal
};

// Componente raiz do aplicativo
export default function RootLayout() {
  const colorScheme = useColorScheme(); // Detecta se o sistema está em modo claro ou escuro

  return (
    // ThemeProvider: Aplica tema claro ou escuro baseado no sistema
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/* AuthProvider: Envolve todo o app para disponibilizar dados de autenticação */}
      <AuthProvider>
        {/* Stack: Define as rotas principais do app */}
        <Stack>
          {/* Rota das tabs (Diário e Conta) - sem header */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* Rota de modal (se necessário) */}
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          {/* Rota de autenticação (Login/Registro) - sem header */}
          <Stack.Screen name="auth" options={{ headerShown: false }} />
        </Stack>
        {/* StatusBar: Barra de status do sistema (hora, bateria, etc) */}
        <StatusBar style="auto" />
      </AuthProvider>
    </ThemeProvider>
  );
}
