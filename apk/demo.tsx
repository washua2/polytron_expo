import React, {useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import {router} from "expo-router";
import {scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";

export default function PageView() {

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
            <ScrollView className="h-full w-full bg-white" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative ">


                </View>
            </ScrollView>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});