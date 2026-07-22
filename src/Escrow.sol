// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Escrow {
    address public buyer;
    address public seller;
    uint256 public escrowBalance;
    bool public isDeposited;
    bool public isReleased;

    event DanaDisetor(address indexed buyer, uint256 amount);
    event BarangDiterima(address indexed buyer, address indexed seller, uint256 amount);

    modifier onlyBuyer() {
        require(msg.sender == buyer, "Hanya buyer yang dapat melakukan aksi ini");
        _;
    }

    constructor(address _seller) {
        require(_seller != address(0), "Alamat seller tidak boleh kosong");
        buyer = msg.sender;
        seller = _seller;
    }

    function depositDana() external payable onlyBuyer {
        require(!isDeposited, "Dana sudah pernah dideposit");
        require(msg.value >= 0.01 ether, "Minimal deposit 0.01 ETH");

        isDeposited = true;
        escrowBalance = msg.value;

        emit DanaDisetor(buyer, msg.value);
    }

    function konfirmasiTerimaBarang() external onlyBuyer {
        require(isDeposited, "Belum ada deposit");
        require(!isReleased, "Dana sudah pernah direlease");

        isReleased = true;
        uint256 balance = escrowBalance;
        escrowBalance = 0;

        payable(seller).transfer(balance);

        emit BarangDiterima(buyer, seller, balance);
    }

    function cekSaldoEscrow() external view returns (uint256) {
        return escrowBalance;
    }
}
