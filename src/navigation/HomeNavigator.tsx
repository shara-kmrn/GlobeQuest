import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { IconButton } from '../components/IconButton';
import { CountryDetailsScreen } from '../features/countries/screens/CountryDetailsScreen';
import { HomeScreen } from '../features/countries/screens/HomeScreen';
import { useTheme } from '../theme/ThemeProvider';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator() {
  const colors = useTheme();

  return (
    <Stack.Navigator screenOptions={{
      headerStyle: { backgroundColor: colors.background },
      headerTintColor: colors.text,
      headerShadowVisible: false,
    }}>
      <Stack.Screen name="Discover" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="CountryDetails"
        component={CountryDetailsScreen}
        options={({ navigation }) => ({
          title: 'Country details',
          headerBackVisible: false,
          headerLeft: () => (
            <IconButton icon="arrow-left" accessibilityLabel="Back to countries" onPress={() => navigation.goBack()} />
          ),
        })}
      />
    </Stack.Navigator>
  );
}
