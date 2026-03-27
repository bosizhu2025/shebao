import { NextRequest, NextResponse } from "next/server";
import { parseCityExcel, parseSalaryExcel } from "@/lib/excel-parser";
import { insertCities, insertSalaries, clearCities, clearSalaries } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const cityFile = formData.get("cityFile") as File;
    const salaryFile = formData.get("salaryFile") as File;

    if (!cityFile || !salaryFile) {
      return NextResponse.json({ error: "请提供两个文件" }, { status: 400 });
    }

    // 从 File 对象获取 ArrayBuffer（服务端方式）
    const [cityBuffer, salaryBuffer] = await Promise.all([
      cityFile.arrayBuffer(),
      salaryFile.arrayBuffer()
    ]);

    // 解析 Excel 文件
    const cityData = parseCityExcel(cityBuffer);
    const salaryData = parseSalaryExcel(salaryBuffer);

    // 清空旧数据
    await clearCities();
    await clearSalaries();

    // 插入新数据
    await insertCities(cityData);
    await insertSalaries(salaryData);

    return NextResponse.json({
      success: true,
      cityCount: cityData.length,
      salaryCount: salaryData.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "上传失败" },
      { status: 500 }
    );
  }
}