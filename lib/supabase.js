import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// TODO: 將下方的 URL 和 Key 替換為你在 Supabase Dashboard 取得的資訊
const supabaseUrl = 'https://nrwiyvpejbntcgdrgyxs.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yd2l5dnBlamJudGNnZHJneXhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwMzg1OTMsImV4cCI6MjA4MTYxNDU5M30.aU725YCKtrMdjzyNr3QizXFPoAqXZaC5XqHoA78AJL0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
