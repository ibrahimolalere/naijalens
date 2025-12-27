# lens 9 Implementation Plan

## Phase 1: Planning & Foundation (COMPLETED)
- [x] Project Initialization (Next.js, Tailwind, TypeScript)
- [x] Site Map & Wireframe Definition
- [ ] Typography & Design System Setup (#008751 accent, Merriweather & Inter fonts)

## Phase 2: Homepage Shell
- [ ] Sticky Header with Top Topics & Ticker
- [ ] Bento-box Grid Hero Section (70/30 split)
- [ ] Mock News Data Setup
- [ ] News Card Components (with Video/Gallery icons)

## Phase 3: Article Detail Page
- [ ] Fast-loading Article Template
- [ ] Social Integration (WhatsApp share buttons)
- [ ] Regional Filtering logic

## Phase 4: CMS & AI Agent integration (COMPLETED)
- [x] Article Schema update (status, isAI, sourceCredits)
- [x] AI Research & Writing Agent (Scanner & Ghostwriter)
- [x] Automated Sourcing & Attribution (In-text links & Source Bar)
- [x] Link Verification & Reference Integrity
- [x] Source Check & Integrity Tool
- [x] AI Article Image Grounding & Display
- [x] Premium Admin Review Redesign
- [x] Server Action Reliability Fixes
- [x] Admin Review Queue (Human-in-the-Loop)
- [x] Side-by-Side Review Editor
- [x] Admin Dashboard (/admin)
- [x] Rich Text Editor integration (Basic Textarea for now)
- [x] JSON-based storage with CRUD actions

## Site Map
- `/` - Home
- `/article/[slug]` - Main News Article
- `/states/[state]` - Regional Filtered News
- `/category/[category]` - Category Filtered News
- `/admin` - Dashboard
- `/admin/new` - Create Story
