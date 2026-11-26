/**
 * DigitGold - Buy Gold ViewModel (MVVM - ViewModel Layer)
 * Manages mode switching, preset amounts, gram conversions, timer, and payments
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useGoldRates } from '../../../hooks/useGoldRates';
import {
  BuyGoldMode,
  BuyGoldPreset,
  BUY_GOLD_PRESETS,
  RUPEE_CHIP_OPTIONS,
  GRAM_CHIP_OPTIONS,
  LIVE_RATE_PER_GRAM,
  calculateGramsFromAmount,
  calculateAmountFromGrams,
  calculatePaymentBreakdown,
  calculateBreakdownFromGrams,
} from '../models/buyGold.model';

export interface UseBuyGoldViewModelProps {
  onProceedToPay?: (details: {
    amount: number;
    grams: number;
    goldValue?: number;
    gst?: number;
  }) => void;
  onBack?: () => void;
}

export function useBuyGoldViewModel({
  onProceedToPay,
  onBack,
}: UseBuyGoldViewModelProps = {}) {
  const rateState = useGoldRates();
  const latestRate = rateState.rates?.rows[rateState.rates.rows.length - 1];
  const liveRatePerGram = latestRate ? latestRate.gold24_inr_per_10g / 10 : 0;
  const calculationRate = liveRatePerGram || LIVE_RATE_PER_GRAM;
  const [mode, setMode] = useState<BuyGoldMode>('quick');
  const [amountStr, setAmountStr] = useState<string>('1000');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('1000');
  const [isGramsMode, setIsGramsMode] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(272); // 4m 32s

  // Countdown timer for live rate validity
  useEffect(() => {
    if ((globalThis as any).process?.env?.NODE_ENV === 'test') {
      return;
    }
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 1 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTimer = useMemo(() => {
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const secs = String(timerSeconds % 60).padStart(2, '0');
    return `Valid: ${mins}:${secs}`;
  }, [timerSeconds]);

  const numAmount = useMemo(() => {
    const parsed = parseFloat(amountStr);
    return isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [amountStr]);

  const calculatedGrams = useMemo(() => {
    if (isGramsMode) {
      return numAmount.toFixed(4);
    }
    return calculateGramsFromAmount(numAmount, calculationRate);
  }, [numAmount, isGramsMode, calculationRate]);

  const finalPayableRupees = useMemo(() => {
    if (isGramsMode) {
      return calculateAmountFromGrams(numAmount, calculationRate);
    }
    return numAmount;
  }, [numAmount, isGramsMode, calculationRate]);

  const breakdown = useMemo(() => {
    if (isGramsMode) {
      return calculateBreakdownFromGrams(numAmount, calculationRate);
    }
    return calculatePaymentBreakdown(numAmount, calculationRate);
  }, [numAmount, isGramsMode, calculationRate]);

  const selectChipValue = useCallback((val: number) => {
    setSelectedPresetId(String(val));
    setAmountStr(String(val));
  }, []);

  const setInputTab = useCallback((tab: 'rupees' | 'grams') => {
    if (tab === 'grams' && !isGramsMode) {
      setIsGramsMode(true);
      const g = calculateGramsFromAmount(numAmount, calculationRate);
      setAmountStr(g);
      setSelectedPresetId('');
    } else if (tab === 'rupees' && isGramsMode) {
      setIsGramsMode(false);
      const r = calculateAmountFromGrams(numAmount, calculationRate);
      setAmountStr(String(r));
      setSelectedPresetId('');
    }
  }, [isGramsMode, numAmount, calculationRate]);

  const selectPreset = useCallback((preset: BuyGoldPreset) => {
    setSelectedPresetId(preset.id);
    setAmountStr(String(preset.amount));
    setIsGramsMode(false);
  }, []);

  const handleAmountChange = useCallback((text: string) => {
    // Deselect preset if user types custom amount
    setSelectedPresetId('');
    setAmountStr(text.replace(/[^0-9.]/g, ''));
  }, []);

  const toggleInputMode = useCallback(() => {
    setIsGramsMode((prev) => {
      const next = !prev;
      if (next) {
        // Switched from Rupees to Grams
        const g = calculateGramsFromAmount(numAmount, calculationRate);
        setAmountStr(g);
      } else {
        // Switched from Grams to Rupees
        const r = calculateAmountFromGrams(numAmount, calculationRate);
        setAmountStr(String(r));
      }
      setSelectedPresetId('');
      return next;
    });
  }, [numAmount, calculationRate]);

  const clearInput = useCallback(() => {
    setAmountStr('');
    setSelectedPresetId('');
  }, []);

  const handleProceed = useCallback(() => {
    if (!latestRate) return;
    const finalAmount = breakdown.total || finalPayableRupees;
    if (onProceedToPay && finalAmount > 0) {
      onProceedToPay({
        amount: finalAmount,
        grams: parseFloat(breakdown.grams || calculatedGrams),
        goldValue: breakdown.goldValue,
        gst: breakdown.gst,
      });
    }
  }, [onProceedToPay, latestRate, finalPayableRupees, calculatedGrams, breakdown]);

  return {
    mode,
    setMode,
    amountStr,
    numAmount,
    selectedPresetId,
    presets: BUY_GOLD_PRESETS,
    liveRate: liveRatePerGram,
    isRateReady: latestRate !== undefined,
    isRateLoading: rateState.loading && latestRate === undefined,
    isRateOffline: rateState.offline,
    rateDate: latestRate?.date,
    formattedTimer,
    isGramsMode,
    calculatedGrams,
    finalPayableRupees,
    formattedPayable: `₹${finalPayableRupees.toLocaleString('en-IN')}`,
    breakdown,
    rupeeChips: RUPEE_CHIP_OPTIONS,
    gramChips: GRAM_CHIP_OPTIONS,
    selectPreset,
    selectChipValue,
    setInputTab,
    handleAmountChange,
    toggleInputMode,
    clearInput,
    handleProceed,
    handleBack: onBack,
  };
}
