
import {Text} from '@/components/ui/text';
import React from "react";
import {StyleSheet} from "react-native";
import {scaleFont} from "@/styles/common";

export function FormLabel({txt}:{txt:string}) {
    return (
    <Text
          className="self-stretch justify-start text-gray-900  font-['Roboto']  h-5 font-bold"
          style={styles.formLabel}>
        {txt}
    </Text>
    );
}
const styles = StyleSheet.create({
    formLabel: {
        fontSize: scaleFont(14),
    },
    btnText: {
        fontSize: scaleFont(16),
    }
});
