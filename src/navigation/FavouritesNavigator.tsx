import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { IconButton } from '../components/IconButton';
import { CountryDetailsScreen } from '../features/countries/screens/CountryDetailsScreen';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { useTheme } from '../theme/ThemeProvider';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesNavigator() {
  const colors = useTheme();

  return (
    <Stack.Navigator screenOptions={{
      headerStyle: { backgroundColor: colors.background },
      headerTintColor: colors.text,
      headerShadowVisible: false,
    }}>
      <Stack.Screen name="SavedDestinations" component={FavouritesScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="CountryDetails"
        component={CountryDetailsScreen}
        options={({ navigation }) => ({
          title: 'Country details',
          headerBackVisible: false,
          headerLeft: () => (
            <IconButton icon="arrow-left" accessibilityLabel="Back to favourites" onPress={() => navigation.goBack()} />
          ),
        })}
      />
    </Stack.Navigator>
  );
}
