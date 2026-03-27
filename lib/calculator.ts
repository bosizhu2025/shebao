import { Salary, City, Result } from '@/types';

export function calculateAvgSalary(salaries: Salary[]): Map<string, number> {
  const employeeSalaries = new Map<string, number[]>();

  // 按员工分组
  for (const s of salaries) {
    if (!employeeSalaries.has(s.employee_name)) {
      employeeSalaries.set(s.employee_name, []);
    }
    employeeSalaries.get(s.employee_name)!.push(s.salary_amount);
  }

  // 计算每位员工的月平均工资
  const avgSalaries = new Map<string, number>();
  for (const [name, amounts] of employeeSalaries) {
    const sum = amounts.reduce((a, b) => a + b, 0);
    avgSalaries.set(name, sum / amounts.length);
  }

  return avgSalaries;
}

export function determineContributionBase(
  avgSalary: number,
  city: City
): number {
  if (avgSalary < city.base_min) {
    return city.base_min;
  }
  if (avgSalary > city.base_max) {
    return city.base_max;
  }
  return avgSalary;
}

export function calculateCompanyFee(contributionBase: number, rate: number): number {
  // 保留两位小数
  return Math.round(contributionBase * rate * 100) / 100;
}

export function calculateResults(
  salaries: Salary[],
  city: City
): Omit<Result, 'id'>[] {
  const avgSalaries = calculateAvgSalary(salaries);
  const results: Omit<Result, 'id'>[] = [];

  for (const [employeeName, avgSalary] of avgSalaries) {
    const contributionBase = determineContributionBase(avgSalary, city);
    const companyFee = calculateCompanyFee(contributionBase, city.rate);

    results.push({
      employee_name: employeeName,
      avg_salary: Math.round(avgSalary * 100) / 100,
      contribution_base: contributionBase,
      company_fee: companyFee,
    });
  }

  return results;
}