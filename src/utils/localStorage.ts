import { STORAGE_KEY } from "@/constants";

interface AppData {
  favorites: any[];
  history: any[];
  watched: any[];
  stats: any;
  playerSettings: any;
  searchHistory: string[];
}

export function getData(): AppData | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error getting data from localStorage", error);
    return null;
  }
}

export function saveData(data: AppData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving data to localStorage", error);
  }
}

export function updateData(newData: Partial<AppData>): void {
  if (typeof window === "undefined") return;
  try {
    const existingData = getData();
    const mergedData = { ...existingData, ...newData };
    saveData(mergedData as AppData);
  } catch (error) {
    console.error("Error updating data in localStorage", error);
  }
}
