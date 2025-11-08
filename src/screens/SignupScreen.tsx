import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const SignupScreen = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 justify-center items-center bg-[#f8f7f5] p-4">
      <View className="w-full max-w-sm">
        <View className="flex items-center pb-6">
          <View className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff7b00] text-white">
            <Icon name="favorite" size={32} color="white" />
          </View>
        </View>
        <Text className="text-[#181410] text-[32px] font-bold text-center pb-2">
          Create Account
        </Text>
        <Text className="text-gray-600 text-base font-normal leading-normal pb-8 text-center">
          Join the FAVS community!
        </Text>
        <View className="flex w-full flex-col gap-4">
          <View>
            <Text className="text-[#181410] text-base font-medium leading-normal pb-2">
              Email
            </Text>
            <View className="flex-row items-center rounded-xl border border-[#e7e0da] bg-white">
              <Icon name="email" size={24} color="#8d755e" className="pl-4" />
              <TextInput
                className="flex-1 h-14 p-4 text-base"
                placeholder="Enter your email"
              />
            </View>
          </View>
          <View>
            <Text className="text-[#181410] text-base font-medium leading-normal pb-2">
              Password
            </Text>
            <View className="flex-row items-center rounded-xl border border-[#e7e0da] bg-white">
              <Icon name="lock" size={24} color="#8d755e" className="pl-4" />
              <TextInput
                className="flex-1 h-14 p-4 text-base"
                placeholder="Enter your password"
                secureTextEntry
              />
            </View>
          </View>
          <View>
            <Text className="text-[#181410] text-base font-medium leading-normal pb-2">
              Confirm Password
            </Text>
            <View className="flex-row items-center rounded-xl border border-[#e7e0da] bg-white">
              <Icon name="lock" size={24} color="#8d755e" className="pl-4" />
              <TextInput
                className="flex-1 h-14 p-4 text-base"
                placeholder="Confirm your password"
                secureTextEntry
              />
            </View>
          </View>
        </View>
        <TouchableOpacity className="mt-6 h-14 w-full flex items-center justify-center rounded-xl bg-[#ff7b00]">
          <Text className="text-base font-bold text-white">Sign Up</Text>
        </TouchableOpacity>
        <View className="pt-8 text-center">
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text className="text-sm text-gray-600">
              Already have an account?{' '}
              <Text className="font-bold text-[#ff7b00]">Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignupScreen;
