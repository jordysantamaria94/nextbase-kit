# ⚡ NextBase Kit

A highly opinionated, production-ready starter kit built for speed, type-safety, and seamless scalability. Designed to bypass the initial setup overhead and leap straight into building high-performance web applications.

---

## 🚀 Tech Stack

This blueprint combines the most powerful and modern technologies in the React ecosystem:

*   **Framework:** [Next.js (App Router)](https://nextjs.org/) - Server Actions, ISR, and optimized rendering.
*   **Database ORM:** [Drizzle ORM](https://orm.drizzle.team/) - Lightweight, TypeScript-first SQL ORM.
*   **Backend-as-a-Service:** [Supabase](https://supabase.com/) - Scalable PostgreSQL database and secure Authentication.
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling workflow.
*   **UI Components:** [Shadcn/ui](https://ui.shadcn.com/) - Accessible, fully customizable, and beautiful primitives.
*   **Emailing:** [Resend](https://resend.com/) - Clean and modern transactional email delivery.

---

## ⚙️ Environment Variables Setup

Create a `.env.local` file in the root directory of your project. Copy and paste the template below, replacing the placeholder values with your own credentials:

```env
# ==============================================================================
# 🎯 PRODUCTION ENVIRONMENT
# ==============================================================================
# DATABASE_URL="your-production-pooler-url"
# NEXT_PUBLIC_SUPABASE_URL="[https://your-prod-project.supabase.co](https://your-prod-project.supabase.co)"
# NEXT_PUBLIC_SUPABASE_ANON_KEY="your-prod-anon-key"
# NEXT_PUBLIC_APP_URL="[https://yourdomain.com](https://yourdomain.com)"
# SUPABASE_SERVICE_ROLE_KEY="your-prod-service-role-key"
# RESEND_API_KEY="re_prod_..."

# ==============================================================================
# 🛠️ DEVELOPMENT ENVIRONMENT
# ==============================================================================
DATABASE_URL="postgresql://postgres:password@localhost:5432/your_local_db"
NEXT_PUBLIC_SUPABASE_URL="[https://your-dev-project.supabase.co](https://your-dev-project.supabase.co)"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-dev-anon-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
SUPABASE_SERVICE_ROLE_KEY="your-dev-service-role-key"
RESEND_API_KEY="re_dev_..."