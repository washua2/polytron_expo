import React from 'react';
import {
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,

} from 'react-native';
import dayjs from 'dayjs';
import {scaleFont} from '@/styles/common';
import Wheely from "react-native-wheely";

type Props = {
    visible: boolean;
    value?: Date; // 默认值
    minDate?: Date;
    maxDate?: Date;
    onCancel?: () => void;
    onConfirm?: (date: Date) => void;
    title?: string;
    cancelText?: string;
    confirmText?: string;
};

const ITEM_HEIGHT = 44;
const VISIBLE_COUNT = 5; // 中间高亮+上下各两个

function DateTimePickerModal(props: Props) {
    const {visible, value, minDate, maxDate, onCancel, onConfirm} = props;
    const title = props.title || 'Select Date And Time';
    const cancelText = props.cancelText || 'Cancel';
    const confirmText = props.confirmText || 'Confirm';

    const initial = React.useMemo(() => value || new Date(), [value]);

    // 生成日期列表（默认未来7天含今天）或受 min/max 约束
    const dateOptions = React.useMemo(() => {
        const start = dayjs(minDate || dayjs().startOf('day'));
        const end = dayjs(maxDate || start.add(14, 'day'));
        const arr: Date[] = [];
        let cur = start;
        while (cur.isBefore(end) || cur.isSame(end, 'day')) {
            arr.push(cur.toDate());
            cur = cur.add(1, 'day');
        }
        return arr;
    }, [minDate, maxDate]);

    const hourOptions = React.useMemo(() => Array.from({length: 24}, (_, i) => i), []);
    const minuteOptions = React.useMemo(() => Array.from({length: 60}, (_, i) => i), []);

    const formattedDateOptions = React.useMemo(
        () => dateOptions.map(d => dayjs(d).format('MMM D ddd')),
        [dateOptions]
    );
    const hourOptionsStrings = React.useMemo(
        () => hourOptions.map(h => String(h).padStart(2, '0')),
        [hourOptions]
    );
    const minuteOptionsStrings = React.useMemo(
        () => minuteOptions.map(m => String(m).padStart(2, '0')),
        [minuteOptions]
    );

    const initialDateIndex = React.useMemo(() => {
        const idx = dateOptions.findIndex(d => dayjs(d).isSame(initial, 'day'));
        return Math.max(0, idx === -1 ? 0 : idx);
    }, [dateOptions, initial]);

    const [dateIndex, setDateIndex] = React.useState(initialDateIndex);
    const [hourIndex, setHourIndex] = React.useState(initial.getHours());
    const [minuteIndex, setMinuteIndex] = React.useState(initial.getMinutes());

    React.useEffect(() => {
        if (!visible) return;
        setDateIndex(initialDateIndex);
        setHourIndex(initial.getHours());
        setMinuteIndex(initial.getMinutes());
    }, [visible]);

    const displayDate = React.useMemo(() => {
        const d = dateOptions[dateIndex] || initial;
        return dayjs(d).format('dddd, MMMM D, YYYY');
    }, [dateOptions, dateIndex, initial]);

    const timeText = React.useMemo(() => {
        return `${String(hourIndex).padStart(2, '0')}:${String(minuteIndex).padStart(2, '0')}`;
    }, [hourIndex, minuteIndex]);

    const visibleRest = Math.floor((VISIBLE_COUNT - 1) / 2);

    const confirm = React.useCallback(() => {
        const base = dateOptions[dateIndex] || new Date();
        const result = dayjs(base).hour(hourIndex).minute(minuteIndex).second(0).millisecond(0).toDate();
        onConfirm?.(result);
    }, [dateOptions, dateIndex, hourIndex, minuteIndex, onConfirm]);

    return (
        <Modal
            visible={visible}
            animationType={Platform.select({ios: 'slide', android: 'fade'})}
            transparent
            onRequestClose={onCancel}
        >
            <View style={styles.backdrop}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onCancel}/>
                <View style={[styles.sheet, Platform.OS === 'ios' ? styles.sheetIOS : null]}>
                    <View style={styles.dragIndicator}/>
                    <Text style={styles.title}>{title}</Text>

                    <View style={styles.currentBox}>
                        <Text style={styles.timeText}>{timeText}</Text>
                        <Text style={styles.subText}>{displayDate}</Text>
                    </View>

                    <View className="w-full flex-row items-center justify-center " style={styles.wheelWrapper}>
                        <View className="h-full " style={styles.dateCol}>
                            <Wheely
                                options={formattedDateOptions}
                                selectedIndex={dateIndex}
                                onChange={setDateIndex}
                                itemHeight={50}
                                visibleRest={2}
                                selectedIndicatorStyle={styles.selectedIndicatorDate}
                                itemTextStyle={styles.itemTextWheel}
                            />
                        </View>

                        <View className="h-full" style={styles.hourCol}>
                            <Wheely
                                options={hourOptionsStrings}
                                selectedIndex={hourIndex}
                                onChange={setHourIndex}
                                itemHeight={50}
                                visibleRest={2}
                                selectedIndicatorStyle={styles.selectedIndicatorHour}
                                itemTextStyle={styles.itemTextWheel}
                            />
                        </View>

                        <View className="h-full " style={styles.minuteCol}>
                            <Wheely
                                options={minuteOptionsStrings}
                                selectedIndex={minuteIndex}
                                onChange={setMinuteIndex}
                                itemHeight={50}
                                visibleRest={2}
                                selectedIndicatorStyle={styles.selectedIndicatorMinute}
                                itemTextStyle={styles.itemTextWheel}
                            />
                        </View>
                    </View>

                    <View style={{height: scaleFont(12)}}/>

                    <View style={styles.btnRow}>
                        <TouchableOpacity activeOpacity={0.8} onPress={onCancel} style={[styles.btn, styles.btnGhost]}>
                            <Text style={[styles.btnTextGhost]}>{cancelText}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.8} onPress={confirm} style={[styles.btn, styles.btnPrimary]}>
                            <Text style={[styles.btnTextPrimary]}>{confirmText}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: Platform.select({ios: 24, android: 16}) as number,
    },
    sheetIOS: {
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 12,
        shadowOffset: {width: 0, height: -4},
    },
    dragIndicator: {
        width: scaleFont(40),
        height: 6,
        backgroundColor: '#E5E7EB',
        borderRadius: 4,
        alignSelf: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: scaleFont(18),
        fontWeight: '700',
        color: '#0B1220',
        textAlign: 'center',
        marginTop: 4,
    },
    currentBox: {
        paddingHorizontal: 8,
        paddingVertical: 12,
    },
    timeText: {
        fontSize: scaleFont(28),
        fontWeight: '700',
        color: '#0B1220',
        marginBottom: 4,
    },
    subText: {
        fontSize: scaleFont(14),
        color: '#6B7280',
    },
    wheelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'space-between',
        marginTop: 4,
    },
    wheelContainer: {
        flex: 1,
        height: ITEM_HEIGHT * VISIBLE_COUNT,
        borderRadius: 16,
        overflow: 'hidden',
        // marginRight: 8,
    },
    wheelContainerSmall: {
        width: 72,
        height: ITEM_HEIGHT * VISIBLE_COUNT,
        borderRadius: 16,
        overflow: 'hidden',
    },
    item: {
        height: ITEM_HEIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemActive: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
    },
    itemText: {
        fontSize: scaleFont(16),
        color: '#475569',
        fontWeight: '600',
    },
    itemTextActive: {
        color: '#0B1220',
    },
    btnRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
    },
    btn: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnGhost: {
        backgroundColor: '#F1F5F9',
        marginRight: 12,
    },
    btnPrimary: {
        backgroundColor: '#0B1220',
        marginLeft: 12,
    },
    btnTextGhost: {
        color: '#0B1220',
        fontSize: scaleFont(16),
        fontWeight: '700',
    },
    btnTextPrimary: {
        color: '#FFFFFF',
        fontSize: scaleFont(16),
        fontWeight: '700',
    },
    wheelWrapper: {
        height: 250,
    },
    dateCol: {
        width: '50%'
    },
    hourCol: {
        width: '25%'
    },
    minuteCol: {
        width: '25%'
    },
    selectedIndicatorDate: {
        backgroundColor: '#f9fafb',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    selectedIndicatorHour: {
        backgroundColor: '#f9fafb',
        borderRadius: 0
    },
    selectedIndicatorMinute: {
        height: 50,
        backgroundColor: '#f9fafb',
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12
    },
    itemTextWheel: {
        fontSize: scaleFont(16)
    }
});


export default React.memo(DateTimePickerModal);
