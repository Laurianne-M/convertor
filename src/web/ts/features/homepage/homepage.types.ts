export type ConvertOperation = {
  amount: number
  fromSelectBaseCurrency: string
  toSelectDesiredCurrency: string
  rates: Record<string, number>
  base: string
}

export type RatesResponse = {
  rates: Record<string, number>
  base: string
}

export type Currency = {
  code: string
  name: string
}

export interface UIStringItem {
  id: string;
  label: string;
}

export interface LanguageOption extends UIStringItem {
  flag: string;
  active: boolean;
}