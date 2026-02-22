# Documentação da Solução - Disparai / FlowChat

## 1. Visão Geral

O **Disparai / FlowChat** é uma plataforma abrangente de CRM e automação de marketing focada em WhatsApp, projetada para gerenciar contatos, campanhas de mensagens em massa, equipes e métricas de desempenho. A aplicação permite que empresas otimizem suas operações de vendas e suporte através de uma interface intuitiva e funcionalidades robustas de gestão.

### Objetivo
Facilitar a comunicação em escala, garantindo controle e visibilidade sobre as operações de mensagens via WhatsApp, com segmentação de contatos e análise de resultados.

## 2. Tecnologias Utilizadas

A solução é construída com uma arquitetura moderna, garantindo performance e escalabilidade.

### Frontend
- **Framework**: [React](https://react.dev/) com TypeScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gráficos**: [Recharts](https://recharts.org/)
- **Geração de PDF**: `jspdf` e `html2canvas`
- **Fluxos**: `@xyflow/react`

### Backend & Infraestrutura
- **Serviços Backend**: [Supabase](https://supabase.com/) (Backend-as-a-Service)
- **Banco de Dados**: PostgreSQL
- **Autenticação**: Supabase Auth
- **Armazenamento**: Supabase Storage (para avatares e arquivos)

## 3. Estrutura do Banco de Dados

O banco de dados utiliza PostgreSQL com Row Level Security (RLS) para garantir a segurança e isolamento dos dados entre usuários e organizações.

### Principais Tabelas
- **`profiles`**: Armazena informações dos usuários (nome, email, avatar) e seus papéis no sistema (`role`).
- **`instances`**: Gerencia as conexões de WhatsApp (status, bateria, mensagens enviadas).
- **`contacts`**: Base de contatos com suporte a tags, histórico de campanhas e notas.
- **`campaigns`**: Configuração e execução de disparos em massa, com agendamento e métricas.
- **`tags`**: Marcadores para segmentação de contatos.
- **`licenses`**: Controle de assinaturas e limites de uso (mensagens, assentos).
- **`transactions`**: Histórico financeiro e pagamentos.

### Segurança (RLS)
Políticas de segurança (Row Level Security) garantem que usuários acessem apenas os dados pertinentes ao seu nível de permissão (ex: Agentes veem apenas seus contatos/campanhas, Gestores veem dados da equipe).

## 4. Perfis de Usuário (Roles)

O sistema implementa um controle de acesso baseado em funções (RBAC):

1.  **Owner (Dono)**: Acesso irrestrito ao "Master Console" para gestão global da plataforma.
2.  **Super Admin**: Gestão completa de todas as instâncias, financeiro e configurações globais da organização.
3.  **Manager (Gestor)**: Focado na operação da equipe, com acesso a relatórios, gestão de time e atribuição de bases.
4.  **Agent (Agente)**: Perfil operacional focado na execução de campanhas e gestão da sua carteira de contatos.

## 5. Funcionalidades Principais

### Painel de Controle (Dashboard)
Visão geral das métricas vitais, como mensagens enviadas, status das instâncias e desempenho das campanhas.

### Gestão de Contatos e Tags
- Importação e cadastro de contatos.
- Segmentação através de tags personalizáveis.
- Histórico de interações e bloqueio de edição/exclusão conforme permissões.

### Campanhas de Mensagens
- Criação de campanhas de disparo em massa.
- Agendamento de envios.
- Definição de intervalos de envio (min/max delay) para evitar bloqueios.
- Relatórios de entrega e engajamento.

### Gestão de Instâncias
- Conexão via QR Code com o WhatsApp.
- Monitoramento de status (conectado, desconectado, bateria).
- Controle de limites de mensagens.

### Equipe e Atribuição
- Convite e gestão de membros da equipe.
- Atribuição de bases de contatos para agentes específicos.

### Relatórios e Financeiro
- Relatórios detalhados de desempenho.
- Gestão de assinatura e visualização de transações (para admins).

## 6. Guia de Instalação e Execução

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18+ recomendada)
- Gerenciador de pacotes `npm` ou `pnpm`

### Instalação

1.  Clone o repositório:
    ```bash
    git clone <url-do-repositorio>
    cd disparai-app
    ```

2.  Instale as dependências:
    ```bash
    npm install
    # ou
    pnpm install
    ```

3.  Configure as variáveis de ambiente:
    Crie um arquivo `.env.local` na raiz do projeto com as credenciais do Supabase:
    ```env
    VITE_SUPABASE_URL=sua_url_supabase
    VITE_SUPABASE_ANON_KEY=sua_chave_anonima
    ```

### Executando Localmente

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
# ou
pnpm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

### Build para Produção

Para gerar a versão otimizada para produção:

```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `dist`.

## 7. Deploy

A aplicação pode ser implantada em qualquer serviço de hospedagem estática ou containerizada.

### Docker
O projeto inclui um `Dockerfile` e `docker-compose.prod.yml` para facilitar o deploy em containers.

```bash
docker build -t disparai-app .
docker run -p 80:80 disparai-app
```

### Vercel / Netlify
Basta conectar o repositório e configurar o comando de build (`npm run build`) e o diretório de saída (`dist`). Lembre-se de configurar as variáveis de ambiente no painel de controle da hospedagem.
