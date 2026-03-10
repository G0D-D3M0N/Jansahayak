# Database Setup Guide for JANSAHAYAK

## Recommended: Supabase (FREE)

Supabase is the best free option for your hackathon project:
- **500MB** database storage (enough for 1000s of users)
- **2GB** bandwidth per month
- **50,000** monthly active users
- Built-in authentication
- Real-time updates
- PostgreSQL database

---

## Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" → Sign up with GitHub
3. Create a new project:
   - **Name**: jansahayak
   - **Password**: Create a strong password (save it!)
   - **Region**: Choose nearest (e.g., Mumbai for India)
4. Wait 2-3 minutes for the project to be created

---

## Step 2: Get Your API Keys

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGci...` (safe to expose in frontend)
   - **service_role key**: `eyJhbGci...` (keep SECRET - backend only!)

---

## Step 3: Create Database Tables

Go to **SQL Editor** in Supabase and run this SQL:

```sql
-- Users table (extends Supabase auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  aadhaar_verified BOOLEAN DEFAULT FALSE,
  aadhaar_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Schemes table
CREATE TABLE schemes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_hi TEXT,
  description TEXT,
  description_hi TEXT,
  category TEXT NOT NULL,
  thumbnail TEXT,
  benefits JSONB DEFAULT '[]',
  benefits_hi JSONB DEFAULT '[]',
  eligibility JSONB DEFAULT '[]',
  eligibility_hi JSONB DEFAULT '[]',
  documents JSONB DEFAULT '[]',
  documents_hi JSONB DEFAULT '[]',
  application_process JSONB DEFAULT '[]',
  application_process_hi JSONB DEFAULT '[]',
  apply_link TEXT,
  tags JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Applications table
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  scheme_id UUID REFERENCES schemes(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'approved', 'rejected')),
  progress INTEGER DEFAULT 0,
  current_step TEXT,
  documents_submitted JSONB DEFAULT '[]',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feedback table
CREATE TABLE feedback (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  name TEXT,
  email TEXT,
  message TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Policies: Users can read their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Policies: Everyone can read active schemes
CREATE POLICY "Anyone can view active schemes" ON schemes
  FOR SELECT USING (is_active = true);

-- Policies: Only admins can modify schemes
CREATE POLICY "Admins can manage schemes" ON schemes
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Policies: Users can manage their own applications
CREATE POLICY "Users can view own applications" ON applications
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create applications" ON applications
  FOR INSERT WITH CHECK (user_id = auth.uid());

-- Policies: Anyone can submit feedback
CREATE POLICY "Anyone can submit feedback" ON feedback
  FOR INSERT WITH CHECK (true);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_schemes_updated_at
  BEFORE UPDATE ON schemes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_applications_updated_at
  BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

---

## Step 4: Install Supabase Client

Run in your Replit Shell:

```bash
npm install @supabase/supabase-js
```

---

## Step 5: Create Supabase Client File

Create `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_PROJECT_URL';
const supabaseAnonKey = 'YOUR_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

## Step 6: Update AuthContext to Use Supabase

Replace the localStorage-based auth with Supabase auth:

```typescript
import { supabase } from '../lib/supabase';

// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
});

// Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});

// Sign out
await supabase.auth.signOut();

// Get current user
const { data: { user } } = await supabase.auth.getUser();
```

---

## Step 7: CRUD Operations Examples

### Fetch all schemes:
```typescript
const { data: schemes, error } = await supabase
  .from('schemes')
  .select('*')
  .eq('is_active', true);
```

### Add a new scheme (admin):
```typescript
const { data, error } = await supabase
  .from('schemes')
  .insert({
    title: 'New Scheme',
    title_hi: 'नई योजना',
    category: 'education',
    // ... other fields
  });
```

### Update a scheme:
```typescript
const { data, error } = await supabase
  .from('schemes')
  .update({ title: 'Updated Title' })
  .eq('id', schemeId);
```

### Delete a scheme:
```typescript
const { error } = await supabase
  .from('schemes')
  .delete()
  .eq('id', schemeId);
```

### Submit feedback:
```typescript
const { error } = await supabase
  .from('feedback')
  .insert({
    name: 'User Name',
    email: 'user@email.com',
    message: 'Great website!',
    rating: 5
  });
```

---

## Alternative Free Databases

If Supabase doesn't work for you:

### 1. **MongoDB Atlas** (NoSQL)
- 512MB free storage
- [https://mongodb.com/atlas](https://mongodb.com/atlas)

### 2. **PlanetScale** (MySQL)
- 5GB free storage
- [https://planetscale.com](https://planetscale.com)

### 3. **Firebase Firestore** (NoSQL)
- 1GB storage, 50K reads/day
- [https://firebase.google.com](https://firebase.google.com)

### 4. **Replit Database** (Key-Value)
- Built into Replit, very simple
- Good for small projects
- Already set up in `server.js`

---

## Environment Variables on Replit

1. Click **Secrets** (🔒) in Replit sidebar
2. Add these secrets:
   - `SUPABASE_URL` = your project URL
   - `SUPABASE_ANON_KEY` = your anon key
   - `SUPABASE_SERVICE_KEY` = your service role key (for backend)

3. Access in code:
```javascript
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
```

---

## Need Help?

- Supabase Docs: [https://supabase.com/docs](https://supabase.com/docs)
- Supabase Discord: [https://discord.supabase.com](https://discord.supabase.com)
