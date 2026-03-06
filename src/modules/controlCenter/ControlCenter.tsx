import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import ControlCenterBottomSheet from './ControlCenterBottomSheet';
import { Portal } from '@gorhom/portal'
import CounterScreen from './Counter';

const ControlCenter: React.FC = () => {
  const handleClose = () => {
    setIsSheetOpen(false)
  };
  const handelOpen = () => {
    setIsSheetOpen(true)
  };

  const [isSheetOpen, setIsSheetOpen] = useState(false)
  return (
    <View style={styles.wrapper}>

      <CounterScreen/>
      <TouchableOpacity style={styles.button} onPress={handelOpen}>
        <Text style={styles.text}>Open Control Center</Text>
      </TouchableOpacity>

      <Portal hostName='safe'>
        {isSheetOpen &&
          <ControlCenterBottomSheet onClose={handleClose} />
        }
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 16
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ControlCenter;