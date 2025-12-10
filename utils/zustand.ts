// import { createMMKV } from 'react-native-mmkv';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StateStorage } from "zustand/middleware";

// const storage = createMMKV(); necessita di una development build

export const zustandStorage: StateStorage = {
  setItem: (name, value) => {
    // return storage.set(name, value);
    return AsyncStorage.setItem(name, value);
  },
  getItem: async (name) => {
    // const value = storage.getString(name);
    // return value ?? null;
    const value = await AsyncStorage.getItem(name);
    return value ?? null;
  },
  removeItem: (name) => {
    // return storage.remove(name);
    return AsyncStorage.removeItem(name);
  },
};
