import { createStackNavigator } from '@react-navigation/stack';
import { ROUTES } from '../utils/index';

import Login from '../screens/auth/Login';

const Stack = createStackNavigator();

export default function AuthNavigation() {
  return (
    <Stack.Navigator initialRouteName={ROUTES.LOGIN}>
      <Stack.Screen name={ROUTES.LOGIN} component={Login} />
    </Stack.Navigator>
  );
}