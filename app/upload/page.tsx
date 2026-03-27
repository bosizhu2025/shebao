"use client";

import { useState } from "react";
import Toast from "@/components/Toast";

export default function UploadPage() {
  const [cityFile, setCityFile] = useState<File | null>(null);
  const [salaryFile, setSalaryFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);

  const showToast = (message: string, type: "error" | "success" = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleUpload = async () => {
    if (!cityFile || !salaryFile) {
      showToast("请选择两个 Excel 文件");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("cityFile", cityFile);
      formData.append("salaryFile", salaryFile);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "上传失败");
      }

      showToast("数据上传成功", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "上传失败");
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
      });

      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "计算失败");
      }

      showToast("计算完成", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "计算失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">数据上传</h2>
        <div className="space-y-4">
          <div className="p-4 bg-white rounded-lg border">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              城市社保标准文件 (cities.xlsx)
            </label>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => setCityFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <div className="p-4 bg-white rounded-lg border">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              员工工资文件 (salaries.xlsx)
            </label>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => setSalaryFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "上传中..." : "上传数据"}
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">执行计算</h2>
        <p className="text-gray-600 mb-4">
          上传数据后，点击下方按钮执行计算并存储结果。
        </p>
        <button
          onClick={handleCalculate}
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "计算中..." : "执行计算"}
        </button>
      </section>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}