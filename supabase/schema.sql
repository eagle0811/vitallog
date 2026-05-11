-- VitalLog Database Schema
-- Run this in Supabase SQL Editor to create all tables

-- Enable Row Level Security
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  height NUMERIC,
  birth_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User goals table
CREATE TABLE IF NOT EXISTS user_goals (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  target_weight NUMERIC,
  daily_calories INTEGER,
  weekly_exercise_minutes INTEGER,
  daily_sleep_hours NUMERIC,
  daily_water_ml INTEGER,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Weight records
CREATE TABLE IF NOT EXISTS weight_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  weight NUMERIC NOT NULL,
  body_fat NUMERIC,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meal records
CREATE TABLE IF NOT EXISTS meal_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('breakfast', 'lunch', 'dinner', 'snack')),
  name TEXT NOT NULL,
  calories INTEGER NOT NULL,
  protein NUMERIC,
  carbs NUMERIC,
  fat NUMERIC,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exercise records
CREATE TABLE IF NOT EXISTS exercise_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  duration INTEGER NOT NULL,
  calories_burned INTEGER,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sleep records
CREATE TABLE IF NOT EXISTS sleep_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  bedtime TEXT NOT NULL,
  wake_time TEXT NOT NULL,
  duration INTEGER NOT NULL,
  quality INTEGER NOT NULL CHECK (quality BETWEEN 1 AND 5),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Water records
CREATE TABLE IF NOT EXISTS water_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  amount INTEGER NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE weight_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE sleep_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_records ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Goals policies
CREATE POLICY "Users can view own goals" ON user_goals FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own goals" ON user_goals FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own goals" ON user_goals FOR INSERT WITH CHECK (auth.uid() = id);

-- Weight policies
CREATE POLICY "Users can view own weight" ON weight_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own weight" ON weight_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own weight" ON weight_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own weight" ON weight_records FOR DELETE USING (auth.uid() = user_id);

-- Meal policies
CREATE POLICY "Users can view own meals" ON meal_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own meals" ON meal_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own meals" ON meal_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own meals" ON meal_records FOR DELETE USING (auth.uid() = user_id);

-- Exercise policies
CREATE POLICY "Users can view own exercise" ON exercise_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own exercise" ON exercise_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own exercise" ON exercise_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own exercise" ON exercise_records FOR DELETE USING (auth.uid() = user_id);

-- Sleep policies
CREATE POLICY "Users can view own sleep" ON sleep_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own sleep" ON sleep_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own sleep" ON sleep_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own sleep" ON sleep_records FOR DELETE USING (auth.uid() = user_id);

-- Water policies
CREATE POLICY "Users can view own water" ON water_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own water" ON water_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own water" ON water_records FOR DELETE USING (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_weight_user_date ON weight_records (user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_meal_user_date ON meal_records (user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_exercise_user_date ON exercise_records (user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_sleep_user_date ON sleep_records (user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_water_user_date ON water_records (user_id, date DESC);
