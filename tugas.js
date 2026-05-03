class Minuman {
  constructor() {
    if (this.constructor === Minuman) throw new Error("Gak bisa pesan 'Minuman' umum!");
  }
  cetakStruk() {
    throw new Error("Method cetakStruk() wajib ada!");
  }
}

class Kopi extends Minuman {
  constructor() {
    super();
    this.jenis = "Kopi Hitam"; 
    this.gula = false;
    this.ukuran = "Medium";
  }

  // METHOD
  cetakStruk() {
    console.log(`Pesanan: ${this.jenis} | Gula: ${this.gula ? "Ya" : "Tidak"} | Ukuran: ${this.ukuran}`);
  }
}


class KopiBuilder {
  constructor() {
    this.kopi = new Kopi();
  }

  pilihJenis(nama) {
    this.kopi.jenis = nama;
    return this;
  }

  tambahGula() {
    this.kopi.gula = true;
    return this;
  }

  setUkuran(size) {
    this.kopi.ukuran = size;
    return this;
  }

  pesan() {
    return this.kopi;
  }
}

// --- EKSEKUSI ---


const kopiSusu = new KopiBuilder()
  .pilihJenis("Kopi Susu")
  .tambahGula()
  .setUkuran("Large")
  .pesan();


const kopiPahit = new KopiBuilder()
  .pesan();

kopiSusu.cetakStruk();
kopiPahit.cetakStruk();