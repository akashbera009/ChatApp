import { ActivityIndicator, Dimensions, Image, ScrollView, Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import { Index } from "./Notifications/Index";
import ProductPage from "./products/ProductPage";
import Chats from "./chats/Chats";
import GoogleLoginButton from "./Auth";
import { useEffect, useRef, useState } from "react";
import Images from "../utils/localImage";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomePage = ({ navigation }: { navigation: any }) => {
    const screenWidth = Dimensions.get('window').width;
    const [activeIdx, setActiveIdx] = useState(1)
    const scrollViewRef = useRef<ScrollView | null>(null)

    const pages = [
        { text: 'Products', image: Images.Products },
        { text: 'Notificaiton', image: Images.Notification },
        { text: 'Chats', image: Images.chat },
        { text: 'others', image: Images.send },
        { text: 'Login', image: Images.login },
    ]
    useEffect(() => {
        setActiveIdx(2)
        scrollViewRef?.current?.scrollTo({
            x: 2 * screenWidth,
        })
    }, [])

    const position = useSharedValue(0);

    useEffect(() => {
        position.value = withTiming(
            (screenWidth / pages.length) * activeIdx,
            { duration: 150 }
        );
    }, [activeIdx]);

    const indicatorAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: position.value }],
    }));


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
    const { bottom } = useSafeAreaInsets()

    return (
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <View style={{ flex: 1, backgroundColor: '#f3d6d6' }}>
                <ScrollView
                    ref={scrollViewRef}
                    showsHorizontalScrollIndicator={false}
                    horizontal
                    pagingEnabled
                    onMomentumScrollEnd={e => {
                        const nextIdx = Math.round(e.nativeEvent.contentOffset.x / screenWidth)
                        console.log('scrol set idx ', nextIdx);
                        setActiveIdx(nextIdx)
                    }}
                >

                    <View style={{ width: screenWidth }}>
                        <ProductPage navigation={navigation} />
                    </View>

                    <View style={{ width: screenWidth }}>
                        <ScrollView>
                            <Index />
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
                        <Text>nothing page</Text>
                    </View>

                    <View style={{ width: screenWidth }}>
                        <GoogleLoginButton navigation={navigation} />
                    </View>

                </ScrollView>
            </View>

            {/* indicator */}
            <View style={{ width: '100%', height: 8, backgroundColor: '#097d7f' }}>
                <Animated.View style={[indicatorAnimatedStyle, { width: screenWidth / pages.length, height: '100%', backgroundColor: '#ffffff', borderRadius: 10 }]}>
                </Animated.View>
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