# تطبيق Reddit Clone (Threadly)

تطبيق مجتمع ونقاشات مستوحى من Reddit مبني باستخدام **Next.js 16 (App Router)** و**Prisma 7** و**Neon PostgreSQL** و**Neon Auth** و**Tailwind CSS v4**.

---

## المميزات

- **المصادقة وإدارة الحسابات**: تسجيل الدخول وإنشاء الحسابات عبر **Neon Auth** (`/auth/sign-in` و`/auth/sign-up`).
- **خلاصة المنشورات (Feed)**: عرض المنشورات مع إمكانية الفرز حسب **الرائج (`hot`)** أو **الأحدث (`new`)** أو **الأعلى تصويتاً (`top`)**، والتصفية حسب الوسوم (`/?tag=...`).
- **إنشاء المنشورات**: نشر مواضيع جديدة مع إضافة وسوم مخصصة عبر صفحة `/submit`.
- **التعليقات المتداخلة (Threaded Comments)**: عرض وإضافة تعليقات وردود متداخلة على كل منشور في `/post/[id]`.
- **نظام التصويت (Upvote / Downvote)**: التصويت على المنشورات والتعليقات للمستخدمين المسجلين فقط.
- **الوضع الداكن**: واجهة داكنة افتراضياً مبنية باستخدام **Tailwind CSS v4** و**shadcn** وأيقونات **Lucide**.

---

## التقنيات المستخدمة

| التقنية | الاستخدام |
| --- | --- |
| **Next.js 16.4.6** | إطار العمل (App Router، Server Components، Server Actions) |
| **React 19** & **TypeScript** | واجهة المستخدم والتحقق من الأنواع |
| **Tailwind CSS v4** & **shadcn** | التصميم والمكونات |
| **Prisma ORM 7** (`@prisma/adapter-pg`) | التعامل مع قاعدة البيانات |
| **Neon PostgreSQL** | قاعدة البيانات السحابية |
| **Neon Auth** (`@neondatabase/auth`) | المصادقة وإدارة الجلسات |

---

## متطلبات التشغيل

- **Node.js** (الإصدار 20 أو أحدث)
- **pnpm**
- حساب وقاعدة بيانات على **Neon** مع تفعيل **Neon Auth**

---

## التثبيت والإعداد

### 1. تثبيت الحزم

```bash
pnpm install
```

### 2. إعداد متغيرات البيئة

أنشئ ملف `.env` في المجلد الرئيسي وأضف المتغيرات التالية:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB_NAME?sslmode=verify-full&channel_binding=require"
NEON_AUTH_BASE_URL="https://YOUR_NEON_AUTH_ENDPOINT/neondb/auth"
NEON_AUTH_COOKIE_SECRET="YOUR_32_BYTE_SECRET"
```

> **ملاحظة**: يُنصح باستخدام `sslmode=verify-full` في `DATABASE_URL` لتجنب تحذيرات `pg-connection-string` الخاصة بشهادة SSL.

### 3. مزامنة قاعدة البيانات وتوليد Prisma Client

```bash
pnpm db:push
```

### 4. تعبئة البيانات التجريبية (اختياري)

لتعبئة الوسوم والمنشورات والتعليقات والتصويتات التجريبية:

```bash
pnpm db:seed
```

> يمكنك تمرير `SEED_FORCE=1` لإعادة تعبئة البيانات من جديد، أو `SEED_EXTRA=N` لإضافة منشورات إضافية.

### 5. تشغيل خادم التطوير

```bash
pnpm dev
```

افتح المتصفح على [http://localhost:3000](http://localhost:3000).

---

## الأوامر المتاحة

| الأمر | الوصف |
| --- | --- |
| `pnpm dev` | تشغيل خادم التطوير |
| `pnpm build` | بناء التطبيق للإنتاج |
| `pnpm start` | تشغيل نسخة الإنتاج بعد البناء |
| `pnpm lint` | فحص الكود باستخدام ESLint |
| `pnpm db:push` | مزامنة مخطط Prisma مع قاعدة البيانات وتوليد العميل |
| `pnpm db:seed` | تشغيل سكربت تعبئة البيانات التجريبية (`scripts/seed.ts`) |
| `pnpm db:seed-cv` | تشغيل سكربت `scripts/seed-with-comments-and-votes.ts` |

---

## هيكل المشروع

```text
├── app/
│   ├── (core)/
│   │   ├── layout.tsx          # التخطيط الرئيسي مع الشريط العلوي والجانبي
│   │   ├── page.tsx            # الصفحة الرئيسية (خلاصة المنشورات)
│   │   ├── post/[id]/page.tsx  # صفحة المنشور والتعليقات
│   │   └── submit/page.tsx     # صفحة إنشاء منشور جديد
│   ├── api/auth/[...path]/     # مسار وكيل مصادقة Neon Auth
│   └── auth/[pathname]/        # صفحات تسجيل الدخول وإنشاء الحساب
├── components/
│   ├── feed/                   # بطاقات المنشورات، أزرار التصويت، تبويبات الفرز
│   ├── layouts/                # الشريط العلوي والشريط الجانبي والوسوم
│   └── ui/                     # مكونات الواجهة الأساسية
├── lib/
│   ├── actions/                # Server Actions للمنشورات والتعليقات
│   ├── db/                     # استعلامات قاعدة البيانات وملفات المستخدمين
│   ├── auth.ts                 # إعداد Neon Auth ودوال الجلسة
│   ├── prisma.ts               # تهيئة PrismaClient مع @prisma/adapter-pg
│   └── types.ts                # تعريفات TypeScript
├── prisma/
│   └── schema.prisma           # نماذج قاعدة البيانات (UserProfile, Post, Tag, PostTag, Comment, Vote)
└── scripts/
    └── seed.ts                 # سكربت تعبئة البيانات التجريبية
```
