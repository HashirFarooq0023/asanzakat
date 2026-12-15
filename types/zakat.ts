export type WeightUnit = "tola" | "grams";
export type WeightType = "exact" | "approximate";
export type NisabMethod = "silver" | "gold";
export type CalculatorMode = "all" | "guided";
export type IslamicMethodology = "hanafi";
export type LoanRecoverability = "expected" | "doubtful" | "unsure";
export type InvestmentType = "trading" | "long_term" | "islamic_fund";

export interface MarketRates {
  gold24kPerGram: number;
  gold24kPerTola: number;
  silverPerGram: number;
  silverPerTola: number;
  usdToPkr: number;
  lastUpdated: string | null;
  sourceLabel: string;
  isManualOverride: boolean;
}

export interface BasicInfo {
  calculatingFor: "self" | "other";
  reachedZakatDate: "yes" | "estimate";
  hawlAndNisabStatus: "yes" | "no" | "unsure";
  zakatDateType: "today" | "hijri" | "custom";
  preferredZakatDate: string;
  nisabMethod: NisabMethod;
  methodology: IslamicMethodology;
}

export interface ForeignCurrencyItem {
  id: string;
  currency: string;
  amount: number;
  rateToPKR: number;
}

export interface CashAndMoney {
  cashAtHome: number;
  bankSavings: number;
  bankCurrent: number;
  foreignCurrencies: ForeignCurrencyItem[];
  prizeBonds: number;
  committeeMoney: number;
  loansGivenAmount: number;
  loansRecoverability: LoanRecoverability;
}

export interface GoldItem {
  id: string;
  label: string;
  karat: number;
  weight: number;
  unit: WeightUnit;
  weightType: WeightType;
  totalJewelryWeight?: number;
  nonGoldWeight?: number;
  note?: string;
}

export interface SilverHoldings {
  ownsSilver: boolean;
  weight: number;
  unit: WeightUnit;
  weightType: WeightType;
}

export interface BusinessAndInvestments {
  hasBusinessStock: boolean;
  businessStockValue: number;
  businessStockNote?: string;
  hasInvestments: boolean;
  investmentMarketValue: number;
  investmentType: InvestmentType;
  investmentQuantity?: number;
  investmentUnitPrice?: number;
}

export interface ImmediateDebts {
  loanInstallmentsDue: number;
  unpaidUtilityBills: number;
  borrowedMoneyDue: number;
  otherImmediateDebts: number;
}

export interface ZakatCalculatorState {
  mode: CalculatorMode;
  guidedStep: number;
  rates: MarketRates;
  basicInfo: BasicInfo;
  cash: CashAndMoney;
  goldItems: GoldItem[];
  silver: SilverHoldings;
  business: BusinessAndInvestments;
  debts: ImmediateDebts;
}

export interface ZakatCalculationResult {
  cashAndBankTotal: number;
  foreignCurrencyTotal: number;
  prizeBondsAndReceivablesTotal: number;
  cashTotal: number;
  goldTotal: number;
  goldTotalGrams: number;
  silverTotal: number;
  silverTotalGrams: number;
  businessTotal: number;
  investmentTotal: number;
  totalZakatableWealth: number;
  eligibleDebtsTotal: number;
  netZakatableWealth: number;
  silverNisabPKR: number;
  goldNisabPKR: number;
  selectedNisabPKR: number;
  meetsNisab: boolean;
  meetsHawl: boolean;
  isEligibleForZakat: boolean;
  ineligibilityReason: string | null;
  zakatPayable: number;
  hasApproximateWeights: boolean;
  excludedDoubtfulLoans: number;
}
