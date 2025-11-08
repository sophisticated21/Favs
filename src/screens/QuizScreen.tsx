import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const QuizScreen = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const correctAnswer = 'The Godfather';
  const answers = ['Goodfellas', 'Scarface', 'The Godfather', 'Pulp Fiction'];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
  };

  return (
    <View className="flex-1 bg-[#FFF7E8]">
      <View className="flex-row items-center p-4">
        <Text className="flex-1 text-center text-lg font-bold">
          Movies Quiz
        </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="close" size={24} color="#181411" />
        </TouchableOpacity>
      </View>
      <View className="px-4 pt-2 pb-4">
        <Text className="text-sm font-medium">Question 3/10</Text>
        <View className="h-2.5 rounded-full bg-[#FFD6B3] mt-2">
          <View className="h-2.5 rounded-full bg-[#FF7A00]" style={{ width: '30%' }} />
        </View>
      </View>
      <View className="flex-grow p-4">
        <View className="bg-white rounded-xl p-6 shadow-md flex-grow items-center justify-center">
          <Text className="text-2xl font-bold text-center mb-8">
            Which movie features a character named "Vito Corleone"?
          </Text>
          <View className="w-full">
            {answers.map((answer) => (
              <TouchableOpacity
                key={answer}
                className={`flex-row items-center justify-between h-16 px-5 rounded-lg mb-4 ${
                  selectedAnswer === answer
                    ? answer === correctAnswer
                      ? 'bg-[#28A745]'
                      : 'bg-[#DC3545]'
                    : 'bg-[#FFF7E8]'
                }`}
                onPress={() => handleAnswer(answer)}
              >
                <Text
                  className={`text-base font-bold ${
                    selectedAnswer === answer ? 'text-white' : 'text-black'
                  }`}
                >
                  {answer}
                </Text>
                {selectedAnswer === answer && (
                  <Icon
                    name={answer === correctAnswer ? 'check-circle' : 'cancel'}
                    size={24}
                    color="white"
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
      <View className="p-4 pt-6 pb-2">
        <TouchableOpacity
          className="h-14 w-full flex-row items-center justify-center rounded-full bg-[#FF7A00] shadow-lg"
          onPress={() => setModalVisible(true)}
        >
          <Text className="text-lg font-bold text-white">Next Question</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-8 rounded-lg items-center">
            <Text className="text-2xl font-bold mb-4">Your Score: 80%</Text>
            <TouchableOpacity
              className="mt-4"
              onPress={() => setModalVisible(false)}
            >
              <Text className="text-[#FF7A00] font-bold">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default QuizScreen;
