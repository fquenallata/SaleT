import { useState } from "react";
import {
  TextInput,
  View,
  type KeyboardTypeOptions,
  type TextStyle,
} from "react-native";

interface InputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onBlur?: () => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;

  // Dimensions
  width?: number;
  height?: number;

  // Border
  borderWidth?: number;
  borderColor?: string;
  borderRadius?: number;

  // Colors
  backgroundColor?: string;
  textColor?: string;
  placeholderColor?: string;
  focusColor?: string;

  // Typography
  fontSize?: number;
  fontWeight?: TextStyle["fontWeight"];

  // Shadow
  shadow?: boolean;
  shadowOffset?: {
    width: number;
    height: number;
  };
}

const InputField = ({
  placeholder = "Enter text",
  value,
  onChangeText,
  onBlur,
  secureTextEntry = false,
  keyboardType = "default",

  // Dimensions
  width = 250,
  height = 40,

  // Border
  borderWidth = 2,
  borderColor = "#323232",
  borderRadius = 5,

  // Colors
  backgroundColor = "#fff",
  textColor = "#323232",
  placeholderColor = "#666",
  focusColor = "#2d8cf0",

  // Typography
  fontSize = 15,
  fontWeight = "600",

  // Shadow
  shadow = true,
  shadowOffset = { width: 4, height: 4 },
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const hardShadow = shadow
    ? {
        shadowColor: "#323232",
        shadowOffset,
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 0,
      }
    : {};

  return (
    <View
      style={[
        {
          width,
          height,
          borderWidth,
          borderColor: isFocused ? focusColor : borderColor,
          borderRadius,
          backgroundColor,
          paddingHorizontal: 10,
          justifyContent: "center",
        },
        hardShadow,
      ]}
    >
      <TextInput
        style={{
          color: textColor,
          fontSize,
          fontWeight,
          padding: 0,
        }}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false);
          onBlur?.();
        }}
      />
    </View>
  );
};

export default InputField;
