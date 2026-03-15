import { Text, TouchableOpacity, ViewStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface CustomButtonProps {
  label: string;
  mainStyle?: ViewStyle;
  route?: string;
  onPress?: () => void;
}

export default function CustomButton({ 
  label, 
  mainStyle, 
  route, 
  onPress 
}: CustomButtonProps) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={mainStyle}
      onPress={() => {
        if (onPress) {
          onPress();
        } else if (route) {
          navigation.navigate(route as never);
        }
      }}
    >
      <Text>{label}</Text>
    </TouchableOpacity>
  );
}