
export type Tab = 'tree' | 'search' | 'vault' | 'profile';

export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  birthYear: number;
  deathYear?: number;
  role?: string;
  imageUrl: string;
  isUser?: boolean;
  generation: number;
  spouseId?: string;
  parentIds?: string[];
}

export interface ArchiveItem {
  id: string;
  title: string;
  type: 'image' | 'audio' | 'pdf';
  date: string;
  thumbnail: string;
  collection: string;
}

export interface CensusRecord {
  id: string;
  title: string;
  count: string;
  icon: string;
}
