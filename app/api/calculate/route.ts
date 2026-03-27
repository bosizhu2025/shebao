import { NextResponse } from "next/server";
import { getCities, getSalaries, clearResults, insertResults } from "@/lib/supabase";
import { calculateResults } from "@/lib/calculator";

export async function POST() {
  try {
    // 获取城市标准（默认取第一条，即佛山）
    const cities = await getCities();
    if (cities.length === 0) {
      return NextResponse.json({ error: "请先上传城市社保标准数据" }, { status: 400 });
    }

    // 获取员工工资数据
    const salaries = await getSalaries();
    if (salaries.length === 0) {
      return NextResponse.json({ error: "请先上传员工工资数据" }, { status: 400 });
    }

    // 执行计算
    const city = cities[0];
    const results = calculateResults(salaries, city);

    // 清空旧结果并插入新结果
    await clearResults();
    await insertResults(results);

    return NextResponse.json({
      success: true,
      count: results.length,
    });
  } catch (error) {
    console.error("Calculate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "计算失败" },
      { status: 500 }
    );
  }
}