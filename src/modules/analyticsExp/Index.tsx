import analytics from '@react-native-firebase/analytics';
import { useCallback, useEffect } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { logButtonPress } from '../../utils/analytics';

export default function Index() {
    const getAppInstanceId = useCallback(async () => {
        const appInstanceId = await analytics().getAppInstanceId()
        console.log('app instance id is ', appInstanceId)
    }, [])
    useEffect(() => {
        getAppInstanceId()
    }, [])
    const buttonPress = () => {
        logButtonPress('button_clicked_2','LoginScreen')
    }
    return (
        <View>
            <Text>Analytics</Text>
            <TouchableOpacity onPress={buttonPress}>
                <Text>Press Button</Text>
            </TouchableOpacity>
            <Button
                title="Add To Basket"
                onPress={async () =>
                    await analytics().logEvent('basket', {
                        id: 3745092,
                        item: 'mens grey t-shirt',
                        description: ['round neck', 'long sleeved'],
                        size: 'L',
                    })
                }
            />
            <Button
                title="Press me"
                // Logs in the firebase analytics console as "select_content" event
                // only accepts the two object properties which accept strings.
                onPress={async () =>
                    await analytics().logSelectContent({
                        content_type: 'clothing',
                        item_id: 'abcd',
                    })
                }
            />
        </View>
    )
}