import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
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
          Welcome Back!
        </Text>
        <Text className="text-gray-600 text-base font-normal leading-normal pb-8 text-center">
          Log in to your FAVS account
        </Text>
        <View className="flex w-full flex-col gap-4">
          <View>
            <Text className="text-[#181410] text-base font-medium leading-normal pb-2">
              Email or Username
            </Text>
            <View className="flex-row items-center rounded-xl border border-[#e7e0da] bg-white">
              <Icon name="person" size={24} color="#8d755e" className="pl-4" />
              <TextInput
                className="flex-1 h-14 p-4 text-base"
                placeholder="Enter your email or username"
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
              <TouchableOpacity className="pr-4">
                <Icon name="visibility-off" size={24} color="#8d755e" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View className="w-full text-right pt-3">
          <TouchableOpacity>
            <Text className="text-[#ff7b00] text-sm font-medium">
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          className="mt-6 h-14 w-full flex items-center justify-center rounded-xl bg-[#ff7b00]"
          onPress={() => navigation.navigate('Home')}
        >
          <Text className="text-base font-bold text-white">Log In</Text>
        </TouchableOpacity>
        <View className="relative flex items-center py-8">
          <View className="flex-grow border-t border-[#e7e0da]" />
          <Text className="mx-4 text-sm text-[#8d755e]">or</Text>
          <View className="flex-grow border-t border-[#e7e0da]" />
        </View>
        <View className="flex flex-col gap-4">
          <TouchableOpacity className="flex-row h-14 w-full items-center justify-center gap-3 rounded-xl border border-[#e7e0da] bg-white">
            <Image
              source={require('../assets/google_logo.png')}
              className="h-6 w-6"
            />
            <Text className="text-base font-medium text-[#181410]">
              Continue with Google
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row h-14 w-full items-center justify-center gap-3 rounded-xl border border-[#e7e0da] bg-white">
            <Image
              source={require('../assets/facebook_logo.png')}
              className="h-6 w-6"
            />
            <Text className="text-base font-medium text-[#181410]">
              Continue with Facebook
            </Text>
          </TouchableOpacity>
        </View>
        <View className="pt-8 text-center">
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Text className="font-bold text-[#ff7b00]">Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
