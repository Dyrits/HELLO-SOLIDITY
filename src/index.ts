import { ethers } from "ethers";
import Counter from "../artifacts/contracts/Counter.sol/Counter.json" with { type: "json" };

function getEthereumProxy() {
    // @ts-ignore
    const proxy = window.ethereum;
    if (!proxy) { throw new Error("No ethereum provider found!"); }
    return proxy;
}

function requestEthereumProxy(method: string) {
    return async function () {
        const proxy = getEthereumProxy();
        const accounts = await proxy.request({method}) as string[];
        return accounts && accounts.length;
    }
}

const hasAccounts = requestEthereumProxy("eth_accounts");
const requestAccounts = requestEthereumProxy("eth_requestAccounts");

async function run() {
    if (!await hasAccounts() && !await requestAccounts()) { throw new Error("No accounts found!");}
    const address = process.env.CONTRACT_ADDRESS;
    if (!address) { throw new Error("CONTRACT_ADDRESS is not configured"); }
    const contract = new ethers.Contract(
        address,
        Counter.abi,
        await new ethers.BrowserProvider(getEthereumProxy()).getSigner()
    );
    console.info(contract);
    const counter = document.createElement("div");
    async function setCounter(count?: bigint | number) {
        counter.innerText = String(count ?? await contract.getCounter());
    }
    await setCounter();
    document.body.appendChild(counter);
    const button = document.createElement("button");
    button.innerText = "Count";
    button.onclick = async () => {
        const transaction = await contract.count();
    }
    document.body.appendChild(button);
    contract.on(contract.filters.CounterInc(),  async () => {
        await setCounter();
    });
}

run();