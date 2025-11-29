# BookLog Next.js - Project TODO List

## Project Overview
Full-stack book logging application with Next.js 14, TypeScript, Prisma ORM, and PostgreSQL. Users can track books they've read with ratings and reviews.

---

## ✅ Completed
- [x] Project setup with Next.js 14 and TypeScript
- [x] Prisma schema with User, Book, Account, Session models
- [x] NextAuth authentication with credentials provider
- [x] User registration API endpoint (`/api/auth/register`)
- [x] Books CRUD API endpoints (`/api/books` and `/api/books/[id]`)
- [x] Protected API routes with session validation
- [x] Tailwind CSS + shadcn/ui setup (Button component)
- [x] Database configuration for PostgreSQL

---

## 🔧 Setup & Configuration

### Environment Setup
- [ ] **Create `.env` file** with required variables:
  ```env
  DATABASE_URL="postgresql://..."
  NEXTAUTH_SECRET="generate-a-secret-key"
  NEXTAUTH_URL="http://localhost:3000"
  ```
- [ ] **Install dependencies**: `npm install` on new machine
- [ ] **Install additional required packages**: 
`npm install next-auth @next-auth/prisma-adapter bcrypt` 
`npm install -D @types/bcrypt prisma tsx`
- [ ] **Generate Prisma client**: `npm run db:generate`
- [ ] **Run Prisma migrations**: `npm run db:migrate`
- [ ] **(Optional) Seed database**: Create `prisma/seed.ts` and run `npm run db:seed`
---

## 🎨 Frontend - Authentication Pages

### Sign In Page (`src/app/auth/signin/page.tsx`)
- [ ] Create sign-in page with form
  - Email input
  - Password input
  - Submit button
  - Link to registration page
  - Error message display
- [ ] Implement NextAuth signIn with credentials
- [ ] Add form validation (client-side)
- [ ] Add loading states
- [ ] Redirect to dashboard after successful login

### Sign Up Page (`src/app/auth/signup/page.tsx`)
- [ ] Create registration page with form
  - Username input
  - Email input
  - Password input
  - Confirm password input
  - Submit button
  - Link to sign-in page
- [ ] Call `/api/auth/register` endpoint
- [ ] Add form validation (email format, password strength, matching passwords)
- [ ] Display success/error messages
- [ ] Auto-login after successful registration

### Sign Out Functionality
- [ ] Add sign-out button to navigation/header
- [ ] Implement signOut function from NextAuth
---

## 📚 Frontend - Book Management Pages

### Dashboard/Books List Page (`src/app/dashboard/page.tsx`)
- [ ] Create main dashboard layout
- [ ] Fetch books from `/api/books`
- [ ] Display books in grid or list view
  - Book title
  - Author
  - Genre
  - Rating (stars or numeric)
  - Review snippet
- [ ] Add "Add New Book" button
- [ ] Implement empty state (no books yet)
- [ ] Add loading skeleton
- [ ] Add filter/sort options (by rating, date added, genre)
- [ ] Add search functionality

### Add Book Page (`src/app/dashboard/books/new/page.tsx`)
- [ ] Create book creation form
  - Title input
  - Author input
  - Genre input (dropdown or text)
  - Rating input (1-5 stars or slider)
  - Review textarea
  - Submit button
- [ ] Call POST `/api/books` endpoint
- [ ] Add form validation
- [ ] Redirect to dashboard after successful creation
- [ ] Add cancel button

### Edit Book Page (`src/app/dashboard/books/[id]/edit/page.tsx`)
- [ ] Create book edit form (similar to add page)
- [ ] Fetch book data from `/api/books/[id]`
- [ ] Pre-populate form with existing data
- [ ] Call PUT `/api/books/[id]` endpoint
- [ ] Add delete book functionality
- [ ] Add confirmation modal for deletion
- [ ] Redirect after save/delete

### Book Detail Page (`src/app/dashboard/books/[id]/page.tsx`) - Optional
- [ ] Display full book details
  - All book information
  - Full review text
  - Date added/updated
- [ ] Add edit and delete buttons
- [ ] Add back to dashboard button

---

## 🧩 Frontend - Reusable Components

### Book Components (`src/components/books/`)
- [ ] **BookCard** - Display book summary in grid/list
- [ ] **BookForm** - Reusable form for add/edit
- [ ] **BookList** - Container for multiple book cards
- [ ] **RatingDisplay** - Show star rating
- [ ] **RatingInput** - Interactive rating selector (stars)
- [ ] **DeleteBookModal** - Confirmation dialog

### UI Components (shadcn/ui)
- [ ] Add more shadcn/ui components as needed:
  - [ ] `Input` - Text inputs
  - [ ] `Textarea` - Review input
  - [ ] `Card` - Book card wrapper
  - [ ] `Dialog` - Modals/confirmations
  - [ ] `Select` - Genre dropdown
  - [ ] `Badge` - Genre tags
  - [ ] `Skeleton` - Loading states
  - [ ] `Alert` - Error/success messages
  - [ ] `Tabs` - View switching

### Layout Components (`src/components/layout/`)
- [ ] **Header/Navbar** - Site header with logo and navigation
- [ ] **Sidebar** - Dashboard navigation (optional)
- [ ] **Footer** - Site footer (optional)
- [ ] **AuthGuard** - Protect routes that require authentication

---

## 🔐 Authentication & Middleware

### Middleware (`src/middleware.ts`)
- [ ] Create middleware to protect dashboard routes
- [ ] Redirect unauthenticated users to sign-in page
- [ ] Redirect authenticated users away from auth pages

### Session Management
- [ ] Add session provider to root layout
- [ ] Create custom hooks for auth state
  - `useUser()` - Get current user
  - `useRequireAuth()` - Protect client components

---

## 🎯 API Improvements

### Validation & Error Handling
- [ ] Add input validation with Zod or Yup
  - Validate book creation/update payloads
  - Validate registration data
- [ ] Improve error messages and status codes
- [ ] Add request body validation middleware

### Additional API Features
- [ ] Add pagination to `/api/books` (query params: page, limit)
- [ ] Add filtering to `/api/books` (by genre, rating)
- [ ] Add search endpoint `/api/books/search?q=...`
- [ ] Add statistics endpoint `/api/books/stats` (total books, avg rating, etc.)

---

## 🎨 Styling & UX

### Theme & Design
- [ ] Implement dark mode toggle
- [ ] Create consistent color scheme
- [ ] Add responsive design for mobile/tablet
- [ ] Add animations and transitions
- [ ] Improve accessibility (ARIA labels, keyboard navigation)

### User Experience
- [ ] Add toast notifications for actions (success/error)
- [ ] Add loading spinners/skeletons
- [ ] Add confirmation dialogs for destructive actions
- [ ] Implement optimistic UI updates
- [ ] Add breadcrumb navigation

---

## 📊 Additional Features (Future)

### Book Data Enhancement
- [ ] Integrate external API (Google Books, Open Library) for book data
- [ ] Add book cover image upload/URL
- [ ] Add ISBN field
- [ ] Add publication year
- [ ] Add reading status (to-read, reading, completed)
- [ ] Add date started/finished reading

### Social Features
- [ ] Make books public/private toggle
- [ ] Share book reviews
- [ ] Follow other users
- [ ] Like/comment on reviews

### Statistics & Insights
- [ ] Reading statistics dashboard
  - Books read per month/year
  - Average rating
  - Favorite genres
  - Reading goals
- [ ] Charts and visualizations

### Advanced Features
- [ ] Book recommendations based on ratings
- [ ] Export books to CSV/JSON
- [ ] Import books from file
- [ ] Book collections/shelves
- [ ] Tags system for books
- [ ] Full-text search across reviews

---

## 🧪 Testing

- [ ] Set up testing framework (Jest, React Testing Library)
- [ ] Write unit tests for API routes
- [ ] Write component tests
- [ ] Write integration tests for auth flow
- [ ] Write E2E tests with Playwright/Cypress

---

## 🚀 Deployment

- [ ] Set up environment variables in production
- [ ] Configure production database (e.g., Railway, Supabase, Vercel Postgres)
- [ ] Deploy to Vercel/Netlify/other platform
- [ ] Set up CI/CD pipeline
- [ ] Configure domain (optional)
- [ ] Set up error monitoring (Sentry, LogRocket)
- [ ] Performance optimization and lighthouse audit

---

## 📝 Documentation

- [ ] Update README.md with:
  - Project description
  - Setup instructions
  - Environment variables
  - Database setup
  - Available scripts
  - Project structure
  - API documentation
- [ ] Add inline code documentation/comments
- [ ] Create API documentation (Swagger/OpenAPI - optional)

---

## 🐛 Known Issues / Tech Debt

### Current Issues to Address:
1. **Auth Route Handler** (`src/app/api/auth/[...nextauth]/route.ts`)
   - Currently set up but check if GET/POST handlers are exported correctly

2. **Type Safety**
   - Add proper TypeScript types for API responses
   - Create proper form validation schemas
   - Improve Rating type usage (currently branded type)

3. **Error Messages**
   - Typo: "credientials" should be "credentials" in auth.ts
   - Standardize error message format across API routes

4. **Security**
   - Add rate limiting to auth endpoints
   - Add CSRF protection
   - Sanitize user inputs
   - Add password strength requirements

5. **Database**
   - Add indexes for frequently queried fields (user_id, email, etc.)
   - Consider adding soft delete for books
   - Add database backups strategy

---

## Priority Order Suggestion

### Phase 1 - MVP (Minimum Viable Product)
1. Setup environment and run migrations
2. Create authentication pages (sign-in, sign-up)
3. Create main dashboard with books list
4. Implement add/edit book functionality
5. Add basic styling and responsive design

### Phase 2 - Enhanced UX
1. Add more UI components (modals, alerts, etc.)
2. Improve error handling and validation
3. Add loading states and skeletons
4. Implement search and filtering
5. Add dark mode

### Phase 3 - Advanced Features
1. Add book cover images
2. Implement statistics dashboard
3. Add external API integration
4. Social features (if desired)
5. Testing and deployment

---

**Last Updated**: November 29, 2025
**Current Branch**: main
**Repository**: DavidRaet/booklog-nextjs

