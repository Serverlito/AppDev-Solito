import { Text, View, TextInput, StyleSheet, TextStyle, ViewStyle } from 'react-native';

interface CustomTextInputProps {
  placeholder?: string;
  label?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
  TextInputStyle?: TextStyle;
  secureTextEntry?: boolean;
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  inputBase: { borderBottomWidth: 2, borderColor: 'black', width: '100%' },
});

const CustomTextInput = ({
  placeholder,
  label,
  value,
  onChangeText,
  textStyle,
  containerStyle,
  TextInputStyle,
  secureTextEntry = false,
}: CustomTextInputProps) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={textStyle}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={[styles.inputBase, TextInputStyle]}
      />
    </View>
  );
};

export default CustomTextInput;