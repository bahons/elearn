import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

import { SplashScreen } from '../screens/SplashScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { LetterMapScreen } from '../screens/LetterMapScreen';
import { LetterLearnScreen } from '../screens/LetterLearnScreen';
import { LetterWritingScreen } from '../screens/LetterWritingScreen';
import { GameFindLetterScreen } from '../screens/GameFindLetterScreen';
import { GameMatchingScreen } from '../screens/GameMatchingScreen';
import { RewardScreen } from '../screens/RewardScreen';
import { ParentZoneScreen } from '../screens/ParentZoneScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="LetterMap" component={LetterMapScreen} />
        <Stack.Screen name="LetterLearn" component={LetterLearnScreen} />
        <Stack.Screen name="LetterWriting" component={LetterWritingScreen} />
        <Stack.Screen name="GameFindLetter" component={GameFindLetterScreen} />
        <Stack.Screen name="GameMatching" component={GameMatchingScreen} />
        <Stack.Screen name="Reward" component={RewardScreen} />
        <Stack.Screen name="ParentZone" component={ParentZoneScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
