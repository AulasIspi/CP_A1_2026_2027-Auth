
import User from '@/model/user';
import * as SecureStore from 'expo-secure-store';

const key = "001"

async function create(value : User) {
  await SecureStore.setItemAsync(key, JSON.stringify(value));
}

async function remove(){
  await SecureStore.deleteItemAsync(key);
}

async function read() : Promise<User | null> {
  let result = await SecureStore.getItemAsync(key);
  if (result) {
     return JSON.parse(JSON.stringify(result));
  } 
  return null
}

export { create, read, remove };

