import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Support both standard anon key and publishable key naming
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

// 检查是否是占位符值或无效值
const isPlaceholderUrl =
  !supabaseUrl ||
  supabaseUrl.includes("your_supabase_url") ||
  supabaseUrl.includes("placeholder") ||
  !supabaseUrl.startsWith("https://");

const isPlaceholderKey =
  !supabaseAnonKey ||
  supabaseAnonKey.includes("your_supabase") ||
  supabaseAnonKey.includes("placeholder");

// 在开发环境中，如果环境变量缺失或为占位符，使用有效的占位符值并输出警告
// 在生产环境中，仍然抛出错误以确保配置正确
if (isPlaceholderUrl || isPlaceholderKey) {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Missing Supabase env vars: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY)"
    );
  } else {
    // 开发环境：使用有效的占位符值，允许应用启动但功能受限
    console.warn(
      "⚠️ 警告: Supabase 环境变量未配置或使用了占位符值。请在项目根目录的 .env.local 文件中添加以下配置：\n" +
      "NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co\n" +
      "NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here\n\n" +
      "从 Supabase Dashboard > Settings > API 获取这些值。\n" +
      "当前使用占位符值，Supabase 功能将不可用。"
    );
  }
}

// 使用有效的 Supabase URL 格式作为占位符（格式：https://xxxxx.supabase.co）
// 注意：这只是一个格式占位符，实际功能不可用
const finalSupabaseUrl =
  isPlaceholderUrl || !supabaseUrl
    ? "https://placeholder-project-id.supabase.co"
    : supabaseUrl;
const finalSupabaseAnonKey =
  isPlaceholderKey || !supabaseAnonKey
    ? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDUxOTIwMDAsImV4cCI6MTk2MDc2ODAwMH0.placeholder"
    : supabaseAnonKey;

export const supabase = createClient<Database>(finalSupabaseUrl, finalSupabaseAnonKey);
