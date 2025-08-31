
// cria a senha
async function createPasswordService() {
    let characters = [];
    let password = "";

    const passwordLength = process.env.LENGTH_PASSWORD;

    // adiciona caracteres maiúsculos se permitido
    if(process.env.UPPERCASE_PASSWORD === "true") {
        characters.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }
  
    if(process.env.LOWERCASE_PASSWORD === "true") {
        characters.push(..."abcdefghijklmnopqrstuvwxyz");
    }
    
    if(process.env.NUMERIC_PASSWORD === "true") {
        characters.push(..."0123456789");
    }
    
    if(process.env.SPECIAL_CHARACTERS_PASSWORD === "true") {
        characters.push(..."!@#$%^&*()_+[]{}|;:,.<>?");
    }

    // gera a senha
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length); // gera um índice aleatório
        password += characters[randomIndex];
    }

    return password;
};

export default createPasswordService;