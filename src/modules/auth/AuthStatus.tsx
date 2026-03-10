import { FirebaseAuthTypes } from "@react-native-firebase/auth";
import React, { useState } from "react";
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
    Image,
} from "react-native";
import {
    LiquidGlassView,
    isLiquidGlassSupported,
} from '@callstack/liquid-glass';
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { createAnimatedComponent, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from "react-native-reanimated";


type AuthStatusScreenProps = {
    user: FirebaseAuthTypes.User,
    singOutFunction: () => void
}

export default function AuthStatus({ user, singOutFunction }: AuthStatusScreenProps) {
    const position = useSharedValue({ x: 0, y: 0 })

    const pan = Gesture
        .Pan()
        .onUpdate(e => {
            position.value = {
                x: e.translationX,
                y: e.translationY
            }
        })
        .onEnd(() => {
            position.value = {
                x: withDelay(300,
                    withSequence(
                        withSpring(0, {
                            stiffness: 150,
                            damping: 12,
                            mass: 1.2
                        }),
                    )),
                y: withDelay(300,
                    withSequence(
                        withSpring(0, {
                            stiffness: 150,
                            damping: 12,
                            mass: 1.2
                        })
                    ),
                )
            }
        })

    const movableStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: position.value.x, },
            { translateY: position.value.y }
        ]
    }))
    const [layoutHeight, setLayoutHeight] = useState(0)

    return (
        <GestureDetector gesture={pan}>
            <Animated.View
                style={[
                    movableStyle,
                    styles.outerLayer
                ]}>
                <LiquidGlassView
                    style={[
                        {
                            borderRadius: 20,
                            flex: 1,
                        },
                        !isLiquidGlassSupported && { backgroundColor: 'rgba(255,255,255,0.5)' },
                    ]}
                    interactive
                    effect="clear"
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {user?.photoURL &&
                            <Image source={{ uri: user?.photoURL }}
                                style={styles.profilePic} />
                        }
                        <Text style={styles.profileText}> {user?.displayName ?? ''}</Text>
                    </View>
                    <View
                        onLayout={(e) => {
                            const h1 = e?.nativeEvent?.layout?.height
                            if (h1) setLayoutHeight(h1)
                        }}
                        style={{ height: layoutHeight || 100 }}
                    >
                        <Text style={styles.statusText}>currentAuth Status : {user?.email ? 'Authenticated' : 'Not Authenticated'}</Text>
                        <Text style={styles.currentUserText}>email:  {user?.email || '"none"'} </Text>
                        <Text style={styles.currentUserText}>with uid : {user?.uid || '"No uid"'}</Text>
                    </View>

                    <View style={{ position: 'absolute', bottom: 10, left: 0, width: '90%' }}>
                        <TouchableOpacity style={[
                            {
                                justifyContent: 'center', alignItems: 'center', flexDirection: 'row',
                                backgroundColor: '#f3f3f3', padding: 8, borderRadius: 5,
                                marginHorizontal: 10, marginVertical: 8
                            }]} activeOpacity={0.8}
                            onPress={singOutFunction}>
                            <Image
                                source={{
                                    uri: "https://imgs.search.brave.com/Ndiql-xB1-NjzAGZHTRGetvz_rzm-Hlke_zjWglpntM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/aWNvbnMtcG5nLmZs/YXRpY29uLmNvbS8x/MjgvMTI4Ni8xMjg2/OTA3LnBuZw",
                                }}
                                style={styles.logo}
                            />
                            <Text style={[styles.text, { color: '#fe0505aa' }]}>singOut </Text>
                        </TouchableOpacity>
                    </View>
                </LiquidGlassView>

            </Animated.View>
        </GestureDetector>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    text: {
        fontSize: 16,
        fontWeight: "500",
        color: "#3C4043",
    },
    logo: {
        width: 20,
        height: 20,
        marginRight: 12,
    },
    profilePic: {
        height: 50,
        width: 50,
        borderRadius: 50,
        margin: 10
    },
    profileText: {
        fontSize: 16,
        color: '#b8fca0',
        fontWeight: 900,
    },
    statusText: {
        fontSize: 16,
        color: '#b8fca0',
        marginBottom: 10,
        fontWeight: 900,
        margin: 10
    },
    currentUserText: {
        fontSize: 14,
        color: '#ffffff',
        marginHorizontal: 10
    },
    outerLayer: {
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        maxHeight: 220,
        maxWidth: 320,
        margin: 20
    }
})