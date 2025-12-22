import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, Image } from 'react-native';
import SingleChoiceQuestion from '../components/SingleChoiceQuestion';
import { questions } from '../data/QuizData';

export default function QuizScreen({ navigation, route }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({
    A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0, I: 0
  });

  // Get user data passed from Onboarding
  const { name, bio } = route.params || {};

  const currentQuestion = questions[currentQuestionIndex];

  const handleNext = (selectedOptionIndex) => {
    if (selectedOptionIndex === null) return; // Prevent next if nothing selected

    // Calculate score
    const selectedOption = currentQuestion.options[selectedOptionIndex];
    if (!selectedOption) return; // Safety check

    const newScores = { ...scores };
    
    // Check if scores exists
    if (selectedOption.scores) {
        Object.keys(selectedOption.scores).forEach(type => {
        newScores[type] = (newScores[type] || 0) + selectedOption.scores[type];
        });
    }
    
    setScores(newScores);

    // Navigate or Next Question
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz Finished - Pass name and bio along
      navigation.replace('Loading', { scores: newScores, name, bio });
    }
  };

  return (
    <View style={styles.container}>
      <SingleChoiceQuestion
        key={currentQuestionIndex} // Force re-mount to reset internal state
        question={currentQuestion.question}
        image={currentQuestion.image}
        options={currentQuestion.options.map(o => o.text)}
        onNext={handleNext}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8ca2f9',
  },
});


