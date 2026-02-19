import { nanoid } from 'nanoid'
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_ID_KEY = "USER_ID";
const USER_NAME_KEY = "USER_NAME";

export const getOrCreateUser = async () => {
    
    try {
        let userId = await AsyncStorage.getItem(USER_ID_KEY);
        let userName = await AsyncStorage.getItem(USER_NAME_KEY);
        
        if (!userId) {
            userId = nanoid()
            // userId = `${Date.now()} `
            userName = "User-" + userId.substring(0, 5);

            await AsyncStorage.setItem(USER_ID_KEY, userId);
            await AsyncStorage.setItem(USER_NAME_KEY, userName);
            console.log(userId, userName, "added ");

        }
        return { userId, userName };
    } catch (error) {
        console.log(error);
        // throw error
        return { userId: '', userName: '' };
    }

};