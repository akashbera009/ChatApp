import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import ControlCenterBottomSheet from './ControlCenterBottomSheet';
import { Portal } from '@gorhom/portal'
import KeyboardPlayground from './KeyboardPlayground';
import PaperComponent from './PaperComponent';

// android/app/src/main/java/com/yourapp/KeyboardManagerModule.java
// android/app/src/main/java/com/yourapp/KeyboardManagerPackage.java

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
      <PaperComponent/>
      <KeyboardPlayground />
    </View>

    //   <TouchableOpacity style={styles.button} onPress={handelOpen}>
    //     <Text style={styles.text}>Open Control Center</Text>
    //   </TouchableOpacity>

    //   <Portal hostName='safe'>
    //     {isSheetOpen &&
    //       <ControlCenterBottomSheet onClose={handleClose} />
    //     }
    //   </Portal>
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