import chalk from "chalk";

// Prompt para seleção de opção - exibir no terminal
const mainPrompt = [
    {
        name: "gerar",
        description: chalk.green`Menu de opções: \n\n| 1 - Gerar QR Code |\n| 2 - PASSWORD |\n| 3 - Sair |\n\ninforme o número da opção desejada:`,
        pattern: /^[1-3]$/, // regex para validar a opção
        message: chalk.red.italic`Opção inválida. Escolha 1, 2 ou 3.`,
        required: true
    }
]

export default mainPrompt;  