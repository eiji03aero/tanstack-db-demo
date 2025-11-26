# コーディングスタイル

- src配下のファイルでのimport pathは `@` から始まる絶対パスにしてください

# 開発サーバー

- 開発サーバーは `http://localhost:28080` で起動している

# 品質チェック

コードの品質チェックはdocker compose内で実行してください。

## TypeScript型チェック

```bash
docker compose exec workspace npx tsc --noEmit
```

## Biome Lint/Format チェック

```bash
# チェックのみ
docker compose exec workspace npx biome check <対象ファイル/ディレクトリ>

# 自動修正あり
docker compose exec workspace npx biome check --fix <対象ファイル/ディレクトリ>
```

## 利用可能なnpmスクリプト

- `npm run format` - Biome format
- `npm run lint` - Biome lint
- `npm run check` - Biome check (format + lint)