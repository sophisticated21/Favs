import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-[#FFF7E9]">
      <View className="sticky top-0 z-10 flex-row items-center bg-[#FFF7E9]/80 px-4 py-3">
        <Text className="font-heading text-2xl font-bold text-[#ff7b00]">
          FAVS
        </Text>
        <View className="ml-auto flex-row items-center gap-2">
          <TouchableOpacity>
            <Icon name="search" size={24} color="#333333" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="notifications" size={24} color="#333333" />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <View className="w-full pl-4 pt-3 pb-3">
          <ScrollView horizontal>
            <TouchableOpacity className="flex w-20 flex-col items-center gap-2 text-center mr-4">
              <Image
                source={require('../assets/story_avatar_1.png')}
                className="w-16 h-16 rounded-full"
              />
              <Text className="text-[13px] font-medium">Your Story</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex w-20 flex-col items-center gap-2 text-center mr-4">
              <Image
                source={require('../assets/story_avatar_2.png')}
                className="w-16 h-16 rounded-full"
              />
              <Text className="text-[13px] font-medium">Movies</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex w-20 flex-col items-center gap-2 text-center mr-4">
              <Image
                source={require('../assets/story_avatar_3.png')}
                className="w-16 h-16 rounded-full"
              />
              <Text className="text-[13px] font-medium">Books</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex w-20 flex-col items-center gap-2 text-center mr-4">
              <Image
                source={require('../assets/story_avatar_4.png')}
                className="w-16 h-16 rounded-full"
              />
              <Text className="text-[13px] font-medium">Music</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex w-20 flex-col items-center gap-2 text-center mr-4">
              <Image
                source={require('../assets/story_avatar_5.png')}
                className="w-16 h-16 rounded-full"
              />
              <Text className="text-[13px] font-medium">Travel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <View className="flex flex-col gap-6 p-4">
          <View className="flex flex-col rounded-lg bg-white shadow-md">
            <View className="flex-row items-center gap-3 px-4 py-3">
              <Image
                source={require('../assets/card_avatar_1.png')}
                className="h-10 w-10 rounded-full"
              />
              <Text className="flex-1 text-sm font-semibold">Sarah J.</Text>
              <TouchableOpacity>
                <Icon name="more-horiz" size={24} color="#9E9E9E" />
              </TouchableOpacity>
            </View>
            <View className="flex flex-col gap-3 p-4 pt-0">
              <Text className="text-xl font-bold leading-tight tracking-tight">
                Top 10 Sci-Fi Movies of the 90s
              </Text>
              <Text className="w-fit rounded bg-[#FFDAB9] px-2 py-0.5 text-xs font-semibold text-[#ff7b00]/80">
                Movies
              </Text>
              <View className="mt-1 flex flex-col gap-2">
                <Text className="text-sm font-medium text-gray-700">
                  1. The Matrix (1999)
                </Text>
                <Text className="text-sm font-medium text-gray-700">
                  2. Jurassic Park (1993)
                </Text>
                <Text className="text-sm font-medium text-gray-700">
                  3. Terminator 2: Judgment Day (1991)
                </Text>
              </View>
            </View>
            <View className="flex-row border-t border-gray-200/50 px-1 py-1">
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="favorite-border" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">1.2k</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="chat-bubble-outline" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">256</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="share" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">98</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View className="flex flex-col rounded-lg bg-white shadow-md">
            <View className="flex-row items-center gap-3 px-4 py-3">
              <Image
                source={require('../assets/card_avatar_2.png')}
                className="h-10 w-10 rounded-full"
              />
              <Text className="flex-1 text-sm font-semibold">David L.</Text>
              <TouchableOpacity>
                <Icon name="more-horiz" size={24} color="#9E9E9E" />
              </TouchableOpacity>
            </View>
            <View className="flex flex-col gap-3 p-4 pt-0">
              <Text className="text-xl font-bold leading-tight tracking-tight">
                Top 10 Must-Visit Cafes in Paris
              </Text>
              <Text className="w-fit rounded bg-[#FFDAB9] px-2 py-0.5 text-xs font-semibold text-[#ff7b00]/80">
                Travel
              </Text>
              <View className="mt-1 flex flex-col gap-2">
                <Text className="text-sm font-medium text-gray-700">
                  1. Café de Flore
                </Text>
                <Text className="text-sm font-medium text-gray-700">
                  2. Les Deux Magots
                </Text>
                <Text className="text-sm font-medium text-gray-700">
                  3. Holybelly 5
                </Text>
              </View>
            </View>
            <View className="flex-row border-t border-gray-200/50 px-1 py-1">
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="favorite-border" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">978</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="chat-bubble-outline" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">102</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded p-2">
                <Icon name="share" size={20} color="#9E9E9E" />
                <Text className="text-sm font-medium text-gray-500">55</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        className="absolute bottom-24 right-6 h-14 w-14 flex items-center justify-center rounded-full bg-[#ff7b00] shadow-lg"
        onPress={() => navigation.navigate('CreateList')}
      >
        <Icon name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
