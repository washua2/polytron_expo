import React, { useEffect, useRef } from 'react';
import { Animated, View, ViewStyle } from 'react-native';

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: ViewStyle;
  children?: React.ReactNode;
  animationType?: 'pulse' | 'wave' | 'none';
  duration?: number;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
  children,
  animationType = 'pulse',
  duration = 1000,
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animationType === 'none') return;

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: duration,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: duration,
          useNativeDriver: false,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [animationType, duration, animatedValue]);

  const getAnimatedStyle = () => {
    if (animationType === 'none') {
      return {
        backgroundColor: '#f0f0f0',
      };
    }

    if (animationType === 'pulse') {
      return {
        backgroundColor: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['#f0f0f0', '#e0e0e0'],
        }),
      };
    }

    if (animationType === 'wave') {
      return {
        backgroundColor: '#f0f0f0',
        opacity: animatedValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0.3, 0.7, 0.3],
        }),
      };
    }

    return { backgroundColor: '#f0f0f0' };
  };

  if (children) {
    return (
      <Animated.View
        style={[
          {
            width,
            height,
            borderRadius,
            overflow: 'hidden',
          },
          getAnimatedStyle(),
          style,
        ]}
      >
        {children}
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
        },
        getAnimatedStyle(),
        style,
      ]}
    />
  );
};

// 预设的骨架屏组件
export const SkeletonText: React.FC<{
  lines?: number;
  width?: number | string;
  height?: number;
  style?: ViewStyle;
}> = ({ lines = 1, width = '100%', height = 16, style }) => {
  if (lines === 1) {
    return <Skeleton width={width} height={height} style={style} />;
  }

  return (
    <View style={[{ gap: 8 }, style]}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 ? '75%' : width}
          height={height}
        />
      ))}
    </View>
  );
};

export const SkeletonCard: React.FC<{
  width?: number | string;
  height?: number | string;
  style?: ViewStyle;
}> = ({ width = '100%', height = 200, style }) => {
  return (
    <View style={[{ padding: 16, gap: 12 }, style]}>
      <Skeleton width={width} height={height} borderRadius={12} />
      <SkeletonText lines={2} width="80%" />
      <SkeletonText lines={1} width="60%" />
    </View>
  );
};

export const SkeletonAvatar: React.FC<{
  size?: number;
  style?: ViewStyle;
}> = ({ size = 40, style }) => {
  return (
    <Skeleton
      width={size}
      height={size}
      borderRadius={size / 2}
      style={style}
    />
  );
};

export default Skeleton;
