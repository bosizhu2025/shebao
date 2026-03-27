"use client";

import { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import Toast from "@/components/Toast";
import { Result } from "@/types";

export default function ResultsPage() {
  const [data, setData] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);

  const showToast = (message: string, type: "error" | "success" = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/results");
      if (!res.ok) {
        throw new Error("获取结果失败");
      }
      const result = await res.json();
      setData(result);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "获取结果失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">计算结果</h2>
        <button
          onClick={fetchResults}
          className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
        >
          刷新
        </button>
      </div>

      {loading ? (
        <p className="text-center py-8 text-gray-500">加载中...</p>
      ) : (
        <div className="bg-white rounded-lg border shadow-sm">
          <DataTable data={data} />
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}