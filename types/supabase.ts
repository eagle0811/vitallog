export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          height: number | null;
          birth_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          height?: number | null;
          birth_date?: string | null;
        };
        Update: {
          name?: string | null;
          height?: number | null;
          birth_date?: string | null;
          updated_at?: string;
        };
      };
      user_goals: {
        Row: {
          id: string;
          target_weight: number | null;
          daily_calories: number | null;
          weekly_exercise_minutes: number | null;
          daily_sleep_hours: number | null;
          daily_water_ml: number | null;
          updated_at: string;
        };
      };
      weight_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          weight: number;
          body_fat: number | null;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      meal_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          category: string;
          name: string;
          calories: number;
          protein: number | null;
          carbs: number | null;
          fat: number | null;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      exercise_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          category: string;
          name: string;
          duration: number;
          calories_burned: number | null;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      sleep_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          bedtime: string;
          wake_time: string;
          duration: number;
          quality: number;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      water_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          amount: number;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
    };
  };
}
