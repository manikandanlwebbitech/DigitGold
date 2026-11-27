/**
 * DigitGold - Onboarding ViewModel (MVVM - ViewModel Layer)
 */

import { useState, useRef, useCallback } from 'react';
import {
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import {
  OnboardingSlideItem,
  ONBOARDING_SLIDES,
} from '../models/onboarding.model';

export interface UseOnboardingViewModelProps {
  onGetStarted?: () => void;
  onSkip?: () => void;
  onLogin?: () => void;
  onSignUp?: () => void;
  windowWidth: number;
}

export function useOnboardingViewModel({
  onGetStarted,
  onSkip,
  onLogin,
  onSignUp,
  windowWidth,
}: UseOnboardingViewModelProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<any>(null);

  const slides = ONBOARDING_SLIDES;
  const isLastSlide = currentIndex === slides.length - 1;
  const currentSlide = slides[currentIndex] || slides[0];

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / windowWidth);
      if (index !== currentIndex && index >= 0 && index < slides.length) {
        setCurrentIndex(index);
      }
    },
    [currentIndex, windowWidth, slides.length]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollRef.current?.scrollTo({
        x: nextIndex * windowWidth,
        animated: false,
      });
      setCurrentIndex(nextIndex);
    } else {
      if (onGetStarted) {
        onGetStarted();
      } else if (onLogin) {
        onLogin();
      }
    }
  }, [currentIndex, windowWidth, slides.length, onGetStarted, onLogin]);

  const handleSkip = useCallback(() => {
    if (onSkip) {
      onSkip();
    } else if (onGetStarted) {
      onGetStarted();
    } else if (onLogin) {
      onLogin();
    }
  }, [onSkip, onGetStarted, onLogin]);

  const handleLogin = useCallback(() => {
    if (onLogin) {
      onLogin();
    } else if (onGetStarted) {
      onGetStarted();
    }
  }, [onLogin, onGetStarted]);

  const handleSignUp = useCallback(() => {
    if (onSignUp) {
      onSignUp();
    } else if (onGetStarted) {
      onGetStarted();
    }
  }, [onSignUp, onGetStarted]);

  return {
    scrollRef,
    slides,
    currentIndex,
    currentSlide,
    isLastSlide,
    handleScroll,
    handleNext,
    handleSkip,
    handleLogin,
    handleSignUp,
  };
}
