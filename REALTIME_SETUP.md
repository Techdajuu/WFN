# LedgerFlow Project Setup Guide

## Real-time Project Management with Supabase

### How It Works

When you submit the project dialog form:

1. **Form Validation** - Client-side validation ensures project name is provided
2. **Mutation Submission** - React Query's `useMutation` sends data to Supabase
3. **Database Insert** - Supabase inserts the project into the `projects` table
4. **Auto-refetch** - React Query automatically invalidates and refetches the projects list
5. **UI Update** - New project appears in the list instantly

### Features Implemented

✅ **Real-time Project Creation**
- Submit project form with name, description, and status
- Automatic database save via Supabase
- Instant UI refresh without page reload

✅ **Status Options**
- Planned
- In Progress
- Completed
- On Hold

✅ **Error Handling**
- Form validation (required fields)
- Supabase error catching and display
- User-friendly error messages

✅ **Loading States**
- Submit button shows "Creating..." during submission
- Disabled state prevents double-submission
- Cancel button also disabled during submission

### Database Schema

Projects table with columns:
- `id` (UUID, auto-generated)
- `name` (Text, required)
- `description` (Text)
- `status` (Enum: Planned, In Progress, Completed, On Hold)
- `sub_project_id` (Integer, optional)

### Testing the Feature

1. Open the app and navigate to Projects page
2. Click "New Project" button
3. Fill in:
   - Project Name (required)
   - Status (Planned/In Progress/Completed/On Hold)
   - Description (optional)
4. Click "Create Project"
5. Project appears instantly in the list below
6. Check Supabase dashboard to confirm data is saved

### Architecture

```
Frontend (React + TypeScript)
    ↓
useProjects Hook (React Query)
    ↓
projectService (Supabase client calls)
    ↓
Supabase PostgreSQL Database
```

### Key Files

- `src/pages/Projects.tsx` - UI with dialog form
- `src/hooks/useProjects.ts` - React Query mutations and queries
- `src/services/projectService.ts` - Supabase API calls
- `src/lib/supabase.ts` - Supabase client initialization
- `src/types/index.ts` - TypeScript interfaces

### Environment Variables Required

In your `.env.local`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Next Steps

- Implement SubProjects creation (similar pattern)
- Add edit/update functionality
- Add delete with confirmation modal
- Add search and filtering
