import { StyleSheet, Text, View } from "react-native"
import BasicNotificaiton from "./BasicNotificaiton"
import ScheduleNotification from "./ScheduleNotification"
import { CustomThemeNotification } from "./CustomThemeNotification"
import { ForegroundService } from "./ForegroundService"
import RemotePushNotification from "./RemotePushNotification"

export const Index = () => {
    return (
        <View style={styles.container}>
            {/* <View style={{ height: 100, backgroundColor: '#3a1e1e', flexDirection: 'row', justifyContent: 'space-between', paddingTop: 20 }}>
                <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 40, fontWeight: 900 }}
                > Notifications Center
                </Text>
            </View> */}
            <BasicNotificaiton />

            <RemotePushNotification />

            <ScheduleNotification />

            <CustomThemeNotification />

            <ForegroundService />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        minHeight: 700,
        backgroundColor: "#b7bdc7",
    },
})