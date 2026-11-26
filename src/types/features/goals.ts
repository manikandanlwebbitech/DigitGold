/**
 * DigitGold - Goals Feature Types
 */

import type { IconName } from '../components';

export interface GoalData {
  id: string;
  title: string;
  icon: IconName;
  currentValue: string;
  targetValue: string;
  progressPercent: number;
  targetDate: string;
  isCompleted?: boolean;
}

export interface GoalCardProps {
  goal: GoalData;
  onPress: () => void;
}

export interface CategoryOption {
  id: string;
  name: string;
  icon: IconName;
  emoji: string;
}

export interface AddGoalScreenProps {
  onBack: () => void;
  onCreateGoal: (newGoal: GoalData) => void;
}

export interface MyGoalsScreenProps {
  onBack: () => void;
  onSelectGoal: (goalId: string) => void;
  onAddGoal?: () => void;
  goalsList?: GoalData[];
}

export interface WeddingPlanDetailScreenProps {
  onBack: () => void;
  onAddGold?: () => void;
  onEditPlan?: () => void;
}

export interface StatItemConfig {
  id: string;
  label: string;
  value: string;
  icon: IconName;
}
