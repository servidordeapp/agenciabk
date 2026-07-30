# Quickstart: Validar a Atualização do Catálogo de Produtos

Guia de validação manual para confirmar que as mudanças descritas em [spec.md](./spec.md) (User Stories 1-3) foram aplicadas corretamente em `index.html`. Não há testes automatizados neste repositório — a validação é feita por busca textual e inspeção visual no navegador.

## Pré-requisitos

- Repositório na branch `001-product-catalog-update`, com as edições de `index.html` já aplicadas.
- Um navegador para abrir o arquivo localmente (não há servidor/build necessário).

## 1. Validar que "Review Catcher" foi totalmente removido (US1 / FR-001, FR-002, SC-001)

```bash
grep -n "Review Catcher" index.html
```

**Esperado**: nenhum resultado (comando não retorna nenhuma linha).

```bash
grep -n "ReviewPro" index.html
```

**Esperado**: pelo menos 3 ocorrências — card do ecossistema, item do comparativo de valor, item do bloco final de preço (ver mapa em [data-model.md](./data-model.md)).

## 2. Validar o novo preço do ReviewPro (US2 / FR-003, SC-002)

```bash
grep -n "29,90" index.html
```

**Esperado**: nenhuma ocorrência associada ao ReviewPro. (O App AgregaLink continua com selo "R$ 29,90/mês grátis" — normal, não faz parte desta mudança; confirme visualmente que a ocorrência restante, se houver, pertence ao AgregaLink, não ao ReviewPro.)

```bash
grep -n "89,90" index.html
```

**Esperado**: aparece no selo do card do ReviewPro na seção ecossistema.

## 3. Validar a adição do "Agenda Inteligente" (US3 / FR-005 a FR-008, SC-003, SC-004, SC-005)

```bash
grep -n "Agenda Inteligente" index.html
```

**Esperado**: pelo menos 3 ocorrências (ecossistema, comparativo, bloco de preço).

```bash
grep -n "49,90" index.html
```

**Esperado**: aparece no selo do novo card na seção ecossistema.

## 4. Inspeção visual (todas as user stories)

1. Abra `index.html` diretamente no navegador.
2. Role até a seção "Um ecossistema digital imbatível":
   - Confirme 4 cards de bônus, alinhados em grade 2×2 (ver decisão de layout em [research.md](./research.md#1-layout-da-grade-de-bônus-3--4-cards)), cada um com título, descrição de 1-2 linhas e selo de valor.
   - Confirme que o card do "Agenda Inteligente" descreve agendamento de horários para atender clientes, de forma compreensível sem contexto adicional (SC-004).
3. Role até a seção "O valor real vs. o seu investimento" (comparativo):
   - Confirme que a coluna "Presença Digital Completa" lista ReviewPro e Agenda Inteligente como itens inclusos (`✓`).
4. Role até o bloco final "Assinatura Presença Digital Completa" (preço):
   - Confirme que a lista de itens inclusos cita ReviewPro e Agenda Inteligente.
   - Confirme que o preço da assinatura é "R$ 290/mês" (reajustado em 2026-07-30, fora do escopo original desta feature — ver Amendments em spec.md).
5. Redimensione a janela para ≤860px de largura (ou use as ferramentas de dispositivo móvel do navegador):
   - Confirme que a grade de 4 bônus colapsa para 1 coluna (sem cards cortados ou sobrepostos).

## Critério de aceite geral

Todas as verificações acima passam ⇒ feature pronta para revisão. Qualquer ocorrência remanescente de "Review Catcher" ou "R$ 29,90" associada ao ReviewPro, ou ausência do "Agenda Inteligente" em alguma das 3 seções, é motivo de reprovação (ver SC-001, SC-002, SC-005).
