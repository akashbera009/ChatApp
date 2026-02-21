import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageKeys = {
  USER_ID_KEY: "USER_ID",
  USER_NAME_KEY: "USER_NAME",
  FCM_TOKEN: "FCM_TOKEN",
} as const;

type StorageKey = typeof StorageKeys[keyof typeof StorageKeys];

const setItem = async <T>(key: StorageKey, value: T): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error(`Error setting ${key}`, error);
    throw error;
  }
};

const getItem = async <T>(key: StorageKey): Promise<T | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? (JSON.parse(jsonValue) as T) : null;
  } catch (error) {
    console.error(`Error getting ${key}`, error);
    return null;
  }
};

const removeItem = async (key: StorageKey): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key}`, error);
    throw error;
  }
};

const clearAll = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing storage', error);
    throw error;
  }
};

export const Storage = {
  setItem,
  getItem,
  removeItem,
  clearAll,
};