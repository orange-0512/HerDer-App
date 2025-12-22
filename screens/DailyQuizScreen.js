import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dailyQuestions } from '../data/DailyQuizData';

export default function DailyQuizScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // Stores index: 0, 1, 2
  const [answers, setAnswers] = useState([]);

  const currentQuestion = dailyQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === dailyQuestions.length - 1;

  const handleNext = () => {
    if (selectedOption === null) return;

    // selectedOption is the value (e.g., 1000), not the index.
    const newAnswers = [...answers, selectedOption];

    if (isLastQuestion) {
      // 前往結果頁面
      navigation.replace('DailyResult', { answers: newAnswers });
    } else {
      // 下一題
      setAnswers(newAnswers);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Close Button */}
      <TouchableOpacity 
        style={styles.closeButton} 
        onPress={() => navigation.close && navigation.close()}
      >
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {currentQuestionIndex + 1} / {dailyQuestions.length}
        </Text>
      </View>

      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
      >
        {/* Question */}
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {/* Image Display */}
        {currentQuestion.image ? (
          <Image 
            source={currentQuestion.image} 
            style={styles.questionImage} 
            resizeMode="contain"
          />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}

        {/* Options */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedOption === option.value && styles.optionButtonSelected
              ]}
              onPress={() => setSelectedOption(option.value)}
              activeOpacity={0.8}
            >
              <Text style={[
                styles.optionText,
                // selectedOption === option.value && { color: '#FFFFFF' } // Removed white text for better contrast
              ]}>
                {option.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next Button */}
        {selectedOption !== null && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              {isLastQuestion ? '完成！' : '下一題'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F85C2A', // Updated to F85C2A
  },
  closeButton: {
    position: 'absolute',
    top: 50, // Adjust based on safe area if needed, but insets.top handles container padding
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#000000',
    fontWeight: 'bold',
  },
  progressContainer: {
    paddingTop: 80, // Increased by 20
    paddingHorizontal: 20,
    paddingBottom: 10,
    alignItems: 'center', // Center align
  },
  progressText: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 25,
    letterSpacing: 2,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 30,
    paddingTop: 20,
  },
  questionText: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 25,
    letterSpacing: 2,
  },
  imagePlaceholder: {
    width: '100%',
    height: 250,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 12,
    marginBottom: 30,
  },
  questionImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 30,
  },
  optionsContainer: {
    width: '100%',
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#F8D2BA', // Updated to F8D2BA
    borderRadius: 360,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderWidth: 0,
  },
  optionButtonSelected: {
    backgroundColor: '#C8EF1E', // Updated to C8EF1E
  },
  optionText: {
    // 選項文字
    fontSize: 12,
    color: '#444444',
    textAlign: 'center',
    lineHeight: 15,
    letterSpacing: 1,
    flexWrap: 'wrap',
  },
  nextButton: {
    marginTop: 30,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 360,
    borderWidth: 1,
    borderColor: '#000000',
    backgroundColor: 'transparent',
    alignSelf: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonText: {
    // 選項文字
    fontSize: 12,
    color: '#000000',
    lineHeight: 15,
    letterSpacing: 1,
    fontWeight: 'bold',
  },
});
