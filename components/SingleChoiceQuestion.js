import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SingleChoiceQuestion({ question, options, onNext, image }) {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <View style={styles.container}>
      {/* Question Text */}
      <Text style={styles.questionText}>
        {question}
      </Text>

      {/* Image Display */}
      {image ? (
        <Image 
          source={image} 
          style={styles.imageContainer} 
          resizeMode="cover" // Change to cover or contain based on preference. Screenshot 2 is full square.
        />
      ) : (
        <View style={styles.imageContainer} />
      )}

      {/* Options List */}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionButton,
              selectedOption === index && styles.optionButtonSelected
            ]}
            onPress={() => setSelectedOption(index)}
            activeOpacity={0.8}
          >
            <View style={styles.optionContent}>
              <Text style={[
                styles.optionText,
                selectedOption === index && { color: '#FFFFFF' }
              ]}>
                {option}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity 
        style={styles.nextButton} 
        onPress={() => onNext(selectedOption)}
      >
        <Text style={styles.nextButtonText}>下一題</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8ca2f9',
    alignItems: 'center',
    paddingTop: 130, // Figma: 130px
    paddingHorizontal: 20, // Adjusted for mobile from 50px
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
  imageContainer: {
    width: '100%',
    height: 250,
    marginBottom: 50, 
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.3)', // Semi-transparent white placeholder
    overflow: 'hidden',
  },
  optionsContainer: {
    width: '100%',
    gap: 12, // Figma gap: 12px (spacing-s)
  },
  optionButton: {
    backgroundColor: '#C9D4FF', // Style 2 unselected
    borderRadius: 360, // Pill shape
    minHeight: 48, // Minimum height, can expand
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, // More padding for better text spacing
    paddingVertical: 14, // Vertical padding
    borderWidth: 0,
  },
  optionButtonSelected: {
    backgroundColor: '#8A38F5', // Style 2 selected (purple)
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  optionText: {
    // 選項文字
    fontSize: 12,
    color: '#444444',
    textAlign: 'center',
    lineHeight: 15,
    letterSpacing: 1,
    flex: 1,
    flexWrap: 'wrap',
  },
  nextButton: {
    marginTop: 50, // Spacing from options
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 360, // Pill shape
    borderWidth: 1,
    borderColor: '#000000',
    backgroundColor: 'transparent',
  },
  nextButtonText: {
    // 選項文字
    fontSize: 12,
    color: '#000000',
    lineHeight: 15,
    letterSpacing: 1,
  },
});
