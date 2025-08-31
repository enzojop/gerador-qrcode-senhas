import chalk from "chalk";
import createPasswordService from "./handle.js"

async function createPassword() {
    console.log(chalk.blue("\nCriando senha..."));
    const password = await createPasswordService();
    console.log(chalk.blue(`Senha gerada: ${password}`));
};

export default createPassword;