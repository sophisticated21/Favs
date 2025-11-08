import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const categories = [
  { name: 'Movies', icon: 'movie', lists: '1.2k lists' },
  { name: 'Music', icon: 'music-note', lists: '980 lists' },
  { name: 'TV Shows', icon: 'tv', lists: '850 lists' },
  { name: 'Books', icon: 'menu-book', lists: '1.5k lists' },
  { name: 'Food & Drink', icon: 'restaurant', lists: '720 lists' },
  { name: 'Travel', icon: 'flight', lists: '640 lists' },
  { name: 'Video Games', icon: 'sports-esports', lists: '530 lists' },
  { name: 'Tech', icon: 'memory', lists: '410 lists' },
];

const CategoriesScreen = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-[#f8f7f5] p-4">
      <View className="flex-row items-center justify-between pb-2">
        <Icon name="favorite" size={32} color="#ff7b00" />
        <Text className="text-[#181410] text-lg font-bold">
          Explore Categories
        </Text>
        <TouchableOpacity>
          <Icon name="search" size={24} color="#181410" />
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View className="flex-row flex-wrap justify-between">
          {categories.map((category) => (
            <TouchableOpacity
              key={category.name}
              className="w-[48%] bg-white rounded-lg p-4 mb-4"
              onPress={() => navigation.navigate('CreateList')}
            >
              <Icon name={category.icon} size={24} color="#ff7b00" />
              <Text className="text-[#181410] text-base font-bold mt-2">
                {category.name}
              </Text>
              <Text className="text-[#8d755e] text-sm">{category.lists}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default CategoriesScreen;
