import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import UseCode from '@/components/useCode';
import CustomNavBar from "@/components/common/NavBar";



const ChangePassword = () => {

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: '',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <UseCode
                title="Enable Password Protection"
                desc="Enter the password to enable password protection"
                type="enablePasswordProtection"
            />
        </>
    );
};

export default ChangePassword;
