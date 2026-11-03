# Hello, Solidity!

A first smart contract project (+ a Counter contract), built while following the Frontend Masters course "A Tour of Web 3: Ethereum & Smart Contracts with Solidity".

## About The Project

This project contains Solidity contracts, deployment scripts and tests, set up with Hardhat and TypeScript, plus a small front-end served from `dist/`.

## Built With

- Solidity
- Hardhat (hardhat-ethers, hardhat-waffle)
- TypeScript
- Ethers.js

## Getting Started

### Prerequisites

- Node.js and yarn (a yarn.lock is included)

### Installation

```bash
yarn install
```

### Usage

```bash
yarn launch   # start a local Hardhat node
yarn deploy   # deploy the contracts to the local node
yarn test     # run the test suite
yarn serve    # serve the front-end on port 6969
```

## License

No license file is present in this repository.

## Contact

Dylan J. Gerrits - [GitHub](https://github.com/Dyrits)

## Dependency maintenance

Use Node.js 26.13.0 LTS (see `.nvmrc`) and Yarn 1.22.22. This project now uses Hardhat 3, ethers 6, TypeScript 6 and matching ethers/Mocha plugins. Waffle and its old Ganache dependency tree have been removed. Contracts and Solidity 0.8.10 are unchanged.

Run `yarn install --frozen-lockfile`, `yarn test`, `yarn typecheck`, and `yarn build`. The webpack build exits instead of watching indefinitely. The local Hardhat tests use disposable simulated accounts; they do not send money or deploy to a live chain. Browser use still requires an injected wallet and a configured `CONTRACT_ADDRESS`.

Hardhat 3's built-in `--gas-stats` replaces the old gas-reporter plugin, and `yarn test` displays the new gas table. Remaining dependency advisories include Hardhat/plugin zod 3 and Mocha glob/minimatch. Do not force zod 4 into the zod 3 plugin API. No production deployment or wallet was tested.
