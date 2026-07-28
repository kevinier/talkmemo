import React from 'react';
import Feather from '@expo/vector-icons/Feather';

export type IconName =
  | 'search'
  | 'mic'
  | 'book-open'
  | 'library'
  | 'user'
  | 'x'
  | 'more-horizontal'
  | 'play'
  | 'pause'
  | 'chevron-down'
  | 'chevron-right'
  | 'chevron-left'
  | 'arrow-left'
  | 'plus'
  | 'edit-3'
  | 'alert-circle'
  | 'rotate-ccw'
  | 'home'
  | 'download'
  | 'share-2'
  | 'trash-2'
  | 'link'
  | 'file-text'
  | 'image'
  | 'hard-drive'
  | 'bell'
  | 'info'
  | 'help-circle'
  | 'book'
  | 'notebook-pen';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

const iconMap: Record<IconName, string> = {
  'search': 'search',
  'mic': 'mic',
  'book-open': 'book-open',
  'library': 'book',
  'user': 'user',
  'x': 'x',
  'more-horizontal': 'more-horizontal',
  'play': 'play',
  'pause': 'pause',
  'chevron-down': 'chevron-down',
  'chevron-right': 'chevron-right',
  'chevron-left': 'chevron-left',
  'arrow-left': 'arrow-left',
  'plus': 'plus',
  'edit-3': 'edit-3',
  'alert-circle': 'alert-circle',
  'rotate-ccw': 'rotate-ccw',
  'home': 'home',
  'download': 'download',
  'share-2': 'share-2',
  'trash-2': 'trash-2',
  'link': 'link',
  'file-text': 'file-text',
  'image': 'image',
  'hard-drive': 'hard-drive',
  'bell': 'bell',
  'info': 'info',
  'help-circle': 'help-circle',
  'book': 'book',
  'notebook-pen': 'edit',
};

export default function Icon({ name, size = 24, color = '#000' }: IconProps) {
  const featherName = iconMap[name] || name;
  return <Feather name={featherName as any} size={size} color={color} />;
}
