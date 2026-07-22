const ABI = [
    "function buyer() view returns (address)",
    "function seller() view returns (address)",
    "function escrowBalance() view returns (uint256)",
    "function isDeposited() view returns (bool)",
    "function isReleased() view returns (bool)",
    "function depositDana() payable",
    "function konfirmasiTerimaBarang()",
    "function cekSaldoEscrow() view returns (uint256)",
    "event DanaDisetor(address indexed buyer, uint256 amount)",
    "event BarangDiterima(address indexed buyer, address indexed seller, uint256 amount)"
];

let provider = null;
let signer = null;
let contract = null;

const rpcUrl = document.getElementById("rpcUrl");
const contractAddressInput = document.getElementById("contractAddress");
const btnConnect = document.getElementById("btnConnect");
const btnDeposit = document.getElementById("btnDeposit");
const btnConfirm = document.getElementById("btnConfirm");
const btnCekSaldo = document.getElementById("btnCekSaldo");
const walletInfo = document.getElementById("walletInfo");

const resultStatus = document.getElementById("resultStatus");
const resultTxHash = document.getElementById("resultTxHash");
const resultContract = document.getElementById("resultContract");
const resultGas = document.getElementById("resultGas");
const resultSaldo = document.getElementById("resultSaldo");

function updateResult(status, txHash, gas, saldo) {
    resultStatus.textContent = status;
    if (txHash !== undefined) resultTxHash.textContent = txHash;
    if (gas !== undefined) resultGas.textContent = gas;
    if (saldo !== undefined) resultSaldo.textContent = saldo;
}

function setStatus(text) {
    resultStatus.textContent = text;
}

btnConnect.addEventListener("click", async () => {
    try {
        provider = new ethers.providers.JsonRpcProvider(rpcUrl.value);
        await provider.getNetwork();

        signer = provider.getSigner(0);
        const addr = await signer.getAddress();
        walletInfo.textContent = "Wallet: " + addr;
        walletInfo.classList.remove("hidden");

        const contractAddr = contractAddressInput.value.trim();
        if (contractAddr && ethers.utils.isAddress(contractAddr)) {
            contract = new ethers.Contract(contractAddr, ABI, signer);
            resultContract.textContent = contractAddr;
            btnDeposit.disabled = false;
            btnConfirm.disabled = false;
            btnCekSaldo.disabled = false;
        }

        updateResult("Wallet terhubung ke Anvil", "-", "-");
    } catch (err) {
        updateResult("Gagal koneksi: " + err.message);
    }
});

btnDeposit.addEventListener("click", async () => {
    if (!contract) {
        const contractAddr = contractAddressInput.value.trim();
        if (!contractAddr || !ethers.utils.isAddress(contractAddr)) {
            updateResult("Masukkan alamat contract yang valid");
            return;
        }
        contract = new ethers.Contract(contractAddr, ABI, signer);
        resultContract.textContent = contractAddr;
    }

    try {
        const amount = document.getElementById("depositAmount").value;
        if (!amount || parseFloat(amount) <= 0) {
            updateResult("Masukkan jumlah ETH yang valid");
            return;
        }

        setStatus("Mengirim deposit...");
        const tx = await contract.depositDana({
            value: ethers.utils.parseEther(amount)
        });
        resultTxHash.textContent = tx.hash;

        setStatus("Menunggu konfirmasi...");
        const receipt = await tx.wait();

        const gasUsed = receipt.gasUsed.toString();
        const saldo = await contract.cekSaldoEscrow();
        const saldoEth = ethers.utils.formatEther(saldo);

        updateResult("Deposit berhasil!", tx.hash, gasUsed, saldoEth + " ETH");
    } catch (err) {
    console.error(err);
    updateResult(
        "Gagal: " +
        (err.reason || err.message || JSON.stringify(err))
    );
}
});

btnConfirm.addEventListener("click", async () => {
    if (!contract) {
        const contractAddr = contractAddressInput.value.trim();
        if (!contractAddr || !ethers.utils.isAddress(contractAddr)) {
            updateResult("Masukkan alamat contract yang valid");
            return;
        }
        contract = new ethers.Contract(contractAddr, ABI, signer);
        resultContract.textContent = contractAddr;
    }

    try {
        setStatus("Mengirim konfirmasi...");
        const tx = await contract.konfirmasiTerimaBarang();
        resultTxHash.textContent = tx.hash;

        setStatus("Menunggu konfirmasi...");
        const receipt = await tx.wait();

        const gasUsed = receipt.gasUsed.toString();
        const saldo = await contract.cekSaldoEscrow();
        const saldoEth = ethers.utils.formatEther(saldo);

        updateResult("Konfirmasi berhasil! Dana dilepaskan.", tx.hash, gasUsed, saldoEth + " ETH");
    } catch (err) {
        updateResult("Gagal: " + err.reason);
    }
});

btnCekSaldo.addEventListener("click", async () => {
    if (!contract) {
        const contractAddr = contractAddressInput.value.trim();
        if (!contractAddr || !ethers.utils.isAddress(contractAddr)) {
            updateResult("Masukkan alamat contract yang valid");
            return;
        }
        contract = new ethers.Contract(contractAddr, ABI, signer);
        resultContract.textContent = contractAddr;
    }

    try {
        setStatus("Mengecek saldo...");
        const saldo = await contract.cekSaldoEscrow();
        const saldoEth = ethers.utils.formatEther(saldo);

        const dep = await contract.isDeposited();
        const rel = await contract.isReleased();

        let statusText = "Saldo escrow: " + saldoEth + " ETH";
        statusText += " | Deposited: " + dep + " | Released: " + rel;

        updateResult(statusText, "-", "-", saldoEth + " ETH");
    } catch (err) {
        updateResult("Gagal: " + err.reason);
    }
});
