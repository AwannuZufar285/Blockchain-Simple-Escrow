// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../src/Escrow.sol";

contract EscrowTest is Test {

    Escrow escrow;

    address buyer = address(this);
    address seller = address(0x123);

    function setUp() public {
        vm.deal(buyer, 10 ether);

        escrow = new Escrow(seller);
    }

    function testDeposit() public {

        escrow.depositDana{value: 1 ether}();

        assertEq(escrow.cekSaldoEscrow(), 1 ether);

        assertTrue(escrow.isDeposited());

    }

    function testReleaseDana() public {

        escrow.depositDana{value: 1 ether}();

        uint beforeBalance = seller.balance;

        escrow.konfirmasiTerimaBarang();

        uint afterBalance = seller.balance;

        assertEq(afterBalance, beforeBalance + 1 ether);

        assertEq(escrow.cekSaldoEscrow(), 0);

        assertTrue(escrow.isReleased());

    }

    function testCannotDepositTwice() public {

        escrow.depositDana{value: 1 ether}();

        vm.expectRevert();

        escrow.depositDana{value: 1 ether}();

    }

    function testOnlyBuyer() public {

        vm.prank(address(99));

        vm.expectRevert();

        escrow.depositDana{value: 1 ether}();

    }

}
