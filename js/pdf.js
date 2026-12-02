// ============================================================
// EKSPOR PDF (pdfMake) — Cover + Tabel per Bulan (REVISI BESAR)
// ============================================================

// ---------- Modal Opsi Ekspor ----------
function bukaOspiExport() {
    if (typeof tutupSemuaModal === 'function') tutupSemuaModal('modalExportOspi');
    const modal = document.getElementById('modalExportOspi');
    if (!modal) return;
    if (typeof sinkronkanOpsiRekapMingguan === 'function') sinkronkanOpsiRekapMingguan();
    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.remove('opacity-0'), 10);
}

function tutupOspiExport() {
    const modal = document.getElementById('modalExportOspi');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 300);
}

function sinkronkanOpsiRekapMingguan() {
    const opsiMingguan = document.getElementById('opsiRekapMingguan');
    const opsiFoto = document.getElementById('opsiSertakanFoto');
    if (!opsiMingguan || !opsiFoto) return;

    if (opsiMingguan.checked) {
        if (opsiFoto.dataset.sebelumRekap === undefined) opsiFoto.dataset.sebelumRekap = String(opsiFoto.checked);
        opsiFoto.checked = false;
        opsiFoto.disabled = true;
    } else {
        opsiFoto.disabled = false;
        if (opsiFoto.dataset.sebelumRekap !== undefined) {
            opsiFoto.checked = opsiFoto.dataset.sebelumRekap === 'true';
            delete opsiFoto.dataset.sebelumRekap;
        }
    }
    if (opsiFoto.parentElement) opsiFoto.parentElement.style.opacity = opsiMingguan.checked ? '0.55' : '1';
}

function prosesEksekusiPDF() {
    if (typeof pdfMake === 'undefined') {
        showToast('⚠️ Fitur PDF butuh koneksi internet (pdfMake belum termuat).');
        return;
    }
    const pilihanCover = document.querySelector('input[name="opsiCover"]:checked');
    const opsiCover = pilihanCover ? pilihanCover.value : 'dengan';
    const opsiMingguan = document.getElementById('opsiRekapMingguan');
    const rekapMingguan = !!(opsiMingguan && opsiMingguan.checked);
    const opsiFoto = document.getElementById('opsiSertakanFoto');
    const sertakanFoto = !rekapMingguan && (opsiFoto ? opsiFoto.checked : true);
    tutupOspiExport();
    downloadPDF(opsiCover, sertakanFoto, rekapMingguan);
}

// ---------- Helper Memuat Gambar untuk PDF ----------
function muatGambarPdf(src, maxDimensi = 500) {  // ← dinaikkan ke 500
    return new Promise((resolve) => {
        if (!src || src.trim() === '') {
            resolve(null);
            return;
        }

        const timer = setTimeout(() => {
            console.warn("Timeout memuat gambar:", src.substring(0, 30));
            resolve(null);
        }, 3000);

        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = function() {
            clearTimeout(timer);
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
                resolve(canvas.toDataURL('image/jpeg', 0.92)); // ← kualitas dinaikkan
            } catch (e) {
                console.error("Gagal menggambar ke canvas:", e);
                if (src.startsWith('data:image')) {
                    resolve(src);
                } else {
                    resolve(null);
                }
            }
        };
        img.onerror = function() {
            clearTimeout(timer);
            console.warn("Error memuat gambar:", src.substring(0, 30));
            if (src.startsWith('data:image')) {
                resolve(src);
            } else {
                resolve(null);
            }
        };
        img.src = src;
    });
}

// ---------- Helper Download PDF untuk Android / Chrome PWA ----------
function downloadPdfWithFallback(pdfDoc, namaFile) {
    pdfDoc.getBlob((blob) => {
        try {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = namaFile;
            a.target = '_blank';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 5000);
            showToast("✅ PDF berhasil diunduh!");
        } catch (err) {
            console.warn("Fallback link gagal, mencoba open tab baru...", err);
            pdfDoc.open();
            showToast("📄 PDF dibuka di tab baru!");
        }
    });
}

function tanggalLaporanKeDate(tanggal) {
    const bagian = String(tanggal || '').split('/');
    if (bagian.length !== 3) return null;
    const hari = Number(bagian[0]);
    const bulan = Number(bagian[1]);
    const tahun = Number(bagian[2]);
    const date = new Date(tahun, bulan - 1, hari);
    if (!hari || !bulan || !tahun || date.getFullYear() !== tahun || date.getMonth() !== bulan - 1 || date.getDate() !== hari) return null;
    date.setHours(0, 0, 0, 0);
    return date;
}

function formatTanggalRekap(date) {
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
}

function kelompokkanLaporanPerMinggu(laporan) {
    const kelompok = new Map();
    (Array.isArray(laporan) ? laporan : []).forEach((item, index) => {
        const tanggal = tanggalLaporanKeDate(item && item.tanggal);
        let awal = null;
        let kunci = 'tanggal-tidak-valid';
        if (tanggal) {
            awal = new Date(tanggal);
            awal.setDate(awal.getDate() - ((awal.getDay() + 6) % 7)); // Minggu berjalan dimulai Senin
            kunci = `${awal.getFullYear()}-${String(awal.getMonth() + 1).padStart(2, '0')}-${String(awal.getDate()).padStart(2, '0')}`;
        }
        if (!kelompok.has(kunci)) kelompok.set(kunci, { awal, items: [] });
        kelompok.get(kunci).items.push({ item: item || {}, tanggal, urutan: index });
    });

    return [...kelompok.values()].sort((a, b) => {
        if (!a.awal) return 1;
        if (!b.awal) return -1;
        return a.awal - b.awal;
    }).map(kelompokMinggu => {
        kelompokMinggu.items.sort((a, b) => {
            if (!a.tanggal && !b.tanggal) return a.urutan - b.urutan;
            if (!a.tanggal) return 1;
            if (!b.tanggal) return -1;
            return a.tanggal - b.tanggal || a.urutan - b.urutan;
        });
        const akhir = kelompokMinggu.awal ? new Date(kelompokMinggu.awal) : null;
        if (akhir) akhir.setDate(akhir.getDate() + 6);
        return {
            periode: kelompokMinggu.awal
                ? `${formatTanggalRekap(kelompokMinggu.awal)} – ${formatTanggalRekap(akhir)}`
                : 'Tanggal tidak tersedia',
            items: kelompokMinggu.items.map(entry => entry.item)
        };
    });
}

function gabungkanUraianMingguan(items) {
    const bagian = items.map(item => {
        const uraian = String(item && item.uraian ? item.uraian : '').trim();
        if (!uraian) return '';
        const labelHari = [item.hari, item.tanggal].filter(Boolean).join(' ');
        return labelHari ? `${labelHari}: ${uraian}` : uraian;
    }).filter(Boolean);
    return bagian.length ? bagian.join(', ') : '-';
}

// ---------- Generator PDF ----------
async function downloadPDF(opsiCover, sertakanFoto = true, rekapMingguan = false) {
    showToast(rekapMingguan
        ? '⏳ Menyusun rekap mingguan tanpa foto...'
        : (sertakanFoto ? '⏳ Memproses foto & menyusun PDF...' : '⏳ Menyusun PDF tanpa foto...'));

    try {
        const docContent = [];

        // --- Halaman Cover ---
        if (opsiCover === 'dengan') {
            let logoRaw = '';
            if (dataProfil.logoCatboxUrl && dataProfil.logoCatboxUrl.trim() !== '') {
                logoRaw = dataProfil.logoCatboxUrl;
            } else if (dataProfil.logoSekolah && dataProfil.logoSekolah.trim() !== '') {
                logoRaw = dataProfil.logoSekolah;
            }

            let logoBase64 = null;
            if (logoRaw !== '') {
                logoBase64 = await muatGambarPdf(logoRaw, 250);
            }

            const coverStack = [
                { text: 'LAPORAN', style: 'headerTitle', margin: [0, 15, 0, 2] },
                { text: 'PRAKTEK KERJA LAPANGAN (PKL)', style: 'headerTitle', margin: [0, 0, 0, 15] },
                { text: 'DI', style: 'headerSub', margin: [0, 0, 0, 6] },
                { text: dataProfil.alamat || 'Alamat Tempat PKL', style: 'headerAddress', margin: [0, 0, 0, 45] }
            ];

            if (logoBase64) {
                coverStack.push({ image: logoBase64, fit: [120, 120], alignment: 'center', margin: [0, 0, 0, 65] });
            } else {
                coverStack.push({ text: '', margin: [0, 0, 0, 120] });
            }

            coverStack.push(
                { text: 'Disusun Oleh:', alignment: 'center', fontSize: 11, margin: [0, 0, 0, 10] },
                {
                    table: {
                        widths: [90, 10, 220],
                        body: [
                            [{ text: 'Nama', border: [] }, { text: ':', border: [] }, { text: dataProfil.nama || 'LUKYY', border: [] }],
                            [{ text: 'Kelas', border: [] }, { text: ':', border: [] }, { text: dataProfil.kelas || 'XII', border: [] }],
                            [{ text: 'NIS/NISN', border: [] }, { text: ':', border: [] }, { text: dataProfil.nis || '/', border: [] }]
                        ]
                    },
                    layout: 'noBorders',
                    fontSize: 11,
                    margin: [80, 0, 0, 110]
                },
                { text: 'SEKOLAH MENENGAH KEJURUAN NEGERI KUDU JOMBANG', style: 'headerSchool', margin: [0, 0, 0, 10] },
                {
                    table: {
                        widths: [160, 10, 220],
                        body: [
                            [{ text: 'PROGRAM KEAHLIAN', bold: true, border: [] }, { text: ':', bold: true, border: [] }, { text: dataProfil.progKeahlian || '', bold: true, border: [] }],
                            [{ text: 'KONSENTRASI KEAHLIAN', bold: true, border: [] }, { text: ':', bold: true, border: [] }, { text: dataProfil.konsKeahlian || '', bold: true, border: [] }]
                        ]
                    },
                    layout: 'noBorders',
                    alignment: 'center',
                    fontSize: 10,
                    margin: [0, 0, 0, 25]
                },
                { text: 'TAHUN ' + (dataProfil.tahun || '2026...'), style: 'headerSub', margin: [0, 0, 0, 0], pageBreak: 'after' }
            );

            docContent.push(...coverStack);
        }

        if (rekapMingguan) {
            const daftarMinggu = kelompokkanLaporanPerMinggu(dataLaporan);
            for (let mingguIdx = 0; mingguIdx < daftarMinggu.length; mingguIdx++) {
                const minggu = daftarMinggu[mingguIdx];
                const nomorMinggu = mingguIdx + 1;
                const blockMinggu = {
                    stack: [
                        { text: `Rekap Kegiatan Minggu ke-${nomorMinggu}`, fontSize: 14, bold: true, margin: [0, 0, 0, 3] },
                        { text: `Periode ${minggu.periode}`, fontSize: 12, bold: true, margin: [0, 0, 0, 10] }
                    ]
                };
                if (mingguIdx > 0 || opsiCover === 'tanpa') blockMinggu.pageBreak = 'before';

                blockMinggu.stack.push({
                    table: {
                        headerRows: 1,
                        widths: [38, 125, '*'],
                        // Uraian mingguan yang panjang boleh berlanjut ke halaman berikutnya.
                        dontBreakRows: false,
                        body: [
                            [
                                { text: 'No', bold: true, fontSize: 12, alignment: 'center' },
                                { text: 'Periode Minggu', bold: true, fontSize: 12 },
                                { text: 'Keterangan Kegiatan', bold: true, fontSize: 12 }
                            ],
                            [
                                { text: nomorMinggu, fontSize: 12, alignment: 'center' },
                                { text: minggu.periode, fontSize: 12 },
                                { text: gabungkanUraianMingguan(minggu.items), fontSize: 12, lineHeight: 1.25, margin: [2, 4, 2, 4] }
                            ]
                        ]
                    },
                    layout: {
                        fillColor: function (rowIndex) { return rowIndex === 0 ? '#EDEBFA' : null; },
                        paddingLeft: function() { return 8; },
                        paddingRight: function() { return 8; },
                        paddingTop: function() { return 8; },
                        paddingBottom: function() { return 8; }
                    },
                    margin: [0, 0, 0, 18]
                });
                docContent.push(blockMinggu);
            }
        } else {
            // --- Tabel laporan per bulan (mode harian) ---
            const unikBulan = [...new Set(dataLaporan.map(i => i.bulanLabel))];

            for (let bIdx = 0; bIdx < unikBulan.length; bIdx++) {
                const bulan = unikBulan[bIdx];
                const dataBulanIni = dataLaporan.filter(i => i.bulanLabel === bulan);
                if (dataBulanIni.length === 0) continue;

                const blockElement = {
                    stack: [
                        { text: '1. Laporan Kegiatan Harian', fontSize: 12, bold: true, margin: [0, 0, 0, 3] },
                        { text: 'b. Bulan ' + bulan.toUpperCase(), fontSize: 12, bold: true, margin: [0, 0, 0, 9] }
                    ]
                };

                if (bIdx > 0 || opsiCover === 'tanpa') blockElement.pageBreak = 'before';

                const headerLaporan = [
                    { text: 'No', style: 'tableHeader', alignment: 'center' },
                    { text: 'Hari', style: 'tableHeader' },
                    { text: 'Tanggal', style: 'tableHeader' },
                    { text: 'Uraian Kegiatan', style: 'tableHeader' }
                ];
                if (sertakanFoto) headerLaporan.push({ text: 'Foto', style: 'tableHeader', alignment: 'center' });
                const tableBody = [headerLaporan];

                for (let idx = 0; idx < dataBulanIni.length; idx++) {
                    const item = dataBulanIni[idx];
                    const baris = [
                        { text: idx + 1, alignment: 'center', fontSize: 11 },
                        { text: item.hari || '', fontSize: 11 },
                        { text: item.tanggal || '', fontSize: 11 },
                        { text: item.uraian || '', fontSize: 11 }
                    ];

                    if (sertakanFoto) {
                        let fotoCell = { text: '-', alignment: 'center', margin: [0, 30, 0, 30] };
                        if (item.foto && item.foto.trim() !== '') {
                            const hasilFoto = await muatGambarPdf(item.foto, 500);
                            if (hasilFoto) {
                                fotoCell = {
                                    image: hasilFoto,
                                    fit: [160, 160],
                                    alignment: 'center',
                                    margin: [2, 4, 2, 4]
                                };
                            }
                        }
                        baris.push(fotoCell);
                    }
                    tableBody.push(baris);
                }

                blockElement.stack.push({
                    table: {
                        headerRows: 1,
                        widths: sertakanFoto ? [22, 40, 55, '*', 180] : [28, 55, 70, '*'],
                        dontBreakRows: true,
                        body: tableBody
                    },
                    layout: {
                        fillColor: function (rowIndex) { return (rowIndex === 0) ? '#f0f0f0' : null; },
                        paddingLeft: function() { return 4; },
                        paddingRight: function() { return 4; },
                        paddingTop: function() { return 6; },
                        paddingBottom: function() { return 6; }
                    },
                    margin: [0, 0, 0, 15]
                });

                docContent.push(blockElement);
            }
        }

        const docDefinition = {
            pageSize: 'A4',
            pageOrientation: rekapMingguan ? 'landscape' : 'portrait',
            pageMargins: rekapMingguan ? [28, 22, 28, 22] : [18, 18, 18, 18],
            content: docContent,
            styles: {
                headerTitle: { fontSize: 14, bold: true, alignment: 'center' },
                headerSub: { fontSize: 12, bold: true, alignment: 'center' },
                headerAddress: { fontSize: 11, alignment: 'center' },
                headerSchool: { fontSize: 12, bold: true, alignment: 'center' },
                tableHeader: { bold: true, fontSize: 11, color: 'black' }
            }
        };

        const pdfDoc = pdfMake.createPdf(docDefinition);
        const akhiran = rekapMingguan
            ? '_Rekap_Mingguan_Tanpa_Foto'
            : (sertakanFoto ? '' : '_Tanpa_Foto');
        const namaFile = `Laporan_PKL_${dataProfil.nama || 'LUKYY'}${akhiran}.pdf`;

        downloadPdfWithFallback(pdfDoc, namaFile);

    } catch (err) {
        console.error("PDF Generation Error:", err);
        showToast("❌ Gagal membuat PDF: " + err.message);
    }
}
