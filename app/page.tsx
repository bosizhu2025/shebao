import Card from "@/components/Card";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">欢迎使用五险一金计算器</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          根据员工工资数据和城市社保标准，自动计算公司应缴纳的社保公积金费用。
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card
          title="数据上传"
          description="上传城市社保标准和员工工资数据"
          href="/upload"
          buttonText="前往上传"
        />
        <Card
          title="结果查询"
          description="查看计算结果和缴纳明细"
          href="/results"
          buttonText="查看结果"
        />
      </section>
    </div>
  );
}