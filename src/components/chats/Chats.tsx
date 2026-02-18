import { ScrollView, Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import NotificationContainer from "../Notifications/BasicNotificaiton";
import GroupChat from "./GroupChat";

const Chats = ({ navigation }: { navigation: any }) => {
    return (
        <View style={{ flex: 1, backgroundColor: '#f2cfcf' }}>
            <View style={{ height: 100, backgroundColor: '#640737', flexDirection: 'row'  , alignItems : 'center', paddingTop :20 }}>
                   <TouchableOpacity onPress={() => navigation.pop()}>
                     <Text style={{ fontSize: 16, marginLeft: 20, fontWeight: 900 }}>
                       🔙
                     </Text>
                   </TouchableOpacity>
                   <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 5, fontWeight: 900 }}
                   >Chats
                   </Text>
                 </View>
            <GroupChat />
        </View>
    );
}
export default Chats