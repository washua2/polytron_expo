import {SafeAreaView, Platform, TouchableOpacity, View} from 'react-native';
import Constants from 'expo-constants';
import {Image} from "@/components/ui/image";
import React from "react";
import {Text} from "@/components/ui/text";
import {Box} from "@/components/ui/box";
import {router} from "expo-router";

export default function XTabs() {
    return (
        <View className="items-center justify-center bottom-10vh fixed">
            <View data-layer="Bottombar"
                  className="Bottombar w-[80vw] h-16 relative bg-white/90 rounded-[48px] outline outline-1 outline-offset-[-1px] outline-white backdrop-blur-xs">
                <View data-layer="Item"
                      className="Item w-14 left-[18px] top-[11px] absolute inline-flex flex-col justify-start items-center gap-1">
                    <View data-svg-wrapper data-layer="home" className="Home relative">
                        <Image source={require('@/assets/images/tabs/automation.png')} className="w-6 h-6" alt="Home"></Image>
                    </View>
                    <Text data-layer="Label"
                          className="Label text-center justify-center text-gray-900 text-[10px] font-bold font-['Roboto']  tracking-tight">Home
                    </Text>
                </View>
                <View data-layer="Item"
                      className="Item w-14 left-[98px] top-[11px] absolute inline-flex flex-col justify-start items-center gap-1">
                    <View data-svg-wrapper data-layer="vuesax/broken/notification-bing"
                          className="VuesaxBrokenNotificationBing relative">
                        <Image source={require('@/assets/images/tabs/automation.png')} className="w-6 h-6" alt="Automation"></Image>

                    </View>
                    <Text data-layer="Label"
                          className="Label text-center justify-center text-gray-400 text-[10px] font-normal font-['Roboto']  tracking-tight">Automation
                    </Text>
                </View>
                <View data-layer="Item"
                      className="Item w-14 left-[177px] top-[11px] absolute inline-flex flex-col justify-start items-center gap-1">
                    <View data-svg-wrapper data-layer="vuesax/broken/notification-bing"
                          className="VuesaxBrokenNotificationBing relative">
                        <Image source={require('@/assets/images/tabs/message.png')} className="w-6 h-6" alt="Message"></Image>

                    </View>
                    <Text data-layer="Label"
                          className="Label text-center justify-center text-gray-400 text-[10px] font-normal font-['Roboto']  tracking-tight">Message
                    </Text>
                </View>
                <View data-layer="Item"
                      className="Item w-14 left-[257px] top-[11px] absolute inline-flex flex-col justify-start items-center gap-1">
                    <View data-svg-wrapper data-layer="profile" className="Profile relative">
                        <Image source={require('@/assets/images/tabs/profile.png')} className="w-6 h-6" alt="Profile"></Image>

                    </View>
                    <Text data-layer="Label"
                          className="Label text-center justify-center text-gray-400 text-[10px] font-normal font-['Roboto']  tracking-tight">Profile
                    </Text>
                </View>
            </View>

        </View>
 );
}
