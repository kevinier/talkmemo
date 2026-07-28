export type MemoirStatus = 'recording' | 'transcribing' | 'processing' | 'completed' | 'failed';

export interface Memoir {
  id: string;
  userId: string;
  title: string;
  content: string;
  rawTranscript?: string;
  memoirDate?: string;
  recordedAt: string;
  durationSeconds: number;
  audioUrl: string;
  status: MemoirStatus;
  eraTag?: string;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  memoirId: string;
  name: string;
}

export type MediaType = 'photo' | 'video' | 'audio' | 'document';

export interface MediaAttachment {
  id: string;
  memoirId: string;
  type: MediaType;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  sortOrder: number;
  createdAt: string;
}

export interface Collection {
  id: string;
  userId: string;
  title: string;
  description?: string;
  coverUrl?: string;
  memoirCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionItem {
  id: string;
  collectionId: string;
  memoirId: string;
  sortOrder: number;
  createdAt: string;
}

export interface User {
  id: string;
  nickname: string;
  avatar?: string;
  phone: string;
  storageUsed: number;
  storageLimit: number;
  createdAt: string;
  updatedAt: string;
}

export type SortMode = 'entry_date' | 'memoir_date';
