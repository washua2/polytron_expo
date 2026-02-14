import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet, Animated, Easing, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export type RadarPulseProps = {
  size?: number;
  dotSize?: number;
  color?: string;
  waves?: number;
  durationMs?: number;
  borderWidth?: number;
  backgroundRings?: number;
  ringColor?: string;
  centerDot?: boolean;
  style?: ViewStyle;
};

/**
 * 点扩散雷达动画（脉冲扩散）
 * - 多个同心圆从中心向外扩散并逐渐透明
 */
export const RadarPulse: React.FC<RadarPulseProps> = ({
  size = 220,
  dotSize=size*0.08,
  color = '#22c55e',
  waves = 4,
  durationMs = 2600,
  borderWidth = 2,
  backgroundRings = 3,
  ringColor = 'rgba(255,255,255,0.15)',
  centerDot = true,
  style,
}) => {
  const animatedValues = useMemo(() => {
    return Array.from({ length: Math.max(1, waves) }, () => new Animated.Value(0));
  }, [waves]);

  useEffect(() => {
    const animations = animatedValues.map((val, index) => {
      const delay = (index * durationMs) / animatedValues.length;
      const animateOne = () => {
        val.setValue(0);
        Animated.timing(val, {
          toValue: 1,
          duration: durationMs,
          delay,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start(() => {
          // 循环播放
          animateOne();
        });
      };
      return animateOne();
    });
    return () => {
      animatedValues.forEach(v => v.stopAnimation(() => v.setValue(0)));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animatedValues, durationMs]);

  const containerStyle: ViewStyle = useMemo(
    () => ({ width: size, height: size, borderRadius: size / 2 }),
    [size]
  );

  const baseCircleStyle: ViewStyle = useMemo(
    () => ({
      position: 'absolute',
      left: 0,
      top: 0,
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth,
      borderColor: color,
    }),
    [size, borderWidth, color]
  );

  return (
    <View style={[styles.pulseContainer, containerStyle, style]}>
      {/* 容器内渐变背景（增强雷达氛围） */}
      <LinearGradient
        pointerEvents="none"
        colors={[`${color}26`, `${color}0F`, 'transparent']}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      {/* 背景静态环 */}
      {Array.from({ length: Math.max(0, backgroundRings) }).map((_, i) => {
        const ratio = (i + 1) / (backgroundRings + 1);
        const ringSize = size * ratio;
        const offset = (size - ringSize) / 2;
        return (
          <View
            key={`bg-${i}`}
            style={[
              styles.bgRing,
              {
                width: ringSize,
                height: ringSize,
                left: offset,
                top: offset,
                borderRadius: ringSize / 2,
                borderColor: ringColor,
              },
            ]}
          />
        );
      })}

      {/* 动态脉冲环 */}
      {animatedValues.map((val, i) => {
        const scale = val.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] });
        const opacity = val.interpolate({ inputRange: [0, 0.7, 1], outputRange: [0.6, 0.22, 0] });
        return (
          <Animated.View
            key={`wave-${i}`}
            style={[
              baseCircleStyle,
              {
                opacity,
                transform: [{ scale }],
              },
            ]}
          />
        );
      })}

      {/* 中心点 */}
      {centerDot && (
          <View className='absolute items-center justify-center w-full h-full'>
            <View
                style={{
                  position: 'absolute',
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize,
                  backgroundColor: color,
                  shadowColor: color,
                  shadowOpacity: 0.5,
                  shadowRadius: 6,
                  shadowOffset: { width: 0, height: 0 },
                  elevation: 4,
                }}
            />
          </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pulseContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bgRing: {
    position: 'absolute',
    borderWidth: 1,
  },
});


