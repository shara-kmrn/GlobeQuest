import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: { registrationComplete?: boolean } | undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: undefined;
};
export type HomeStackParamList = {
  Discover: undefined;
  CountryDetails: { countryCode: string };
};
