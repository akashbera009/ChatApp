import { StyleSheet, View } from "react-native"
import BasicNotificaiton from "./BasicNotificaiton"
import ScheduleNotification from "./ScheduleNotification"
import { CustomThemeNotification } from "./CustomThemeNotification"
import { ForegroundService } from "./ForegroundService"
import RemotePushNotification from "./RemotePushNotification"

export const Index = () => {
    return (
        <View style={styles.container}>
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
        paddingHorizontal: 16,
    },
})