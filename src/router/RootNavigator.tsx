import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { RootStackParamList } from '../utils/types';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from '../utils/navigationRef';
import HomePage from '../components/HomePage';
import ProductPage from '../modules/products/ProductPage';
import ProductDetails from '../modules/products/DetailsPage';
import GoogleLoginButton from '../modules/auth/Auth';
import Chats from '../modules/chats/Chats';
import RichTextEditor from '../modules/controlCenter/RichTextEditor';
import SagaExample from '../modules/controlCenter/sagaExample/SagaExample';
export const RootNavigator = () => {
    const Stack = createNativeStackNavigator<RootStackParamList>();

    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={HomePage} />
                <Stack.Screen name="ProductPage" component={ProductPage} />
                <Stack.Screen name="ProductDetails" component={ProductDetails} />
                <Stack.Screen name="Login" component={GoogleLoginButton} />
                <Stack.Screen name="Chats" component={Chats} />
                <Stack.Screen name="TextEditor" component={RichTextEditor} />
                <Stack.Screen name="SagaExample" component={SagaExample} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}