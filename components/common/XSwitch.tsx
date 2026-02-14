import {TouchableOpacity, View} from "react-native";
import {scaleFont} from "@/styles/common";
import React, {useCallback, useMemo} from "react";

type XSwitchProps = {
    value?: boolean;
    onChange?: (next: boolean) => void;
    disabled?: boolean;
};

function XSwitch({ value = false, onChange, disabled = false }: XSwitchProps) {

    const containerStyle = useMemo(() => ({
        width: scaleFont(11, 4),
        height: scaleFont(24),
        backgroundColor: value ? '#0065fd' : '#e2e8f0',
        padding: scaleFont(2),
        alignItems: (value ? 'flex-end' : 'flex-start') as 'flex-end' | 'flex-start',
        opacity: disabled ? 0.6 : 1,
    }), [value, disabled]);

    const handlePress = useCallback(() => {
        if (disabled) return;
        if (onChange) onChange(!value);
    }, [disabled, onChange, value]);

    return (
        <TouchableOpacity className="w-11 h-6 relative justify-center rounded-full"
                          style={containerStyle}
                          onPress={handlePress}
                          disabled={disabled}>
            <View className="w-5 h-5 bg-white rounded-full" style={{
                width: scaleFont(20),
                height: scaleFont(20),

            }}></View>
        </TouchableOpacity>
    )
}

export default React.memo(XSwitch);