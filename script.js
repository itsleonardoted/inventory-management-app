const tombolTema = document.getElementById('tombol-tema');
tombolTema.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        tombolTema.innerHTML = "🌙 Dark Mode";
    } else {
        tombolTema.innerHTML = "☀️ Light Mode";
    }
});

        let dataLokal = localStorage.getItem('DaftarHardwareSaved');
        let DaftarHardware = dataLokal ? JSON.parse(dataLokal) : [];

        const tombol = document.getElementById('tombol-saya');
        const listElement = document.getElementById('daftar-utama');


        async function ambilDataDariServer() {
            if (DaftarHardware.length === 0) {
                try {
                    let respon = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
                    let data = await respon.json();
                
            DaftarHardware = [
                { nama: "Processor AMD Ryzen 7 (From Server)", stok: 1},
                { nama: "RAM 16GB DDR5 (From Server)", stok: 1},
                { nama: "SSD NVMe 1TB (From Server)", stok: 1 }
            ];
            
            simpanKeLokal();
            renderlist(DaftarHardware);
        } catch (error) {
            console.log("Gagal mengambil data dari server", error);
            DaftarHardware = [
                { nama: "Processor Intel i9", stok: 1},
                { nama: "RAM 8GB", stok: 1},
                { nama: "STORAGE 500GB", stok: 1}
            ];
            renderlist(DaftarHardware);
        }
    } else {
        renderlist(DaftarHardware);
    }
}

function simpanKeLokal() {
    localStorage.setItem('DaftarHardwareSaved', JSON.stringify(DaftarHardware));
}

ambilDataDariServer();

function tambahHardware() {
    let input = document.getElementById('input-hardware');
    let namaHardware = input.value.trim();

    if (namaHardware === "") {
        alert("Nama Hardware tidak boleh kosong");
        return;
    }

    let indexBarangSama = DaftarHardware.find(function(item) {
        return item.nama.toLowerCase() === namaHardware.toLowerCase();
    });

  if (indexBarangSama) {
      indexBarangSama.stok += 1; 
} else {
    let objekBarangBaru = {
        nama: namaHardware,
        stok: 1
    };
    DaftarHardware.push(objekBarangBaru);
}

    simpanKeLokal();
    renderlist();
    input.value = "";
}


function renderlist(dataYangMauDitampilkan) {
    let data = dataYangMauDitampilkan || DaftarHardware;

    let daftarUtama = document.getElementById('daftar-utama');
    daftarUtama.innerHTML = "";

    data.forEach(function(item) {
        let li = document.createElement('li');

        li.className = "flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm transition hover:border-blue-500";
        li.innerHTML = `
            <div class="flex items-center gap-4">
                <span class="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Qty: ${item.stok}
                </span>
                <span class="font-semibold text-slate-100">${item.nama}</span>
            </div>
            <button onclick="hapusBarang('${item.nama}')"
                    class="bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white
                            px-3 py-1 rounded-lg text-sm font-bold transition">
                Hapus
            </button>
        `;
        daftarUtama.appendChild(li);
    });

        let hitungTotal = data.reduce(function(total, item) {
        return total + item.stok;
    }, 0);

    const elemenTotal = document.getElementById('total-stok');
    if (elemenTotal) {
        elemenTotal.innerHTML = `📊 Total Seluruh Stok Di Gudang: ${hitungTotal} Pcs`;
    }
}

function hapusBarang(namaBarang) {
        let indexAsli = DaftarHardware.findIndex(item => item.nama === namaBarang);
        DaftarHardware.splice(indexAsli, 1);
        simpanKeLokal();
        pencarianHardware();
    }

function pencarianHardware() {
    let kolomCari = document.getElementById('input-cari');
    let kataKunci = kolomCari.value.toLowerCase();

    let hasilFilter = DaftarHardware.filter(function(item) {
        return item.nama.toLowerCase().includes(kataKunci);
    });

    renderlist(hasilFilter);
}

tombol.addEventListener('click', tambahHardware);

let inputHardware = document.getElementById('input-hardware');
inputHardware.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        tambahHardware();
    }
});

let inputCari = document.getElementById('input-cari');
inputCari.addEventListener('input', pencarianHardware);