import React, {useCallback, useMemo, useRef, useState} from 'react';
import {View, TouchableOpacity} from 'react-native';
import {scaleFont} from '@/styles/common';

export type ControlDirection = 'up' | 'down' | 'left' | 'right' | 'center';

export interface ControlPadProps {
    size?: number; // 组件直径（未缩放前值）
    dotSize?: number;
    bgColor?: string;
    dotColor?: string;
    repeatMs?: number; // 长按重复发送间隔
    onDirection?: (direction: ControlDirection) => void;
}

export default function ControlPad({
    size = 220,
    dotSize: dotSizeRaw = 10,
    bgColor = '#EEF1F5',
    dotColor = '#6B7C93',
    repeatMs = 200,
    onDirection,
}: ControlPadProps) {
    const area = useMemo(() => scaleFont(size), [size]);
    const dotSize = useMemo(() => scaleFont(dotSizeRaw), [dotSizeRaw]);
    const edgeTouch = useMemo(() => scaleFont(84), []);
    const intervalRef = useRef<any>(null);
    const [current, setCurrent] = useState('');

    const send = useCallback((d: ControlDirection) => {
        onDirection && onDirection(d);
    }, [onDirection]);

    const start = useCallback((d: ControlDirection) => {
        setCurrent(d.toUpperCase());
        send(d);
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => send(d), repeatMs);
    }, [repeatMs, send]);

    const stop = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setCurrent('');
    }, []);

    const center = useCallback(() => {
        setCurrent('CENTER');
        send('center');
        setTimeout(() => setCurrent(''), 200);
    }, [send]);

    return (
        <View className="relative items-center justify-center" style={{width: area, height: area}}>
            {/* 背景圆盘 */}
            <View
                style={{
                    width: area,
                    height: area,
                    backgroundColor: bgColor,
                    borderRadius: area / 2,
                }}
            />

            {/* 四个点 */}
            <View  style={{position: 'absolute', top: scaleFont(26), left: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: dotColor, borderRadius: dotSize / 2}}/>
            <View style={{position: 'absolute', bottom: scaleFont(26), left: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: dotColor, borderRadius: dotSize / 2}}/>
            <View style={{position: 'absolute', left: scaleFont(26), top: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: dotColor, borderRadius: dotSize / 2}}/>
            <View style={{position: 'absolute', right: scaleFont(26), top: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: dotColor, borderRadius: dotSize / 2}}/>

            {/* 触控区域 */}
            <TouchableOpacity  activeOpacity={1} onPressIn={() => start('up')} onPressOut={stop}
                              style={{position: 'absolute', top: scaleFont(8), left: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent'}}/>
            <TouchableOpacity activeOpacity={1} onPressIn={() => start('down')} onPressOut={stop}
                              style={{position: 'absolute', bottom: scaleFont(8), left: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent'}}/>
            <TouchableOpacity activeOpacity={1} onPressIn={() => start('left')} onPressOut={stop}
                              style={{position: 'absolute', left: scaleFont(8), top: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent'}}/>
            <TouchableOpacity activeOpacity={1} onPressIn={() => start('right')} onPressOut={stop}
                              style={{position: 'absolute', right: scaleFont(8), top: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent'}}/>
            <TouchableOpacity activeOpacity={0.8} onPress={center}
                              style={{position: 'absolute', left: area / 2 - scaleFont(40) / 2, top: area / 2 - scaleFont(40) / 2, width: scaleFont(40), height: scaleFont(40), borderRadius: scaleFont(20), backgroundColor: 'transparent'}}/>
        </View>
    );
}


