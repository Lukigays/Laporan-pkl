// ============================================================
// KONFIGURASI APLIKASI (Tailwind, Supabase, State Global)
// ============================================================

// Konfigurasi Tailwind (di-load sebelum CDN tailwind? Tidak —
// tailwind.config harus diset SETELAH script CDN tailwind dimuat,
// jadi bagian ini dipanggil dari index.html via fungsi initTailwindConfig)
function initTailwindConfig() {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['Inter', 'system-ui', 'sans-serif'],
                    display: ['Inter', 'system-ui', 'sans-serif'],
                },
                colors: {
                    // Palet netral dengan satu aksen biru
                    brand: { DEFAULT: '#2563EB', dark: '#1D4ED8', 100: '#DBEAFE', 50: '#EFF6FF' },
                    flat: {
                        ink: '#0F172A', muted: '#64748B', line: '#E2E8F0',
                        surface: '#F8FAFC', navy: '#1E293B',
                        lilac: '#E2E8F0', lilacSoft: '#F8FAFC', pinkSoft: '#F1F5F9',
                        sky: '#F1F5F9', mint: '#F1F5F9', danger: '#DC2626'
                    },
                    // Alias warna lama untuk kompatibilitas template
                    accent: { DEFAULT: '#2563EB', light: '#3B82F6', dark: '#1D4ED8' },
                    cosmic: { purple: '#2563EB', violet: '#3B82F6', pink: '#F1F5F9', rose: '#DC2626' }
                }
            }
        }
    };
}

// ---------- Kredensial Supabase ----------
const SUPABASE_URL = "https://tdcgtxoaaplcfpwqvvfe.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_SIoTFjw3KqVQvAVu2AHWuw_B2A5o6Xp";

// ---------- State Global ----------
let dataLaporan = [];
let dataTelahBerubah = false;
let dataProfil = {
    nama: 'LUKYY',
    kelas: 'XII',
    nis: '',
    alamat: 'Alamat Tempat PKL',
    progKeahlian: '',
    konsKeahlian: '',
    tahun: '2026...',
    logoSekolah: '',
    logoCatboxUrl: '',

    // ---------- Periode PKL (dipakai kalender, target hari & PDF) ----------
    pklMulai: '',            // format YYYY-MM-DD
    pklSelesai: '',          // format YYYY-MM-DD
    targetHariKerja: '',     // kosong = dihitung otomatis dari rentang
    autoLiburRentang: false  // true = Minggu sepanjang rentang otomatis dicatat "Libur"
    // Catatan: tanggal merah (libur nasional & cuti bersama) TIDAK disimpan di profil —
    // otomatis dikenali dari data SKB 3 Menteri di js/liburnasional.js
};

let supabaseClient = null;
try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (err) {
    console.warn("Supabase init failed");
}
let currentUser = null;
