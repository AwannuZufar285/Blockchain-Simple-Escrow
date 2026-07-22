// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script} from "forge-std/Script.sol";
import {console} from "forge-std/console.sol";
import {Escrow} from "../src/Escrow.sol";

contract DeployEscrow is Script {
    function run() public {
        address seller = vm.addr(2);

        vm.startBroadcast();
        Escrow escrow = new Escrow(seller);
        vm.stopBroadcast();

        console.log("Contract Address:");
        console.log(address(escrow));
    }
}
