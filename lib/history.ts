export interface HistoryItem {
  id: string;
  imageUrls: string[];
  style: string;
  styleId: string;
  timestamp: number;
  thumbnail: string;
}

const HISTORY_KEY = 'studioai_history';

export function getHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveToHistory(item: Omit<HistoryItem, 'id' | 'timestamp'>): HistoryItem {
  const newItem: HistoryItem = {
    ...item,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  const history = getHistory();
  history.unshift(newItem);
  // Keep only last 50 items
  const trimmed = history.slice(0, 50);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  return newItem;
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
