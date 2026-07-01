# Regras Oficiais do Projeto

Este documento representa a constituição técnica permanente do projeto Control Activity. Todas as implementações futuras devem estritamente respeitar estas regras para garantir consistência, escalabilidade e manutenibilidade. Desvios destas regras requerem revisão arquitetural formal e aprovação explícita.

## Visão de Desenvolvimento

O projeto será desenvolvido com foco em:

- **Escalabilidade**: Todas as decisões técnicas priorizam crescimento sustentável em usuários, features e equipe
- **Arquitetura limpa**: Separação de responsabilidades e estrutura de código mantível
- **Evolução incremental**: Implementações progressivas com validação contínua
- **Manutenção de longo prazo**: Código e arquitetura projetados para durabilidade

## Stack Tecnológica Imutável

A stack oficial do projeto não pode ser alterada sem revisão arquitetural formal. Esta decisão garante estabilidade do ecossistema tecnológico e especialização da equipe.

### Frontend

- **Next.js 15**: Framework React com arquitetura App Router
- **TypeScript**: Desenvolvimento type-safe com modo estrito
- **TailwindCSS**: Framework CSS utility-first para desenvolvimento rápido de UI
- **Shadcn UI**: Biblioteca de componentes acessível e customizável
- **Zustand**: Gerenciamento de state leve para state global de UI
- **TanStack Query**: Gerenciamento de state de servidor e cache de API
- **React Hook Form**: Gerenciamento de state de formulário com otimização de performance
- **Zod**: Validação de schema e inferência de tipos
- **Framer Motion**: Biblioteca de animação para transições suaves

### Backend Futuro

- **FastAPI**: Framework web moderno e rápido para construir APIs com Python
- **SQLAlchemy**: ORM para interações com banco de dados
- **Alembic**: Ferramenta de migração de banco de dados
- **PostgreSQL**: Banco de dados primário
- **Supabase**: Provedor BaaS para hospedagem PostgreSQL e autenticação
- **Railway**: Plataforma de deployment em cloud

**Regra Crítica:**

Nenhuma tecnologia pode ser adicionada à stack oficial sem aprovação arquitetural formal. Dependências adicionais requerem justificativa técnica e validação de impacto.

## Política de Desenvolvimento Incremental

O projeto segue uma abordagem estritamente incremental para garantir qualidade e controle arquitetural.

- **Uma tarefa por vez**: Foco exclusivo em uma tarefa até conclusão
- **Uma implementação por vez**: Nenhuma implementação paralela de features
- **Nenhuma implementação paralela**: Evitar context switching e garantir qualidade
- **Nenhuma feature pode iniciar sem validação anterior**: Cada etapa deve ser validada antes da próxima

**Importância:**

Desenvolvimento incremental permite validação contínua da arquitetura, detecção precoce de problemas e manutenção de qualidade de código. Previene acúmulo de dívida técnica e garante que cada decisão seja deliberada e validada.

## Política de Uso de Inteligência Artificial

Toda IA utilizada no projeto possui função de execução e assistência. Nenhuma IA possui autonomia arquitetural.

**Regras:**

- **IA pode executar tarefas**: Implementação de código seguindo especificações
- **IA não pode tomar decisões arquiteturais**: Todas as decisões arquiteturais são humanas
- **Código gerado por IA deve ser validado**: Revisão obrigatória de todo código gerado
- **Toda implementação deve ser revisada**: Validação humana de qualidade e conformidade

**Importância:**

IA é ferramenta de aceleração, não substituto de julgamento arquitetural. Decisões técnicas requerem contexto de negócios, entendimento de requisitos e visão de longo prazo que IA não possui.

## Proibição de Escopo Não Solicitado

É estritamente proibido implementar funcionalidades, dependências ou código fora do escopo solicitado.

**Proibições:**

- **Implementar funcionalidades não solicitadas**: Adicionar features não aprovadas
- **Adicionar dependências não autorizadas**: Instalar pacotes sem validação
- **Criar código fora do escopo solicitado**: Implementar lógica não requerida
- **Antecipar implementações futuras sem autorização**: Preparar código para features não planejadas

**Importância:**

Escopo não solicitado introduz complexidade desnecessária, aumenta superfície de bugs, compromete arquitetura e viola princípios de desenvolvimento incremental. Cada implementação deve ter propósito claro e validação explícita.

## Regras de Qualidade de Código

O projeto mantém padrões estritos de qualidade de código para garantir manutenibilidade e escalabilidade.

- **Strict TypeScript**: Modo estrito habilitado, sem exceções
- **Proibição de uso de any**: Tipagem explícita obrigatória
- **Componentes reutilizáveis**: Evitar duplicação de lógica de UI
- **Separação de responsabilidades**: Cada módulo com responsabilidade única
- **Código limpo e legível**: Nomes descritivos, funções pequenas, comentários quando necessário
- **Proibição de lógica duplicada**: DRY (Don't Repeat Yourself) estrito

**Importância:**

Qualidade de código é base de escalabilidade. Código limpo permite manutenção eficiente, onboarding rápido de novos desenvolvedores e evolução segura da arquitetura.

## Política de Documentação

Toda alteração no projeto deve obrigatoriamente atualizar a documentação oficial.

**Requisitos:**

- **Atualizar project_context.md**: Registrar toda execução no log de progresso
- **Manter documentação em português**: Toda documentação interna em português do Brasil
- **Nenhuma mudança estrutural sem documentação**: Alterações arquiteturais requerem documentação prévia

**Importância:**

Documentação é memória institucional do projeto. Sem documentação atualizada, decisões arquiteturais são perdidas, contexto é fragmentado e manutenção torna-se difícil.

## Arquitetura Antes da Implementação

Nenhuma implementação pode ocorrer antes da definição arquitetural.

**Requisitos:**

- **Planejamento técnico obrigatório**: Toda feature requer planejamento antes do código
- **Definição arquitetural prévia**: Estrutura, responsabilidades e integrações definidas
- **Validação de design**: Decisões arquiteturais revisadas antes da implementação

**Importância:**

Arquitetura antes de implementação previne refactoring custoso, garante alinhamento com princípios do projeto e assegura que cada feature se integre corretamente ao ecossistema existente.

## Filosofia Mobile First

O projeto foi concebido para dispositivos móveis. Desktop é adaptação secundária.

**Requisitos:**

- **Interface projetada primeiro para mobile**: Design mobile-first obrigatório
- **Desktop como adaptação**: Layout desktop é adaptação do design mobile
- **Performance mobile otimizada**: Performance priorizada para dispositivos móveis

**Importância:**

Mobile First garante que experiência principal (mobile) receba prioridade máxima. Desktop como adaptação secundária simplifica desenvolvimento e mantém foco no caso de uso primário.

## Princípios de Escalabilidade

Toda decisão técnica deve considerar crescimento futuro. Arquitetura deve suportar evolução sem reescritas maiores.

**Cenários de Crescimento:**

- **10 usuários**: MVP e validação inicial
- **100 usuários**: Primeira escala real, otimizações iniciais
- **1000 usuários**: Escala intermediária, otimizações de performance
- **10000 usuários**: Escala significativa, arquitetura distribuída

**Importância:**

Considerar crescimento futuro previne decisões que limitam escalabilidade. Arquitetura deve evoluir suavemente através de cenários de crescimento sem requerer reengenharia.

## Fluxo Oficial de Desenvolvimento

O fluxo oficial do projeto segue uma sequência estrita que garante qualidade e controle arquitetural.

**Fluxo:**

```
Product Owner
    ↓
Architect Review
    ↓
AI Execution
    ↓
Validation
    ↓
Next Task
```

**Descrição:**

1. **Product Owner**: Define requisitos e escopo da tarefa
2. **Architect Review**: Validação arquitetural e técnica da abordagem
3. **AI Execution**: Implementação assistida por IA seguindo especificações
4. **Validation**: Revisão humana de qualidade e conformidade
5. **Next Task**: Próxima tarefa inicia após validação completa

**Regra Crítica:**

Nenhuma etapa pode ser pulada. Cada etapa é essencial para garantir qualidade, conformidade arquitetural e alinhamento com objetivos do projeto.
