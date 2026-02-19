import { Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import GroupChat from "./GroupChat";
import notifee, { AndroidImportance, TimestampTrigger, TriggerType } from '@notifee/react-native';

const Chats = ({ navigation }: { navigation: any }) => {
  const scheduleGroupMessage = async (time: number) => {
    const punchTime = Date.now()
    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: punchTime + time,
    };

    const channelId = await notifee.createChannel({
      id: 'chats',
      name: 'Chats Channel',
      importance: AndroidImportance.HIGH
    });
    await notifee.createTriggerNotification({
      title: 'Chat from a user',
      body: `Scheduled at ${new Date(punchTime).toLocaleTimeString()}`,
      android: {
        channelId,
        pressAction: { id: 'default' },
        importance: AndroidImportance.HIGH,
        autoCancel: false,
        timestamp: Date.now() - 50000, // 8 minutes ago
        showTimestamp: true,
        // showChronometer: true,
        actions: [
          {
            title: 'mark as read',
            pressAction: { id: 'mark-read' }
          },
          {
            title: 'open chat',
            pressAction: { id: 'chats' }
          },
          {
            title: 'reply',
            pressAction: { id: 'reply' },
            // input : true
            input: {
              allowFreeFormInput: true,
              choices: ['yes', 'no', 'maybe'],
              editableChoices: true,
              placeholder: 'Reply to Sarah...'
            },

          }
        ],
      },
    }, trigger
    )
  }
  return (
    <View style={{ flex: 1, backgroundColor: '#f2cfcf' }}>
      <View style={{ height: 100, backgroundColor: '#016e63', flexDirection: 'row', alignItems: 'center', paddingTop: 20 }}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Text style={{ fontSize: 16, marginLeft: 20, fontWeight: 900 }}>
            🔙
          </Text>
        </TouchableOpacity>
        <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 5, fontWeight: 900 }}
        >Chats
        </Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity onPress={() => scheduleGroupMessage(500)}
          style={{ flex: .5, height: 44, backgroundColor: '#eaab1a', justifyContent: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', marginLeft: 5, fontWeight: 900 }}
          >quick chat notification
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => scheduleGroupMessage(3000)}
          style={{ flex: .5, height: 45, backgroundColor: '#02c2d7', justifyContent: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', marginLeft: 10, fontWeight: 900 }}
          >Schedule a chat notificaiton
          </Text>
        </TouchableOpacity>
      </View>

      <GroupChat />

    </View>
  );
}
export default Chats