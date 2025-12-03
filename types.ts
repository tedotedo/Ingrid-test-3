export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface NavItem {
  label: string;
  href: string; // Used for hash navigation or external
  isAction?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  PROFILE = 'PROFILE',
  NEWS = 'NEWS',
  SCULPTURE = 'SCULPTURE',
  PAINTING = 'PAINTING',
  ARCHIVE = 'ARCHIVE',
  CONTACT = 'CONTACT'
}