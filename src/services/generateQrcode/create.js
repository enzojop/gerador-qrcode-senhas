import prompt from "prompt";
import promptToGenerateQRCode from "../prompts/promptQrcode.js";
import handleQRCodeGeneration from "./handle.js";

// Função para criar o QR Code
async function createQRCode() {
    prompt.start();
    await prompt.get(promptToGenerateQRCode, handleQRCodeGeneration);
};

export default createQRCode;