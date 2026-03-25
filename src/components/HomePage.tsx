import { ActivityIndicator, Dimensions, Image, ScrollView, Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import NotificationIndex from "../modules/Notifications/NotificationIndex";
import ProductPage from "../modules/products/ProductPage";
import Chats from "../modules/chats/Chats";
import Auth from "../modules/auth/Auth";
import { useEffect, useRef, useState } from "react";
import Images from "../utils/localImage";
import Animated, { useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, withClamp, withDecay, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ControlCenter from "../modules/controlCenter/ControlCenter";

const HomePage = ({ navigation }: { navigation: any }) => {
    const { top, bottom } = useSafeAreaInsets()
    const screenWidth = Dimensions.get('window').width;
    const [activeIdx, setActiveIdx] = useState(1)
    const scrollViewRef = useRef<ScrollView | null>(null)

    const pages = [
        { text: 'Products', image: Images.Products, backgroundColor: '#1e203a', },
        { text: 'Notificaiton', image: Images.Notification, backgroundColor: '#3a1e1e' },
        { text: 'Chats', image: Images.chat, backgroundColor: '#016e63' ,  },
        { text: 'Control Center', image: Images.send, backgroundColor: '#035f24' },
        { text: 'Login', image: Images.login, backgroundColor: '#568ee2' },
    ]
    useEffect(() => {
        setActiveIdx(3)
        scrollViewRef?.current?.scrollTo({
            x: 3 * screenWidth,
        })
    }, [])


    // for socket connection 
    const [socketOpen, setSocketOpen] = useState(false)
    const socketTimerRef = useRef<number>(null)
    useEffect(() => {
        if (activeIdx == 2) {
            if (socketTimerRef?.current) {
                clearTimeout(socketTimerRef?.current)
                socketTimerRef.current = null;
            }
            setSocketOpen(true)
        } else {
            socketTimerRef.current = setTimeout(() => {
                setSocketOpen(false)
                socketTimerRef.current = null
            }, 1000)
        }
    }, [activeIdx])

    // animations
    const position = useSharedValue(0);
    const indicatorWidth = screenWidth / pages.length

    const indicatorAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: position.value }],
    }));

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            position.value =
                (event.contentOffset.x / screenWidth) * indicatorWidth;
        },
    });
    return (
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
                <View style={{
                    flexDirection: 'row', justifyContent: 'space-between',
                    height: 50 + top, paddingTop: top - 20,
                    backgroundColor: pages[activeIdx].backgroundColor
                }}>
                    <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 20, fontWeight: 900 }}>
                        {pages[activeIdx].text}
                    </Text>
                </View>
                <Animated.ScrollView
                    ref={scrollViewRef}
                    showsHorizontalScrollIndicator={false}
                    horizontal
                    pagingEnabled
                    onScroll={scrollHandler}
                    scrollEventThrottle={16}
                    onMomentumScrollEnd={e => {
                        const nextIdx = Math.round(e.nativeEvent.contentOffset.x / screenWidth)
                        setActiveIdx(nextIdx)
                    }}
                >

                    <View style={{ width: screenWidth }}>
                        <ProductPage navigation={navigation} />
                    </View>

                    <View style={{ width: screenWidth }}>
                        <ScrollView>
                            <NotificationIndex />
                        </ScrollView>
                    </View>

                    <View style={{ width: screenWidth }}>
                        {socketOpen ?
                            <Chats navigation={navigation} />
                            :
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <ActivityIndicator size='large' />
                            </View>
                        }
                    </View>

                    <View style={{ width: screenWidth }}>
                        <ControlCenter/>
                    </View>

                    <View style={{ width: screenWidth }}>
                        < Auth navigation={navigation} />
                    </View>

                </Animated.ScrollView>
            </View>

            {/* indicator */}
            <View style={{ width: '100%', height: 8, backgroundColor: '#097d7f' }}>
                <Animated.View style={[indicatorAnimatedStyle, { width: screenWidth / pages.length, height: '100%', backgroundColor: '#ffffff', borderRadius: 10 }]} />
            </View>

            <View style={{ backgroundColor: '#097d7f', height: 50 + bottom, justifyContent: 'space-around', flexDirection: 'row', paddingBottom: 20 }}>
                {pages.map((item, idx) => (
                    <TouchableOpacity key={idx}
                        onPress={() => {
                            setActiveIdx(idx)
                            console.log('touch set idx ', idx);
                            scrollViewRef?.current?.scrollTo({
                                x: idx * screenWidth,
                                animated: true
                            })
                        }}>
                        <Image
                            style={{ height: 30, width: 30, tintColor: '#ffffff', marginVertical: 'auto' }}
                            source={item?.image} />
                    </TouchableOpacity>
                ))}
            </View>

        </View >
    );
}
export default HomePage