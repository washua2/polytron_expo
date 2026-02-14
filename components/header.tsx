import { SafeAreaView, Platform } from 'react-native';
import Constants from 'expo-constants';

export const CustomHeader = () => {
    return (
        <SafeAreaView style={{
            paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
            backgroundColor: 'transparent'
            // backgroundColor: '#f7f9fb'

        }}>
        </SafeAreaView>
    );
};
