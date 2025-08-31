import chalk from "chalk";
import qrcode from "qrcode-terminal";


// função para lidar com a geração do QR Code
async function handleQRCodeGeneration(err, result) {

    try {
        console.log(chalk.blue(`Gerando QR Code para o link: ${result.link} do tipo: ${result.type}`));

        // geração do QR Code
        qrcode.generate(result.link, { small: true }, (qrcode) => {
            console.log(chalk.blue("QR Code gerado com sucesso:\n"));
            console.log(qrcode);
        });
    } catch (error) {
        console.error(chalk.red("Erro ao gerar QR Code:", error));
    }
};

export default handleQRCodeGeneration;