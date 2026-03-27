import { Result } from '@/types';

interface DataTableProps {
  data: Result[];
}

export default function DataTable({ data }: DataTableProps) {
  if (data.length === 0) {
    return <p className="text-gray-500 text-center py-8">暂无数据</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-100">
          <tr>
            <th className="px-6 py-3">员工姓名</th>
            <th className="px-6 py-3">月平均工资</th>
            <th className="px-6 py-3">缴费基数</th>
            <th className="px-6 py-3">公司缴纳金额</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">{item.employee_name}</td>
              <td className="px-6 py-4">¥{item.avg_salary.toFixed(2)}</td>
              <td className="px-6 py-4">¥{item.contribution_base.toFixed(2)}</td>
              <td className="px-6 py-4">¥{item.company_fee.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}