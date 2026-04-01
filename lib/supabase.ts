import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from 'react-native'; 

const URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(URL, KEY, {
  auth: {
    // On n'active le stockage que si on n'est pas en train de faire du rendu serveur
    storage: Platform.OS === 'web' && typeof window === 'undefined' 
             ? undefined 
             : AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});