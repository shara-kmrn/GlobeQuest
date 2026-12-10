import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: { registrationComplete?: boolean } | undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: NavigatorScreenParams<FavouritesStackParamList> | undefined;
};
export type HomeStackParamList = {
  Discover: undefined;
  CountryDetails: { countryCode: string };
};

export type FavouritesStackParamList = {
  SavedDestinations: undefined;
  CountryDetails: HomeStackParamList['CountryDetails'];
};
