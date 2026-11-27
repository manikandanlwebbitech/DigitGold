/**
 * DigitGold - Central App Root Coordinator Navigator
 * Delegates authentication flow to AuthNavigator and main app flow to MainNavigator.
 * Features:
 * - Hardware BackHandler support: Mobile back button triggers stack back navigation instead of exiting app
 * - BottomNavBar with updated 'Historys' tab
 * - Global background image with transparent screen container
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, BackHandler } from 'react-native';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';
import { INITIAL_MOCK_GOALS } from '../features/goals/screens/MyGoalsScreen';
import { FlashScreen } from '../features/flash';
import { backgroundImage } from '../assets';
import { useSafeAppDispatch, useSafeAppSelector } from '../app/store';
import { loadUserSessionThunk, logoutThunk } from '../features/auth/store';
import { storage } from '../services/storage/storage';
import { secureToken } from '../services/storage/secureToken';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';
import type { ScreenName, PaymentDetails } from './types';
import type { GoalData } from '../features/goals/components/GoalCard';
import type { GoldSavingsPlan } from '../features/schemes/models/schemes.model';

export const AppNavigator: React.FC = () => {
  const dispatch = useSafeAppDispatch();
  const reduxIsAuthenticated = useSafeAppSelector(
    (state) => state.auth.isAuthenticated,
    false
  );

  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMobile, setAuthMobile] = useState('');
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Login');
  const [screenStack, setScreenStack] = useState<ScreenName[]>(['Login']);
  const [goalsList, setGoalsList] = useState<GoalData[]>(INITIAL_MOCK_GOALS);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<GoldSavingsPlan | null>(null);

  // Restore session from localStorage on app launch
  useEffect(() => {
    let isMounted = true;

    const checkPersistedSession = async () => {
      try {
        const storedToken =
          (await storage.getItem('@digit_gold_token')) ||
          (await secureToken.getToken());
        const storedUser = await storage.getObject<any>('@digit_gold_user');

        if (isMounted) {
          if (storedUser || storedToken) {
            setIsAuthenticated(true);
            setCurrentScreen('Home');
            setScreenStack(['Home']);
          } else {
            setIsAuthenticated(false);
            setCurrentScreen('Login');
            setScreenStack(['Login']);
          }
        }
      } catch {
        if (isMounted) {
          setIsAuthenticated(false);
          setCurrentScreen('Login');
          setScreenStack(['Login']);
        }
      }
    };

    checkPersistedSession();

    if (dispatch) {
      dispatch(loadUserSessionThunk());
    }

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  // Synchronize when login succeeds via Redux
  useEffect(() => {
    if (reduxIsAuthenticated && !isAuthenticated) {
      setIsAuthenticated(true);
      setScreenStack(['Home']);
      setCurrentScreen('Home');
    }
  }, [reduxIsAuthenticated, isAuthenticated]);

  // Hardware Back Button Handler for Android
  // When mobile back button is pressed, navigate back in the stack instead of exiting the app
  useEffect(() => {
    const handleHardwareBack = () => {
      if (screenStack.length > 1) {
        goBack();
        return true; // Prevents default app exit
      }
      return false; // Exit app only on root screen
    };

    const backHandlerSubscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleHardwareBack
    );

    return () => backHandlerSubscription.remove();
  }, [screenStack]);

  const handleLogout = async () => {
    if (dispatch) {
      dispatch(logoutThunk());
    }
    await storage.removeItem('@digit_gold_token');
    await storage.removeItem('@digit_gold_user');
    await storage.removeItem('@digit_gold_is_authenticated');
    await secureToken.clearAllTokens();
    setIsAuthenticated(false);
    setScreenStack(['Login']);
    setCurrentScreen('Login');
  };

  const navigateTo = (screen: ScreenName) => {
    setScreenStack((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (screenStack.length > 1) {
      const newStack = [...screenStack];
      newStack.pop();
      setScreenStack(newStack);
      setCurrentScreen(newStack[newStack.length - 1]);
    } else {
      setCurrentScreen('Home');
      setScreenStack(['Home']);
    }
  };

  const handleTabPress = (tab: TabKey) => {
    let targetScreen: ScreenName = 'Home';
    switch (tab) {
      case 'home':
        targetScreen = 'Home';
        break;
      case 'buy':
        targetScreen = 'BuyGold';
        break;
      case 'plans':
      case 'schemes':
        targetScreen = 'GoldSavingsSchemes';
        break;
      case 'orders':
      case 'history':
        targetScreen = 'GoldHistory';
        break;
      case 'family':
        targetScreen = 'FamilyGroup';
        break;
      case 'profile':
        targetScreen = 'ProfileSettings';
        break;
    }
    setScreenStack([targetScreen]);
    setCurrentScreen(targetScreen);
  };

  // Determine active tab for bottom bar
  const getActiveTab = (): TabKey => {
    switch (currentScreen) {
      case 'Home':
        return 'home';
      case 'BuyGold':
      case 'PaymentInvoice':
      case 'InvoicePayment':
      case 'GoldSip':
        return 'buy';
      case 'GoldSavingsSchemes':
      case 'PlanDetails':
      case 'MyGoals':
      case 'AddGoal':
      case 'WeddingPlanDetail':
      case 'FestivalPlans':
        return 'plans';
      case 'FamilyGroup':
      case 'MemberContributions':
      case 'GoldHistory':
        return 'orders';
      case 'ProfileSettings':
      case 'EditProfile':
      case 'KycVerification':
        return 'profile';
      default:
        return 'home';
    }
  };

  // Check if current screen is auth
  const isAuthScreen =
    currentScreen === 'Onboarding' ||
    currentScreen === 'Onbonding' ||
    currentScreen === 'Welcome' ||
    currentScreen === 'Login' ||
    currentScreen === 'OtpVerification';

  // Show bottom bar on primary tabs when authenticated
  const isPrimaryTabScreen =
    isAuthenticated &&
    !isAuthScreen &&
    (currentScreen === 'Home' ||
      currentScreen === 'BuyGold' ||
      currentScreen === 'GoldSavingsSchemes' ||
      currentScreen === 'PlanDetails' ||
      currentScreen === 'MyGoals' ||
      currentScreen === 'FamilyGroup' ||
      currentScreen === 'GoldHistory' ||
      currentScreen === 'ProfileSettings');

  return (
    <View style={styles.container}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <View style={styles.content}>
        {/* Auth Flow Navigator */}
        {(!isAuthenticated || isAuthScreen) && (
          <AuthNavigator
            currentScreen={currentScreen}
            authMobile={authMobile}
            setAuthMobile={setAuthMobile}
            navigateTo={navigateTo}
            setScreenStack={setScreenStack}
            setCurrentScreen={setCurrentScreen}
            onLoginSuccess={() => {
              setIsAuthenticated(true);
              setScreenStack(['Home']);
              setCurrentScreen('Home');
            }}
            goBack={goBack}
          />
        )}

        {/* Main Flow Navigator */}
        {isAuthenticated && !isAuthScreen && (
          <MainNavigator
            currentScreen={currentScreen}
            navigateTo={navigateTo}
            goBack={goBack}
            handleTabPress={handleTabPress}
            onLogout={handleLogout}
            goalsList={goalsList}
            setGoalsList={setGoalsList}
            paymentDetails={paymentDetails}
            setPaymentDetails={setPaymentDetails}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
          />
        )}
      </View>

      {/* Global Bottom Navigation Bar */}
      {isPrimaryTabScreen && !showSplash && (
        <BottomNavBar activeTab={getActiveTab()} onTabPress={handleTabPress} />
      )}

      {/* Splash Screen */}
      {showSplash && <FlashScreen onFinish={() => setShowSplash(false)} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#FAF5EE',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    minHeight: 0,
    backgroundColor: 'transparent',
  },
});

export default AppNavigator;
