# Mini API Service / ミニAPIサービス

---

## Overview / 概要
**English:**  
A backend-focused NestJS API demonstrating REST API design, task CRUD operations, and JWT authentication using PostgreSQL and Prisma. Clean module structure suitable for portfolio.

**Japanese:**  
NestJSを使用したバックエンド専用API。REST API設計、タスクCRUD操作、JWT認証、PostgreSQLとPrismaを使用。ポートフォリオ向けのクリーンなモジュール構造。

---

## Features / 機能
- JWT-based login / JWT認証ログイン  
- CRUD operations for tasks / タスクCRUD操作  
- Optional user management / ユーザー管理（オプション）  
- REST API with proper error handling / REST APIとエラーハンドリング

---

## Tech Stack / 使用技術
NestJS, TypeScript, PostgreSQL, Prisma, JWT, bcrypt, class-validator

---

## API Endpoints / APIエンドポイント
- `POST /auth/login` – Login and receive JWT / JWT取得のためのログイン  
- `GET /tasks` – List tasks / タスク一覧取得  
- `POST /tasks` – Create task / タスク作成  
- `PATCH /tasks/:id` – Update task / タスク更新  
- `DELETE /tasks/:id` – Delete task / タスク削除

---

## Setup / セットアップ方法
1. Clone repo / リポジトリをクローン  
2. Install dependencies / 依存関係をインストール (`npm install`)  
3. Setup `.env` with DATABASE_URL and JWT_SECRET  
4. Run Prisma migration (`npx prisma migrate dev --name init`)  
5. Start backend (`npm run start:dev`)  

---

## Notes / 注意事項
- Backend-only project  
- Clean, modular code  
- Portfolio-ready for interviews

---

## Live Demo / デモ
[Add link if deployed]

---

## License / ライセンス
MIT