export interface ContributionsDonutChartProps {
  totalGrams?: number;
}

export interface MemberItem {
  id: string;
  name: string;
  grams: string;
  initials: string;
}

export interface FamilyGoldGroupScreenProps {
  onBack: () => void;
  onViewContributions: () => void;
  onInviteMember?: () => void;
}

export interface ContributionEntry {
  id: string;
  name: string;
  percentage: string;
  color: string;
  grams: string;
}

export interface MemberContributionsScreenProps {
  onBack: () => void;
  onContributeGold?: () => void;
}
