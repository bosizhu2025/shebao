import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseClient: SupabaseClient | null = null;

function getSupabase(): SupabaseClient {
  if (supabaseClient) {
    return supabaseClient;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
  }

  supabaseClient = createClient(supabaseUrl, supabaseKey);
  return supabaseClient;
}

// 城市标准表操作
export async function getCities() {
  const { data, error } = await getSupabase().from('cities').select('*');
  if (error) throw error;
  return data;
}

export async function insertCities(cities: Omit<import('@/types').City, 'id'>[]) {
  const { error } = await getSupabase().from('cities').insert(cities);
  if (error) throw error;
}

export async function clearCities() {
  const { error } = await getSupabase().from('cities').delete().neq('id', 0);
  if (error) throw error;
}

// 员工工资表操作
export async function getSalaries() {
  const { data, error } = await getSupabase().from('salaries').select('*');
  if (error) throw error;
  return data;
}

export async function insertSalaries(salaries: Omit<import('@/types').Salary, 'id'>[]) {
  const { error } = await getSupabase().from('salaries').insert(salaries);
  if (error) throw error;
}

export async function clearSalaries() {
  const { error } = await getSupabase().from('salaries').delete().neq('id', 0);
  if (error) throw error;
}

// 结果表操作
export async function getResults() {
  const { data, error } = await getSupabase().from('results').select('*');
  if (error) throw error;
  return data;
}

export async function insertResults(results: Omit<import('@/types').Result, 'id'>[]) {
  const { error } = await getSupabase().from('results').insert(results);
  if (error) throw error;
}

export async function clearResults() {
  const { error } = await getSupabase().from('results').delete().neq('id', 0);
  if (error) throw error;
}