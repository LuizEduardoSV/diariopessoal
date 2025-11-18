// ARQUIVO: app/entry/[id].tsx
// FUNÇÃO: Tela de detalhes de uma entrada - mostra título, imagem, conteúdo e permite excluir
// O [id] na rota significa que é uma rota dinâmica (ex: /entry/123, /entry/456)

import { ThemedText } from '@/components/themed-text'; // Componente de texto com tema
import { deleteEntry, DiaryEntry, getEntry } from '@/lib/db'; // Funções do banco de dados
import { router, useLocalSearchParams } from 'expo-router'; // Router e hook para pegar parâmetros da URL
import React, { useEffect, useState } from 'react'; // Hooks React
import { Alert, Button, Image, View } from 'react-native'; // Componentes React Native

export default function EntryDetail() {
  // Pega o ID da entrada da URL (ex: se URL é /entry/123, id = "123")
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const [entry, setEntry] = useState<DiaryEntry | null>(null); // Estado da entrada carregada

  // EFEITO: Quando a tela carrega ou o ID muda, busca os dados da entrada
  useEffect(() => {
    (async () => {
      try {
        const data = await getEntry(id); // Busca entrada pelo ID no banco
        setEntry(data); // Atualiza estado com os dados
      } catch (e: any) {
        Alert.alert('Erro', e.message); // Se houver erro, mostra alerta
      }
    })();
  }, [id]); // Executa quando o ID muda

  // FUNÇÃO: Deleta a entrada e volta para a tela anterior
  const onDelete = async () => {
    try {
      await deleteEntry(id); // Deleta entrada no banco
      router.back(); // Volta para a tela anterior
    } catch (e: any) {
      Alert.alert('Erro', e.message); // Se houver erro, mostra alerta
    }
  };

  // Se ainda não carregou a entrada, não renderiza nada
  if (!entry) return null;

  return (
    <View style={{ flex: 1, gap: 12, padding: 16 }}>
      {/* Título da entrada */}
      <ThemedText type="title">{entry.title}</ThemedText>
      
      {/* Imagem da entrada (só mostra se tiver URL) */}
      {entry.media_url ? (
        <Image 
          source={{ uri: entry.media_url }} // URL da imagem do Supabase Storage
          style={{ width: '100%', height: 200, borderRadius: 8 }} 
        />
      ) : null}
      
      {/* Conteúdo da entrada */}
      <ThemedText>{entry.content}</ThemedText>
      
      {/* Botão para excluir entrada */}
      <Button title="Excluir" onPress={onDelete} />
    </View>
  );
}




