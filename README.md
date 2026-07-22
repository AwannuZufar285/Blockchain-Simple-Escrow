## Simple Escrow Service

Sistem Penitipan Uang Digital menggunakan Smart Contract Solidity dan Foundry.

### Konsep

- Pembeli menyimpan ETH ke smart contract sebagai escrow
- Dana ditahan oleh contract
- Setelah barang diterima, pembeli melakukan konfirmasi
- Smart contract otomatis mengirim seluruh ETH kepada penjual

### Tech Stack

- Foundry (forge, cast, anvil)
- Solidity 0.8.x
- ethers.js v5
- HTML / CSS / Vanilla JavaScript

### Cara Menjalankan

#### 1. Jalankan Anvil (Local Ethereum Node)

```bash
anvil
```

Anvil akan berjalan di `http://127.0.0.1:8545`.

#### 2. Build Project

```bash
forge build
```

#### 3. Deploy Contract ke Anvil

```bash
forge script script/DeployEscrow.s.sol \
  --rpc-url http://127.0.0.1:8545 \
  --broadcast
```

Catatan: Script akan menggunakan akun default Anvil (private key ke-2 untuk seller).

Setelah deploy, catat **Contract Address** yang tercetak di terminal.

#### 4. Jalankan Web Application

Buka folder `web/` dan jalankan server lokal:

```bash
cd web
python3 -m http.server 8000
```

Buka browser: `http://localhost:8000`

#### 5. Menggunakan Aplikasi

1. Masukkan **RPC URL**: `http://127.0.0.1:8545`
2. Masukkan **Alamat Contract** yang didapat dari step deploy
3. Klik **Connect Wallet**
4. Masukkan jumlah ETH (minimal 0.01), lalu klik **Deposit Dana**
5. Setelah barang diterima, klik **Konfirmasi Terima Barang**
6. Klik **Cek Saldo Escrow** untuk melihat saldo

### Acceptance Criteria

- [x] Minimal 1 smart contract Solidity (`Escrow.sol`)
- [x] Minimal 2 fungsi write (`depositDana`, `konfirmasiTerimaBarang`)
- [x] Minimal 1 fungsi read (`cekSaldoEscrow`)
- [x] Minimal 1 event (`DanaDisetor`, `BarangDiterima`)
- [x] Berhasil deploy ke Anvil
- [x] Ada Contract Address
- [x] Ada Transaction Hash
- [x] Ada antarmuka aplikasi (web/)
- [x] Aplikasi dapat melakukan 2 transaksi write + 1 query read
- [x] Transaction hash ditampilkan
- [x] Gas digunakan ditampilkan
- [x] State berubah setelah transaksi
