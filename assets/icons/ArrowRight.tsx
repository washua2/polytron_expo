import {SvgXml} from 'react-native-svg';
import {View} from 'react-native';
import {CommonStyles} from '@/styles/common'

const xml = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M5.9668 2.7193L10.3135 7.06596C10.8268 7.5793 10.8268 8.4193 10.3135 8.93263L5.9668 13.2793" stroke="#94A3B8" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export default function StarIcon() {
    return (
        <View style={CommonStyles.size5}>
            <SvgXml xml={xml} width="100%" height="100%"/>
        </View>
    )
}
