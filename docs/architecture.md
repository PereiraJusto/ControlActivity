# Arquitetura do Sistema

Este documento define a arquitetura técnica oficial do projeto Control Activity. Todas as implementações futuras devem aderir estritamente a este contrato arquitetural para garantir consistência, escalabilidade e manutenibilidade. Desvios desta arquitetura requerem revisão e aprovação arquitetural explícita.

## Arquitetura do Frontend

O frontend é construído sobre uma stack moderna baseada em React otimizada para performance, experiência do desenvolvedor e escalabilidade. A arquitetura segue as melhores práticas do Next.js 15 com App Router para roteamento e capacidades de servidor otimizados.

### Stack Tecnológico

- **Next.js 15**: Framework React com arquitetura App Router
- **TypeScript**: Desenvolvimento type-safe com modo estrito
- **TailwindCSS**: Framework CSS utility-first para desenvolvimento rápido de UI
- **Shadcn UI**: Biblioteca de componentes acessível e customizável construída sobre Radix UI
- **Zustand**: Gerenciamento de state leve para state global de UI
- **TanStack Query**: Gerenciamento de state de servidor e cache de API
- **React Hook Form**: Gerenciamento de state de formulário com otimização de performance
- **Zod**: Validação de schema e inferência de tipos
- **Framer Motion**: Biblioteca de animação para transições suaves

### Estrutura de Diretórios

O frontend segue uma estrutura modular que separa responsabilidades e permite escalabilidade:

```
frontend/
  src/
    app/              # Páginas e layouts do Next.js App Router
    components/       # Componentes UI reutilizáveis
    hooks/            # Hooks React customizados
    lib/              # Funções utilitárias e configurações
    services/         # Camada de comunicação de API
    store/            # Stores de state global Zustand
    schemas/          # Schemas de validação Zod
    types/            # Definições de tipos TypeScript
```

**Responsabilidades de Diretórios:**

- **app/**: Contém todas as páginas de rotas, layouts e componentes de servidor usando Next.js App Router
- **components/**: Componentes UI reutilizáveis organizados por feature ou domínio
- **hooks/**: Hooks React customizados para encapsular lógica reutilizável
- **lib/**: Utilitários compartilhados, configurações e funções helper
- **services/**: Funções de cliente API e lógica de comunicação com backend
- **store/**: Stores Zustand para gerenciamento de state global de UI
- **schemas/**: Schemas Zod para validação de formulários e validação de dados
- **types/**: Tipos e interfaces TypeScript compartilhados

## Estratégia de Gerenciamento de State

O projeto emprega uma abordagem de gerenciamento de state multi-camada onde cada camada tem uma responsabilidade específica e não sobreposta. Esta separação previne complexidade de gerenciamento de state e garante fluxo de dados previsível.

### Zustand - State Global de UI

**Responsabilidade:**

Gerencia state global de UI que não é relacionado a servidor e precisa ser acessado através de múltiplos componentes. Exemplos incluem preferências de tema, state de sidebar, states de modal e preferências de interface do usuário.

**Escopo:**

Client-side apenas, state efêmero que não requer persistência para servidor.

### TanStack Query - Cache de API + State de Servidor

**Responsabilidade:**

Gerencia state de servidor, cache de API, sincronização de dados e refetching em background. Gerencia estados de loading, tratamento de erros e invalidação automática de cache.

**Escopo:**

Todos os dados buscados de APIs de backend, incluindo dados de usuário, hábitos, atividades e analytics.

### React Hook Form - Gerenciamento de State de Formulário

**Responsabilidade:**

Gerencia state de formulário, validação e lógica de submissão. Fornece re-renders otimizados e integra-se perfeitamente com Zod para validação.

**Escopo:**

Todos os inputs de formulário, entrada de dados de usuário e workflows de submissão.

### Zod - Camada de Validação

**Responsabilidade:**

Fornece validação de schema para formulários, respostas de API e transformação de dados. Garante type safety e integridade de dados através da aplicação.

**Escopo:**

Toda lógica de validação, tanto client-side quanto definições de tipos para contratos de API.

**Regra Crítica:**

Estas responsabilidades nunca devem ser misturadas. Por exemplo, state de servidor não deve ser gerenciado em Zustand, e validação de formulário não deve ser tratada em TanStack Query.

## Arquitetura do Backend (Futuro)

O backend seguirá um padrão de arquitetura em camadas com FastAPI, garantindo separação de responsabilidades e testabilidade. Esta arquitetura suporta escalabilidade e manutenibilidade conforme a aplicação cresce.

### Stack Tecnológico

- **FastAPI**: Framework web moderno e rápido para construir APIs com Python
- **SQLAlchemy**: ORM para interações com banco de dados
- **Alembic**: Ferramenta de migração de banco de dados
- **PostgreSQL**: Banco de dados primário
- **Supabase**: Provedor BaaS para hospedagem PostgreSQL e autenticação
- **Railway**: Plataforma de deployment em cloud

### Estrutura de Diretórios

```
backend/
  app/
    api/              # Endpoints de API e handlers de rota
    models/           # Models de banco de dados SQLAlchemy
    services/         # Camada de lógica de negócios
    repositories/     # Camada de acesso a dados
    schemas/          # Schemas Pydantic para validação
    core/             # Configurações principais e utilitários
```

**Responsabilidades de Diretórios:**

- **api/**: Handlers de rota FastAPI e definições de endpoint
- **models/**: Models ORM SQLAlchemy representando tabelas de banco de dados
- **services/**: Lógica de negócios e orquestração entre repositories
- **repositories/**: Camada de acesso a dados para operações de banco de dados
- **schemas/**: Schemas Pydantic para validação de request/response
- **core/**: Configuração, segurança e utilitários compartilhados

## Estratégia de Comunicação de API

A aplicação segue um padrão estrito de comunicação em camadas onde o frontend se comunica exclusivamente através da camada de API. Isso garante segurança, escalabilidade e manutenibilidade.

**Fluxo de Comunicação:**

```
Frontend
    ↓
API Layer (Services)
    ↓
FastAPI (Backend)
    ↓
Database (PostgreSQL)
```

**Regra Crítica:**

O frontend nunca deve acessar o banco de dados diretamente. Todo acesso a dados deve passar através do backend FastAPI. Não há exceções a esta regra. Isso garante segurança, integridade de dados e capacidade de implementar lógica de negócios no lado do servidor.

## Estratégia PWA

A aplicação é projetada como uma Progressive Web App para fornecer uma experiência nativa em todas as plataformas mantendo acessibilidade web.

**Requisitos PWA:**

- **Installable PWA**: Usuários podem instalar a aplicação em seus dispositivos
- **Offline capable**: Funcionalidade principal funciona sem conexão de internet
- **Mobile optimized**: UI e UX projetadas primariamente para dispositivos mobile
- **Browser first**: Experiência primária é através de navegadores web
- **Home screen support**: Pode ser adicionada a telas iniciais de dispositivos

**Regra Crítica:**

Nenhum aplicativo desktop será desenvolvido. Sem wrapper Electron. A aplicação permanece como uma PWA baseada em web para manter compatibilidade cross-platform e reduzir overhead de manutenção.

## Estratégia de Fluxo de Dados

Dados fluem através de um pipeline bem definido onde cada camada tem uma responsabilidade específica. Isso garante comportamento previsível e debugging fácil.

**Fluxo Oficial de Dados:**

```
UI (Components)
    ↓
Form Validation (Zod)
    ↓
React Hook Form (Form State)
    ↓
Service Layer (API Calls)
    ↓
TanStack Query (Cache/Server State)
    ↓
API Layer (HTTP Client)
    ↓
Backend (FastAPI)
```

**Responsabilidades de Camada:**

- **UI**: Renderiza componentes e captura input do usuário
- **Form Validation (Zod)**: Valida input do usuário contra schemas
- **React Hook Form**: Gerencia state de formulário e submissão
- **Service Layer**: Encapsula lógica de chamada de API e transformação de dados
- **TanStack Query**: Cacheia respostas, gerencia estados de loading/erro, handle refetching
- **API Layer**: Configuração de cliente HTTP e tratamento de request/response
- **Backend**: Processa requests, executa lógica de negócios, interage com banco de dados

## Princípios de Escalabilidade

A arquitetura é construída sobre princípios que garantem que a aplicação possa escalar em termos de usuários, features e tamanho de equipe sem requerer reescritas maiores.

### Isolamento de Componentes

Componentes são projetados para ser auto-contidos com dependências mínimas. Isso permite desenvolvimento independente, teste e reuso através da aplicação.

### Modularidade de Features

Features são organizadas como módulos independentes que podem ser desenvolvidos, testados e deployados separadamente. Isso reduz acoplamento e permite desenvolvimento paralelo.

### Separação de Responsabilidades

Cada camada e módulo tem uma responsabilidade única e bem definida. Preocupações de UI são separadas de lógica de negócios, que é separada de acesso a dados. Esta separação torna o codebase mantível e testável.

### Deployment Cloud Native

A arquitetura é projetada para deployment em cloud desde o início. Tanto frontend quanto backend podem ser deployados independentemente em plataformas cloud (Vercel para frontend, Railway para backend) com capacidades de auto-scaling.

### Escalonamento Independente do Backend

O backend pode escalar independentemente do frontend. Conforme a carga de usuário aumenta, o backend pode ser escalado horizontalmente sem afetar o deployment do frontend.

### Sem Acoplamento Forte

Componentes e módulos se comunicam através de interfaces bem definidas (APIs, props, events). Isso permite substituição fácil de implementações e facilita testing com mocks.
