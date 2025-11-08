import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-[#F8F9FA]">
      <View className="flex-row items-center p-4 pb-2 justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#003B46" />
        </TouchableOpacity>
        <Text className="text-[#003B46] text-lg font-bold">Profile</Text>
        <TouchableOpacity>
          <Icon name="more-horiz" size={24} color="#003B46" />
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View className="p-4 items-center">
          <Image
            source={require('../assets/profile_avatar.png')}
            className="h-32 w-32 rounded-full"
          />
          <Text className="text-[#003B46] text-[22px] font-bold mt-4">
            alexandra_d
          </Text>
          <Text className="text-[#88D498] text-base">@alexandra_d</Text>
          <Text className="text-[#003B46]/70 text-base text-center max-w-sm pt-2">
            Digital nomad exploring the world's best coffee shops & hidden gems.
            Curator of cool stuff.
          </Text>
          <TouchableOpacity className="mt-4 h-10 px-6 bg-[#FF6F61] rounded-full flex-row items-center justify-center">
            <Text className="text-white text-sm font-bold">Edit Profile</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row gap-3 px-4 py-3">
          <View className="flex-1 items-center rounded-lg bg-white p-3">
            <Text className="text-[#003B46] text-2xl font-bold">12</Text>
            <Text className="text-[#003B46]/70 text-sm">Lists</Text>
          </View>
          <View className="flex-1 items-center rounded-lg bg-white p-3">
            <Text className="text-[#003B46] text-2xl font-bold">1.2k</Text>
            <Text className="text-[#003B46]/70 text-sm">Followers</Text>
          </View>
          <View className="flex-1 items-center rounded-lg bg-white p-3">
            <Text className="text-[#003B46] text-2xl font-bold">345</Text>
            <Text className="text-[#003B46]/70 text-sm">Following</Text>
          </View>
        </View>
        <View className="flex-row border-b border-gray-200 px-4 justify-between">
          <TouchableOpacity className="flex-1 items-center border-b-[3px] border-b-[#FF6F61] pb-[13px] pt-4">
            <Text className="text-sm font-bold text-[#003B46]">My Lists</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 items-center border-b-[3px] border-b-transparent pb-[13px] pt-4">
            <Text className="text-sm font-bold text-[#003B46]/70">
              Favorites
            </Text>
          </TouchableOpacity>
        </View>
        <View className="grid grid-cols-2 gap-3 p-4">
          <Image
            source={require('../assets/list_cover_1.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/list_cover_2.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/list_cover_3.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/list_cover_4.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
