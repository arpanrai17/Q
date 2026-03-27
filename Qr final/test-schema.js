import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

const envPath = '/Users/arpan/Desktop/Projects/Qr BAsed OM wla/Qr final/.env';
const envConfig = dotenv.parse(fs.readFileSync(envPath));

const url = envConfig.REACT_APP_SUPABASE_URL || envConfig.VITE_SUPABASE_URL;
const key = envConfig.REACT_APP_SUPABASE_ANON_KEY || envConfig.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(url, key);

async function check() {
    const { data, error } = await supabase.from('menu_items').select('*').limit(1);
    console.log("Error:", error);
    if (data && data.length > 0) {
        console.log("Columns:", Object.keys(data[0]));
    } else {
        console.log("No data returned but here is the result:", data);
    }
}

check();
