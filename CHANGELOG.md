# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2025-08-31

### Adicionado
- Funcionalidade de geração de QR Codes
- Funcionalidade de geração de senhas seguras
- Interface de terminal interativa com menu
- Sistema de prompts com validação
- Configuração via variáveis de ambiente
- Arquitetura modular com separação de responsabilidades
- Tratamento de erros robusto
- Estilização do terminal com cores e formatação

### Características Técnicas
- Uso de ES Modules nativos (ES6+)
- Programação assíncrona com async/await
- Validação de entrada com regex
- Estrutura de pastas organizada por funcionalidade
- Gerenciamento de dependências com npm

### Dependências
- `chalk` ^5.6.0 - Para estilização do terminal
- `prompt` ^1.3.0 - Para captura de input do usuário
- `qrcode-terminal` ^0.12.0 - Para geração de QR Codes

### Estrutura do Projeto
```
src/
├── index.js                    # Ponto de entrada
├── services/                   # Camada de serviços
│   ├── generateQrcode/        # Serviços de QR Code
│   ├── password/              # Serviços de senha
│   └── prompts/               # Configurações de prompts
```

## [Próximas Versões]

### Planejado
- [ ] Interface web com React
- [ ] Testes automatizados

---

## 📚 Como Usar Este Changelog

### Para Desenvolvedores
1. **Antes de cada commit**, pense se a mudança merece ser documentada
2. **Ao criar uma nova versão**, adicione uma nova seção no topo
3. **Use as categorias padrão**: Adicionado, Corrigido, Alterado, Removido

### Para Usuários
1. **Leia a versão atual** para entender o que está disponível
2. **Verifique versões anteriores** para entender mudanças
3. **Use como referência** para atualizações e troubleshooting

## 📅 Histórico de Mudanças

### v1.0.0 (2025-08-31)
Esta é a versão inicial do projeto, desenvolvida como parte dos estudos de desenvolvimento backend com Node.js. O projeto demonstra a aplicação prática de conceitos fundamentais como modularização, variáveis de ambiente, arquitetura de pastas e gerenciamento de dependências.

---