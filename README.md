# AulaGit

Guia interativo de Git Bash com comandos organizados por aulas, desenvolvido como material de estudo prático para versionamento de código.

## 📚 Sobre o Projeto

Este projeto é um guia visual e interativo para aprender comandos do Git, organizado em aulas progressivas. Inclui botões de cópia para facilitar a prática no terminal.

Baseado na aula gravada em 14/12/2026, cobre desde configuração inicial até conceitos avançados como branches, merge e stash.

## 🎯 Conteúdo das Aulas

### Aula 1 - Configuração e Inicialização
- Verificar versão do Git
- Configurar nome e e-mail do autor
- Listar configurações
- Iniciar repositório (`git init`)
- Terminal Bash básico

### Aula 2 - Fluxo Local e Histórico
- Verificar status (`git status`)
- Preparar arquivos (`git add`)
- Salvar versões (`git commit`)
- Ver histórico (`git log`)

### Aula 3 - Repositórios Remotos e GitHub
- Clonar repositório (`git clone`)
- Conectar ao remoto (`git remote add`)
- Enviar commits (`git push`)
- Baixar atualizações (`git fetch`, `git pull`)

### Aula 4 - Branches e Merge
- Listar branches (`git branch`)
- Criar e trocar de branch (`git switch`, `git checkout`)
- Mesclar branches (`git merge`)
- Excluir branches

### Extras
- **Desfazer Alterações**: `git restore`, `git reset`, `git revert`
- **Avançado**: Stash, Rebase, Cherry-pick, Tags
- **Fluxo das Áreas**: Diagrama visual de Working Directory → Staging → Local Repo → Remote

## 🛠️ Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização visual
- **JavaScript (Vanilla)** - Funcionalidade de copiar comandos
- **Node.js** - Gerenciamento de dependências

## 📦 Como Usar

1. Clone o repositório:
```bash
git clone https://github.com/T4vinh0h/AulaGit.git
```

2. Navegue até o diretório:
```bash
cd AulaGit
```

3. Abra o arquivo `content/index.html` no navegador

4. Navegue pelas aulas clicando nos links no topo
5. Clique em "Copiar" nos comandos para colar no terminal

## 📄 Estrutura do Projeto

```
AulaGit/
├── content/
│   ├── index.html           # Página principal com comandos
│   ├── style.css            # Estilos visuais
│   └── script/
│       └── versionamento.js # Função de copiar comandos
├── node_modules/            # Dependências
├── package.json             # Configuração do projeto
├── .gitattributes
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Comandos Principais

| Comando | Descrição |
|---------|-----------|
| `git init` | Inicia repositório |
| `git add .` | Prepara todos os arquivos |
| `git commit -m "msg"` | Salva versão |
| `git status` | Ver estado dos arquivos |
| `git log` | Ver histórico |
| `git push` | Envia para GitHub |
| `git pull` | Baixa do GitHub |
| `git branch` | Lista branches |
| `git merge` | Mescla branches |

## 🎨 Funcionalidades

- **Botões de cópia**: Clique para copiar qualquer comando para a área de transferência
- **Navegação por âncoras**: Links diretos para cada aula
- **Layout responsivo**: Adaptado para diferentes tamanhos de tela
- **Diagrama visual**: Fluxo entre as áreas do Git (Working, Staging, Local, Remote)

## 📝 Dependências

```bash
npm install
```

## 📹 Material de Referência

Este projeto serve como material de apoio prático para a aula de Git gravada em 14/12/2026. Os comandos e explicações seguem o conteúdo apresentado na gravação.

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por [TavDev](https://github.com/T4vinh0h)
