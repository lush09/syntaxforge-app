const STORAGE_KEYS = {
  DRAFT: 'markdown-editor-draft',
  THEME: 'markdown-editor-theme',
} as const;

export const saveDraft = (content: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.DRAFT, content);
  } catch (error) {
    console.error('Error saving draft:', error);
  }
};

export const loadDraft = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEYS.DRAFT) || '';
  } catch (error) {
    console.error('Error loading draft:', error);
    return '';
  }
};

export const saveTheme = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const loadTheme = (): 'light' | 'dark' => {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    return (savedTheme === 'dark' || savedTheme === 'light') ? savedTheme : 'light';
  } catch (error) {
    console.error('Error loading theme:', error);
    return 'light';
  }
}; 