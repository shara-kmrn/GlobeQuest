import Feather from '@expo/vector-icons/Feather';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../features/countries/screens/HomeScreen';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { useTheme } from '../theme/ThemeProvider';
import { touchTarget } from '../theme/tokens';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainNavigator() {
  const colors = useTheme();

  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      tabBarItemStyle: { minHeight: touchTarget },
      tabBarIcon: ({ color, size }) => (
        <Feather name={route.name === 'Home' ? 'compass' : 'heart'} color={color} size={size} accessible={false} />
      ),
    })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favourites" component={FavouritesScreen} />
    </Tab.Navigator>
  );
}
