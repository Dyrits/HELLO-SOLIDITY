import { network } from "hardhat";
const { ethers } = await network.create();

async function getContract(contractName: string) {
    const factory = await ethers.getContractFactory(contractName);
    const contract = await factory.deploy();
    await contract.waitForDeployment();
    return contract;
}

async function deploy(contractName: string) {
    return await getContract(contractName);
}

async function sayHello(contract: any) {
    console.log(await contract.hello());
}

async function count(contract: any) {
    await (await contract.count()).wait();
    console.log("Counter:", await contract.getCounter());
}

// deploy("HelloSolidity").then(sayHello);
deploy("Counter").then(count);

