import axios from 'axios';

export interface DailyRateRow {
  date: string;
  gold24_inr_per_10g: number;
  gold22_inr_per_10g: number;
  gold18_inr_per_10g: number;
  silver999_inr_per_kg: number;
  basis: 'recorded' | 'backfilled';
}

export interface DailyRatesResponse {
  source: string;
  license: string;
  units: string;
  updatedAt: string;
  columns: string[];
  rows: DailyRateRow[];
}

const RATES_URL = 'https://bhavflow.com/open-data/bhavflow-daily-rates.json';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function parseRow(value: unknown): DailyRateRow | null {
  if (!isRecord(value)) return null;
  const {
    date,
    gold24_inr_per_10g,
    gold22_inr_per_10g,
    gold18_inr_per_10g,
    silver999_inr_per_kg,
    basis,
  } = value;

  if (
    typeof date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !isFiniteNumber(gold24_inr_per_10g) ||
    !isFiniteNumber(gold22_inr_per_10g) ||
    !isFiniteNumber(gold18_inr_per_10g) ||
    !isFiniteNumber(silver999_inr_per_kg) ||
    (basis !== 'recorded' && basis !== 'backfilled')
  ) {
    return null;
  }

  return {
    date,
    gold24_inr_per_10g,
    gold22_inr_per_10g,
    gold18_inr_per_10g,
    silver999_inr_per_kg,
    basis,
  };
}

export function parseDailyRates(value: unknown): DailyRatesResponse {
  if (!isRecord(value)) throw new Error('Rates response is not a valid object.');
  const { source, license, units, updatedAt, columns, rows } = value;

  if (
    typeof source !== 'string' ||
    typeof license !== 'string' ||
    typeof units !== 'string' ||
    typeof updatedAt !== 'string' ||
    !Number.isFinite(Date.parse(updatedAt)) ||
    !Array.isArray(columns) ||
    !columns.every((column): column is string => typeof column === 'string') ||
    !Array.isArray(rows)
  ) {
    throw new Error('Rates response is missing required fields.');
  }

  const parsedRows = rows.map(parseRow);
  if (parsedRows.length === 0 || parsedRows.some((row) => row === null)) {
    throw new Error('Rates response contains no valid daily rows.');
  }

  return {
    source,
    license,
    units,
    updatedAt,
    columns,
    rows: parsedRows as DailyRateRow[],
  };
}

export async function fetchDailyRates(): Promise<DailyRatesResponse> {
  const response = await axios.get<unknown>(RATES_URL, {
    timeout: 10000,
    headers: { Accept: 'application/json' },
  });
  return parseDailyRates(response.data);
}
