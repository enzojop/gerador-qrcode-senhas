import prompt from "prompt";
import mainPrompt from "./services/prompts/prompt.js";
import chalk from "chalk";
import createQRCode from "./services/generateQrcode/create.js";
import createPassword from "./services/password/create.js";


async function main() {
    prompt.start();

    try {
        const result = await prompt.get(mainPrompt);

        // switch para lidar com as opções
        switch (result.gerar) {
            case "1":
                await createQRCode(); // chama a função para gerar o QR Code
                break;
            case "2":
                await createPassword(); // chama a função para criar a senha
                break;
            case "3":
                console.log(chalk.green("Saindo..."));
                break;
            default:
                console.log(chalk.red("Opção inválida."));
        }
    } catch (err) {
        // captura erros, como o usuario pressionar Ctrl+C
        console.log(chalk.yellow("\nOperação cancelada pelo usuário."));
    }
}

main();