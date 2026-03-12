import React from "react";
import { View, TextInput, TextInputProps } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./styles";

interface Props extends TextInputProps {
    iconName?: keyof typeof MaterialIcons.glyphMap;
}

export function Input({ iconName, ...rest }: Props) {
    return (
        <View style={styles.container}>
            {iconName && <MaterialIcons name={iconName} size={20} color="#1565C0" />}
            <TextInput 
                style={styles.input} 
                placeholderTextColor="#999"
                {...rest}
            />
        </View>
    );
}