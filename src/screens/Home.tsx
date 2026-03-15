import { View, Text, Image, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {},
  title: { fontSize: 18 },
});

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>homescreen</Text>
    </View>
  );
};

export default HomeScreen;