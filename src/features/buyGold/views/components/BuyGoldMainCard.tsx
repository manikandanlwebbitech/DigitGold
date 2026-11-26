/**
 * DigitGold - Buy Gold Main Card Component
 * Implements:
 * 1. "Buy in Rupees" / "Buy in Grams" tabs with active wine underline
 * 2. Outlined amount input with floating label and live grams conversion
 * 3. Quick preset chips row (₹1,000, ₹2,500, ₹5,000, ₹10,000) with warm gold selection
 */

import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { color } from '../../../../designs/palettes';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import type { BuyChipOption } from '../../models/buyGold.model';

export interface BuyGoldMainCardProps {
  isGramsMode: boolean;
  amountStr: string;
  calculatedGrams: string;
  selectedChipId: string;
  rupeeChips: BuyChipOption[];
  gramChips: BuyChipOption[];
  onTabChange: (tab: 'rupees' | 'grams') => void;
  onAmountChange: (text: string) => void;
  onSelectChip: (val: number) => void;
  approxPayableForGrams?: number;
}

export const BuyGoldMainCard: React.FC<BuyGoldMainCardProps> = ({
  isGramsMode,
  amountStr,
  calculatedGrams,
  selectedChipId,
  rupeeChips,
  gramChips,
  onTabChange,
  onAmountChange,
  onSelectChip,
  approxPayableForGrams,
}) => {
  const currentChips = isGramsMode ? gramChips : rupeeChips;

  // Format amount with currency symbol or plain digits
  const rawDigits = amountStr.replace(/[^0-9.]/g, '');
  const displayAmount = isGramsMode
    ? rawDigits
    : rawDigits
    ? `₹${Number(rawDigits).toLocaleString('en-IN')}`
    : '₹0';

  return (
    <View style={styles.cardContainer}>
      {/* 1. Tabs: Buy in Rupees / Buy in Grams */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onTabChange('rupees')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              !isGramsMode && styles.tabTextActive,
            ]}
          >
            Buy in Rupees
          </Text>
          {!isGramsMode && <View style={styles.activeTabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onTabChange('grams')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              isGramsMode && styles.tabTextActive,
            ]}
          >
            Buy in Grams
          </Text>
          {isGramsMode && <View style={styles.activeTabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* 2. Outlined Amount Input Box with Floating Label */}
      <View style={styles.inputContainer}>
        <View style={styles.floatingLabelWrapper}>
          <Text style={styles.floatingLabel}>
            {isGramsMode ? 'Weight in Grams' : 'Amount in Rupees'}
          </Text>
        </View>

        <View style={styles.inputRow}>
          <View style={styles.textInputWrapper}>
            <TextInput
              style={styles.amountInput}
              value={displayAmount}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9.]/g, '');
                onAmountChange(cleaned);
              }}
              keyboardType="decimal-pad"
              placeholder={isGramsMode ? '0 g' : '₹0'}
              placeholderTextColor="#94A3B8"
              selectionColor={color.brand.primary}
            />
          </View>

          {/* Real-time Equivalent Conversion */}
          <View style={styles.approxBadge}>
            <Text style={styles.approxText}>
              {isGramsMode
                ? `≈ ₹${(approxPayableForGrams || 0).toLocaleString('en-IN')}`
                : `≈ ${calculatedGrams} g`}
            </Text>
          </View>
        </View>
      </View>

      {/* 3. Quick Chips Row (e.g. ₹1,000, ₹2,500, ₹5,000, ₹10,000) */}
      <View style={styles.chipsRow}>
        {currentChips.map((chip) => {
          const isSelected = selectedChipId === chip.id || rawDigits === String(chip.amount);
          return (
            <TouchableOpacity
              key={chip.id}
              style={[
                styles.chipButton,
                isSelected && styles.chipButtonSelected,
              ]}
              onPress={() => onSelectChip(chip.amount)}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}
              >
                {chip.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(14),
    paddingBottom: moderateScale(18),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: moderateScale(14),
  },
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    marginBottom: moderateScale(18),
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: moderateScale(8),
    position: 'relative',
  },
  tabText: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#4E0624',
    fontWeight: '800',
  },
  activeTabIndicator: {
    position: 'absolute',
    bottom: -1,
    left: '15%',
    right: '15%',
    height: moderateScale(2.5),
    backgroundColor: '#4E0624',
    borderRadius: moderateScale(1.5),
  },
  inputContainer: {
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingTop: moderateScale(10),
    paddingBottom: moderateScale(10),
    position: 'relative',
    backgroundColor: '#FFFFFF',
  },
  floatingLabelWrapper: {
    position: 'absolute',
    top: -moderateScale(9),
    left: moderateScale(12),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: moderateScale(6),
    zIndex: 1,
  },
  floatingLabel: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '600',
    color: '#475569',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: moderateScale(4),
  },
  textInputWrapper: {
    flex: 1,
    marginRight: moderateScale(8),
  },
  amountInput: {
    fontSize: responsiveFontSize(24),
    fontWeight: '800',
    color: '#0F172A',
    padding: 0,
    margin: 0,
  },
  approxBadge: {
    paddingVertical: moderateScale(4),
    paddingHorizontal: moderateScale(8),
    borderRadius: moderateScale(6),
  },
  approxText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '600',
    color: '#475569',
  },
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: moderateScale(8),
    marginTop: moderateScale(16),
  },
  chipButton: {
    flex: 1,
    paddingVertical: moderateScale(9),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipButtonSelected: {
    backgroundColor: '#FED987',
    borderColor: '#EAB308',
  },
  chipText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '600',
    color: '#0F172A',
  },
  chipTextSelected: {
    fontWeight: '800',
    color: '#0F172A',
  },
});

export default BuyGoldMainCard;
