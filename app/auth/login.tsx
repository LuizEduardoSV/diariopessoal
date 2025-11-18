// ARQUIVO: app/auth/login.tsx
// FUNÇÃO: Tela de login - permite usuário fazer login com email e senha

import { supabase } from '@/lib/supabase'; // Cliente Supabase para autenticação
import { Link, router } from 'expo-router'; // Link para navegação e router para redirecionar
import React, { useState } from 'react'; // useState para gerenciar estado dos campos
import { Alert, Button, TextInput, View } from 'react-native'; // Componentes React Native

export default function LoginScreen() {
  const [email, setEmail] = useState(''); // Estado do campo email
  const [password, setPassword] = useState(''); // Estado do campo senha
  const [loading, setLoading] = useState(false); // Estado de carregamento (enquanto faz login)

  // Função chamada quando usuário clica em "Entrar"
  const onLogin = async () => {
    setLoading(true); // Ativa loading (desabilita botão)
    
    // Tenta fazer login no Supabase com email e senha
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    
    setLoading(false); // Desativa loading
    
    // Se houver erro, mostra alerta e para a execução
    if (error) return Alert.alert('Erro', error.message);
    
    // Se login foi bem-sucedido, redireciona para a rota raiz (que vai para o Diário)
    router.replace('/');
  };

  return (
    <View style={{ flex: 1, gap: 12, padding: 16, justifyContent: 'center' }}>
      {/* Campo de email */}
      <TextInput 
        placeholder="Email" 
        autoCapitalize="none" // Não capitaliza automaticamente
        value={email} 
        onChangeText={setEmail} // Atualiza estado quando digita
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }} 
      />
      
      {/* Campo de senha */}
      <TextInput 
        placeholder="Senha" 
        secureTextEntry // Esconde o texto digitado (senha)
        value={password} 
        onChangeText={setPassword} // Atualiza estado quando digita
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }} 
      />
      
      {/* Botão de login - mostra "Entrando..." enquanto carrega */}
      <Button 
        title={loading ? 'Entrando...' : 'Entrar'} 
        onPress={onLogin} 
        disabled={loading} // Desabilita botão enquanto carrega
      />
      
      {/* Link para tela de registro */}
      <Link href="/auth/register">Não tem conta? Cadastre-se</Link>
    </View>
  );
}




