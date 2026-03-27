import * as XLSX from 'xlsx';
import { CityExcelRow, SalaryExcelRow } from '@/types';

export function parseCityExcel(buffer: ArrayBuffer): CityExcelRow[] {
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json<CityExcelRow>(worksheet);
  return jsonData;
}

export function parseSalaryExcel(buffer: ArrayBuffer): SalaryExcelRow[] {
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json<SalaryExcelRow>(worksheet);
  return jsonData;
}