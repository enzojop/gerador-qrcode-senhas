#  Gerador de QR Code e Senhas

Um projeto Node.js desenvolvido para demonstrar conceitos fundamentais de desenvolvimento backend, incluindo geração de QR Codes e criação de senhas seguras.

##  Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Conceitos Aplicados](#conceitos-aplicados)
- [Instalação e Configuração](#instalação-e-configuração)
- [Como Usar](#como-usar)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [Contribuição](#contribuição)
- [Licença](#licença)

##  Sobre o Projeto

Este projeto foi desenvolvido como parte dos estudos de desenvolvimento backend com Node.js, demonstrando a aplicação prática de diversos conceitos fundamentais como modularização, variáveis de ambiente, arquitetura de pastas e gerenciamento de dependências.

##  Funcionalidades

- **Gerador de QR Code**: Cria QR Codes a partir de URLs fornecidas pelo usuário
- **Gerador de Senhas**: Gera senhas seguras com configurações personalizáveis
- **Interface de Terminal**: Menu interativo com validação de entrada
- **Configuração via Variáveis de Ambiente**: Personalização das funcionalidades

##  Tecnologias Utilizadas

### Dependências Principais

- **Node.js**: Runtime JavaScript para desenvolvimento backend
- **ES Modules**: Sistema de módulos nativo do ES6+ (`"type": "module"`)

### Pacotes NPM

- **`chalk` (^5.6.0)**: Biblioteca para estilização de texto no terminal
  - Adiciona cores e formatação ao output do console
  - Disponível em: [npmjs.com/package/chalk](https://www.npmjs.com/package/chalk)

- **`prompt` (^1.3.0)**: Biblioteca para captura de input do usuário via terminal
  - Permite criar prompts interativos com validação
  - Disponível em: [npmjs.com/package/prompt](https://www.npmjs.com/package/prompt)

- **`qrcode-terminal` (^0.12.0)**: Biblioteca para geração de QR Codes no terminal
  - Renderiza QR Codes diretamente no console
  - Disponível em: [npmjs.com/package/qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal)

##  Arquitetura do Projeto

### Estrutura de Pastas

```
src/
├── index.js                    # Ponto de entrada da aplicação
├── services/                   # Camada de serviços
│   ├── generateQrcode/        # Serviços relacionados a QR Code
│   │   ├── create.js          # Interface de criação
│   │   └── handle.js          # Lógica de geração
│   ├── password/              # Serviços relacionados a senhas
│   │   ├── create.js          # Interface de criação
│   │   └── handle.js          # Lógica de geração
│   └── prompts/               # Configurações de prompts
│       ├── prompt.js          # Prompt principal
│       └── promptQrcode.js    # Prompt específico para QR Code
```

### Padrões Arquiteturais

- **Separação de Responsabilidades**: Cada serviço tem sua própria pasta com arquivos específicos
- **Camada de Apresentação**: Prompts separados da lógica de negócio
- **Camada de Serviços**: Lógica de negócio isolada em módulos específicos
- **Ponto de Entrada Único**: `index.js` como orquestrador principal

##  Conceitos Aplicados

### 1. **Variáveis de Ambiente (.env)**

O projeto utiliza variáveis de ambiente para configuração flexível:

```bash
# Exemplo de arquivo .env
LENGTH_PASSWORD=12
UPPERCASE_PASSWORD=true
LOWERCASE_PASSWORD=true
NUMERIC_PASSWORD=true
SPECIAL_CHARACTERS_PASSWORD=true
```

**Benefícios:**
- Configuração flexível sem alterar código
- Segurança (não expor configurações sensíveis)
- Facilita deploy em diferentes ambientes
- Configurado no `package.json` com `--env-file=.env`

### 2. **Modularização**

O código está organizado em módulos reutilizáveis:

```javascript
// Exemplo de importação
import createQRCode from "./services/generateQrcode/create.js";
import createPassword from "./services/password/create.js";
```

**Vantagens:**
- Código mais organizado e legível
- Facilita manutenção e testes
- Reutilização de código
- Separação clara de responsabilidades

### 3. **Arquitetura de Pastas**

Estrutura organizada por funcionalidade:

- **`services/`**: Lógica de negócio organizada por domínio
- **`prompts/`**: Configurações de interface do usuário
- **Separação clara** entre criação e manipulação de dados

### 4. **Exportação e Importação (ES Modules)**

Uso de módulos ES6+ nativos:

```javascript
// Exportação padrão
export default mainPrompt;

// Importação
import mainPrompt from "./services/prompts/prompt.js";
```

**Características:**
- Sintaxe moderna e limpa
- Suporte nativo do Node.js (sem necessidade de Babel)
- Melhor tree-shaking e otimização

### 5. **Validação de Entrada**

Implementação de validação robusta:

```javascript
{
    name: "gerar",
    pattern: /^[1-3]$/, // Regex para validação
    message: "Opção inválida. Escolha 1, 2 ou 3.",
    required: true
}
```

### 6. **Tratamento de Erros**

Gerenciamento adequado de erros:

```javascript
try {
    // Lógica principal
} catch (err) {
    console.log(chalk.yellow("\nOperação cancelada pelo usuário."));
}
```

### 7. **Programação Assíncrona**

Uso de `async/await` para operações assíncronas:

```javascript
async function main() {
    const result = await prompt.get(mainPrompt);
    // Processamento assíncrono
}
```

##  Instalação e Configuração

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos de Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd gerador-qrcode
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env na raiz do projeto
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. **Execute o projeto**
```bash
npm start
```

##  Como Usar

### Menu Principal

O projeto apresenta um menu interativo com três opções:

1. **Gerar QR Code**: Cria QR Codes a partir de URLs
2. **Gerar Senha**: Cria senhas seguras com configurações personalizáveis
3. **Sair**: Encerra a aplicação

### Geração de QR Code

1. Selecione a opção 1 no menu principal
2. Informe a URL desejada
3. Escolha o tipo de QR Code (Imagem ou Terminal)
4. O QR Code será gerado e exibido

### Geração de Senhas

1. Selecione a opção 2 no menu principal
2. A senha será gerada automaticamente baseada nas configurações do `.env`
3. A senha será exibida no terminal

##  Estrutura de Arquivos

### Arquivos de Configuração

- **`package.json`**: Configurações do projeto e dependências
- **`.env`**: Variáveis de ambiente (não versionado)
- **`.gitignore`**: Arquivos e pastas ignorados pelo Git

### Código Fonte

- **`src/index.js`**: Arquivo principal e ponto de entrada
- **`src/services/`**: Lógica de negócio organizada por funcionalidade
- **`src/prompts/`**: Configurações de interface do usuário

##  Configurações

### Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|---------|
| `LENGTH_PASSWORD` | Comprimento da senha gerada | 12 |
| `UPPERCASE_PASSWORD` | Incluir letras maiúsculas | true |
| `LOWERCASE_PASSWORD` | Incluir letras minúsculas | true |
| `NUMERIC_PASSWORD` | Incluir números | true |
| `SPECIAL_CHARACTERS_PASSWORD` | Incluir caracteres especiais | true |

### Scripts NPM

```json
{
  "start": "node --env-file=.env src/index.js"
}
```

##  Características Técnicas

### Estilização do Terminal

- Uso do pacote `chalk` para cores e formatação
- Interface visualmente atrativa e profissional
- Feedback visual para diferentes tipos de mensagens

### Validação de Dados

- Regex para validação de entrada
- Mensagens de erro personalizadas
- Validação obrigatória de campos

### Geração de Senhas

- Algoritmo de geração aleatória
- Configuração flexível via variáveis de ambiente
- Suporte a diferentes tipos de caracteres

##  Licença

Este projeto está sob a licença [MIT](LICENSE). Veja o arquivo `LICENSE` para mais detalhes.

##  Autor

**Enzo Oliveira**

##  Agradecimentos

- Comunidade Node.js
- Desenvolvedores dos pacotes utilizados
- Tutoriais e documentações que inspiraram este projeto

---

