// ARQUIVO: lib/storage.ts
// FUNÇÃO: Funções para selecionar imagens da galeria e fazer upload para Supabase Storage

import { supabase } from '@/lib/supabase'; // Cliente Supabase
import { decode } from 'base64-arraybuffer'; // Converte base64 para ArrayBuffer (formato necessário para upload)
import * as FileSystem from 'expo-file-system'; // Acessa sistema de arquivos do dispositivo
import * as ImagePicker from 'expo-image-picker'; // Abre galeria de imagens

// Tipo que representa uma mídia selecionada
export type PickedMedia = {
  uri: string; // Caminho local da imagem no dispositivo
  mimeType: string | null; // Tipo MIME (ex: "image/jpeg")
  fileName: string; // Nome do arquivo
};

// FUNÇÃO: Abre a galeria para o usuário selecionar uma imagem
export async function pickImageAsync(): Promise<PickedMedia | null> {
  // Solicita permissão para acessar a galeria
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return null; // Se negou permissão, retorna null
  
  // Abre a galeria de imagens
  const result = await ImagePicker.launchImageLibraryAsync({ 
    mediaTypes: ImagePicker.MediaTypeOptions.Images, // Apenas imagens (não vídeos)
    quality: 0.9 // Qualidade da imagem (0.9 = 90%)
  });
  
  if (result.canceled) return null; // Se cancelou, retorna null
  
  const asset = result.assets[0]; // Pega a primeira imagem selecionada
  const fileName = asset.fileName ?? `image_${Date.now()}.jpg`; // Nome do arquivo ou gera um nome único
  
  return { 
    uri: asset.uri, // Caminho local da imagem
    mimeType: asset.mimeType ?? null, // Tipo MIME
    fileName // Nome do arquivo
  };
}

// FUNÇÃO: Faz upload da imagem para o Supabase Storage e retorna URL pública
export async function uploadToBucket(bucket: string, file: PickedMedia, userId: string): Promise<string> {
  const fileExt = file.fileName.split('.').pop(); // Extrai extensão do arquivo (ex: "jpg")
  const path = `${userId}/${Date.now()}.${fileExt ?? 'jpg'}`; // Cria caminho único: userId/timestamp.extensão
  
  // Lê o arquivo do dispositivo e converte para base64
  const fileBase64 = await FileSystem.readAsStringAsync(file.uri, { encoding: 'base64' as const });
  
  // Converte base64 para ArrayBuffer (formato necessário para upload no Supabase)
  const arrayBuffer = decode(fileBase64);
  
  // Faz upload para o bucket do Supabase Storage
  const { data, error } = await supabase.storage
    .from(bucket) // Nome do bucket (ex: "diary-media")
    .upload(path, arrayBuffer, { // Caminho e dados do arquivo
      contentType: file.mimeType ?? 'application/octet-stream', // Tipo MIME do arquivo
      upsert: false, // Não sobrescreve se arquivo já existir
    });
  
  if (error) throw error; // Se houver erro, lança exceção
  
  // Gera URL pública do arquivo para acesso
  const { data: pub } = supabase.storage.from(bucket).getPublicUrl(data.path);
  return pub.publicUrl; // Retorna URL pública da imagem
}


