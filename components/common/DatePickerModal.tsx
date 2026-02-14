import React, {useMemo, useState} from 'react';
import {Modal, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Calendar} from 'react-native-calendars';
import dayjs from 'dayjs';
import {scaleFont} from '@/styles/common';
import LeftArrowIcon from  '@/assets/components/LeftArrowIcon'
import RightArrowIcon from  '@/assets/components/RightArrowIcon'

export type DatePickerModalProps = {
    visible: boolean;
    value?: string; // 'YYYY-MM-DD'
    minDate?: string;
    maxDate?: string;
    onChange?: (date: string) => void;
    onCancel?: () => void;
    showCancelText?: string; // i18n
};

export default function DatePickerModal(props: DatePickerModalProps) {
    const {visible, value, minDate, maxDate, onChange, onCancel, showCancelText} = props;

    const initial = value || dayjs().format('YYYY-MM-DD');
    const [selectedDate, setSelectedDate] = useState<string>(initial);
    const [currentMonth, setCurrentMonth] = useState<string>(dayjs(initial).format('YYYY-MM-DD'));

    React.useEffect(() => {
        if (value) {
            setSelectedDate(value);
            setCurrentMonth(dayjs(value).format('YYYY-MM-DD'));
        }
    }, [value]);

    const markedDates = useMemo(() => {
        return {
            [selectedDate]: {
                selected: true,
                selectedColor: '#0F172A',
                selectedTextColor: '#FFFFFF',
            },
        } as Record<string, any>;
    }, [selectedDate]);

    const handleSelect = (day: any) => {
        setSelectedDate(day.dateString);
        onChange?.(day.dateString);
        onCancel?.();
    };

    return (
        <Modal
            visible={visible}
            animationType={Platform.select({ios: 'slide', android: 'fade'})}
            transparent
            onRequestClose={onCancel}
        >
            <Pressable style={styles.backdrop} onPress={onCancel}>
                <Pressable style={[styles.sheet, Platform.OS === 'ios' ? styles.sheetIOS : null]} onPress={() => {}}>
                    <Calendar
                        current={currentMonth}
                        onDayPress={handleSelect}
                        onMonthChange={(m) => {
                            const month = String(m.month).padStart(2, '0');
                            setCurrentMonth(`${m.year}-${month}-01`);
                        }}
                        markedDates={markedDates}
                        minDate={minDate}
                        maxDate={maxDate}
                        enableSwipeMonths
                        renderArrow={(direction) => {
                            return <View style={styles.arrow}>
                                {
                                    direction === 'left' ? <LeftArrowIcon /> : <RightArrowIcon />
                                }
                            </View>
                        }}
                        theme={{
                            textSectionTitleColor: '#6B7280',
                            monthTextColor: '#0B1220',
                            textDayFontWeight: '500',
                            textMonthFontWeight: '700',
                            todayTextColor: '#0F172A',
                            arrowColor: '#0F172A',
                            selectedDayBackgroundColor: '#0F172A',
                            selectedDayTextColor: '#FFFFFF',
                        }}
                    />
                    <View style={{height: 16}} />
                    <TouchableOpacity activeOpacity={0.8} onPress={onCancel}
                                      style={styles.cancelBtn}>
                        <Text style={styles.cancelText}>{showCancelText || 'Cancel'}</Text>
                    </TouchableOpacity>
                </Pressable>
            </Pressable>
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
    cancelBtn: {
        height: scaleFont(40),
        paddingTop:scaleFont(8),
        paddingBottom:scaleFont(8),
        backgroundColor: '#F1F5F9',
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Platform.select({ios: 8, android: 8}) as number,
    },
    cancelText: {
        color: '#0B1220',
        fontSize: scaleFont(16),
        fontWeight: '600',
    },
    arrow: {
        width: scaleFont(34),
        height: scaleFont(34),
        alignItems: 'center',
        justifyContent: 'center',
    },
});


