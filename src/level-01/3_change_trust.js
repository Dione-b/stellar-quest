const {
  Keypair,
  Horizon,
  TransactionBuilder,
  Networks,
  Operation,
  Asset,
  BASE_FEE,
} = require("stellar-sdk");
const axios = require("axios");

async function main() {
  try {
    const questKeypair = Keypair.fromSecret("my-secret-key");
    const issuerKeypair = Keypair.random();

    console.log("Funding accounts via Friendbot...");
    await axios.get(
      `https://friendbot.stellar.org?addr=${questKeypair.publicKey()}`
    );
    await axios.get(
      `https://friendbot.stellar.org?addr=${issuerKeypair.publicKey()}`
    );
    console.log("Accounts funded!");

    const server = new Horizon.Server("https://horizon-testnet.stellar.org");

    const questAccount = await server.loadAccount(questKeypair.publicKey());

    const customAsset = new Asset("SANTA", issuerKeypair.publicKey());

    const transaction = new TransactionBuilder(questAccount, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET,
    })
      // Operação 1: A Quest Account cria a trustline para o ativo SANTA
      .addOperation(
        Operation.changeTrust({
          asset: customAsset,
          limit: "1000", // Opcional: Define um limite máximo que você pode receber
        })
      )
      // Operação 2 (Bônus): O Emissor envia o ativo para a Quest Account
      .addOperation(
        Operation.payment({
          destination: questKeypair.publicKey(),
          asset: customAsset,
          amount: "100",
          source: issuerKeypair.publicKey(), // A fonte desta operação é o emissor!
        })
      )
      .setTimeout(30)
      .build();

    // A transação precisa de duas assinaturas:
    // 1. Da 'questKeypair' (fonte da transação e da op 'changeTrust')
    // 2. Da 'issuerKeypair' (fonte da op 'payment')
    transaction.sign(questKeypair, issuerKeypair);

    console.log("Submitting transaction...");
    const res = await server.submitTransaction(transaction);
    console.log(`✅ Transaction Successful! Hash: ${res.hash}`);
  } catch (error) {
    console.error("❌ An error occurred!");
    if (error.response && error.response.data) {
      const errorData = error.response.data.extras
        ? error.response.data.extras
        : error.response.data;
      console.log(`More details:\n${JSON.stringify(errorData, null, 2)}`);
    } else {
      console.log(error);
    }
  }
}

main();
