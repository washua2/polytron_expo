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
                title="Change The Password"
                desc="Please enter the new password"
                type="changePassword"
            />
        </>
    );
};

export default ChangePassword;
