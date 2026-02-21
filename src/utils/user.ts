import { nanoid } from 'nanoid'
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_ID_KEY = "USER_ID";
const USER_NAME_KEY = "USER_NAME";
const FCM_TOKEN = "FCM_TOKEN";

export const getOrCreateUser = async () => {

    try {
        let userId = await AsyncStorage.getItem(USER_ID_KEY);
        let userName = await AsyncStorage.getItem(USER_NAME_KEY);
        let fcmToken = await AsyncStorage.getItem(FCM_TOKEN);

        if (!userId || !userName) {
            // userId = nanoid()
            userId = `${Date.now()}`
            // console.log('user ');
            
            userName = "User-" + fcmToken?.substring(0, 5);

            await AsyncStorage.setItem(USER_ID_KEY, userId);
            await AsyncStorage.setItem(USER_NAME_KEY, userName);
            if (fcmToken)
                await AsyncStorage.setItem(FCM_TOKEN, fcmToken);
            if (userId && userName && fcmToken)
                console.log(userId, userName, fcmToken, "added ");

        }
        return { userId, userName, fcmToken };
    } catch (error) {
        console.error(error);
        // throw error
        return { userId: '', userName: '', fcmToken: '' };
    }

    // AsyncStorage.removeItem(USER_ID_KEY)
    // AsyncStorage.removeItem(USER_NAME_KEY)
    // AsyncStorage.removeItem(FCM_TOKEN)
};