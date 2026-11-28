/**
 * DigitGold - My Goals Screen (Clean & Responsive)
 */

import React, { useState } from 'react';
import { View, ScrollView, StatusBar, Text, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { goalsStyles } from '../styles/goals.styles';
import { AppHeader } from '../../../components/AppHeader';
import { FilterPillBar } from '../../../components/Tabs';
import { GoalCard, GoalData } from '../components/GoalCard';
import { colors } from '../../../designs/colors';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { MyGoalsScreenProps } from '../../../types/features/goals';

export const INITIAL_MOCK_GOALS: GoalData[] = [
  {
    id: 'wedding',
    title: 'Wedding Plan',
    icon: 'ring',
    currentValue: '3.2 g',
    targetValue: '5 g',
    progressPercent: 64,
    targetDate: 'Nov 2027',
    isCompleted: false,
  },
  {
    id: 'festival',
    title: 'Festival Plan',
    icon: 'diya',
    currentValue: '₹25,000',
    targetValue: '₹50,000',
    progressPercent: 50,
    targetDate: 'Oct 2027',
    isCompleted: false,
  },
  {
    id: 'education',
    title: 'Child Education',
    icon: 'education',
    currentValue: '1.5 g',
    targetValue: '10 g',
    progressPercent: 15,
    targetDate: 'Jan 2030',
    isCompleted: false,
  },
  {
    id: 'coin',
    title: 'Sovereign Gold Coin',
    icon: 'sparkle',
    currentValue: '8 g',
    targetValue: '8 g',
    progressPercent: 100,
    targetDate: 'Achieved',
    isCompleted: true,
  },
];



export const MyGoalsScreen: React.FC<MyGoalsScreenProps> = ({
  onBack,
  onSelectGoal,
  onAddGoal,
  goalsList = INITIAL_MOCK_GOALS,
}) => {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<'All' | 'Active' | 'Completed'>('All');

  const filteredGoals = goalsList.filter((g) => {
    if (filter === 'Active') return !g.isCompleted;
    if (filter === 'Completed') return g.isCompleted;
    return true;
  });

  return (
    <View style={goalsStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={goalsStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <View style={[goalsStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" />

        {/* Screen Navigation Header */}
        <AppHeader
          title="My Goals"
          showBack={true}
          onBack={onBack}
        />

      {/* Category Filter Pills */}
      <View style={{ paddingHorizontal: moderateScale(16) }}>
        <FilterPillBar
          options={[
            { label: 'All', value: 'All' },
            { label: 'Active', value: 'Active' },
            { label: 'Completed', value: 'Completed' },
          ]}
          selectedValue={filter}
          onSelect={(f) => setFilter(f)}
        />
      </View>

      {/* Goals List */}
      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="always"
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        contentContainerStyle={[
          goalsStyles.scrollContent,
          {
            flexGrow: 1,
            paddingBottom: insets.bottom + moderateScale(110),
          },
        ]}
      >
        {filteredGoals.length === 0 ? (
          <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: moderateScale(40) }}>
            <Text style={{ fontSize: responsiveFontSize(14), color: colors.slate[400] }}>
              No goals in this category
            </Text>
          </View>
        ) : (
          filteredGoals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onPress={() => onSelectGoal(goal.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  </View>
);
};
