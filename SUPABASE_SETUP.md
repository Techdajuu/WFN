# Supabase Integration Setup Guide

## Overview
This guide will help you set up Supabase for the LedgerFlow application.

## Prerequisites
- A Supabase account (free tier at https://supabase.com)
- Supabase project created

## Step 1: Install Dependencies

```bash
npm install @supabase/supabase-js
# or
bun add @supabase/supabase-js
```

## Step 2: Get Supabase Credentials

1. Log in to your Supabase project
2. Go to **Settings** → **API**
3. Copy your:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **Anon Key** (Public key)

## Step 3: Configure Environment Variables

1. Rename `.env.example` to `.env.local`
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 4: Create Database Tables

In your Supabase project, go to SQL Editor and run the following SQL:

### Projects Table
```sql
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  donor TEXT NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  budget NUMERIC NOT NULL,
  description TEXT,
  status TEXT CHECK (status IN ('active', 'completed', 'on-hold')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users" ON projects
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON projects
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete for authenticated users" ON projects
  FOR DELETE USING (true);
```

### Accounts Table
```sql
CREATE TABLE accounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  type TEXT CHECK (type IN ('Asset', 'Liability', 'Equity', 'Income', 'Expense')) NOT NULL,
  category TEXT NOT NULL,
  status TEXT CHECK (status IN ('active', 'inactive')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON accounts
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users" ON accounts
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON accounts
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete for authenticated users" ON accounts
  FOR DELETE USING (true);
```

### Vouchers Table
```sql
CREATE TABLE vouchers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  voucherNumber TEXT NOT NULL UNIQUE,
  date DATE NOT NULL,
  projectId UUID REFERENCES projects(id) ON DELETE CASCADE,
  narration TEXT,
  status TEXT CHECK (status IN ('draft', 'posted')) DEFAULT 'draft',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE vouchers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON vouchers
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users" ON vouchers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON vouchers
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete for authenticated users" ON vouchers
  FOR DELETE USING (true);
```

### Sub-Projects Table
```sql
CREATE TABLE sub_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  projectId UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  budget NUMERIC NOT NULL,
  description TEXT,
  spent NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE sub_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON sub_projects
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users" ON sub_projects
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON sub_projects
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete for authenticated users" ON sub_projects
  FOR DELETE USING (true);
```

## Step 5: Usage in Components

### Using Hooks
Replace mock data with real data by using the provided custom hooks:

```tsx
import { useProjects } from '@/hooks/useProjects';

function ProjectsList() {
  const { data: projects, isLoading, error } = useProjects();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {projects?.map(project => (
        <div key={project.id}>{project.name}</div>
      ))}
    </div>
  );
}
```

### Available Hooks

**Projects:**
- `useProjects()` - Get all projects
- `useProject(id)` - Get single project
- `useCreateProject()` - Create project mutation
- `useUpdateProject()` - Update project mutation
- `useDeleteProject()` - Delete project mutation

**Accounts:**
- `useAccounts()` - Get all accounts
- `useAccountsByType(type)` - Get accounts by type
- `useCreateAccount()` - Create account mutation
- `useUpdateAccount()` - Update account mutation
- `useDeleteAccount()` - Delete account mutation

**Vouchers:**
- `useVouchers()` - Get all vouchers
- `useVouchersByProject(projectId)` - Get vouchers by project
- `useVoucher(id)` - Get single voucher
- `useCreateVoucher()` - Create voucher mutation
- `useUpdateVoucher()` - Update voucher mutation
- `useDeleteVoucher()` - Delete voucher mutation

## Step 6: Transition from Mock Data

1. In pages that currently use `mockProjects`, replace imports with hook calls
2. Update your components to use the React Query hooks
3. Test that data loads correctly from Supabase

Example transition:
```tsx
// Before
import { mockProjects } from '@/lib/mockData';

function Dashboard() {
  const projects = mockProjects;
  // ...
}

// After
import { useProjects } from '@/hooks/useProjects';

function Dashboard() {
  const { data: projects, isLoading } = useProjects();
  
  if (isLoading) return <Loading />;
  // ...
}
```

## Step 7: Security Considerations

- The current setup uses RLS (Row Level Security) with public access
- For production, implement authentication:
  - Add Supabase Auth integration
  - Update RLS policies to check user identity
  - Restrict data access based on user roles

## Step 8: Backup and Testing

- Set up backups in Supabase project settings
- Test your application with real data
- Monitor Supabase usage in the dashboard

## Troubleshooting

### Environment Variables Not Loading
- Restart your dev server after updating `.env.local`
- Check that variable names start with `VITE_`

### Connection Errors
- Verify Supabase URL and Key are correct
- Check your Supabase project status
- Ensure tables have proper RLS policies

### Data Not Appearing
- Check browser console for errors
- Verify table names match exactly
- Confirm RLS policies allow read access

## Support

For more information:
- [Supabase Docs](https://supabase.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Supabase JS Client](https://github.com/supabase/supabase-js)
