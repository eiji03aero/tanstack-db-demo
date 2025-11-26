// 型定義
export interface User {
  id: number;
  name: string;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  created_at: string;
}

export interface ProjectUser {
  id: number;
  project_id: number;
  user_id: number;
  created_at: string;
}

export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: number;
  project_id: number;
  name: string;
  status: TaskStatus;
  created_at: string;
}

export interface UserTask {
  id: number;
  task_id: number;
  user_id: number;
  created_at: string;
}

// ユーティリティ関数
// 現在時刻を "yyyy-mm-dd HH:MM" 形式で取得する関数
export function getCurrentDateTime(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// データの実態
// サンプルユーザーデータ（5件）
export const users: User[] = [
  {
    id: 1,
    name: "山田太郎",
    created_at: "2025-01-10 09:00",
  },
  {
    id: 2,
    name: "佐藤花子",
    created_at: "2025-01-15 10:30",
  },
  {
    id: 3,
    name: "鈴木一郎",
    created_at: "2025-02-01 14:20",
  },
  {
    id: 4,
    name: "田中美咲",
    created_at: "2025-02-15 11:45",
  },
  {
    id: 5,
    name: "伊藤健太",
    created_at: "2025-03-01 16:00",
  },
];

// サンプルプロジェクトデータ（5件）
export const projects: Project[] = [
  {
    id: 1,
    name: "ウェブサイトリニューアル",
    created_at: "2025-01-15 10:30",
  },
  {
    id: 2,
    name: "モバイルアプリ開発",
    created_at: "2025-02-20 14:15",
  },
  {
    id: 3,
    name: "データベース最適化",
    created_at: "2025-03-05 09:45",
  },
  {
    id: 4,
    name: "セキュリティ強化",
    created_at: "2025-04-12 16:20",
  },
  {
    id: 5,
    name: "パフォーマンス改善",
    created_at: "2025-05-18 11:00",
  },
];

// サンプルProjectUserデータ（8件）- 各プロジェクトに1人以上アサイン
export const projectUsers: ProjectUser[] = [
  { id: 1, project_id: 1, user_id: 1, created_at: "2025-01-15 10:30" }, // ウェブサイトリニューアル - 山田太郎
  { id: 2, project_id: 1, user_id: 2, created_at: "2025-01-16 09:00" }, // ウェブサイトリニューアル - 佐藤花子
  { id: 3, project_id: 2, user_id: 3, created_at: "2025-02-20 14:15" }, // モバイルアプリ開発 - 鈴木一郎
  { id: 4, project_id: 2, user_id: 4, created_at: "2025-02-21 10:00" }, // モバイルアプリ開発 - 田中美咲
  { id: 5, project_id: 3, user_id: 5, created_at: "2025-03-05 09:45" }, // データベース最適化 - 伊藤健太
  { id: 6, project_id: 4, user_id: 1, created_at: "2025-04-12 16:20" }, // セキュリティ強化 - 山田太郎
  { id: 7, project_id: 4, user_id: 3, created_at: "2025-04-13 11:00" }, // セキュリティ強化 - 鈴木一郎
  { id: 8, project_id: 5, user_id: 2, created_at: "2025-05-18 11:00" }, // パフォーマンス改善 - 佐藤花子
];

// サンプルTaskデータ - 各プロジェクトに複数タスク（約100件）
export const tasks: Task[] = [
  // ===== ウェブサイトリニューアル (project_id: 1) =====
  { id: 1, project_id: 1, name: "デザインモック作成", status: "done", created_at: "2025-01-16 10:00" },
  { id: 2, project_id: 1, name: "フロントエンド実装", status: "in_progress", created_at: "2025-01-17 14:30" },
  { id: 3, project_id: 1, name: "バックエンドAPI実装", status: "in_progress", created_at: "2025-01-18 09:00" },
  { id: 4, project_id: 1, name: "E2Eテスト作成", status: "todo", created_at: "2025-01-19 11:00" },
  { id: 13, project_id: 1, name: "ワイヤーフレーム作成", status: "done", created_at: "2025-01-15 09:00" },
  { id: 14, project_id: 1, name: "カラースキーム決定", status: "done", created_at: "2025-01-15 14:00" },
  { id: 15, project_id: 1, name: "レスポンシブデザイン対応", status: "in_progress", created_at: "2025-01-20 10:00" },
  { id: 16, project_id: 1, name: "アクセシビリティ対応", status: "todo", created_at: "2025-01-21 09:00" },
  { id: 17, project_id: 1, name: "SEO最適化", status: "todo", created_at: "2025-01-22 10:30" },
  { id: 18, project_id: 1, name: "ページ速度改善", status: "todo", created_at: "2025-01-23 11:00" },
  { id: 19, project_id: 1, name: "コンテンツ移行", status: "in_progress", created_at: "2025-01-24 09:30" },
  { id: 20, project_id: 1, name: "画像最適化", status: "done", created_at: "2025-01-25 14:00" },
  { id: 21, project_id: 1, name: "フォント選定", status: "done", created_at: "2025-01-16 11:00" },
  { id: 22, project_id: 1, name: "ナビゲーション設計", status: "done", created_at: "2025-01-17 09:00" },
  { id: 23, project_id: 1, name: "フッター設計", status: "done", created_at: "2025-01-17 15:00" },
  { id: 24, project_id: 1, name: "問い合わせフォーム実装", status: "in_progress", created_at: "2025-01-26 10:00" },
  { id: 25, project_id: 1, name: "Cookie同意バナー実装", status: "todo", created_at: "2025-01-27 09:00" },
  { id: 26, project_id: 1, name: "Google Analytics設定", status: "todo", created_at: "2025-01-28 10:00" },
  { id: 27, project_id: 1, name: "OGP設定", status: "todo", created_at: "2025-01-29 11:00" },
  { id: 28, project_id: 1, name: "SSL証明書更新", status: "done", created_at: "2025-01-15 16:00" },
  { id: 29, project_id: 1, name: "CDN設定", status: "in_progress", created_at: "2025-01-30 09:00" },
  { id: 30, project_id: 1, name: "ステージング環境構築", status: "done", created_at: "2025-01-16 13:00" },

  // ===== モバイルアプリ開発 (project_id: 2) =====
  { id: 5, project_id: 2, name: "画面設計", status: "done", created_at: "2025-02-21 10:00" },
  { id: 6, project_id: 2, name: "プロトタイプ作成", status: "in_progress", created_at: "2025-02-22 15:00" },
  { id: 7, project_id: 2, name: "ユニットテスト", status: "todo", created_at: "2025-02-23 09:30" },
  { id: 31, project_id: 2, name: "要件定義書作成", status: "done", created_at: "2025-02-20 09:00" },
  { id: 32, project_id: 2, name: "技術選定", status: "done", created_at: "2025-02-20 14:00" },
  { id: 33, project_id: 2, name: "アーキテクチャ設計", status: "done", created_at: "2025-02-21 09:00" },
  { id: 34, project_id: 2, name: "ログイン画面実装", status: "done", created_at: "2025-02-24 10:00" },
  { id: 35, project_id: 2, name: "ホーム画面実装", status: "in_progress", created_at: "2025-02-25 09:00" },
  { id: 36, project_id: 2, name: "プッシュ通知実装", status: "todo", created_at: "2025-02-26 10:00" },
  { id: 37, project_id: 2, name: "オフライン対応", status: "todo", created_at: "2025-02-27 11:00" },
  { id: 38, project_id: 2, name: "アプリ内課金実装", status: "todo", created_at: "2025-02-28 09:00" },
  { id: 39, project_id: 2, name: "ディープリンク対応", status: "todo", created_at: "2025-03-01 10:00" },
  { id: 40, project_id: 2, name: "生体認証実装", status: "in_progress", created_at: "2025-03-02 09:00" },
  { id: 41, project_id: 2, name: "ダークモード対応", status: "todo", created_at: "2025-03-03 10:00" },
  { id: 42, project_id: 2, name: "多言語対応", status: "todo", created_at: "2025-03-04 11:00" },
  { id: 43, project_id: 2, name: "設定画面実装", status: "in_progress", created_at: "2025-03-05 09:00" },
  { id: 44, project_id: 2, name: "プロフィール画面実装", status: "in_progress", created_at: "2025-03-06 10:00" },
  { id: 45, project_id: 2, name: "App Store申請準備", status: "todo", created_at: "2025-03-07 09:00" },
  { id: 46, project_id: 2, name: "Play Store申請準備", status: "todo", created_at: "2025-03-08 10:00" },
  { id: 47, project_id: 2, name: "クラッシュレポート設定", status: "done", created_at: "2025-02-23 14:00" },
  { id: 48, project_id: 2, name: "アナリティクス実装", status: "in_progress", created_at: "2025-03-09 09:00" },
  { id: 49, project_id: 2, name: "パフォーマンス計測", status: "todo", created_at: "2025-03-10 10:00" },
  { id: 50, project_id: 2, name: "UIテスト作成", status: "todo", created_at: "2025-03-11 11:00" },

  // ===== データベース最適化 (project_id: 3) =====
  { id: 8, project_id: 3, name: "インデックス分析", status: "done", created_at: "2025-03-06 10:00" },
  { id: 9, project_id: 3, name: "クエリ最適化", status: "in_progress", created_at: "2025-03-07 14:00" },
  { id: 51, project_id: 3, name: "スロークエリ調査", status: "done", created_at: "2025-03-05 09:00" },
  { id: 52, project_id: 3, name: "テーブル構造見直し", status: "in_progress", created_at: "2025-03-08 10:00" },
  { id: 53, project_id: 3, name: "パーティション設計", status: "todo", created_at: "2025-03-09 09:00" },
  { id: 54, project_id: 3, name: "レプリケーション設定", status: "todo", created_at: "2025-03-10 10:00" },
  { id: 55, project_id: 3, name: "バックアップ戦略策定", status: "done", created_at: "2025-03-05 14:00" },
  { id: 56, project_id: 3, name: "リカバリテスト", status: "in_progress", created_at: "2025-03-11 09:00" },
  { id: 57, project_id: 3, name: "コネクションプール最適化", status: "todo", created_at: "2025-03-12 10:00" },
  { id: 58, project_id: 3, name: "キャッシュ戦略策定", status: "in_progress", created_at: "2025-03-13 09:00" },
  { id: 59, project_id: 3, name: "Redis導入検討", status: "todo", created_at: "2025-03-14 10:00" },
  { id: 60, project_id: 3, name: "N+1問題解消", status: "done", created_at: "2025-03-07 09:00" },
  { id: 61, project_id: 3, name: "デッドロック調査", status: "done", created_at: "2025-03-06 14:00" },
  { id: 62, project_id: 3, name: "トランザクション見直し", status: "in_progress", created_at: "2025-03-15 09:00" },
  { id: 63, project_id: 3, name: "監視アラート設定", status: "done", created_at: "2025-03-05 16:00" },
  { id: 64, project_id: 3, name: "メトリクス可視化", status: "in_progress", created_at: "2025-03-16 10:00" },
  { id: 65, project_id: 3, name: "ストレージ容量見積もり", status: "done", created_at: "2025-03-06 11:00" },
  { id: 66, project_id: 3, name: "マイグレーション計画", status: "todo", created_at: "2025-03-17 09:00" },
  { id: 67, project_id: 3, name: "データアーカイブ設計", status: "todo", created_at: "2025-03-18 10:00" },
  { id: 68, project_id: 3, name: "負荷テスト実施", status: "todo", created_at: "2025-03-19 09:00" },

  // ===== セキュリティ強化 (project_id: 4) =====
  { id: 10, project_id: 4, name: "脆弱性診断", status: "done", created_at: "2025-04-13 09:00" },
  { id: 11, project_id: 4, name: "パッチ適用", status: "todo", created_at: "2025-04-14 10:30" },
  { id: 69, project_id: 4, name: "セキュリティポリシー策定", status: "done", created_at: "2025-04-12 09:00" },
  { id: 70, project_id: 4, name: "アクセス権限見直し", status: "in_progress", created_at: "2025-04-15 10:00" },
  { id: 71, project_id: 4, name: "WAF設定", status: "done", created_at: "2025-04-13 14:00" },
  { id: 72, project_id: 4, name: "DDoS対策", status: "in_progress", created_at: "2025-04-16 09:00" },
  { id: 73, project_id: 4, name: "ログ監査設定", status: "done", created_at: "2025-04-13 16:00" },
  { id: 74, project_id: 4, name: "侵入検知システム導入", status: "todo", created_at: "2025-04-17 10:00" },
  { id: 75, project_id: 4, name: "暗号化対応", status: "in_progress", created_at: "2025-04-18 09:00" },
  { id: 76, project_id: 4, name: "証明書管理自動化", status: "todo", created_at: "2025-04-19 10:00" },
  { id: 77, project_id: 4, name: "2要素認証導入", status: "in_progress", created_at: "2025-04-20 09:00" },
  { id: 78, project_id: 4, name: "セキュリティ研修実施", status: "todo", created_at: "2025-04-21 10:00" },
  { id: 79, project_id: 4, name: "インシデント対応手順策定", status: "done", created_at: "2025-04-14 09:00" },
  { id: 80, project_id: 4, name: "ペネトレーションテスト", status: "todo", created_at: "2025-04-22 09:00" },
  { id: 81, project_id: 4, name: "コードセキュリティレビュー", status: "in_progress", created_at: "2025-04-23 10:00" },
  { id: 82, project_id: 4, name: "依存パッケージ監査", status: "done", created_at: "2025-04-14 14:00" },
  { id: 83, project_id: 4, name: "シークレット管理見直し", status: "in_progress", created_at: "2025-04-24 09:00" },
  { id: 84, project_id: 4, name: "バックアップ暗号化", status: "done", created_at: "2025-04-15 09:00" },
  { id: 85, project_id: 4, name: "VPN設定見直し", status: "todo", created_at: "2025-04-25 10:00" },
  { id: 86, project_id: 4, name: "ファイアウォールルール最適化", status: "in_progress", created_at: "2025-04-26 09:00" },

  // ===== パフォーマンス改善 (project_id: 5) =====
  { id: 12, project_id: 5, name: "ボトルネック調査", status: "in_progress", created_at: "2025-05-19 09:00" },
  { id: 87, project_id: 5, name: "プロファイリング実施", status: "done", created_at: "2025-05-18 14:00" },
  { id: 88, project_id: 5, name: "メモリリーク調査", status: "in_progress", created_at: "2025-05-20 10:00" },
  { id: 89, project_id: 5, name: "キャッシュ導入", status: "todo", created_at: "2025-05-21 09:00" },
  { id: 90, project_id: 5, name: "画像圧縮最適化", status: "done", created_at: "2025-05-19 14:00" },
  { id: 91, project_id: 5, name: "Lazy Loading実装", status: "in_progress", created_at: "2025-05-22 10:00" },
  { id: 92, project_id: 5, name: "バンドルサイズ削減", status: "in_progress", created_at: "2025-05-23 09:00" },
  { id: 93, project_id: 5, name: "Tree Shaking最適化", status: "todo", created_at: "2025-05-24 10:00" },
  { id: 94, project_id: 5, name: "コード分割", status: "todo", created_at: "2025-05-25 09:00" },
  { id: 95, project_id: 5, name: "API応答時間改善", status: "in_progress", created_at: "2025-05-26 10:00" },
  { id: 96, project_id: 5, name: "サーバーサイドレンダリング検討", status: "todo", created_at: "2025-05-27 09:00" },
  { id: 97, project_id: 5, name: "Webワーカー活用", status: "todo", created_at: "2025-05-28 10:00" },
  { id: 98, project_id: 5, name: "レンダリング最適化", status: "in_progress", created_at: "2025-05-29 09:00" },
  { id: 99, project_id: 5, name: "仮想スクロール実装", status: "todo", created_at: "2025-05-30 10:00" },
  { id: 100, project_id: 5, name: "Lighthouse改善", status: "todo", created_at: "2025-05-31 09:00" },
  { id: 101, project_id: 5, name: "Core Web Vitals対応", status: "in_progress", created_at: "2025-06-01 10:00" },
  { id: 102, project_id: 5, name: "HTTP/2対応", status: "done", created_at: "2025-05-19 16:00" },
  { id: 103, project_id: 5, name: "Gzip圧縮設定", status: "done", created_at: "2025-05-18 16:00" },
  { id: 104, project_id: 5, name: "ブラウザキャッシュ最適化", status: "in_progress", created_at: "2025-06-02 09:00" },
  { id: 105, project_id: 5, name: "リソースヒント設定", status: "todo", created_at: "2025-06-03 10:00" },
];

// サンプルUserTaskデータ - 各タスクに担当者をアサイン
export const userTasks: UserTask[] = [
  // ===== ウェブサイトリニューアル (project_id: 1) - 山田太郎(1), 佐藤花子(2) =====
  { id: 1, task_id: 1, user_id: 1, created_at: "2025-01-16 10:30" },
  { id: 2, task_id: 1, user_id: 2, created_at: "2025-01-16 10:30" },
  { id: 3, task_id: 2, user_id: 1, created_at: "2025-01-17 14:30" },
  { id: 4, task_id: 3, user_id: 2, created_at: "2025-01-18 09:00" },
  { id: 5, task_id: 4, user_id: 1, created_at: "2025-01-19 11:00" },
  { id: 16, task_id: 13, user_id: 1, created_at: "2025-01-15 09:30" },
  { id: 17, task_id: 14, user_id: 2, created_at: "2025-01-15 14:30" },
  { id: 18, task_id: 15, user_id: 1, created_at: "2025-01-20 10:30" },
  { id: 19, task_id: 16, user_id: 2, created_at: "2025-01-21 09:30" },
  { id: 20, task_id: 17, user_id: 1, created_at: "2025-01-22 11:00" },
  { id: 21, task_id: 18, user_id: 1, created_at: "2025-01-23 11:30" },
  { id: 22, task_id: 19, user_id: 2, created_at: "2025-01-24 10:00" },
  { id: 23, task_id: 20, user_id: 1, created_at: "2025-01-25 14:30" },
  { id: 24, task_id: 21, user_id: 2, created_at: "2025-01-16 11:30" },
  { id: 25, task_id: 22, user_id: 1, created_at: "2025-01-17 09:30" },
  { id: 26, task_id: 23, user_id: 2, created_at: "2025-01-17 15:30" },
  { id: 27, task_id: 24, user_id: 1, created_at: "2025-01-26 10:30" },
  { id: 28, task_id: 24, user_id: 2, created_at: "2025-01-26 10:30" },
  { id: 29, task_id: 25, user_id: 1, created_at: "2025-01-27 09:30" },
  { id: 30, task_id: 26, user_id: 2, created_at: "2025-01-28 10:30" },
  { id: 31, task_id: 27, user_id: 1, created_at: "2025-01-29 11:30" },
  { id: 32, task_id: 28, user_id: 2, created_at: "2025-01-15 16:30" },
  { id: 33, task_id: 29, user_id: 1, created_at: "2025-01-30 09:30" },
  { id: 34, task_id: 30, user_id: 2, created_at: "2025-01-16 13:30" },

  // ===== モバイルアプリ開発 (project_id: 2) - 鈴木一郎(3), 田中美咲(4) =====
  { id: 6, task_id: 5, user_id: 3, created_at: "2025-02-21 10:00" },
  { id: 7, task_id: 5, user_id: 4, created_at: "2025-02-21 10:30" },
  { id: 8, task_id: 6, user_id: 4, created_at: "2025-02-22 15:00" },
  { id: 9, task_id: 7, user_id: 3, created_at: "2025-02-23 09:30" },
  { id: 35, task_id: 31, user_id: 3, created_at: "2025-02-20 09:30" },
  { id: 36, task_id: 32, user_id: 3, created_at: "2025-02-20 14:30" },
  { id: 37, task_id: 32, user_id: 4, created_at: "2025-02-20 14:30" },
  { id: 38, task_id: 33, user_id: 3, created_at: "2025-02-21 09:30" },
  { id: 39, task_id: 34, user_id: 4, created_at: "2025-02-24 10:30" },
  { id: 40, task_id: 35, user_id: 3, created_at: "2025-02-25 09:30" },
  { id: 41, task_id: 35, user_id: 4, created_at: "2025-02-25 09:30" },
  { id: 42, task_id: 36, user_id: 4, created_at: "2025-02-26 10:30" },
  { id: 43, task_id: 37, user_id: 3, created_at: "2025-02-27 11:30" },
  { id: 44, task_id: 38, user_id: 4, created_at: "2025-02-28 09:30" },
  { id: 45, task_id: 39, user_id: 3, created_at: "2025-03-01 10:30" },
  { id: 46, task_id: 40, user_id: 4, created_at: "2025-03-02 09:30" },
  { id: 47, task_id: 41, user_id: 3, created_at: "2025-03-03 10:30" },
  { id: 48, task_id: 42, user_id: 4, created_at: "2025-03-04 11:30" },
  { id: 49, task_id: 43, user_id: 3, created_at: "2025-03-05 09:30" },
  { id: 50, task_id: 44, user_id: 4, created_at: "2025-03-06 10:30" },
  { id: 51, task_id: 45, user_id: 3, created_at: "2025-03-07 09:30" },
  { id: 52, task_id: 46, user_id: 4, created_at: "2025-03-08 10:30" },
  { id: 53, task_id: 47, user_id: 3, created_at: "2025-02-23 14:30" },
  { id: 54, task_id: 48, user_id: 4, created_at: "2025-03-09 09:30" },
  { id: 55, task_id: 49, user_id: 3, created_at: "2025-03-10 10:30" },
  { id: 56, task_id: 50, user_id: 3, created_at: "2025-03-11 11:30" },
  { id: 57, task_id: 50, user_id: 4, created_at: "2025-03-11 11:30" },

  // ===== データベース最適化 (project_id: 3) - 伊藤健太(5) =====
  { id: 10, task_id: 8, user_id: 5, created_at: "2025-03-06 10:00" },
  { id: 11, task_id: 9, user_id: 5, created_at: "2025-03-07 14:00" },
  { id: 58, task_id: 51, user_id: 5, created_at: "2025-03-05 09:30" },
  { id: 59, task_id: 52, user_id: 5, created_at: "2025-03-08 10:30" },
  { id: 60, task_id: 53, user_id: 5, created_at: "2025-03-09 09:30" },
  { id: 61, task_id: 54, user_id: 5, created_at: "2025-03-10 10:30" },
  { id: 62, task_id: 55, user_id: 5, created_at: "2025-03-05 14:30" },
  { id: 63, task_id: 56, user_id: 5, created_at: "2025-03-11 09:30" },
  { id: 64, task_id: 57, user_id: 5, created_at: "2025-03-12 10:30" },
  { id: 65, task_id: 58, user_id: 5, created_at: "2025-03-13 09:30" },
  { id: 66, task_id: 59, user_id: 5, created_at: "2025-03-14 10:30" },
  { id: 67, task_id: 60, user_id: 5, created_at: "2025-03-07 09:30" },
  { id: 68, task_id: 61, user_id: 5, created_at: "2025-03-06 14:30" },
  { id: 69, task_id: 62, user_id: 5, created_at: "2025-03-15 09:30" },
  { id: 70, task_id: 63, user_id: 5, created_at: "2025-03-05 16:30" },
  { id: 71, task_id: 64, user_id: 5, created_at: "2025-03-16 10:30" },
  { id: 72, task_id: 65, user_id: 5, created_at: "2025-03-06 11:30" },
  { id: 73, task_id: 66, user_id: 5, created_at: "2025-03-17 09:30" },
  { id: 74, task_id: 67, user_id: 5, created_at: "2025-03-18 10:30" },
  { id: 75, task_id: 68, user_id: 5, created_at: "2025-03-19 09:30" },

  // ===== セキュリティ強化 (project_id: 4) - 山田太郎(1), 鈴木一郎(3) =====
  { id: 12, task_id: 10, user_id: 1, created_at: "2025-04-13 09:00" },
  { id: 13, task_id: 10, user_id: 3, created_at: "2025-04-13 09:30" },
  { id: 14, task_id: 11, user_id: 3, created_at: "2025-04-14 10:30" },
  { id: 76, task_id: 69, user_id: 1, created_at: "2025-04-12 09:30" },
  { id: 77, task_id: 70, user_id: 3, created_at: "2025-04-15 10:30" },
  { id: 78, task_id: 71, user_id: 1, created_at: "2025-04-13 14:30" },
  { id: 79, task_id: 72, user_id: 3, created_at: "2025-04-16 09:30" },
  { id: 80, task_id: 73, user_id: 1, created_at: "2025-04-13 16:30" },
  { id: 81, task_id: 74, user_id: 3, created_at: "2025-04-17 10:30" },
  { id: 82, task_id: 75, user_id: 1, created_at: "2025-04-18 09:30" },
  { id: 83, task_id: 75, user_id: 3, created_at: "2025-04-18 09:30" },
  { id: 84, task_id: 76, user_id: 1, created_at: "2025-04-19 10:30" },
  { id: 85, task_id: 77, user_id: 3, created_at: "2025-04-20 09:30" },
  { id: 86, task_id: 78, user_id: 1, created_at: "2025-04-21 10:30" },
  { id: 87, task_id: 79, user_id: 1, created_at: "2025-04-14 09:30" },
  { id: 88, task_id: 79, user_id: 3, created_at: "2025-04-14 09:30" },
  { id: 89, task_id: 80, user_id: 3, created_at: "2025-04-22 09:30" },
  { id: 90, task_id: 81, user_id: 1, created_at: "2025-04-23 10:30" },
  { id: 91, task_id: 82, user_id: 3, created_at: "2025-04-14 14:30" },
  { id: 92, task_id: 83, user_id: 1, created_at: "2025-04-24 09:30" },
  { id: 93, task_id: 84, user_id: 3, created_at: "2025-04-15 09:30" },
  { id: 94, task_id: 85, user_id: 1, created_at: "2025-04-25 10:30" },
  { id: 95, task_id: 86, user_id: 3, created_at: "2025-04-26 09:30" },

  // ===== パフォーマンス改善 (project_id: 5) - 佐藤花子(2) =====
  { id: 15, task_id: 12, user_id: 2, created_at: "2025-05-19 09:00" },
  { id: 96, task_id: 87, user_id: 2, created_at: "2025-05-18 14:30" },
  { id: 97, task_id: 88, user_id: 2, created_at: "2025-05-20 10:30" },
  { id: 98, task_id: 89, user_id: 2, created_at: "2025-05-21 09:30" },
  { id: 99, task_id: 90, user_id: 2, created_at: "2025-05-19 14:30" },
  { id: 100, task_id: 91, user_id: 2, created_at: "2025-05-22 10:30" },
  { id: 101, task_id: 92, user_id: 2, created_at: "2025-05-23 09:30" },
  { id: 102, task_id: 93, user_id: 2, created_at: "2025-05-24 10:30" },
  { id: 103, task_id: 94, user_id: 2, created_at: "2025-05-25 09:30" },
  { id: 104, task_id: 95, user_id: 2, created_at: "2025-05-26 10:30" },
  { id: 105, task_id: 96, user_id: 2, created_at: "2025-05-27 09:30" },
  { id: 106, task_id: 97, user_id: 2, created_at: "2025-05-28 10:30" },
  { id: 107, task_id: 98, user_id: 2, created_at: "2025-05-29 09:30" },
  { id: 108, task_id: 99, user_id: 2, created_at: "2025-05-30 10:30" },
  { id: 109, task_id: 100, user_id: 2, created_at: "2025-05-31 09:30" },
  { id: 110, task_id: 101, user_id: 2, created_at: "2025-06-01 10:30" },
  { id: 111, task_id: 102, user_id: 2, created_at: "2025-05-19 16:30" },
  { id: 112, task_id: 103, user_id: 2, created_at: "2025-05-18 16:30" },
  { id: 113, task_id: 104, user_id: 2, created_at: "2025-06-02 09:30" },
  { id: 114, task_id: 105, user_id: 2, created_at: "2025-06-03 10:30" },
];
