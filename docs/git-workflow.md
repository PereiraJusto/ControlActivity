# Git Workflow

Este documento define a estratégia oficial de versionamento e política de governança para o projeto Control Activity. Estabelece a estrutura de branches, convenções de merge e regras de desenvolvimento para garantir evolução arquitetural controlada e práticas de engenharia escaláveis.

## Estratégia de Branches

O projeto utiliza uma estratégia baseada em Git Flow adaptada para desenvolvimento incremental assistido por IA. Esta abordagem fornece um framework estruturado para desenvolvimento de features, gerenciamento de releases e correções de emergência mantendo estabilidade e integridade arquitetural.

### main

**Função:**

Branch de produção estável. Contém apenas código testado e validado pronto para deployment. Todos os merges para main devem passar através de branches de release.

### develop

**Função:**

Branch de desenvolvimento primário. Ponto de integração de features concluídas. Este branch representa o próximo candidato a release e é onde branches de feature são mesclados após validação.

### feature/*

**Função:**

Desenvolvimento isolado de features. Cada feature significativa ou mudança arquitetural é desenvolvida em um branch de feature dedicado para manter histórico limpo e permitir testes independentes.

### release/*

**Função:**

Branch de preparação de release. Criado a partir de develop ao preparar um release de produção. Permite testes finais, correções de bugs e ajustes específicos do release sem interromper desenvolvimento em andamento.

### hotfix/*

**Função:**

Correções de emergência em produção. Criado diretamente a partir de main para abordar problemas críticos em produção. Estas correções são mescladas de volta tanto para main quanto para develop para garantir que a correção seja incluída em releases futuros.

## Convenção de Nomenclatura de Branches

Nomes de branches devem seguir convenções claras e descritivas para manter organização e permitir fácil identificação do propósito do branch.

**Exemplos:**

- `feature/auth-system`
- `feature/dashboard-ui`
- `feature/habit-tracker`
- `release/v1.0.0`
- `hotfix/login-validation`

## Estratégia de Merge

A estratégia de merge segue um fluxo unidirecional para manter estabilidade e prevenir conflitos de integração.

**Fluxo:**

- `feature/*` → merge into `develop`
- `develop` → merge into `release/*`
- `release/*` → merge into `main`
- `hotfix/*` → merge into `main`
- `hotfix/*` → merge into `develop`

Isso garante que todas as mudanças fluam através de estágios de validação apropriados antes de alcançar produção, e correções de emergência são propagadas de volta para branches de desenvolvimento.

## Convenção de Commits

O projeto segue a especificação Conventional Commits para manter histórico de commits claro e semântico que permite geração automatizada de changelog e navegação fácil da evolução do projeto.

**Tipos de Commit:**

- `feat:` Novas funcionalidades
- `fix:` Correções de bugs
- `refactor:` Reestruturação de código sem mudanças funcionais
- `docs:` Atualizações de documentação
- `chore:` Tarefas de manutenção
- `style:` Mudanças de estilo de código (formatação, etc.)
- `test:` Adições ou modificações de testes

**Exemplos:**

```
feat: create authentication system
fix: resolve login validation bug
docs: update project documentation
refactor: improve store architecture
```

## Regras de Desenvolvimento

Regras estritas de desenvolvimento garantem integridade arquitetural e previnem acúmulo de dívida técnica.

- Sem commits diretos para main
- Sem commits diretos para branches de release
- Todas as features devem usar branches de feature
- Todas as mudanças requerem validação arquitetural
- Implementação incremental apenas
- Sem alterações não autorizadas de dependências
- Código gerado por IA deve ser revisado

## Regras de Pull Request

Pull requests servem como mecanismo primário de revisão de código e validação arquitetural. Todos os PRs devem aderir aos seguintes padrões:

Pull requests devem:

- Seguir convenção de commits
- Respeitar arquitetura oficial
- Ser revisados antes do merge
- Conter apenas mudanças isoladas
- Não introduzir dependências não autorizadas

## Filosofia do Workflow

O workflow Git é construído sobre princípios fundamentais que guiam todas as decisões de versionamento:

- **Stability first**: Estabilidade de produção é a maior prioridade
- **Incremental development**: Features são desenvolvidas e validadas incrementalmente
- **Controlled architecture evolution**: Todas as mudanças arquiteturais são deliberadas e validadas
- **Scalable engineering practices**: Workflow suporta crescimento de equipe e escalabilidade do projeto
- **AI assisted development under supervision**: Código gerado por IA está sujeito aos mesmos padrões de revisão e validação que código escrito por humanos
