import React from 'react';
import {Tabs} from 'expo-router';
import {useClientOnlyValue} from '@/components/useClientOnlyValue';
import {TouchableOpacity, View,Text} from 'react-native'

// import Automationa from "@/assets/images/tabs/Automationa";
// import Automation from "@/assets/images/tabs/Automation";
import Homea from "@/assets/images/tabs/Homea";
import Home from "@/assets/images/tabs/Home";
import Messagea from "@/assets/images/tabs/Messagea";
import Message from "@/assets/images/tabs/Message";
import Profilea from "@/assets/images/tabs/Profilea";
import Profile from "@/assets/images/tabs/Profile";
import {scaleFont} from "@/styles/common";

// 优化: 提取样式对象避免重复创建
const tabButtonStyle:{
    [key: string]: string|number;
} = {
  position: 'absolute',
  backgroundColor: '#fff',
  borderRadius: scaleFont(48),
  borderTopWidth: 0,
  elevation: 0,
  height: scaleFont(70),
  bottom: scaleFont(20),
  marginLeft: '5%',
  width: '90%',
  paddingBottom: 0,
  paddingTop: scaleFont(8),
  marginBottom: 0,
  opacity: 1,
  boxShadow: '0 4px 100px 0 rgba(158, 170, 198, 0.25)',
  backdropFilter: 'blur(4px)',
};

const tabLabelStyle = {
  fontSize: scaleFont(10),
  marginBottom: 5,
};

// 优化: 使用React.memo创建可复用的TabBarButton组件
const TabBarButton = React.memo(({ children, ...props }: any) => (
  <TouchableOpacity activeOpacity={1} {...props}>
    {children}
  </TouchableOpacity>
));

// 优化: 创建可复用的TabIcon组件
const TabIcon = React.memo(({ focused, activeIcon, inactiveIcon }: { 
  focused: boolean; 
  activeIcon: React.ReactNode; 
  inactiveIcon: React.ReactNode 
}) => (
  <View className="w-6 h-6">
    {focused ? activeIcon : inactiveIcon}
  </View>
));

export default function TabLayout() {
    return (

        <View className="" style={{
            flex: 1
        }}>
            <Tabs
                screenOptions={{
                    // Disable the static render of the header on web
                    // to prevent a hydration error in React Navigation v6.
                    headerShown: false,
                    tabBarActiveTintColor: '#121A26',
                    tabBarInactiveTintColor: '#9CA3AF',
                    tabBarStyle: tabButtonStyle,
                    tabBarLabelStyle: tabLabelStyle,

                }}
            >
                <Tabs.Screen
                    name="tab1"
                    options={{
                        title: 'Home',
                        tabBarLabel: ({ focused, color }) => (
                            <Text
                                style={{
                                    color,
                                    fontWeight: focused ? '700' : 'normal',
                                    fontSize: scaleFont(10),
                                }}
                            >
                                Home
                            </Text>
                        ),
                        tabBarButton: (props) => (
                            // @ts-ignore
                            <TabBarButton {...props} style={props.style}>
                                {props.children}
                            </TabBarButton>
                        ),
                        tabBarIcon: ({color, focused}) =>
                            <TabIcon focused={focused} activeIcon={<Homea />} inactiveIcon={<Home />} />
                    }}
                />
                {/*<Tabs.Screen*/}
                {/*    name="tab2"*/}
                {/*    options={{*/}
                {/*        title: 'Automation',*/}
                {/*        tabBarButton: (props) => (*/}
                {/*            // @ts-ignore*/}
                {/*            <TouchableOpacity activeOpacity={1} {...props} style={props.style}>*/}
                {/*                {props.children}*/}
                {/*            </TouchableOpacity>*/}
                {/*        ),*/}
                {/*        tabBarIcon: ({color, focused}) =>*/}
                {/*            <View className="w-6 h-6">*/}
                {/*                {focused?<Automationa/>:<Automation/>}*/}
                {/*            </View>*/}
                {/*    }}*/}
                {/*/>*/}
                <Tabs.Screen
                    name="tab3"
                    options={{
                        title: 'Message',
                        tabBarLabel: ({ focused, color }) => (
                            <Text
                                style={{
                                    color,
                                    fontWeight: focused ? '900' : 'normal',
                                    fontSize: scaleFont(10),
                                }}
                            >
                                Message
                            </Text>
                        ),
                        tabBarButton: (props) => (
                            // @ts-ignore
                            <TabBarButton {...props} style={props.style}>
                                {props.children}
                            </TabBarButton>
                        ),
                        tabBarIcon: ({color, focused}) =>
                            <TabIcon focused={focused} activeIcon={<Messagea />} inactiveIcon={<Message />} />
                    }}
                />
                <Tabs.Screen
                    name="tab4"
                    options={{
                        title: 'Profile',
                        tabBarLabel: ({ focused, color }) => (
                            <Text
                                style={{
                                    color,
                                    fontWeight: focused ? '900' : 'normal',
                                    fontSize: scaleFont(10),
                                }}
                            >
                                Profile
                            </Text>
                        ),
                        tabBarButton: (props) => (
                            // @ts-ignore
                            <TabBarButton {...props} style={props.style}>
                                {props.children}
                            </TabBarButton>
                        ),
                        tabBarIcon: ({color, focused}) =>
                            <TabIcon focused={focused} activeIcon={<Profilea />} inactiveIcon={<Profile />} />
                    }}
                />
            </Tabs>
        </View>

    );
}