// ARQUIVO: app/(tabs)/diary.tsx
// FUNÇÃO: Tela principal do diário - permite criar novas entradas e listar todas as entradas

import { ThemedText } from '@/components/themed-text'; // Componente de texto com tema
import { createEntry, DiaryEntry, listEntries } from '@/lib/db'; // Funções do banco de dados
import { pickImageAsync, uploadToBucket } from '@/lib/storage'; // Funções de seleção e upload de imagens
import { useAuth } from '@/providers/auth'; // Hook de autenticação
import { router } from 'expo-router'; // Router para navegação
import React, { useEffect, useState } from 'react'; // Hooks React
import { Alert, Button, FlatList, TextInput, TouchableOpacity, View } from 'react-native'; // Componentes React Native

export default function DiaryScreen() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]); // Lista de todas as entradas do diário
  const [title, setTitle] = useState(''); // Estado do campo título
  const [content, setContent] = useState(''); // Estado do campo conteúdo
  const [mediaUrl, setMediaUrl] = useState<string | null>(null); // URL da imagem selecionada (se houver)
  const [loading, setLoading] = useState(false); // Estado de carregamento (upload/salvamento)
  const { user } = useAuth(); // Pega dados do usuário logado

  // FUNÇÃO: Recarrega a lista de entradas do banco de dados
  const refresh = async () => {
    try {
      const data = await listEntries(); // Busca todas as entradas
      setEntries(data); // Atualiza estado com as entradas
    } catch (e: any) {
      Alert.alert('Erro', e.message); // Se houver erro, mostra alerta
    }
  };

  // EFEITO: Quando a tela carrega, busca as entradas
  useEffect(() => {
    refresh(); // Chama refresh ao montar o componente
  }, []);

  // FUNÇÃO: Abre galeria para selecionar imagem e faz upload
  const onPick = async () => {
    if (!user) return; // Se não tem usuário, não faz nada
    
    const picked = await pickImageAsync(); // Abre galeria
    if (!picked) return; // Se cancelou, não faz nada
    
    try {
      setLoading(true); // Ativa loading
      // Faz upload da imagem para Supabase Storage
      const url = await uploadToBucket('diary-media', picked, user.id);
      setMediaUrl(url); // Salva URL da imagem no estado
    } catch (e: any) {
      Alert.alert('Upload falhou', e.message); // Se houver erro, mostra alerta
    } finally {
      setLoading(false); // Desativa loading
    }
  };

  // FUNÇÃO: Cria nova entrada no diário
  const onCreate = async () => {
    try {
      setLoading(true); // Ativa loading
      
      // Cria entrada no banco de dados
      await createEntry({ 
        title, 
        content, 
        media_url: mediaUrl ?? undefined // URL da imagem ou undefined
      });
      
      // Limpa os campos do formulário
      setTitle('');
      setContent('');
      setMediaUrl(null);
      
      // Recarrega a lista de entradas
      await refresh();
    } catch (e: any) {
      Alert.alert('Erro', e.message); // Se houver erro, mostra alerta
    } finally {
      setLoading(false); // Desativa loading
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      {/* Título da seção de criação */}
      <ThemedText type="title">Novo registro</ThemedText>
      
      {/* Campo de título */}
      <TextInput 
        placeholder="Título" 
        value={title} 
        onChangeText={setTitle} // Atualiza estado quando digita
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }} 
      />
      
      {/* Campo de conteúdo (multilinha) */}
      <TextInput 
        placeholder="Conteúdo" 
        value={content} 
        onChangeText={setContent} // Atualiza estado quando digita
        multiline // Permite múltiplas linhas
        style={{ borderWidth: 1, padding: 12, borderRadius: 8, minHeight: 80 }} 
      />
      
      {/* Botão para selecionar imagem */}
      <Button 
        title={loading ? 'Carregando...' : mediaUrl ? 'Mídia selecionada' : 'Selecionar imagem'} 
        onPress={onPick} 
        disabled={loading} // Desabilita enquanto carrega
      />
      
      {/* Botão para salvar entrada */}
      <Button 
        title={loading ? 'Salvando...' : 'Salvar'} 
        onPress={onCreate} 
        disabled={loading || !title} // Desabilita se carregando ou sem título
      />

      {/* Título da seção de listagem */}
      <ThemedText type="title" style={{ marginTop: 16 }}>Minhas entradas</ThemedText>
      
      {/* Lista de entradas (FlatList renderiza apenas itens visíveis - performance) */}
      <FlatList
        data={entries} // Dados da lista
        keyExtractor={(item) => item.id} // Chave única de cada item
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />} // Espaçamento entre itens
        renderItem={({ item }) => (
          // Cada item da lista é clicável
          <TouchableOpacity 
            onPress={() => router.push({ pathname: '/entry/[id]', params: { id: item.id } })} // Navega para detalhes
            style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}
          >
            <ThemedText type="subtitle">{item.title}</ThemedText> {/* Título da entrada */}
            <ThemedText numberOfLines={2}>{item.content}</ThemedText> {/* Conteúdo (máx 2 linhas) */}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}




