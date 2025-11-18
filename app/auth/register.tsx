// ARQUIVO: app/auth/register.tsx
// FUNÇÃO: Tela de registro - permite criar nova conta no Supabase

import { supabase } from '@/lib/supabase'; // Cliente Supabase para autenticação
import { Link, router } from 'expo-router'; // Link para navegação e router para redirecionar
import React, { useState } from 'react'; // useState para gerenciar estado dos campos
import { Alert, Button, TextInput, View } from 'react-native'; // Componentes React Native

export default function RegisterScreen() {
  const [email, setEmail] = useState(''); // Estado do campo email
  const [password, setPassword] = useState(''); // Estado do campo senha
  const [loading, setLoading] = useState(false); // Estado de carregamento (enquanto faz cadastro)

  // Função chamada quando usuário clica em "Cadastrar"
  const onRegister = async () => {
    setLoading(true); // Ativa loading (desabilita botão)
    
    // Tenta criar conta no Supabase com email e senha
    const { error } = await supabase.auth.signUp({ email, password });
    
    setLoading(false); // Desativa loading
    
    // Se houver erro, mostra alerta e para a execução
    if (error) return Alert.alert('Erro', error.message);
    
    // Se cadastro foi bem-sucedido, mostra mensagem e redireciona para login
    Alert.alert('Sucesso', 'Verifique seu email para confirmar a conta.');
    router.replace('/auth/login'); // Vai para tela de login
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
      
      {/* Botão de cadastro - mostra "Cadastrando..." enquanto carrega */}
      <Button 
        title={loading ? 'Cadastrando...' : 'Cadastrar'} 
        onPress={onRegister} 
        disabled={loading} // Desabilita botão enquanto carrega
      />
      
      {/* Link para tela de login */}
      <Link href="/auth/login">Já tem conta? Entrar</Link>
    </View>
  );
}


