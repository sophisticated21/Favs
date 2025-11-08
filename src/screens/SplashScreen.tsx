import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Login');
    }, 2000);
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-[#FFF8F0]">
      <Text className="text-[96px] font-bold leading-none tracking-tighter text-[#FF7A00]">
        FAVS
      </Text>
      <ActivityIndicator size="small" color="#FF7A00" className="mt-4" />
    </View>
  );
};

export default SplashScreen;
