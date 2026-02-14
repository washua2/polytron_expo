import {SvgXml} from 'react-native-svg';
import {View} from 'react-native';
import {CommonStyles} from '@/styles/common'

const xml = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M11.4375 18.75L4.6875 12L11.4375 5.25M5.625 12H19.3125" stroke="#121A26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;

export default function StarIcon() {
    return (
        <View style={CommonStyles.size6}>
            <SvgXml xml={xml} width="100%" height="100%"/>
        </View>
    )
}
