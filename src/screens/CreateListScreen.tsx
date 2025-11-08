import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const CreateListScreen = () => {
  const navigation = useNavigation();
  const [listItems, setListItems] = useState(Array(10).fill(''));

  return (
    <View className="flex-1 bg-[#f8f7f5]">
      <View className="flex-row items-center p-4 pb-3">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#181410" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold">
          Create Your List
        </Text>
        <View className="w-6" />
      </View>
      <ScrollView className="px-4">
        <View>
          <Text className="pb-2 text-base font-medium">List Title</Text>
          <TextInput
            className="h-14 w-full rounded-lg bg-white p-4 text-base"
            placeholder="My Awesome List Title"
          />
        </View>
        <View className="mt-4">
          <Text className="pb-2 text-base font-medium">Category</Text>
          <View className="relative">
            <TextInput
              className="h-14 w-full rounded-lg bg-white p-4 pr-10 text-base"
              placeholder="Select a Category"
            />
            <View className="pointer-events-none absolute inset-y-0 right-0 flex-row items-center pr-4">
              <Icon name="unfold-more" size={24} color="#8d755e" />
            </View>
          </View>
        </View>
        <View className="mt-4">
          <Text className="text-base font-medium mb-3">Your Top 10</Text>
          {listItems.map((item, index) => (
            <View key={index} className="flex-row items-center gap-3 mb-3">
              <View className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff7b00]/20 text-[#ff7b00]">
                <Text className="text-lg font-bold text-[#ff7b00]">
                  {index + 1}
                </Text>
              </View>
              <View className="relative flex-1">
                <TextInput
                  className="h-14 w-full rounded-lg border border-[#e7e0da] bg-white p-4 pr-12 text-base"
                  placeholder={`Enter your #${index + 1} favorite...`}
                  value={item}
                  onChangeText={(text) => {
                    const newListItems = [...listItems];
                    newListItems[index] = text;
                    setListItems(newListItems);
                  }}
                />
                <TouchableOpacity className="absolute inset-y-0 right-0 flex-row items-center px-3">
                  <Icon name="drag-indicator" size={24} color="#8d755e" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <View className="p-4 pb-6">
        <TouchableOpacity className="h-14 flex-1 flex-row items-center justify-center rounded-lg bg-[#ff7b00]">
          <Text className="text-white text-base font-bold">
            Save & Preview
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CreateListScreen;
