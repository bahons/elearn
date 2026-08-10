import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  LetterMap: undefined;
  LetterLearn: { letterId: string };
  LetterWriting: { letterId: string };
  GameFindLetter: { letterId: string };
  GameMatching: { letterId: string };
  Reward: {
    letterId: string;
    starsEarned: number;
    activityType: 'learn' | 'writing' | 'game';
  };
  ParentZone: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
