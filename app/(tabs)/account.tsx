// ARQUIVO: app/(tabs)/account.tsx
// FUNÇÃO: Tela de conta - permite fazer logout do aplicativo

import { supabase } from '@/lib/supabase'; // Cliente Supabase para autenticação
import React from 'react'; // React
import { Alert, Button, View } from 'react-native'; // Componentes React Native

export default function AccountScreen() {
  // FUNÇÃO: Faz logout do usuário
  const onLogout = async () => {
    // Chama função de logout do Supabase (remove sessão)
    const { error } = await supabase.auth.signOut();
    
    // Se houver erro, mostra alerta
    if (error) Alert.alert('Erro', error.message);
    
    // Após logout bem-sucedido, o AuthProvider detecta a mudança
    // e o app redireciona automaticamente para a tela de login
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      {/* Botão para fazer logout */}
      <Button title="Sair" onPress={onLogout} />
    </View>
  );
}




