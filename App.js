import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './screens/SplashScreen';
import IntroScreen from './screens/IntroScreen';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import LoadingScreen from './screens/LoadingScreen';
import ResultScreen from './screens/ResultScreen';
import DailyQuizScreen from './screens/DailyQuizScreen';
import DailyResultScreen from './screens/DailyResultScreen';

import OnboardingNameScreen from './screens/OnboardingNameScreen';
import OnboardingBioScreen from './screens/OnboardingBioScreen';
import OnboardingStartQuizScreen from './screens/OnboardingStartQuizScreen';

import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';

import ChatListScreen from './screens/ChatListScreen';
import ChatDetailScreen from './screens/ChatDetailScreen';
import DrinkBuddyResultScreen from './screens/DrinkBuddyResultScreen';
import DrinkBuddyScreen from './screens/DrinkBuddyScreen';
import DrinkDiaryScreen from './screens/DrinkDiaryScreen';
import DrinkDiaryDetailScreen from './screens/DrinkDiaryDetailScreen';

import SettingsScreen from './screens/SettingsScreen';
import ProfileSettingsScreen from './screens/ProfileSettingsScreen';
import LanguageSettingsScreen from './screens/LanguageSettingsScreen';
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen';
import UserAgreementScreen from './screens/UserAgreementScreen';
import NotificationScreen from './screens/NotificationScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [quizScores, setQuizScores] = useState(null);
  const [dailyAnswers, setDailyAnswers] = useState(null);
  const [userPersonality, setUserPersonality] = useState(null);
  const [userName, setUserName] = useState('User Name');
  const [userBio, setUserBio] = useState('');
  const [navParams, setNavParams] = useState({});

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen 
            navigation={{
              replace: (screen) => {
                if (screen === 'Home') setCurrentScreen('home');
                if (screen === 'SignUp') setCurrentScreen('signup');
              }
            }}
          />
        );

      case 'signup':
        return (
          <SignUpScreen 
            navigation={{
              replace: (screen) => {
                if (screen === 'OnboardingName') setCurrentScreen('onboardingName');
                if (screen === 'Login') setCurrentScreen('login');
              }
            }}
          />
        );

      case 'onboardingName':
        return (
          <OnboardingNameScreen
            navigation={{
              replace: (screen, params) => {
                if (screen === 'OnboardingBio') {
                  setUserName(params.name);
                  setCurrentScreen('onboardingBio');
                }
              }
            }}
          />
        );

      case 'onboardingBio':
        return (
          <OnboardingBioScreen
            route={{ params: { name: userName } }}
            navigation={{
              replace: (screen, params) => {
                if (screen === 'OnboardingStartQuiz') {
                  setUserBio(params.bio);
                  setCurrentScreen('onboardingStartQuiz');
                }
              }
            }}
          />
        );

      case 'onboardingStartQuiz':
        return (
          <OnboardingStartQuizScreen
            route={{ params: { name: userName, bio: userBio } }}
            navigation={{
              replace: (screen) => {
                if (screen === 'Quiz') setCurrentScreen('quiz');
              }
            }}
          />
        );

      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen('intro')} />;
      
      case 'intro':
        return <IntroScreen onStart={() => setCurrentScreen('home')} />;
      
      case 'home':
        return (
          <HomeScreen 
            dailyAnswers={dailyAnswers}
            userPersonality={userPersonality}
            userName={userName}
            navigation={{
              onStartQuiz: () => setCurrentScreen('quiz'),
              onStartDailyQuiz: () => setCurrentScreen('dailyQuiz'),
              onShowDailyResult: () => setCurrentScreen('dailyResult'),
              onOpenChat: () => setCurrentScreen('chatList'),
              onOpenSettings: () => setCurrentScreen('settings'),
              onOpenDrinkBuddy: () => setCurrentScreen('drinkBuddy'),
              onOpenDrinkDiary: () => setCurrentScreen('drinkDiary'),
              onOpenNotification: () => setCurrentScreen('notification'),
            }}
          />
        );
      
      case 'quiz':
        return (
          <QuizScreen
            navigation={{
              replace: (screen, params) => {
                if (screen === 'Loading') {
                  setQuizScores(params.scores);
                  setCurrentScreen('loading');
                }
              },
            }}
            route={{}}
          />
        );
      
      case 'loading':
        return (
          <LoadingScreen
            navigation={{
              replace: (screen, params) => {
                if (screen === 'Result') {
                  setCurrentScreen('result');
                }
              },
            }}
            route={{ params: { scores: quizScores } }}
          />
        );
      
      case 'result':
        return (
          <ResultScreen
            navigation={{
              popToTop: () => setCurrentScreen('home'),
              finishQuiz: (resultType) => {
                setUserPersonality(resultType);
                setCurrentScreen('home');
              },
              replace: (screen) => {
                if (screen === 'Quiz') {
                  setCurrentScreen('quiz');
                }
              },
            }}
            route={{ params: { scores: quizScores } }}
          />
        );
      
      case 'dailyQuiz':
        return (
          <DailyQuizScreen
            navigation={{
              close: () => setCurrentScreen('home'),
              replace: (screen, params) => {
                if (screen === 'DailyResult') {
                  setDailyAnswers(params.answers);
                  setCurrentScreen('dailyResult');
                }
              },
            }}
            route={{}}
          />
        );
      
      case 'dailyResult':
        return (
          <DailyResultScreen
            navigation={{
              popToTop: () => setCurrentScreen('home'),
              navigate: (screen) => {
                if (screen === 'DrinkBuddyResult') {
                  setCurrentScreen('drinkBuddyResult');
                }
              },
              replace: (screen) => {
                if (screen === 'DailyQuiz') {
                  setCurrentScreen('dailyQuiz');
                }
              },
            }}
            route={{ params: { answers: dailyAnswers } }}
          />
        );

      case 'chatList':
        return (
          <ChatListScreen
            navigation={{
              navigate: (screen, params) => {
                if (screen === 'ChatDetail') {
                  setNavParams(params);
                  setCurrentScreen('chatDetail');
                }
              },
              goBack: () => setCurrentScreen('home'),
            }}
          />
        );

      case 'chatDetail':
        return (
          <ChatDetailScreen
            navigation={{
              goBack: () => setCurrentScreen('chatList'),
            }}
            route={{ params: navParams }}
          />
        );

      case 'drinkBuddyResult':
        return (
          <DrinkBuddyResultScreen
            navigation={{
              navigate: (screen, params) => {
                if (screen === 'ChatDetail') {
                  setNavParams(params);
                  setCurrentScreen('chatDetail');
                }
                if (screen === 'Home') {
                  setCurrentScreen('home');
                }
              },
              goBack: () => setCurrentScreen('dailyResult'),
            }}
            route={{ params: { buddy: null } }} // Pass mock data or real data if available
          />
        );

      case 'drinkBuddy':
        return (
          <DrinkBuddyScreen
            navigation={{
              navigate: (screen) => {
                if (screen === 'Home') setCurrentScreen('home');
                if (screen === 'Settings') setCurrentScreen('settings');
                if (screen === 'DailyQuiz') setCurrentScreen('dailyQuiz');
                if (screen === 'DrinkDiary') setCurrentScreen('drinkDiary');
              }
            }}
          />
        );

      case 'drinkDiary':
        return (
          <DrinkDiaryScreen
            navigation={{
              navigate: (screen, params) => {
                if (screen === 'Home') setCurrentScreen('home');
                if (screen === 'DrinkBuddy') setCurrentScreen('drinkBuddy');
                if (screen === 'DailyQuiz') setCurrentScreen('dailyQuiz');
                if (screen === 'Settings') setCurrentScreen('settings');
                if (screen === 'DrinkDiaryDetail') {
                  setNavParams(params);
                  setCurrentScreen('drinkDiaryDetail');
                }
              }
            }}
          />
        );

      case 'drinkDiaryDetail':
        return (
          <DrinkDiaryDetailScreen
            navigation={{
              goBack: () => setCurrentScreen('drinkDiary'),
            }}
            route={{ params: navParams }}
          />
        );

      case 'settings':
        return (
          <SettingsScreen
            userName={userName}
            userPersonality={userPersonality}
            navigation={{
              navigate: (screen) => {
                if (screen === 'ProfileSettings') setCurrentScreen('profileSettings');
                if (screen === 'LanguageSettings') setCurrentScreen('languageSettings');
                if (screen === 'PrivacyPolicy') setCurrentScreen('privacyPolicy');
                if (screen === 'UserAgreement') setCurrentScreen('userAgreement');
                if (screen === 'Home') setCurrentScreen('home');
                if (screen === 'DrinkDiary') setCurrentScreen('drinkDiary');
              }
            }}
          />
        );

      case 'profileSettings':
        return (
          <ProfileSettingsScreen
            userName={userName}
            userBio={userBio}
            userPersonality={userPersonality}
            onUpdateName={setUserName}
            onUpdateBio={setUserBio}
            navigation={{
              goBack: () => setCurrentScreen('settings'),
              navigate: (screen) => {
                if (screen === 'Quiz') setCurrentScreen('quiz');
              }
            }}
          />
        );

      case 'languageSettings':
        return (
          <LanguageSettingsScreen
            navigation={{
              goBack: () => setCurrentScreen('settings'),
            }}
          />
        );

      case 'privacyPolicy':
        return (
          <PrivacyPolicyScreen
            navigation={{
              goBack: () => setCurrentScreen('settings'),
            }}
          />
        );

      case 'userAgreement':
        return (
          <UserAgreementScreen
            navigation={{
              goBack: () => setCurrentScreen('settings'),
            }}
          />
        );

      case 'notification':
        return (
          <NotificationScreen
            navigation={{
              goBack: () => setCurrentScreen('home'),
            }}
          />
        );
      
      default:
        return <LoginScreen navigation={{ replace: (screen) => screen === 'Home' ? setCurrentScreen('home') : setCurrentScreen('signup') }} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </SafeAreaProvider>
  );
}
