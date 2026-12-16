
const SUPABASE_URL = 'https://ENTER YOUR SUPABASE URL';
const SUPABASE_PUBLISHABLE_KEY = 'ENTER YOUR SUPABASE PUBLISHABLE KEY';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log('KosSpace: Supabase client berhasil diinisialisasi.');
