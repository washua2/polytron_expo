import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Box } from "@/components/ui/box";
import { Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter } from "@/components/ui/drawer";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import { scaleFont } from "@/styles/common";
import CopyBtn from "@/assets/images/common/CopyBtn";

interface DeviceConfigDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  streamUrl: string;
  live3dUrl: string;
  onStreamUrlChange: (url: string) => void;
  onLive3dUrlChange: (url: string) => void;
}

const DeviceConfigDrawer: React.FC<DeviceConfigDrawerProps> = React.memo(({
  isOpen,
  onClose,
  onConfirm,
  streamUrl,
  live3dUrl,
  onStreamUrlChange,
  onLive3dUrlChange
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      size="none"
      anchor="bottom"
      isKeyboardDismissable={true}
      onClose={onClose}
    >
      <DrawerBackdrop className=""/>
      <DrawerContent 
        className="rounded-t-lg pt-0" 
        style={{
          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,
        }}
      >
        <DrawerBody className="px-0 bg-white pt-0">
          <View className="items-center justify-center w-full">
            <Box 
              data-layer="Divider" 
              className="Divider w-10 h-1.5 bg-gray-200 rounded-full"
            />
            <Text
              className="text-center justify-center text-gray-900 text-base font-bold font-['Roboto'] mt-5"
              style={{
                fontSize: scaleFont(16),
              }}
            >
              Automatic Detection Equipment
            </Text>

            <View className="mt-5 w-full" style={{
              marginTop: scaleFont(24)
            }}>
              <Text
                className="justify-start text-gray-900 font-bold font-['Roboto']"
                style={{
                  fontSize: scaleFont(14),
                }}
              >
                Stream URL
              </Text>
              <Input
                className="w-full border-0 relative bg-gray-50 rounded-2xl   outline-1 outline-offset-[-1px] mt-3"
                size="md"
                isDisabled={false}
                isReadOnly={false}
                style={{
                  height: scaleFont(48),
                }}
              >
                <InputField
                  className="w-52 justify-start text-gray-900 text-sm font-normal font-['Roboto']"
                  placeholderClassName="left-0 top-0 absolute justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                  placeholder="Please enter the address"
                  value={streamUrl}
                  onChangeText={onStreamUrlChange}
                  style={{
                    fontSize: scaleFont(14)
                  }}
                />
                <InputSlot className="pr-3">
                  <View style={{
                    width: scaleFont(56),
                    height: scaleFont(22)
                  }}>
                    <CopyBtn/>
                  </View>
                </InputSlot>
              </Input>
            </View>

            <View className="mt-5 w-full">
              <Text
                className="justify-start text-gray-900 text-sm font-bold font-['Roboto']"
                style={{
                  fontSize: scaleFont(14),
                }}
              >
                Live 3D URL
              </Text>
              <Input
                className="w-full border-0 relative bg-gray-50 rounded-2xl   mt-3"
                size="md"
                isDisabled={false}
                isReadOnly={false}
                style={{
                  height: scaleFont(48),
                }}
              >
                <InputField
                  className="w-52 justify-start text-gray-900 text-sm font-normal font-['Roboto']"
                  placeholderClassName="left-0 top-0 absolute justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                  placeholder="Please enter the address"
                  value={live3dUrl}
                  onChangeText={onLive3dUrlChange}
                  style={{
                    fontSize: scaleFont(14),
                  }}
                />
                <InputSlot className="pr-3">
                  <View style={{
                    width: scaleFont(56),
                    height: scaleFont(22)
                  }}>
                    <CopyBtn/>
                  </View>
                </InputSlot>
              </Input>
            </View>

            <View className="flex w-full flex-row items-center justify-between gap-2 mt-6">
              <TouchableOpacity
                onPress={onClose}
                className="relative bg-slate-100 rounded-[48px] items-center justify-center"
                style={{
                  width: scaleFont(36, 4),
                  height: scaleFont(11, 4)
                }}
              >
                <Text
                  className="justify-center text-gray-900 text-base font-bold font-['Roboto']"
                  style={{
                    fontSize: scaleFont(16)
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onConfirm}
                className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                style={{
                  width: scaleFont(36, 4),
                  height: scaleFont(11, 4)
                }}
              >
                <Text
                  className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']"
                  style={{
                    fontSize: scaleFont(16)
                  }}
                >
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </DrawerBody>
        <DrawerFooter />
      </DrawerContent>
    </Drawer>
  );
});

DeviceConfigDrawer.displayName = 'DeviceConfigDrawer';

export default DeviceConfigDrawer;
