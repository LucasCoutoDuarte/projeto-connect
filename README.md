<div align="center">

<img src="public/logo.png" alt="Logo do Projeto Connect" width="110" />

# Projeto Connect

**Aplicação web full stack que aproxima empresas, voluntários e projetos sociais.**

[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Sass](https://img.shields.io/badge/Sass-SCSS_Modules-CC6699?logo=sass&logoColor=white)](https://sass-lang.com)
[![Node.js](https://img.shields.io/badge/Node.js-22+-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)](https://neon.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://projeto-connect-rho.vercel.app)

### [Acessar o site no ar](https://projeto-connect-rho.vercel.app)

[Funcionalidades](#funcionalidades) · [Tecnologias](#tecnologias-e-linguagens) · [Arquitetura](#arquitetura) · [Segurança](#segurança) · [Como rodar](#como-rodar)

</div>

![Página inicial do Projeto Connect](docs/home.jpg)

## Sobre o projeto

No Projeto Connect, uma pessoa cria a conta e se inscreve em ações de voluntariado, mentorias e eventos. Uma empresa se cadastra para apoiar os projetos. A equipe acompanha tudo em um painel restrito.

O projeto tem fins educativos e cobre o caminho completo de um produto web: interface, API, banco de dados, testes e publicação.

### Destaques para quem está avaliando

- **Full stack de ponta a ponta:** interface em React, API em Node.js e banco PostgreSQL no mesmo repositório.
- **API sem framework:** rotas, validação, sessões e limite de tentativas escritos sobre `Request` e `Response`, os padrões da web.
- **Segurança tratada no código:** senhas com scrypt, cookie `HttpOnly`, só o hash do token no banco e consultas SQL parametrizadas.
- **14 testes automatizados** da API, executados em um PostgreSQL real em memória, sem simular o banco.
- **Um comando para rodar tudo:** `npm run dev` sobe o site, a API e o banco local, sem Docker.
- **Regra de negócio brasileira:** validação dos dígitos do CNPJ, inclusive no formato alfanumérico.

## Funcionalidades

| Quem usa | O que pode fazer |
| --- | --- |
| **Visitante** | Conhecer as páginas de doação, voluntariado, mentoria e eventos, e criar uma conta |
| **Voluntário** | Inscrever-se em 9 atividades, cancelar inscrições, editar o perfil, trocar a senha e excluir a conta |
| **Empresa** | Enviar o cadastro com CNPJ e contato, sem precisar de conta |
| **Administrador** | Consultar as inscrições e as empresas cadastradas em `/painel` |

Quem clica em "Quero participar" sem estar na conta vai para o login. Depois de entrar, a inscrição é concluída automaticamente e a pessoa volta para a página em que estava.

| Voluntariado | Cadastro de empresa |
| --- | --- |
| ![Página de voluntariado com três atividades](docs/voluntariado.jpg) | ![Formulário de cadastro de empresa](docs/cadastro.jpg) |

## Tecnologias e linguagens

### Linguagens

| Linguagem | Parte do código | Onde é usada |
| --- | --- | --- |
| **JavaScript** (com JSX) | cerca de 81% | Interface, API, scripts e testes |
| **SCSS** | cerca de 16% | Estilos de cada componente e página |
| **SQL** | cerca de 2% | Estrutura do banco; as consultas ficam na API |
| **HTML** | cerca de 1% | Documento base da aplicação |

### Ferramentas por camada

| Camada | Tecnologia | Papel no projeto |
| --- | --- | --- |
| **Interface** | React 19 | Componentes, contexto e hooks |
| | React Router 7 | Navegação, rotas protegidas e página 404 |
| | Sass e CSS Modules | Estilos isolados por componente, com variáveis e mixins |
| | Lucide React | Ícones |
| | Source Sans 3 (Fontsource) | Fonte servida pelo próprio site |
| **API** | Node.js 22+ | Execução do back-end e criptografia nativa (`node:crypto`) |
| | Vercel Functions | Publicação da API como função serverless |
| | node-postgres (`pg`) | Conexão com o banco em produção |
| **Dados** | PostgreSQL (Neon) | Banco de produção |
| | PGlite | PostgreSQL embutido, usado no desenvolvimento e nos testes |
| **Qualidade** | Node Test Runner | Testes da API |
| | ESLint 9 | Verificação do código e das regras de hooks |
| **Build e deploy** | Vite 7 | Servidor de desenvolvimento e build de produção |
| | Vercel | Hospedagem e deploy a cada push na `main` |

## Arquitetura

```mermaid
flowchart LR
    U([Navegador]) --> R[Interface<br/>React + Vite]
    R -->|"fetch /api (JSON)"| A[API<br/>Vercel Function]
    A --> C[server/app.js<br/>rotas e regras]
    C --> V[validation.js<br/>validação]
    C --> S[security.js<br/>senhas e tokens]
    C -->|SQL| D[(PostgreSQL<br/>Neon)]
```

A mesma aplicação (`server/app.js`) roda nos três ambientes. Ela recebe a conexão com o banco como parâmetro, e só essa conexão muda:

| Ambiente | Quem recebe a requisição | Banco |
| --- | --- | --- |
| Produção | `api/index.js` | PostgreSQL no Neon |
| Desenvolvimento | Middleware do Vite (`server/dev.js`) | PGlite em `.data/` |
| Testes | Chamada direta | PGlite em memória |

### 1. Interface (`src/`)

- **Páginas e componentes** são separados, e cada um tem seu arquivo de estilo.
- **`AuthProvider`** guarda a sessão e as inscrições e as entrega ao restante da aplicação.
- **Hooks próprios** concentram o comportamento reutilizado: `useForm`, `useDropdown`, `useAfterLogin` e `useAccountLinks`.
- **`RequireAuth`** protege o perfil, as configurações e o painel.
- **`services/api.js`** é o único ponto de contato com a API e padroniza os erros, inclusive os de cada campo.
- **Layout responsivo**, escrito primeiro para telas pequenas.
- **Acessibilidade:** campos com rótulo e erro associados, foco visível, menu que fecha com Esc e respeito à preferência por menos animações.

### 2. API (`server/` e `api/`)

| Método e rota | Função | Acesso |
| --- | --- | --- |
| `GET /api/sessao` | Consultar a sessão atual | Público |
| `POST /api/sessao` | Entrar | Público |
| `DELETE /api/sessao` | Sair | Público |
| `POST /api/conta` | Criar conta | Público |
| `PATCH /api/conta` | Atualizar o perfil | Conta |
| `DELETE /api/conta` | Excluir a conta, com confirmação da senha | Conta |
| `PUT /api/conta/senha` | Trocar a senha e encerrar as outras sessões | Conta |
| `PUT /api/participacoes/:id` | Inscrever-se em uma atividade | Conta |
| `DELETE /api/participacoes/:id` | Cancelar a inscrição | Conta |
| `POST /api/empresas` | Cadastrar empresa | Público |
| `GET /api/painel` | Listar inscrições e empresas | Administrador |

### 3. Banco de dados (`server/schema.sql`)

```mermaid
erDiagram
    users ||--o{ sessions : "abre"
    users ||--o{ participations : "faz"
    users {
        bigint id PK
        text name
        text email UK
        text password_hash
        text city
        text bio
        text_array interests
        boolean is_admin
        timestamptz created_at
    }
    sessions {
        text token_hash PK
        bigint user_id FK
        timestamptz expires_at
    }
    participations {
        bigint user_id PK, FK
        text activity_id PK
        timestamptz created_at
    }
    companies {
        bigint id PK
        text name
        text cnpj UK
        text contact_name
        text email
        text phone
        text city
        text message
        timestamptz created_at
    }
    rate_limits {
        text key PK
        integer count
        timestamptz reset_at
    }
```

Excluir uma conta remove também as sessões e as inscrições dela (`on delete cascade`). A chave composta de `participations` impede inscrições repetidas.

## Segurança

| Risco | Como o projeto trata |
| --- | --- |
| Vazamento de senhas | Hash com scrypt e um salt aleatório por senha |
| Roubo de sessão | Cookie `HttpOnly`, `SameSite=Lax` e `Secure` em produção; o banco guarda só o hash do token |
| Força bruta | Limite de tentativas de login, de confirmação de senha e de cadastros |
| Descoberta de e-mails pelo login | Mesma mensagem e mesmo cálculo de hash quando o e-mail não existe |
| Injeção de SQL | Consultas parametrizadas |
| Envio por formulários de outros sites | A API só aceita corpo em JSON |
| Virar administrador pela API | O perfil só grava campos previstos, e um teste cobre essa tentativa |

## Testes

```bash
npm test
```

Os 14 testes cobrem contas, sessões, inscrições, empresas, validação de CNPJ, permissões do painel e limite de tentativas. A interface ainda não tem testes automatizados.

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 22 ou mais recente.

```bash
git clone https://github.com/LucasCoutoDuarte/projeto-connect.git
cd projeto-connect
npm install
npm run dev
```

Abra o endereço mostrado no terminal. Os dados locais ficam em `.data/`, separados do banco de produção.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o site, a API e o banco local |
| `npm test` | Executa os testes da API |
| `npm run lint` | Verifica o código |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção no computador |
| `npm run db:setup` | Cria as tabelas no banco de `DATABASE_URL` |
| `npm run admin -- seu@email.com` | Libera o painel para uma conta do banco local |

<details>
<summary><strong>Publicar na Vercel</strong></summary>

1. No projeto da Vercel, abra **Storage**, crie um banco **Neon** (PostgreSQL) e conecte ao projeto. Isso cria a variável `DATABASE_URL`.
2. Faça um novo deploy. As tabelas são criadas durante o build.

</details>

<details>
<summary><strong>Liberar um administrador</strong></summary>

Primeiro crie a conta no site. Depois libere o acesso:

- **No computador:** com o `npm run dev` parado, rode `npm run admin -- seu@email.com`.
- **Na Vercel:** no editor SQL do Neon, rode `update users set is_admin = true where email = 'seu@email.com';`

</details>

## Estrutura de pastas

```text
projeto-connect/
├── api/              Entrada da API na Vercel
├── server/           Rotas, validação, segurança, banco e testes
├── src/
│   ├── components/   Componentes reutilizáveis
│   ├── constants/    Atividades e links de navegação
│   ├── contexts/     Sessão da pessoa conectada
│   ├── hooks/        Comportamentos reutilizáveis
│   ├── images/       Imagens das páginas
│   ├── pages/        Uma pasta por página
│   ├── services/     Comunicação com a API
│   └── styles/       Variáveis e mixins de SCSS
├── docs/             Imagens deste README
├── public/           Ícone do site
├── vercel.json       Build e regras de endereço da Vercel
└── vite.config.js    Vite e API local
```

## Autor

**Lucas Couto Duarte**

MBA em Data Science & Analytics · Graduando em Ciência da Computação

[![GitHub](https://img.shields.io/badge/GitHub-LucasCoutoDuarte-181717?logo=github&logoColor=white)](https://github.com/LucasCoutoDuarte)
