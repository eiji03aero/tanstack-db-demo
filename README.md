# Tanstack DB Demo

- Yet another demo repository for tanstack-db.

# About the sample app

## Entities

- User
  - id: int
  - name: string
  - created_at: yyyy-mm-dd HH:MM
- Project
  - id: int
  - name: string
  - created_at: yyyy-mm-dd HH:MM
- Task
  - id: int
  - project_id: int
  - user_ids: int[]
  - name: string
  - description: string
  - status: 'todo' | 'wip' | 'done'
  - created_at: yyyy-mm-dd HH:MM
- Comment
  - id: int
  - task_id: int
  - user_id: int
  - content: string
  - created_at: yyyy-mm-dd HH:MM
- UserTask
  - task_id: int
  - user_id: int
  - created_at: yyyy-mm-dd HH:MM
- ProjectUser
  - project_id: int
  - user_id: int
  - created_at: yyyy-mm-dd HH:MM
- ProjectTask
  - project_id: int
  - task_id: int
  - created_at: yyyy-mm-dd HH:MM
- TaskComment
  - task_id: int
  - comment_id: int
  - created_at: yyyy-mm-dd HH:MM

## App structure

- Project list
  - Project create modal
  - Project list table
    - id
    - name
    - progress
  - Navigate to project detail
- Project detail
  - Name (form)
  - Assignees (form)
  - Task list table
  - Task create modal
  - Task edit modal
- User list
  - User create modal
  - User list table
    - id
    - name
    - created_at
- Task list
  - Search form
  - Task table
  - Task edit modal

# Todo

## Backlog

- [ ] Refactor select for user
  - commonize it
- [ ] Refactor select for project
  - commonize it

## Done

- [x] Implement Task list page
  - [x] task list table
  - [x] task create modal
  - [x] task edit modal
  - [x] filtering
    ```
    # 概要
    タスク一覧ページに絞り込み機能を追加してください
    
    # ユースケース
    - 1. 絞り込み検索
      - 絞り込みボタンを押す
      - 絞り込み設定モーダルが表示される
      - 検索設定を設定して、検索ボタンを押す
      - モーダル閉じて、検索結果が表示される
    - 2. キーワード検索
      - キーワード検索inputにキーワードを検索
      - input右のけんさくぼたんを押す
      - 検索結果が表示される
    - 3. 絞り込みのリセット
      - 絞り込みボタンを押す
      - 絞り込み設定モーダルが表示される
      - リセットボタンを押す、設定フォーム/キーワード検索inputが初期値になる
      - 検索ボタンを押す
      - モーダル閉じて、検索結果 (初期設定)が表示される
    
    # UI
    - 新規タスクボタンの左に絞り込みボタンを表示
    - 検索設定モーダル構成
      - タイトル: 絞り込み検索
      - ボディ:
        - プロジェクト選択
        - ステータス
        - タスクアサインユーザー
      - フッター
        - リセット, 検索

    # 技術要件
    - 特になし
    ```
  - [ ] filtering refactor
    - make it api based
    - 
    ```
    # 概要
    TasksCollectionのをリファクタしてください

    # 要件
    - syncModeをon-demandに変更して、apiに対して絞り込みデータを要求する
    - queryFnの中で:
      - query-db-collectionのparseLoadSubsetOptionsを使って絞り込み条件をparseする
      - parseされた中の物に対して
        - name x like conditionはapiのparamsにname=[value]で付与
        - project_id

    # 参考
    - https://tanstack.com/db/latest/docs/collections/query-collection#queryfn-and-predicate-push-down
    ```
- [x] Implement Project detail page
  - [x] name form
  - [x] assignee
  - [x] task list table
  - [x] task create modal
  - [x] task edit modal
  - [x] show project select in task modal
- [x] refactor collections
- [x] User list page
- [x] Implement project page
  - [x] crud process, table
- [x] top page
  - [x] sidenav
  - [x] top page
- [x] foundation
  - [x] introduce all the shadcn components
