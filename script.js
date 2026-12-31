// ==========================
// NAVIGASI WEBSITE
// ==========================

function buka(nama) {
    let halaman = document.querySelectorAll(".halaman");

    halaman.forEach(function (item) {
        item.classList.remove("aktif");
    });

    document.getElementById(nama).classList.add("aktif");

    document.getElementById("navMenu").classList.remove("terbuka");

    window.scrollTo(0, 0);
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("terbuka");
}


// ==========================
// DAFTAR MATERI PDF
// ==========================

const materi = [
    {
        nama: "Binary Tree",
        file: "Binary Tree.pdf"
    },
    {
        nama: "Binary Search",
        file: "Binary_Search.pdf"
    },
    {
        nama: "Delimiter Matching Infix Prefix Postfix",
        file: "Delimiter Matching Infix Prefix Postfix.pdf"
    },
    {
        nama: "Graph dan Graph Traversal",
        file: "Graph dan Graph Traversal.pdf"
    },
    {
        nama: "Linked List",
        file: "Liked List.pdf"
    },
    {
        nama: "Quick Sort dan Merge Sort",
        file: "Quick Sort dan Merged Sort.pdf"
    },
    {
        nama: "Sorting",
        file: "Sorting.pdf"
    },
    {
        nama: "Stack, Queue, Deque",
        file: "Stack, Queue, Deque.pdf"
    }
];

function tampilkanMateri() {
    let daftar = document.getElementById("daftarMateri");

    materi.forEach(function (item) {
        let tombol = document.createElement("button");

        tombol.textContent = item.nama;

        tombol.onclick = function () {
            document.getElementById("judulMateri").innerHTML =
                "<h2>" + item.nama + "</h2>" +
                "<p>Materi dan implementasi " + item.nama + ".</p>";

            document.getElementById("tampilanPDF").innerHTML =
                '<iframe src="pdf/' + encodeURIComponent(item.file) +
                '" width="100%" height="650px"></iframe>';
        };

        daftar.appendChild(tombol);
    });
}

tampilkanMateri();


// ==========================
// PILIH SIMULASI
// ==========================

function pilihSimulasi(jenis) {
    let area = document.getElementById("areaSimulasi");

    if (jenis === "sorting") {
        simulasiSorting();
    }

    else if (jenis === "searching") {
        simulasiSearching();
    }

    else if (jenis === "hashing") {
        simulasiHashing();
    }

    else if (jenis === "bst") {
        simulasiBST();
    }
}


// ==========================
// SIMULASI SORTING
// ==========================

function simulasiSorting() {
    document.getElementById("areaSimulasi").innerHTML = `
        <h2>Simulasi Sorting</h2>
        <p>Masukkan angka yang ingin diurutkan.</p>

        <input type="text" id="dataSorting"
        value="8, 3, 5, 1, 9">

        <select id="jenisSorting">
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="quick">Quick Sort</option>
            <option value="merge">Merge Sort</option>
        </select>

        <button onclick="mulaiSorting()">Mulai</button>

        <div class="hasil-simulasi" id="hasilSorting">
            Hasil simulasi akan muncul di sini.
        </div>
    `;
}

let langkahSorting = [];
let posisiSorting = 0;

function mulaiSorting() {
    let input = document.getElementById("dataSorting").value;

    let data = input.split(",").map(Number);

    if (data.length === 0 || data.some(isNaN)) {
        alert("Masukkan angka yang benar!");
        return;
    }

    if (data.length > 20) {
        alert("Maksimal 20 angka.");
        return;
    }

    langkahSorting = [];

    let jenis = document.getElementById("jenisSorting").value;

    if (jenis === "bubble") {
        bubbleSort(data);
    }

    else if (jenis === "selection") {
        selectionSort(data);
    }

    else if (jenis === "quick") {
        quickSort(data);
    }

    else {
        mergeSort(data);
    }

    posisiSorting = 0;

    tampilSorting();
}

function bubbleSort(data) {
    for (let i = 0; i < data.length - 1; i++) {
        for (let j = 0; j < data.length - i - 1; j++) {

            let a = data[j];
            let b = data[j + 1];

            if (data[j] > data[j + 1]) {
                [data[j], data[j + 1]] =
                [data[j + 1], data[j]];
            }

            langkahSorting.push({
                data: [...data],
                pesan: "Membandingkan " + a + " dan " + b
            });
        }
    }
}

function selectionSort(data) {
    for (let i = 0; i < data.length - 1; i++) {
        let min = i;

        for (let j = i + 1; j < data.length; j++) {
            if (data[j] < data[min]) {
                min = j;
            }
        }

        [data[i], data[min]] = [data[min], data[i]];

        langkahSorting.push({
            data: [...data],
            pesan: "Menempatkan angka terkecil pada posisi " + i
        });
    }
}

function quickSort(data) {
    function urut(kiri, kanan) {
        if (kiri >= kanan) return;

        let pivot = data[kanan];
        let i = kiri;

        for (let j = kiri; j < kanan; j++) {
            if (data[j] < pivot) {
                [data[i], data[j]] = [data[j], data[i]];
                i++;
            }
        }

        [data[i], data[kanan]] = [data[kanan], data[i]];

        langkahSorting.push({
            data: [...data],
            pesan: "Menempatkan pivot " + pivot
        });

        urut(kiri, i - 1);
        urut(i + 1, kanan);
    }

    urut(0, data.length - 1);
}

function mergeSort(data) {
    function urut(arr) {
        if (arr.length <= 1) return arr;

        let tengah = Math.floor(arr.length / 2);

        let kiri = urut(arr.slice(0, tengah));
        let kanan = urut(arr.slice(tengah));

        let hasil = [];
        let i = 0;
        let j = 0;

        while (i < kiri.length && j < kanan.length) {
            if (kiri[i] < kanan[j]) {
                hasil.push(kiri[i]);
                i++;
            } else {
                hasil.push(kanan[j]);
                j++;
            }
        }

        let gabung = hasil.concat(kiri.slice(i), kanan.slice(j));

        langkahSorting.push({
            data: [...gabung],
            pesan: "Menggabungkan bagian data"
        });

        return gabung;
    }

    urut(data);
}

function tampilSorting() {
    let hasil = document.getElementById("hasilSorting");

    let langkah = langkahSorting[posisiSorting];

    hasil.innerHTML = `
        <h3>Langkah ${posisiSorting + 1} dari ${langkahSorting.length}</h3>
        <p>${langkah.pesan}</p>

        ${langkah.data.map(function (angka) {
            return '<span class="kotak-angka">' + angka + '</span>';
        }).join("")}

        <br>

        <button onclick="mundurSorting()">Sebelumnya</button>
        <button onclick="majuSorting()">Selanjutnya</button>
        <button onclick="mulaiSorting()">Ulangi</button>
    `;

    if (posisiSorting === langkahSorting.length - 1) {
        hasil.innerHTML += "<p><b>Proses pengurutan selesai.</b></p>";
    }
}

function majuSorting() {
    if (posisiSorting < langkahSorting.length - 1) {
        posisiSorting++;
        tampilSorting();
    }
}

function mundurSorting() {
    if (posisiSorting > 0) {
        posisiSorting--;
        tampilSorting();
    }
}


// ==========================
// SIMULASI SEARCHING
// ==========================

function simulasiSearching() {
    document.getElementById("areaSimulasi").innerHTML = `
        <h2>Simulasi Searching</h2>

        <p>Masukkan angka dan angka yang ingin dicari.</p>

        <input type="text" id="dataCari"
        value="8, 3, 5, 1, 9">

        <input type="number" id="angkaCari"
        placeholder="Angka dicari">

        <select id="jenisCari">
            <option value="linear">Sequential Search</option>
            <option value="binary">Binary Search</option>
        </select>

        <button onclick="mulaiSearching()">Mulai</button>

        <div class="hasil-simulasi" id="hasilSearching">
            Hasil pencarian akan muncul di sini.
        </div>
    `;
}

let langkahCari = [];
let posisiCari = 0;

function mulaiSearching() {
    let data = document.getElementById("dataCari").value.split(",").map(Number);
    let target = Number(document.getElementById("angkaCari").value);
    let jenis = document.getElementById("jenisCari").value;

    if (data.length === 0 || data.some(isNaN) ||
        document.getElementById("angkaCari").value === "") {
        alert("Masukkan data dan angka yang ingin dicari!");
        return;
    }

    if (data.length > 20) {
        alert("Maksimal 20 angka.");
        return;
    }

    langkahCari = [];

    if (jenis === "linear") {
        for (let i = 0; i < data.length; i++) {
            langkahCari.push({
                data: [...data],
                index: i,
                pesan: "Memeriksa angka " + data[i]
            });

            if (data[i] === target) break;
        }
    }

    else {
        data.sort((a, b) => a - b);

        let kiri = 0;
        let kanan = data.length - 1;

        while (kiri <= kanan) {
            let tengah = Math.floor((kiri + kanan) / 2);

            langkahCari.push({
                data: [...data],
                index: tengah,
                pesan: "Memeriksa angka " + data[tengah]
            });

            if (data[tengah] === target) break;

            if (data[tengah] < target) {
                kiri = tengah + 1;
            } else {
                kanan = tengah - 1;
            }
        }
    }

    posisiCari = 0;
    tampilSearching(target);
}

function tampilSearching(target) {
    let langkah = langkahCari[posisiCari];

    let ditemukan = langkah.data[langkah.index] === target;

    let hasil = document.getElementById("hasilSearching");

    hasil.innerHTML = `
        <h3>Langkah ${posisiCari + 1}</h3>
        <p>${langkah.pesan}</p>

        ${langkah.data.map(function (angka, index) {
            let kelas = index === langkah.index ? "aktif" : "";

            return '<span class="kotak-angka ' + kelas + '">' +
                angka + '</span>';
        }).join("")}

        <br>

        <button onclick="mundurCari()">Sebelumnya</button>
        <button onclick="majuCari()">Selanjutnya</button>
    `;

    if (ditemukan) {
        hasil.innerHTML += "<p><b>Angka ditemukan pada indeks " +
            langkah.index + ".</b></p>";
    }

    else if (posisiCari === langkahCari.length - 1) {
        hasil.innerHTML += "<p><b>Angka tidak ditemukan.</b></p>";
    }
}

function majuCari() {
    if (posisiCari < langkahCari.length - 1) {
        posisiCari++;
        tampilSearching(Number(document.getElementById("angkaCari").value));
    }
}

function mundurCari() {
    if (posisiCari > 0) {
        posisiCari--;
        tampilSearching(Number(document.getElementById("angkaCari").value));
    }
}


// ==========================
// SIMULASI HASHING
// ==========================

function simulasiHashing() {
    document.getElementById("areaSimulasi").innerHTML = `
        <h2>Simulasi Hashing</h2>

        <p>Masukkan angka untuk disimpan dalam Hash Table.</p>

        <p>Rumus: h(k) = k mod 10</p>

        <input type="number" id="angkaHash"
        placeholder="Masukkan angka">

        <select id="jenisHash">
            <option value="linear">Linear Probing</option>
            <option value="chain">Chaining</option>
        </select>

        <button onclick="tambahHash()">Masukkan Data</button>
        <button onclick="resetHash()">Reset</button>

        <div class="hasil-simulasi" id="hasilHash">
            Hash Table masih kosong.
        </div>
    `;

    resetHash();
}

let tabelHash = Array(10).fill(null);
let dataChain = Array.from({ length: 10 }, () => []);

function tambahHash() {
    let input = document.getElementById("angkaHash").value;
    let angka = Number(input);
    let jenis = document.getElementById("jenisHash").value;

    if (input === "") {
        alert("Masukkan angka terlebih dahulu!");
        return;
    }

    let index = ((angka % 10) + 10) % 10;

    if (jenis === "linear") {
        let awal = index;

        while (tabelHash[index] !== null) {
            index = (index + 1) % 10;

            if (index === awal) {
                alert("Hash Table sudah penuh!");
                return;
            }
        }

        tabelHash[index] = angka;

        document.getElementById("hasilHash").innerHTML =
            "Nilai hash: " + angka + " mod 10 = " + awal +
            "<br>Data disimpan pada indeks " + index;
    }

    else {
        dataChain[index].push(angka);

        document.getElementById("hasilHash").innerHTML =
            "Nilai hash: " + angka + " mod 10 = " + index +
            "<br>Data dimasukkan ke rantai indeks " + index;
    }

    gambarHash(jenis);
}

function gambarHash(jenis) {
    let hasil = document.getElementById("hasilHash");

    let tabel = "<h3>Isi Hash Table</h3>";

    for (let i = 0; i < 10; i++) {
        let isi;

        if (jenis === "linear") {
            isi = tabelHash[i] === null ? "Kosong" : tabelHash[i];
        } else {
            isi = dataChain[i].length === 0
                ? "Kosong"
                : dataChain[i].join(" → ");
        }

        tabel += `
            <p>
                Indeks ${i} : ${isi}
            </p>
        `;
    }

    hasil.innerHTML += tabel;
}

function resetHash() {
    tabelHash = Array(10).fill(null);
    dataChain = Array.from({ length: 10 }, () => []);

    document.getElementById("hasilHash").innerHTML =
        "Hash Table masih kosong.";
}


// ==========================
// SIMULASI BINARY SEARCH TREE
// ==========================

function simulasiBST() {
    document.getElementById("areaSimulasi").innerHTML = `
        <h2>Simulasi Binary Search Tree</h2>

        <p>Masukkan angka untuk membuat pohon pencarian.</p>

        <input type="number" id="angkaBST"
        placeholder="Masukkan angka">

        <button onclick="tambahBST()">Insert</button>
        <button onclick="cariBST()">Search</button>
        <button onclick="hapusBST()">Delete</button>
        <button onclick="resetBST()">Reset</button>

        <br><br>

        <button onclick="urutBST('inorder')">Inorder</button>
        <button onclick="urutBST('preorder')">Preorder</button>
        <button onclick="urutBST('postorder')">Postorder</button>

        <div class="hasil-simulasi" id="hasilBST">
            Pohon masih kosong.
        </div>
    `;

    resetBST();
}

let akarBST = null;

function buatNode(nilai) {
    return {
        nilai: nilai,
        kiri: null,
        kanan: null
    };
}

function insertNode(node, nilai) {
    if (node === null) {
        return buatNode(nilai);
    }

    if (nilai < node.nilai) {
        node.kiri = insertNode(node.kiri, nilai);
    }

    else if (nilai > node.nilai) {
        node.kanan = insertNode(node.kanan, nilai);
    }

    return node;
}

function tambahBST() {
    let input = document.getElementById("angkaBST").value;

    if (input === "") {
        alert("Masukkan angka terlebih dahulu!");
        return;
    }

    let angka = Number(input);

    akarBST = insertNode(akarBST, angka);

    gambarBST();
}

function cariBST() {
    let input = document.getElementById("angkaBST").value;

    if (input === "") {
        alert("Masukkan angka yang ingin dicari!");
        return;
    }

    let angka = Number(input);
    let node = akarBST;

    while (node !== null) {
        if (node.nilai === angka) {
            alert("Angka " + angka + " ditemukan!");
            return;
        }

        if (angka < node.nilai) {
            node = node.kiri;
        } else {
            node = node.kanan;
        }
    }

    alert("Angka tidak ditemukan!");
}

function nilaiTerkecil(node) {
    while (node.kiri !== null) {
        node = node.kiri;
    }

    return node;
}

function hapusNode(node, angka) {
    if (node === null) return null;

    if (angka < node.nilai) {
        node.kiri = hapusNode(node.kiri, angka);
    }

    else if (angka > node.nilai) {
        node.kanan = hapusNode(node.kanan, angka);
    }

    else {
        if (node.kiri === null) return node.kanan;
        if (node.kanan === null) return node.kiri;

        let pengganti = nilaiTerkecil(node.kanan);

        node.nilai = pengganti.nilai;

        node.kanan = hapusNode(node.kanan, pengganti.nilai);
    }

    return node;
}

function hapusBST() {
    let input = document.getElementById("angkaBST").value;

    if (input === "") {
        alert("Masukkan angka yang ingin dihapus!");
        return;
    }

    let angka = Number(input);

    akarBST = hapusNode(akarBST, angka);

    gambarBST();
}

function resetBST() {
    akarBST = null;

    document.getElementById("hasilBST").innerHTML =
        "Pohon masih kosong.";
}

function gambarBST() {
    let hasil = document.getElementById("hasilBST");

    if (akarBST === null) {
        hasil.innerHTML = "Pohon masih kosong.";
        return;
    }

    function buatTampilan(node) {
        if (node === null) return "";

        let kiri = buatTampilan(node.kiri);
        let kanan = buatTampilan(node.kanan);

        return `
            <ul style="margin-left:25px; list-style:none;">
                <li>
                    <b>${node.nilai}</b>
                    ${kiri}
                    ${kanan}
                </li>
            </ul>
        `;
    }

    hasil.innerHTML = "<h3>Struktur Pohon</h3>" +
        buatTampilan(akarBST);
}

function urutBST(jenis) {
    let hasil = [];

    function inorder(node) {
        if (node !== null) {
            inorder(node.kiri);
            hasil.push(node.nilai);
            inorder(node.kanan);
        }
    }

    function preorder(node) {
        if (node !== null) {
            hasil.push(node.nilai);
            preorder(node.kiri);
            preorder(node.kanan);
        }
    }

    function postorder(node) {
        if (node !== null) {
            postorder(node.kiri);
            postorder(node.kanan);
            hasil.push(node.nilai);
        }
    }

    if (jenis === "inorder") inorder(akarBST);
    if (jenis === "preorder") preorder(akarBST);
    if (jenis === "postorder") postorder(akarBST);

    document.getElementById("hasilBST").innerHTML +=
        "<p><b>" + jenis.toUpperCase() + ":</b> " +
        hasil.join(" → ") + "</p>";
}