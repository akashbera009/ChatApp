import {  ScrollView, Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import { Index } from "./Notifications/Index";

const HomePage = ({ navigation }: { navigation: any }) => {

    return (
        <View style={{ flex: 1, backgroundColor: '#f72b2b' }}>
            <View style={{ height: 100, backgroundColor: '#3a1e1e', flexDirection: 'row', justifyContent: 'space-between' , paddingTop : 20 }}>
                <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 40, fontWeight: 900 }}
                > Notifications Center
                </Text>
            </View>
            <View style={{ flex: 1, backgroundColor: '#e27a7a' }}>
                <ScrollView>
                    <Index />
                </ScrollView>
            </View>
            <View style={{ backgroundColor: '#097d7f', height: 70, justifyContent: 'space-around', flexDirection: 'row', paddingBottom: 20 }}>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}>
                    <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', textAlign: 'center', fontWeight: 900 }}
                    >Login
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Chats')}>
                    <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', textAlign: 'center', fontWeight: 900 }}
                    >Chats
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Product')}>
                    <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', textAlign: 'center', fontWeight: 900 }}
                    >Products
                    </Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}
export default HomePage