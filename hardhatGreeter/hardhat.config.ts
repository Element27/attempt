import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const RPC_URL = process.env.RPC_URL || "";
const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
const RPC_CHAIN_ID = process.env.RPC_CHAIN_ID || "";

const config: HardhatUserConfig = {
  solidity: "0.8.30",

   networks: {
    celo: {
      url: `${RPC_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: Number(RPC_CHAIN_ID),
    },
     },
};

export default config;
