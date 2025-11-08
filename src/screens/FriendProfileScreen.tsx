import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const FriendProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-[#f8f7f5]">
      <View className="flex-row items-center p-4 pb-2 justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text className="text-lg font-bold">alexandra.d</Text>
        <TouchableOpacity>
          <Icon name="more-horiz" size={24} color="#111827" />
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View className="p-4 items-center">
          <Image
            source={require('../assets/friend_avatar.png')}
            className="h-32 w-32 rounded-full"
          />
          <Text className="text-[22px] font-bold mt-4">Alexandra D.</Text>
          <Text className="text-base text-zinc-500">1.2k Followers</Text>
          <View className="flex-row w-full max-w-sm gap-3 mt-6">
            <TouchableOpacity className="flex-1 h-12 bg-zinc-200 rounded-full flex-row items-center justify-center">
              <Text className="text-sm font-bold">Unfollow</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 h-12 bg-[#f27c0d] rounded-full flex-row items-center justify-center"
              onPress={() => navigation.navigate('Quiz')}
            >
              <Text className="text-sm font-bold text-zinc-900">
                Send Test
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text className="text-lg font-bold px-4 pb-2 pt-6">Their FAVS</Text>
        <View className="grid grid-cols-2 gap-3 p-4">
          <Image
            source={require('../assets/friend_list_cover_1.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/friend_list_cover_2.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/friend_list_cover_3.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <Image
            source={require('../assets/friend_list_cover_4.png')}
            className="w-full aspect-[3/4] rounded-xl"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default FriendProfileScreen;
