import React, {useEffect, useMemo, useRef} from 'react';
import {ScrollView, View, Text, Dimensions, NativeSyntheticEvent, NativeScrollEvent} from 'react-native';
import {scaleFont} from "@/styles/common";

function minutesBetween(startHour, endHour) {
    return (endHour - startHour) * 60;
}

function buildLabels(startHour, endHour) {
    const labels = [];
    for (let h = startHour; h <= endHour; h += 1) {
        labels.push({text: `${h}:00`, minutesFromStart: (h - startHour) * 60});
        if (h !== endHour) {
            labels.push({text: `${h}:30`, minutesFromStart: (h - startHour) * 60 + 30});
        }
    }
    return labels;
}

function buildBlocks(totalMinutes) {
    // Create pseudo activity blocks that alternate lengths/colors to mimic the screenshot
    const blocks = [];
    let minuteCursor = 0;
    let isYellow = false;
    while (minuteCursor < totalMinutes) {
        const length = Math.min(3 + ((minuteCursor / 5) % 5), totalMinutes - minuteCursor); // 3..7 mins
        blocks.push({
            start: minuteCursor,
            duration: length,
            color: isYellow ? '#44ccca' : '#707d8f',
        });
        minuteCursor += length + 2; // small gap
        isYellow = !isYellow;
    }
    return blocks;
}

function App({
    startHour: startHourProp = 14,
    endHour: endHourProp = 16.5,
    pixelsPerMinute: pixelsPerMinuteProp = 4,
    valueMinutes,
    onChange,
}) {
    const screenWidth = Dimensions.get('window').width;
    const scrollRef = useRef(null);
    const isDraggingRef = useRef(false);
    const isMomentumRef = useRef(false);
    const lastScrollXRef = useRef(0);
    const lastEmitMsRef = useRef(0);

    // Timeline configuration
    const startHour = startHourProp;
    const endHour = endHourProp; // support half hour like 16.5
    const totalMinutes = useMemo(() => Math.round(minutesBetween(startHour, endHour)), [startHour, endHour]);
    const pixelsPerMinute = pixelsPerMinuteProp; // scale factor
    const contentWidth = totalMinutes * pixelsPerMinute;

    const labels = useMemo(() => buildLabels(Math.floor(startHour), Math.floor(endHour)), [startHour, endHour]);
    const blocks = useMemo(() => buildBlocks(totalMinutes), [totalMinutes]);

    // External controlled value → scroll to keep playhead at center
    useEffect(() => {
        if (valueMinutes == null) return;
        // 避免拖拽中受控回写导致回弹抖动
        if (isDraggingRef.current || isMomentumRef.current) return;
        const clampedMinutes = Math.max(0, Math.min(totalMinutes, valueMinutes));
        const targetX = clampedMinutes * pixelsPerMinute - screenWidth / 6;
        const clampedX = Math.max(0, Math.min(contentWidth - screenWidth, targetX));
        // 距离很小则不滚动，减少微抖
        const diff = Math.abs((lastScrollXRef.current || 0) - clampedX);
        if (diff < 0.5) return;
        const timeout = setTimeout(() => {
            if (scrollRef.current) {
                scrollRef.current.scrollTo({x: clampedX, animated: false});
                lastScrollXRef.current = clampedX;
            }
        }, 0);
        return () => clearTimeout(timeout);
    }, [valueMinutes, pixelsPerMinute, screenWidth, contentWidth, totalMinutes]);

    // Emit center time while scrolling
    const handleScroll = (e) => {
        const scrollX = e.nativeEvent.contentOffset.x || 0;
        lastScrollXRef.current = scrollX;
        if (!onChange) return;
        // 仅在用户交互（拖拽或动量滚动）时上报，避免受控回写形成回路
        if (!isDraggingRef.current && !isMomentumRef.current) return;
        const now = Date.now();
        if (now - lastEmitMsRef.current < 33) return; // ~30fps 节流
        lastEmitMsRef.current = now;
        const centerX = scrollX + screenWidth / 6;
        const minutes = Math.max(0, Math.min(totalMinutes, centerX / pixelsPerMinute));
        onChange(minutes);
    };

    const handleScrollBeginDrag = () => { isDraggingRef.current = true; };
    const handleScrollEndDrag = () => { isDraggingRef.current = false; };
    const handleMomentumBegin = () => { isMomentumRef.current = true; };
    const handleMomentumEnd = () => { isMomentumRef.current = false; };

    return (
        <View style={{backgroundColor: '#f5f6f8', height: scaleFont(120)}}>
            <View className="h-10 flex-1">
                <ScrollView
                    ref={scrollRef}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{paddingHorizontal: screenWidth / 6}}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    onScrollBeginDrag={handleScrollBeginDrag}
                    onScrollEndDrag={handleScrollEndDrag}
                    onMomentumScrollBegin={handleMomentumBegin}
                    onMomentumScrollEnd={handleMomentumEnd}
                >
                    <View style={{width: contentWidth}}>
                        {/* Labels row */}
                        <View className="" style={{height: 28, justifyContent: 'flex-end'}}>
                            <View style={{width: contentWidth, height: 28, justifyContent: 'flex-end'}}>
                                {labels.map((label) => (
                                    <View key={label.text + label.minutesFromStart} style={{
                                        position: 'absolute',
                                        left: label.minutesFromStart * pixelsPerMinute - 10,
                                        color: '#3c4043',
                                        fontSize: 12,
                                    }}>
                                        <View className="absolute" style={{
                                            width: scaleFont(2),
                                            height: scaleFont(8),
                                            top: -scaleFont(8),
                                            left: '50%',
                                            backgroundColor: "#e0e5ee"
                                        }}></View>
                                        <Text style={{
                                            fontSize: scaleFont(11),
                                            color: '#121A26'
                                        }}>
                                            {label.text}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Track row */}
                        <View className='' style={{width: contentWidth, height: 64, justifyContent: 'center'}}>
                            <View style={{position: 'absolute', left: 0, right: 0, height: 64, justifyContent: 'center'}}>
                                {blocks.map((b, idx) => (
                                    <View
                                        key={`b-${idx}`}
                                        style={{
                                            position: 'absolute',
                                            left: b.start * pixelsPerMinute,
                                            width: b.duration * pixelsPerMinute,
                                            height: scaleFont(14),
                                            backgroundColor: b.color,
                                            borderRadius: 0,
                                        }}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>
                </ScrollView>

                {/* Center playhead */}
                <View className=""
                      pointerEvents="none"
                      style={{
                          position: 'absolute',
                          top: scaleFont(30),
                          bottom: 0,
                          left: screenWidth / 6,
                          width: 2,
                          // backgroundColor: '#0065FD',
                          backgroundColor: '#121A26',
                      }}
                />
                {/*<View className=""*/}
                {/*      pointerEvents="none"*/}
                {/*      style={{*/}
                {/*          position: 'absolute',*/}
                {/*          top: scaleFont(30),*/}
                {/*          bottom: 0,*/}
                {/*          right: screenWidth / 6,*/}
                {/*          width: 2,*/}
                {/*          backgroundColor: '#0065FD',*/}
                {/*      }}*/}
                {/*/>*/}
            </View>
        </View>
    );
}

export default App;
