📝 Projeto Connect

O Projeto Connect é uma aplicação web desenvolvida para demonstrar domínio técnico em Front-end moderno, arquitetura escalável e boas práticas de engenharia de software.

O projeto evidencia a capacidade de construir interfaces performáticas, organizadas e preparadas para crescimento, aplicando princípios de componentização, padronização de código e foco em experiência do usuário.

🎯 Objetivo Estratégico

Demonstrar competências essenciais para ambientes profissionais de tecnologia, incluindo:

Estruturação de projetos escaláveis em React

Organização de código com foco em manutenibilidade

Aplicação de boas práticas de linting e formatação automatizada

Integração eficiente entre design e implementação

Preparação da aplicação para integração com APIs e serviços externos

🚀 Stack Tecnológica

React – Construção de interfaces dinâmicas e reutilizáveis

Vite – Build rápido e otimizado

SCSS – Estilização modular e escalável

Lucide React – Sistema consistente de ícones

React Router – Navegação entre páginas

Vercel Functions + PostgreSQL – API e banco de dados

ESLint – Padronização e qualidade de código

Vercel – Deploy contínuo (CI/CD) e hospedagem

💡 Diferenciais Técnicos

✔ Arquitetura baseada em componentes reutilizáveis
✔ Separação clara de responsabilidades
✔ Estrutura pronta para escalabilidade
✔ Código limpo e padronizado
✔ Experiência responsiva (mobile-first)
✔ Back-end próprio com contas, inscrições e cadastro de empresas

▶️ Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run lint     # verificação do código
npm run build    # versão de produção em dist/
npm run preview  # testa a versão de produção
npm test         # testes do back-end
```

🗄️ Back-end

A API fica em `server/` e é publicada pela função `api/index.js`. No computador, `npm run dev` já sobe a API junto com o site e guarda os dados em `.data/`, sem precisar instalar banco.

Para publicar na Vercel:

1. No projeto da Vercel, abra **Storage**, crie um banco **Neon** (PostgreSQL) e conecte ao projeto. Isso cria a variável `DATABASE_URL`.
2. Faça um novo deploy. As tabelas são criadas durante o build.

O painel em `/painel` mostra as inscrições e as empresas só para administradores. Primeiro crie a conta no site e depois libere o acesso:

- **No computador:** com o `npm run dev` parado, rode `npm run admin -- seu@email.com`.
- **Na Vercel:** no editor SQL do Neon, rode `update users set is_admin = true where email = 'seu@email.com';`

👨‍💻 Desenvolvedor

Lucas Couto Duarte
MBA em Data Science & Analytics
Graduando em Ciência da Computação