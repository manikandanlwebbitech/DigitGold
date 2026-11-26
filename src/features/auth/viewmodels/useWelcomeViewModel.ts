/**
 * DigitGold - Welcome Screen ViewModel (MVVM)
 * Encapsulates the Auth Landing / Gateway state matching reference UI
 */

import { useCallback } from 'react';
import {
  DEFAULT_WELCOME_CONTENT,
  WelcomeScreenContent,
} from '../models/auth.model';

export interface UseWelcomeViewModelProps {
  onLogin?: () => void;
  onSignUp?: () => void;
  content?: Partial<WelcomeScreenContent>;
}

export const useWelcomeViewModel = ({
  onLogin,
  onSignUp,
  content = {},
}: UseWelcomeViewModelProps = {}) => {
  const mergedContent: WelcomeScreenContent = {
    ...DEFAULT_WELCOME_CONTENT,
    ...content,
  };

  const handleLogin = useCallback(() => {
    onLogin?.();
  }, [onLogin]);

  const handleSignUp = useCallback(() => {
    onSignUp?.();
  }, [onSignUp]);

  return {
    content: mergedContent,
    handleLogin,
    handleSignUp,
  };
};
