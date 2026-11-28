/**
 * DigitGold - Add Goal Screen (Clean & Responsive)
 * Allows user to create and customize a new digital gold savings goal.
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { goalsStyles } from '../styles/goals.styles';
import { colors } from '../../../designs/colors';
import { AppHeader } from '../../../components/AppHeader';
import { Button } from '../../../components/Button';
import { FormInput, AmountInput } from '../../../components/Input';
import { SegmentedControl } from '../../../components/Tabs';
import { QuickChip } from '../../../components/Badge';
import { Icon, IconName } from '../../../components/Icon';
import { GoalData } from '../components/GoalCard';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { CategoryOption, AddGoalScreenProps } from '../../../types/features/goals';

const CURRENT_GOLD_RATE = 10112;



const CATEGORIES: CategoryOption[] = [
  { id: 'wedding', name: 'Wedding', icon: 'ring', emoji: '💍' },
  { id: 'festival', name: 'Festival', icon: 'diya', emoji: '🪔' },
  { id: 'education', name: 'Education', icon: 'education', emoji: '🎓' },
  { id: 'home', name: 'Dream Home', icon: 'homeOutline', emoji: '🏠' },
  { id: 'vehicle', name: 'Vehicle', icon: 'car', emoji: '🚗' },
  { id: 'wealth', name: 'Wealth', icon: 'sparkle', emoji: '✨' },
];

const TIMELINES = [
  { label: '6 Months', months: 6 },
  { label: '1 Year', months: 12 },
  { label: '2 Years', months: 24 },
  { label: '3 Years', months: 36 },
  { label: '5 Years', months: 60 },
];



export const AddGoalScreen: React.FC<AddGoalScreenProps> = ({
  onBack,
  onCreateGoal,
}) => {
  const insets = useSafeAreaInsets();

  const [selectedCategory, setSelectedCategory] = useState<CategoryOption>(CATEGORIES[0]);
  const [goalName, setGoalName] = useState("Sister's Wedding");
  const [targetType, setTargetType] = useState<'gram' | 'inr'>('gram');
  const [gramValue, setGramValue] = useState('5.0');
  const [inrValue, setInrValue] = useState('50000');
  const [selectedMonths, setSelectedMonths] = useState(24);

  // Calculate monthly savings
  const targetGrams = targetType === 'gram'
    ? parseFloat(gramValue) || 1
    : (parseFloat(inrValue) || 10000) / CURRENT_GOLD_RATE;

  const totalInrEquivalent = targetGrams * CURRENT_GOLD_RATE;
  const monthlySipInr = Math.round(totalInrEquivalent / selectedMonths);

  const handleCreate = () => {
    const targetDisplay = targetType === 'gram'
      ? `${targetGrams.toFixed(1)} g`
      : `₹${Math.round(totalInrEquivalent).toLocaleString('en-IN')}`;

    const date = new Date();
    date.setMonth(date.getMonth() + selectedMonths);
    const targetDateStr = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    const newGoal: GoalData = {
      id: `goal_${Date.now()}`,
      title: goalName.trim() || `${selectedCategory.name} Goal`,
      icon: selectedCategory.icon,
      currentValue: targetType === 'gram' ? '0.0 g' : '₹0',
      targetValue: targetDisplay,
      progressPercent: 0,
      targetDate: targetDateStr,
      isCompleted: false,
    };

    onCreateGoal(newGoal);
  };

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
          title="Create New Goal"
          showBack={true}
          onBack={onBack}
        />

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="always"
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: moderateScale(20),
          paddingTop: moderateScale(16),
          paddingBottom: insets.bottom + moderateScale(110),
        }}
      >
        {/* Step 1: Select Category */}
        <View style={{ marginBottom: moderateScale(18) }}>
          <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800], marginBottom: 8 }}>
            1. Select Category
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: moderateScale(8) }}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory.id === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  activeOpacity={0.8}
                  onPress={() => {
                    setSelectedCategory(cat);
                    if (!goalName || CATEGORIES.some((c) => goalName.includes(c.name))) {
                      setGoalName(`${cat.name} Plan`);
                    }
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingHorizontal: moderateScale(14),
                    paddingVertical: moderateScale(10),
                    borderRadius: 9999,
                    borderWidth: 1.5,
                    borderColor: isSelected ? colors.gold[500] : colors.slate[200],
                    backgroundColor: isSelected ? colors.gold[100] : colors.surface.card,
                  }}
                >
                  <Text style={{ fontSize: responsiveFontSize(14) }}>{cat.emoji}</Text>
                  <Text
                    style={{
                      fontSize: responsiveFontSize(12),
                      fontWeight: isSelected ? '700' : '500',
                      color: isSelected ? colors.navy[950] : colors.slate[700],
                    }}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step 2: Goal Name */}
        <View style={{ marginBottom: moderateScale(18) }}>
          <FormInput
            label="2. Goal Name"
            placeholder="e.g. Wedding Plan, Festival Gold"
            value={goalName}
            onChangeText={setGoalName}
          />
        </View>

        {/* Step 3: Target Amount Mode */}
        <View style={{ marginBottom: moderateScale(18) }}>
          <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800], marginBottom: 8 }}>
            3. Target Amount
          </Text>

          <SegmentedControl
            options={[
              { label: 'Target in Grams (g)', value: 'gram' },
              { label: 'Target in Rupees (₹)', value: 'inr' },
            ]}
            selectedValue={targetType}
            onSelect={(t) => setTargetType(t)}
            style={{ marginBottom: moderateScale(12) }}
          />

          {targetType === 'gram' ? (
            <View>
              <AmountInput
                value={gramValue}
                onChangeText={setGramValue}
                prefix=""
                suffix="g"
                placeholder="0.0"
              />

              {/* Quick Gram Presets */}
              <View style={{ flexDirection: 'row', gap: moderateScale(6), marginTop: moderateScale(8) }}>
                {['2.0', '5.0', '10.0', '20.0'].map((val) => (
                  <QuickChip
                    key={val}
                    label={`${val}g`}
                    active={gramValue === val}
                    onPress={() => setGramValue(val)}
                  />
                ))}
              </View>
            </View>
          ) : (
            <View>
              <AmountInput
                value={inrValue}
                onChangeText={setInrValue}
                prefix="₹"
                placeholder="0"
              />

              {/* Quick INR Presets */}
              <View style={{ flexDirection: 'row', gap: moderateScale(6), marginTop: moderateScale(8) }}>
                {['25000', '50000', '100000', '200000'].map((val) => (
                  <QuickChip
                    key={val}
                    label={`₹${(parseInt(val, 10) / 1000).toFixed(0)}k`}
                    active={inrValue === val}
                    onPress={() => setInrValue(val)}
                  />
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Step 4: Target Timeline */}
        <View style={{ marginBottom: moderateScale(18) }}>
          <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800], marginBottom: 8 }}>
            4. Target Timeline
          </Text>
          <View style={{ flexDirection: 'row', gap: moderateScale(6) }}>
            {TIMELINES.map((tl) => {
              const isSelected = selectedMonths === tl.months;
              return (
                <QuickChip
                  key={tl.months}
                  label={tl.label}
                  active={isSelected}
                  onPress={() => setSelectedMonths(tl.months)}
                />
              );
            })}
          </View>
        </View>

        {/* Step 5: SIP Recommendation Calculation Card */}
        <View
          style={{
            backgroundColor: colors.gold.tintedBg,
            borderWidth: 1,
            borderColor: colors.gold.tintedBorder,
            borderRadius: moderateScale(16),
            padding: moderateScale(16),
            gap: moderateScale(6),
            marginBottom: moderateScale(18),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name="sparkle" size={moderateScale(18)} color={colors.gold[700]} />
            <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.gold[800] }}>
              Smart SIP Recommendation
            </Text>
          </View>

          <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[700], lineHeight: 18 }}>
            To accumulate <Text style={{ fontWeight: '700' }}>{targetGrams.toFixed(2)} g</Text> (≈ ₹{Math.round(totalInrEquivalent).toLocaleString('en-IN')}) in {selectedMonths} months:
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
            <Text style={{ fontSize: responsiveFontSize(20), fontWeight: '800', color: colors.slate[900] }}>
              ≈ ₹{monthlySipInr.toLocaleString('en-IN')}
            </Text>
            <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[600], fontWeight: '600' }}>
              / month
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Action with Safe Bottom Inset */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: colors.surface.card,
          paddingHorizontal: moderateScale(20),
          paddingTop: moderateScale(12),
          paddingBottom: Math.max(insets.bottom, moderateScale(14)),
          borderTopWidth: 1,
          borderTopColor: colors.slate[100],
        }}
      >
        <Button
          title="Create Goal"
          variant="primaryGold"
          iconRight="chevronRight"
          fullWidth
          onPress={handleCreate}
        />
      </View>
    </View>
  </View>
);
};
