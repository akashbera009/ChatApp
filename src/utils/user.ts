// import { nanoid } from 'nanoid'
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const USER_ID_KEY = "USER_ID";
// const USER_NAME_KEY = "USER_NAME";
// const FCM_TOKEN = "FCM_TOKEN";

// export const getOrCreateUser = async () => {

//     try {
//         let userId = await AsyncStorage.getItem(USER_ID_KEY);
//         let userName = await AsyncStorage.getItem(USER_NAME_KEY);
//         let fcmToken = await AsyncStorage.getItem(FCM_TOKEN);

//         if (!userId || !userName) {
//             // userId = nanoid()
//             userId = `${Date.now()}`
//             // console.log('user ');

//             userName = "User-" + fcmToken?.substring(0, 5);

//             await AsyncStorage.setItem(USER_ID_KEY, userId);
//             await AsyncStorage.setItem(USER_NAME_KEY, userName);
//             if (fcmToken)
//                 await AsyncStorage.setItem(FCM_TOKEN, fcmToken);
//             if (userId && userName && fcmToken)
//                 console.log(userId, userName, fcmToken, "added ");

//         }
//         return { userId, userName, fcmToken };
//     } catch (error) {
//         console.error(error);
//         // throw error
//         return { userId: '', userName: '', fcmToken: '' };
//     }

//     // AsyncStorage.removeItem(USER_ID_KEY)
//     // AsyncStorage.removeItem(USER_NAME_KEY)
//     // AsyncStorage.removeItem(FCM_TOKEN)
// };


import { Storage, StorageKeys } from './storage';
// import { nanoid } from 'nanoid';

export const getOrCreateUser = async () => {
    try {
        let userId = await Storage.getItem<string>(StorageKeys.USER_ID_KEY);
        let userName = await Storage.getItem<string>(StorageKeys.USER_NAME_KEY);
        let fcmToken = await Storage.getItem<string>(StorageKeys.FCM_TOKEN);

        if (!userId || !userName) {
            userId = `${Date.now()}`; // or nanoid()

            // Ensure we have latest FCM token
            if (!fcmToken) {
                fcmToken = await Storage.getItem<string>(StorageKeys.FCM_TOKEN);
            }

            userName = `User-${fcmToken?.substring(0, 5) ?? userId.slice(-5)}`;

            await Promise.all([
                Storage.setItem(StorageKeys.USER_ID_KEY, userId),
                Storage.setItem(StorageKeys.USER_NAME_KEY, userName),
            ]);

            console.log('User created:', userId, userName);
        }

        return { userId, userName, fcmToken };
    } catch (error) {
        console.error('getOrCreateUser error:', error);
        return { userId: '', userName: '', fcmToken: '' };
    }
};