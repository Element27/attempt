import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

import * as dotenv from "dotenv";
dotenv.config();

const RPC_URL = process.env.RPC_URL || "";
const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

const config: HardhatUserConfig = {
  solidity: "0.8.28",

   networks: {
    lisk_sepolia: {
      url: `${RPC_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
    },
     },
};

export default config;
