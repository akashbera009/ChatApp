import React, { useEffect, useMemo } from 'react';
import { Animated, StyleSheet, ViewStyle } from 'react-native';

interface ShimmerProps {
  style?: ViewStyle;
}

export const Shimmer: React.FC<ShimmerProps> = ({ style }) => {
  const animatedValue = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <Animated.View
      style={[
        styles.shimmer,
        style,
        {
          transform: [{ translateX }],
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  shimmer: {
    backgroundColor: '#E1E9EE',
    overflow: 'hidden',
    position: 'relative',
  },
});
