// ============================================================
// UTILITAS: Toast, Kompresi Gambar, Helper Tanggal
// ============================================================

// ---------- Ikon SVG inline ----------
const SVG_ICON_PATHS = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    'x-circle': '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
    alert: '<path d="M12 3 2.7 19h18.6L12 3Z"/><path d="M12 9v4m0 3h.01"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',
    cloud: '<path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.1A7 7 0 1 0 5 17h13a4.8 4.8 0 0 0 2-0.8Z"/>',
    'cloud-upload': '<path d="M16 16l-4-4-4 4m4-4v9"/><path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.1A7 7 0 1 0 5 17h2"/>',
    'cloud-download': '<path d="M8 15l4 4 4-4m-4 4V9"/><path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.1A7 7 0 1 0 5 17h2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    key: '<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 9-9m-3 3 3 3m-6 0 3 3"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    building: '<path d="M3 21h18M5 21V5l7-3 7 3v16M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1"/>',
    'map-pin': '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    'id-card': '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16a3 3 0 0 1 5 0M13 10h5m-5 4h5"/>',
    graduation: '<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3.5 3 8.5 3 12 0v-5m4-2v6"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
    camera: '<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 3.1-.2-.1a1.7 1.7 0 0 0-1.8-.2 1.7 1.7 0 0 0-1 1.5v.2h-3.6v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.2l-.2.1-1.8-3.1.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-3.6h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-3.1.2.1a1.7 1.7 0 0 0 1.8.2 1.7 1.7 0 0 0 1-1.5V3h3.6v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.2l.2-.1 1.8 3.1-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2v3.6h-.2a1.7 1.7 0 0 0-1.5 1Z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 21h16"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flag: '<path d="M5 21V4m0 0c6-4 8 4 14 0v11c-6 4-8-4-14 0"/>',
    trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 7H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13-1.2 8 5-3 5 3-1.2-8"/>',
    'bar-chart': '<path d="M4 20V10m5 10V4m5 16v-7m5 7V7"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6m-6 4h6m-6 4h4"/>',
    zap: '<path d="m13 2-3 9h7L9 22l3-9H5l8-11Z"/>',
    sparkles: '<path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
    lightbulb: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.8h6c0-.8.4-1.4 1-1.8A7 7 0 0 0 12 2Z"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    leaf: '<path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-6 8-16Z"/><path d="M4 21c3-5 7-8 12-11"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-2-2-3-4-3-7-3 3-5 7-5 11a8 8 0 0 0 8 7Z"/><path d="M12 22a4 4 0 0 0 4-4c0-2-1-3-2-4-1 2-2 2-2 4-1-1-2-2-2-3-1 1-2 2-2 3a4 4 0 0 0 4 4Z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5ZM4 18a2.5 2.5 0 0 1 2.5-2.5H20"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>'
};

const SVG_EMOJI_ICON_CODES = {
    '\u26a0': 'alert', '\u274c': 'x-circle', '\u2705': 'check-circle', '\u2714': 'check',
    '\u23f3': 'loader', '\u231b': 'loader', '\u26a1': 'zap', '\u{1f4be}': 'file',
    '\u{1f512}': 'lock', '\u{1f680}': 'arrow-right', '\u2601': 'cloud', '\u{1f4e7}': 'mail',
    '\u{1f511}': 'key', '\u2728': 'sparkles', '\u{1f4c4}': 'file-text', '\u2b07': 'download',
    '\u{1f4f7}': 'camera', '\u{1f4f8}': 'camera', '\u{1f504}': 'refresh', '\u2699': 'settings',
    '\u270f': 'edit', '\u{1f464}': 'user', '\u{1f3eb}': 'building', '\u{1f194}': 'id-card',
    '\u{1f4cd}': 'map-pin', '\u{1f393}': 'graduation', '\u{1f4bb}': 'monitor', '\u{1f517}': 'link',
    '\u{1f4c5}': 'calendar', '\u{1f4dd}': 'file-text', '\u{1f3af}': 'target', '\u{1f3c1}': 'flag',
    '\u{1f3c6}': 'trophy', '\u{1f50d}': 'search', '\u{1f4cb}': 'clipboard', '\u2795': 'plus',
    '\u{1f4ca}': 'bar-chart', '\u{1f3c5}': 'award', '\u{1f5bc}': 'image', '\u{1f525}': 'flame',
    '\u{1f331}': 'leaf', '\u{1f4a1}': 'lightbulb', '\u{1f4f2}': 'smartphone', '\u{1f5d1}': 'trash',
    '\u2b06': 'upload', '\u{1f4e4}': 'upload', '\u{1f4e5}': 'download', '\u2139': 'info',
    '\u{1f44d}': 'check', '\u{1f389}': 'check-circle', '\u{1f381}': 'file', '\u{1f4f1}': 'smartphone',
    '\u{1f4c3}': 'file-text', '\u{1f3a8}': 'sparkles', '\u{1f4ac}': 'info', '\u{1f4c6}': 'calendar',
    '\u{1f3c3}': 'activity', '\u{1f4b0}': 'award', '\u{1f4e6}': 'file', '\u{1f3e2}': 'building',
    '\u{1f50e}': 'search', '\u{1f465}': 'user', '\u{1f3a4}': 'activity', '\u{1f4f0}': 'file-text',
    '\u{1f534}': 'alert', '\u26aa': 'circle', '\u{1f7e2}': 'check-circle', '\u{1f50c}': 'zap',
    '\u{1f4dd}': 'file-text', '\u{1f4c8}': 'bar-chart', '\u{1f4c9}': 'bar-chart', '\u{1f527}': 'settings',
    '\u{1f4c1}': 'file', '\u{1f4bb}': 'monitor', '\u{1f4aa}': 'activity', '\u{1f4a8}': 'sparkles'
};

function svgIcon(name, size = 18, extraClass = '') {
    const path = SVG_ICON_PATHS[name] || SVG_ICON_PATHS.info;
    const cssClass = `ui-svg-icon ${String(extraClass || '').replace(/[^a-zA-Z0-9_ -]/g, '')}`.trim();
    const dimension = Math.max(12, Math.min(48, Number(size) || 18));
    return `<svg class="${cssClass}" width="${dimension}" height="${dimension}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

const SVG_EMOJI_PATTERN = /\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?)*/gu;

function iconNameForEmoji(emoji) {
    const firstCodePoint = Array.from(emoji || '')[0] || '';
    return SVG_EMOJI_ICON_CODES[firstCodePoint] || 'sparkles';
}

function teksTanpaEmoji(value) {
    return String(value == null ? '' : value).replace(SVG_EMOJI_PATTERN, '').replace(/[ \t]{2,}/g, ' ').trim();
}

function gantiEmojiDalamTextNode(textNode) {
    if (!textNode || !textNode.nodeValue || !textNode.parentElement) return;
    const parent = textNode.parentElement;
    if (parent.closest('script,style,textarea,select,option,svg,[data-user-content]')) return;
    const text = textNode.nodeValue;
    const matches = [...text.matchAll(new RegExp(SVG_EMOJI_PATTERN.source, 'gu'))];
    if (!matches.length) return;

    const frag = document.createDocumentFragment();
    let cursor = 0;
    for (const match of matches) {
        if (match.index > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, match.index)));
        const icon = document.createElement('span');
        icon.className = 'ui-inline-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = svgIcon(iconNameForEmoji(match[0]), 18);
        frag.appendChild(icon);
        cursor = match.index + match[0].length;
    }
    if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
    textNode.parentNode.replaceChild(frag, textNode);
}

function processUiIcons(root = document.body) {
    if (!root) return;
    if (root.nodeType === 3) {
        gantiEmojiDalamTextNode(root);
        return;
    }
    const elementRoot = root.nodeType === 1 ? root : null;
    const placeholders = [];
    if (elementRoot && elementRoot.matches('[data-svg-icon]')) placeholders.push(elementRoot);
    if (root.querySelectorAll) placeholders.push(...root.querySelectorAll('[data-svg-icon]'));
    placeholders.forEach(el => {
        if (el.dataset.svgReady === 'true') return;
        const size = el.dataset.svgSize || '18';
        el.innerHTML = svgIcon(el.dataset.svgIcon || 'info', size);
        el.dataset.svgReady = 'true';
    });

    const textNodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) textNodes.push(node);
    textNodes.forEach(gantiEmojiDalamTextNode);

    const attributeElements = [];
    if (elementRoot) attributeElements.push(elementRoot);
    if (root.querySelectorAll) attributeElements.push(...root.querySelectorAll('[placeholder],[title],[aria-label]'));
    attributeElements.forEach(el => ['placeholder', 'title', 'aria-label'].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        const value = el.getAttribute(attr);
        const cleaned = teksTanpaEmoji(value);
        if (cleaned !== value) el.setAttribute(attr, cleaned);
    }));
}

function mulaiIkonInline() {
    if (!document.body) return;
    processUiIcons(document.body);
    const observer = new MutationObserver(records => {
        records.forEach(record => {
            if (record.type === 'characterData') {
                gantiEmojiDalamTextNode(record.target);
            } else if (record.type === 'attributes') {
                const el = record.target;
                ['placeholder', 'title', 'aria-label'].forEach(attr => {
                    if (!el.hasAttribute || !el.hasAttribute(attr)) return;
                    const value = el.getAttribute(attr);
                    const cleaned = teksTanpaEmoji(value);
                    if (cleaned !== value) el.setAttribute(attr, cleaned);
                });
            } else {
                record.addedNodes.forEach(node => processUiIcons(node));
            }
        });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label'] });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulaiIkonInline, { once: true });
else mulaiIkonInline();

// ---------- Toast notifikasi ----------
function showToast(message) {
    const container = document.getElementById('toast-container');
    const messageText = String(message == null ? '' : message);
    const emojiMatch = messageText.match(SVG_EMOJI_PATTERN);
    let iconName = emojiMatch ? iconNameForEmoji(emojiMatch[0]) : 'info';
    if (/gagal|error|tidak valid/i.test(messageText)) iconName = 'x-circle';
    else if (/berhasil|selesai/i.test(messageText)) iconName = 'check-circle';
    const loading = /memproses|menyiapkan|mengambil|menyimpan|mengirim|mengulang/i.test(messageText);
    const iconEl = document.getElementById('toast-icon');
    if (iconEl) iconEl.innerHTML = svgIcon(loading ? 'loader' : iconName, 20, loading ? 'ui-spin' : '');
    document.getElementById('toast-message').textContent = teksTanpaEmoji(messageText);
    container.classList.remove('translate-x-full', 'opacity-0', 'pointer-events-none');
    setTimeout(() => {
        container.classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
    }, 3500);
}

// ---------- Modal: tutup modal lain agar tidak bertumpuk ----------
function tutupSemuaModal(kecualiId) {
    document.querySelectorAll('.modal-overlay').forEach(m => {
        if (kecualiId && m.id === kecualiId) return;
        m.classList.add('hidden', 'opacity-0');
    });
}

// ---------- Kompresi gambar ringan berbasis canvas ----------
function kompresGambarRingan(dataBase64, maxDimensi = 200, kualitas = 0.6) {
    return new Promise((resolve) => {
        if (!dataBase64 || !dataBase64.startsWith('data:image')) {
            resolve(dataBase64);
            return;
        }

        const timeoutId = setTimeout(() => {
            console.warn('Kompresi timeout, mengembalikan gambar asli');
            resolve(dataBase64);
        }, 10000);

        const img = new Image();
        img.onload = function() {
            clearTimeout(timeoutId);
            try {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxDimensi) {
                        height = Math.round(height * (maxDimensi / width));
                        width = maxDimensi;
                    }
                } else {
                    if (height > maxDimensi) {
                        width = Math.round(width * (maxDimensi / height));
                        height = maxDimensi;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);
                const result = canvas.toDataURL('image/jpeg', kualitas);
                resolve(result);
            } catch (err) {
                console.error('Error kompresi canvas:', err);
                resolve(dataBase64);
            }
        };
        img.onerror = function(err) {
            clearTimeout(timeoutId);
            console.warn('Error load gambar untuk kompresi:', err);
            resolve(dataBase64);
        };
        img.src = dataBase64;
    });
}

// ---------- Ambil gambar (base64 / URL) untuk PDF ----------
async function getImageBase64ForPdf(source, maxDimensi = 200, kualitas = 0.6) {
    if (source && source.startsWith('data:image')) {
        return await kompresGambarRingan(source, maxDimensi, kualitas);
    }
    if (source && source.startsWith('http')) {
        try {
            const response = await fetch(source, { mode: 'cors' });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const blob = await response.blob();
            const bitmap = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            let width = bitmap.width;
            let height = bitmap.height;
            if (width > height) {
                if (width > maxDimensi) { height = Math.round(height * (maxDimensi / width)); width = maxDimensi; }
            } else {
                if (height > maxDimensi) { width = Math.round(width * (maxDimensi / height)); height = maxDimensi; }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(bitmap, 0, 0, width, height);
            return canvas.toDataURL('image/jpeg', kualitas);
        } catch (err) {
            console.warn('Fetch CORS gagal, mencoba fallback Image:', err.message);
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;
                    if (width > height) {
                        if (width > maxDimensi) { height = Math.round(height * (maxDimensi / width)); width = maxDimensi; }
                    } else {
                        if (height > maxDimensi) { width = Math.round(width * (maxDimensi / height)); height = maxDimensi; }
                    }
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(0, 0, width, height);
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL('image/jpeg', kualitas));
                };
                img.onerror = function() {
                    console.error('Gagal memuat gambar dari URL:', source);
                    resolve(null);
                };
                setTimeout(() => { resolve(null); }, 8000);
                img.src = source;
            });
        }
    }
    return null;
}

// ---------- Baca file lalu kompres ----------
function bacaDanKompresFile(file, maxDimensi = 200, kualitas = 0.6) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async function(e) {
            try {
                const hasil = await kompresGambarRingan(e.target.result, maxDimensi, kualitas);
                resolve(hasil);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = function(err) {
            reject(new Error('Gagal membaca file: ' + (err?.message || 'unknown')));
        };
        reader.readAsDataURL(file);
    });
}

// ---------- Escape HTML (dipakai untuk nama libur & teks dari pengguna) ----------
function escapeHtml(teks) {
    return String(teks == null ? '' : teks)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// ---------- Helper tanggal ----------
const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function formatTanggalIndo(dateObj) {
    return `${String(dateObj.getDate()).padStart(2, '0')}/${String(dateObj.getMonth() + 1).padStart(2, '0')}/${dateObj.getFullYear()}`;
}

function labelBulanIndo(dateObj) {
    return `${NAMA_BULAN[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}
