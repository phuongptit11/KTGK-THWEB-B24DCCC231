import type { KhóaHọc } from '@/models/khoaHoc';

const STORAGE_KEY = 'khóaHọcList';

export function getKhóaHọcList(): KhóaHọc[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveKhóaHọcList(data: KhóaHọc[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addKhóaHọc(khóaHọc: KhóaHọc): void {
  const list = getKhóaHọcList();
  list.push(khóaHọc);
  saveKhóaHọcList(list);
}

export function updateKhóaHọc(id: string, updated: KhóaHọc): void {
  const list = getKhóaHọcList();
  const index = list.findIndex(item => item.id === id);
  if (index > -1) {
    list[index] = updated;
    saveKhóaHọcList(list);
  }
}

export function deleteKhóaHọc(id: string): void {
  const list = getKhóaHọcList();
  const newList = list.filter(item => item.id !== id);
  saveKhóaHọcList(newList);
}