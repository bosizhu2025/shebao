// 城市标准表
export interface City {
  id: number;
  city_name: string;
  year: string;
  base_min: number;
  base_max: number;
  rate: number;
}

// 员工工资表
export interface Salary {
  id: number;
  employee_id: string;
  employee_name: string;
  month: string;
  salary_amount: number;
}

// 计算结果表
export interface Result {
  id: number;
  employee_name: string;
  avg_salary: number;
  contribution_base: number;
  company_fee: number;
}

// 计算请求
export interface CalculateRequest {
  cityName?: string;
}

// Excel 数据格式
export interface CityExcelRow {
  city_name: string;
  year: string;
  base_min: number;
  base_max: number;
  rate: number;
}

export interface SalaryExcelRow {
  employee_id: string;
  employee_name: string;
  month: string;
  salary_amount: number;
}