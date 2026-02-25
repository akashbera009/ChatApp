import React, { Dispatch, SetStateAction, useCallback, useRef } from 'react';
import { Text, StyleSheet, View, Pressable } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
type ControlCenterBottomSheetPropType = {
    onClose: () => void
}
const ControlCenterBottomSheet = ({ onClose }: ControlCenterBottomSheetPropType) => {
    const bottomSheetRef = useRef<BottomSheet>(null);

    const handleSheetChanges = useCallback(async (idx: number) => {
        if (idx === -1) {
            await bottomSheetRef?.current?.close()
            onClose()
        }
    }, [onClose])
    const handleSheetClose = useCallback(async () => {
        await bottomSheetRef?.current?.close()
        setTimeout(() => {
            onClose()
        }, 300);
    }, [onClose])

    return (
        <>
            <View style={StyleSheet.absoluteFill}>
                <Pressable style={styles.overlay} onPress={handleSheetClose} />
            </View>
            <BottomSheet
                ref={bottomSheetRef}
                onChange={handleSheetChanges}
                enablePanDownToClose={true}
            >
                <BottomSheetView style={styles.contentContainer}>
                    <Text>Awesome 🎉</Text>
                    <Text>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illo commodi quo cumque animi, molestias ut recusandae, aperiam non quibusdam obcaecati aspernatur vel tempore cum eos, reprehenderit ea veniam in. Ipsum omnis fugiat nemo explicabo eligendi esse atque rerum! Reiciendis, ullam? Laudantium sit corporis sed perferendis. Repellendus a quos delectus aliquid deleniti omnis tempora reiciendis officiis tempore, quidem obcaecati, nesciunt nihil minima ea temporibus ratione esse aperiam dignissimos eveniet facere dolor est in alias nulla. Quas quidem esse voluptatem porro. Quos autem omnis modi odio esse expedita, qui voluptatem, animi aliquid error suscipit molestias quidem hic est ab numquam illo aliquam.</Text>
                    <Text>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illo commodi quo cumque animi, molestias ut recusandae, aperiam non quibusdam obcaecati aspernatur vel tempore cum eos, reprehenderit ea veniam in. Ipsum omnis fugiat nemo explicabo eligendi esse atque rerum! Reiciendis, ullam? Laudantium sit corporis sed perferendis. Repellendus a quos delectus aliquid deleniti omnis tempora reiciendis officiis tempore, quidem obcaecati, nesciunt nihil minima ea temporibus ratione esse aperiam dignissimos eveniet facere dolor est in alias nulla. Quas quidem esse voluptatem porro. Quos autem omnis modi odio esse expedita, qui voluptatem, animi aliquid error suscipit molestias quidem hic est ab numquam illo aliquam.</Text>
                </BottomSheetView>
            </BottomSheet>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'grey',
    },
    contentContainer: {
        flex: 1,
        padding: 36,
        alignItems: 'center',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0000005b',
    },
});

export default ControlCenterBottomSheet;