/**
 * DigitGold - Main Authenticated App Navigator
 * Manages Home, Buy Gold, Invoice & Payment, Schemes, Plan Details, SIP, Goals, Family Group, History, Profile
 */

import React from 'react';
import { HomeScreen } from '../features/home/screens/HomeScreen';
import {
  BuyGoldScreen,
  InvoicePaymentScreen,
  LIVE_RATE_PER_GRAM,
} from '../features/buyGold';
import { GoldSavingsSchemesScreen, PlanDetailsScreen } from '../features/schemes';
import { SAVINGS_SCHEMES_LIST } from '../features/schemes/models/schemes.model';
import { GoldSipScreen } from '../features/sip/screens/GoldSipScreen';
import { MyGoalsScreen } from '../features/goals/screens/MyGoalsScreen';
import { WeddingPlanDetailScreen } from '../features/goals/screens/WeddingPlanDetailScreen';
import { AddGoalScreen } from '../features/goals/screens/AddGoalScreen';
import { FestivalPlansScreen } from '../features/festival/screens/FestivalPlansScreen';
import { FamilyGoldGroupScreen } from '../features/familyGroup/screens/FamilyGoldGroupScreen';
import { MemberContributionsScreen } from '../features/familyGroup/screens/MemberContributionsScreen';
import { GoldHistoryScreen } from '../features/history/screens/GoldHistoryScreen';
import {
  ProfileSettingsScreen,
  EditProfileScreen,
  KycVerificationScreen,
  HelpSupportScreen,
  SecurityScreen,
  AboutDigitGoldScreen,
} from '../features/profile';
import { NotificationsScreen } from '../features/notifications';
import { RatesScreen } from '../screens/RatesScreen';
import type { ScreenName, TabKey, PaymentDetails } from './types';
import type { GoalData } from '../features/goals/components/GoalCard';
import type { GoldSavingsPlan } from '../features/schemes/models/schemes.model';

export interface MainNavigatorProps {
  currentScreen: ScreenName;
  navigateTo: (screen: ScreenName) => void;
  goBack: () => void;
  handleTabPress: (tab: TabKey) => void;
  onLogout: () => void;
  goalsList: GoalData[];
  setGoalsList: React.Dispatch<React.SetStateAction<GoalData[]>>;
  paymentDetails: PaymentDetails | null;
  setPaymentDetails: (details: PaymentDetails | null) => void;
  selectedPlan: GoldSavingsPlan | null;
  setSelectedPlan: (plan: GoldSavingsPlan | null) => void;
}

export const MainNavigator: React.FC<MainNavigatorProps> = ({
  currentScreen,
  navigateTo,
  goBack,
  handleTabPress,
  onLogout,
  goalsList,
  setGoalsList,
  paymentDetails,
  setPaymentDetails,
  selectedPlan,
  setSelectedPlan,
}) => {
  return (
    <>
      {/* 1. Home Dashboard Screen */}
      {currentScreen === 'Home' && (
        <HomeScreen
          onNavigate={(screen) => navigateTo(screen as ScreenName)}
        />
      )}

      {currentScreen === 'Rates' && <RatesScreen onBack={goBack} />}

      {/* 2. Buy Gold Category & Amount Estimator Screen */}
      {currentScreen === 'BuyGold' && (
        <BuyGoldScreen
          onBack={goBack}
          onViewRates={() => navigateTo('Rates')}
          onProceedToPay={(details) => {
            setPaymentDetails(details || null);
            navigateTo('PaymentInvoice');
          }}
        />
      )}

      {/* 3. Invoice & Payment Screen (Navigates after Submit to Pay) */}
      {(currentScreen === 'PaymentInvoice' || currentScreen === 'InvoicePayment') && (
        <InvoicePaymentScreen
          onBack={goBack}
          orderDetails={paymentDetails || undefined}
          onPaySuccess={() => {
            navigateTo('GoldHistory');
          }}
        />
      )}

      {/* 4. Gold Savings Schemes List Screen (All Plans & Active Plans tabs) */}
      {currentScreen === 'GoldSavingsSchemes' && (
        <GoldSavingsSchemesScreen
          onBack={goBack}
          onViewRates={() => navigateTo('Rates')}
          onSelectPlan={(plan) => {
            setSelectedPlan(plan);
            navigateTo('PlanDetails');
          }}
          onStartScheme={() => {
            const plan = selectedPlan || SAVINGS_SCHEMES_LIST[0];
            const amount = plan?.monthlyAmount || 3620;
            const goldValue = Math.round((amount / 1.03) * 100) / 100;
            const gst = Math.round((amount - goldValue) * 100) / 100;
            const grams = parseFloat((goldValue / LIVE_RATE_PER_GRAM).toFixed(4));
            setPaymentDetails({
              amount,
              grams,
              goldValue,
              gst,
              orderRef: '#SCH-' + Math.floor(10000 + Math.random() * 90000),
              purityText: '24K (99.9% Pure Gold)',
              planName: plan?.title || 'Monthly Gold Ornaments',
              planType: 'scheme',
              duration: plan?.duration || '2 Months',
              frequency: 'Monthly Auto-Pay (' + (plan?.monthlySavings || `₹${amount.toLocaleString('en-IN')}`) + '/mo)',
              installmentsText: '1st of ' + (plan?.duration || '2 Months'),
              totalTargetValue: plan?.totalValue || '₹7,240',
            });
            navigateTo('PaymentInvoice');
          }}
          onActivePlanPay={(activePlan) => {
            const amount = activePlan.monthlyAmount;
            const goldValue = Math.round((amount / 1.03) * 100) / 100;
            const gst = Math.round((amount - goldValue) * 100) / 100;
            const grams = parseFloat((goldValue / LIVE_RATE_PER_GRAM).toFixed(4));
            setPaymentDetails({
              amount,
              grams,
              goldValue,
              gst,
              orderRef: '#SCH-' + Math.floor(10000 + Math.random() * 90000),
              purityText: '24K (99.9% Pure Gold)',
              planName: activePlan.title,
              planType: 'scheme',
              duration: activePlan.durationMonths,
              frequency: `Monthly Installment (${activePlan.monthlySavings})`,
              installmentsText: `Installment ${activePlan.installmentsPaid + 1} of ${activePlan.totalInstallments}`,
              totalTargetValue: activePlan.totalValue,
            });
            navigateTo('PaymentInvoice');
          }}
        />
      )}

      {/* 5. Plan Details Screen (Opens when clicking any plan from list) */}
      {currentScreen === 'PlanDetails' && (
        <PlanDetailsScreen
          plan={selectedPlan || undefined}
          onBack={goBack}
          onStartPlan={(plan) => {
            const amount = plan.monthlyAmount || 3620;
            const goldValue = Math.round((amount / 1.03) * 100) / 100;
            const gst = Math.round((amount - goldValue) * 100) / 100;
            const grams = parseFloat((goldValue / LIVE_RATE_PER_GRAM).toFixed(4));
            setPaymentDetails({
              amount,
              grams,
              goldValue,
              gst,
              orderRef: '#SCH-' + Math.floor(10000 + Math.random() * 90000),
              purityText: '24K (99.9% Pure Gold)',
              planName: plan.title,
              planType: 'scheme',
              duration: plan.duration || '2 Months',
              frequency: 'Monthly Auto-Pay (' + (plan.monthlySavings || `₹${amount.toLocaleString('en-IN')}`) + '/mo)',
              installmentsText: '1st of ' + (plan.duration || '2 Months'),
              totalTargetValue: plan.totalValue || '₹7,240',
            });
            // Navigates directly to Invoice & Payment screen with dynamic plan details
            navigateTo('PaymentInvoice');
          }}
        />
      )}

      {/* 6. Gold SIP Screen */}
      {currentScreen === 'GoldSip' && (
        <GoldSipScreen
          onBack={goBack}
          onStartSip={(sipData) => {
            const amount = sipData?.amount || 1000;
            const freqTitle =
              sipData?.frequency === 'quarterly'
                ? 'Quarterly'
                : sipData?.frequency === 'yearly'
                ? 'Yearly'
                : 'Monthly';
            const goldValue = Math.round((amount / 1.03) * 100) / 100;
            const gst = Math.round((amount - goldValue) * 100) / 100;
            const grams = parseFloat((goldValue / LIVE_RATE_PER_GRAM).toFixed(4));
            const totalValueNum =
              sipData?.frequency === 'quarterly'
                ? amount * 4
                : sipData?.frequency === 'yearly'
                ? amount
                : amount * 12;

            setPaymentDetails({
              amount,
              grams,
              goldValue,
              gst,
              orderRef: '#SIP-' + Math.floor(10000 + Math.random() * 90000),
              purityText: '24K (99.9% Pure Gold)',
              planName: `${freqTitle} Gold SIP Plan`,
              planType: 'sip',
              duration: '12 Months (Recurring)',
              frequency: `${freqTitle} Auto-Pay (${sipData?.cycleDate || '5th of month'})`,
              installmentsText: '1st Installment (Mandate Setup)',
              totalTargetValue: `₹${totalValueNum.toLocaleString('en-IN')}`,
            });
            navigateTo('PaymentInvoice');
          }}
        />
      )}

      {/* 7. My Goals Screen */}
      {currentScreen === 'MyGoals' && (
        <MyGoalsScreen
          onBack={() => handleTabPress('home')}
          goalsList={goalsList}
          onAddGoal={() => navigateTo('AddGoal')}
          onSelectGoal={(id) => {
            if (id === 'wedding') {
              navigateTo('WeddingPlanDetail');
            } else if (id === 'festival') {
              navigateTo('FestivalPlans');
            } else {
              navigateTo('WeddingPlanDetail');
            }
          }}
        />
      )}

      {/* 8. Add Goal Screen */}
      {currentScreen === 'AddGoal' && (
        <AddGoalScreen
          onBack={goBack}
          onCreateGoal={(newGoal) => {
            setGoalsList((prev) => [newGoal, ...prev]);
            goBack();
          }}
        />
      )}

      {/* 9. Wedding Plan Detail Screen */}
      {currentScreen === 'WeddingPlanDetail' && (
        <WeddingPlanDetailScreen
          onBack={goBack}
          onAddGold={() => navigateTo('BuyGold')}
        />
      )}

      {/* 10. Festival Plans Screen */}
      {currentScreen === 'FestivalPlans' && (
        <FestivalPlansScreen
          onBack={goBack}
          onDepositGold={() => navigateTo('BuyGold')}
        />
      )}

      {/* 11. Family Gold Group Screen */}
      {currentScreen === 'FamilyGroup' && (
        <FamilyGoldGroupScreen
          onBack={() => handleTabPress('home')}
          onViewContributions={() => navigateTo('MemberContributions')}
        />
      )}

      {/* 12. Member Contributions Screen */}
      {currentScreen === 'MemberContributions' && (
        <MemberContributionsScreen
          onBack={goBack}
          onContributeGold={() => navigateTo('BuyGold')}
        />
      )}

      {/* 13. Gold History Screen */}
      {currentScreen === 'GoldHistory' && (
        <GoldHistoryScreen onBack={() => handleTabPress('home')} />
      )}

      {/* 14. Profile & Settings Screen */}
      {currentScreen === 'ProfileSettings' && (
        <ProfileSettingsScreen
          onBack={() => handleTabPress('home')}
          onNavigateToScreen={(screen) => navigateTo(screen as ScreenName)}
          onLogout={onLogout}
        />
      )}

      {/* 15. Edit Profile Screen */}
      {currentScreen === 'EditProfile' && (
        <EditProfileScreen
          onBack={goBack}
          onSaveSuccess={() => {
            goBack();
          }}
        />
      )}

      {/* 16. KYC Verification Screen */}
      {currentScreen === 'KycVerification' && (
        <KycVerificationScreen
          onBack={goBack}
          onVerificationComplete={() => {
            goBack();
          }}
        />
      )}

      {/* 17. Notifications Screen */}
      {currentScreen === 'Notifications' && (
        <NotificationsScreen
          onBack={goBack}
          onNavigateToScreen={(screen) => navigateTo(screen as ScreenName)}
        />
      )}

      {/* 18. Help & Support Screen */}
      {currentScreen === 'HelpSupport' && (
        <HelpSupportScreen onBack={goBack} />
      )}

      {/* 19. Security & PIN Lock Screen */}
      {currentScreen === 'Security' && (
        <SecurityScreen onBack={goBack} />
      )}

      {/* 20. About DigitGold Screen */}
      {currentScreen === 'AboutDigitGold' && (
        <AboutDigitGoldScreen onBack={goBack} />
      )}
    </>
  );
};

export default MainNavigator;
