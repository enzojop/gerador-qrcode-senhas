import chalk from "chalk";

const qrcodePrompt = [
    {
        name: "link",
        description: chalk.green`Informe o link para gerar o QR Code:`,
        required: true 
    },
    {
        name: "type",
        description: chalk.green`Informe o tipo de QR Code: \n\n| 1 - Imagem |\n| 2 - Terminal |\n\n Informe o número da opção desejada:`,

        
        pattern: /^[1-2]$/,
        message: chalk.red`Opção inválida. Informe 1 para Imagem ou 2 para Terminal.`,
        required: true,
    },
   
];

export default qrcodePrompt;