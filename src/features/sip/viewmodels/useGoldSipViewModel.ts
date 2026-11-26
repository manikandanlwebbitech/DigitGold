/**
 * DigitGold - Gold SIP ViewModel (MVVM - ViewModel Layer)
 * Manages frequency, amounts, projection calculations, cycle dates, and setup
 */

import { useState, useCallback, useMemo } from 'react';
import {
  SipFrequency,
  SIP_PRESETS,
  SIP_CYCLE_DATES,
  SIP_GOLD_RATE,
  calculateSipProjection,
} from '../models/goldSip.model';

export interface UseGoldSipViewModelProps {
  onStartSip?: (details: {
    amount: number;
    frequency: SipFrequency;
    cycleDate: string;
  }) => void;
  onBack?: () => void;
}

export function useGoldSipViewModel({
  onStartSip,
  onBack,
}: UseGoldSipViewModelProps = {}) {
  const [frequency, setFrequency] = useState<SipFrequency>('monthly');
  const [amountStr, setAmountStr] = useState<string>('1000');
  const [cycleDateIndex, setCycleDateIndex] = useState<number>(0);

  const numAmount = useMemo(() => {
    const parsed = parseFloat(amountStr);
    return isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [amountStr]);

  const projection = useMemo(() => {
    return calculateSipProjection(numAmount, frequency, SIP_GOLD_RATE);
  }, [numAmount, frequency]);

  const cycleDate = SIP_CYCLE_DATES[cycleDateIndex];

  const handleSelectPreset = useCallback((preset: number) => {
    setAmountStr(String(preset));
  }, []);

  const handleAmountChange = useCallback((text: string) => {
    setAmountStr(text.replace(/[^0-9]/g, ''));
  }, []);

  const handleChangeCycleDate = useCallback(() => {
    setCycleDateIndex((prev) => (prev + 1) % SIP_CYCLE_DATES.length);
  }, []);

  const handleStart = useCallback(() => {
    if (onStartSip && numAmount >= 100) {
      onStartSip({
        amount: numAmount,
        frequency,
        cycleDate,
      });
    }
  }, [onStartSip, numAmount, frequency, cycleDate]);

  return {
    frequency,
    setFrequency,
    amountStr,
    numAmount,
    presets: SIP_PRESETS,
    cycleDate,
    liveRate: SIP_GOLD_RATE,
    projectedGrams: projection.grams,
    projectedRupees: projection.formattedRupees,
    handleSelectPreset,
    handleAmountChange,
    handleChangeCycleDate,
    handleStart,
    handleBack: onBack,
  };
}
