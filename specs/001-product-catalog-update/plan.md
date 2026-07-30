# Implementation Plan: Atualização do Catálogo de Produtos (ReviewPro + Agenda Inteligente)

**Branch**: `001-product-catalog-update` | **Date**: 2026-07-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-product-catalog-update/spec.md`

## Summary

Atualizar o conteúdo estático de `index.html` (site one-page da Agência BK) em três frentes: (1) renomear "Review Catcher" → "ReviewPro" em todas as ocorrências visíveis; (2) atualizar o valor de referência do ReviewPro de R$ 29,90 para R$ 89,90/mês em todos os pontos onde aparece; (3) adicionar um novo bônus "Agenda Inteligente" (R$ 49,90/mês, incluso na assinatura) nas três seções que hoje listam os bônus/itens inclusos (ecossistema, comparativo de valor, bloco final de preço). É uma alteração puramente de conteúdo/HTML — sem back-end, sem build step, sem dependências novas. A única decisão de design não trivial é como acomodar um 4º card na grade de bônus, hoje fixa em 3 colunas (ver `research.md`).

## Technical Context

**Language/Version**: HTML5 + CSS inline (estilos via atributo `style`) + um bloco `<style>` global no `<head>`; sem pré-processador ou build step para este arquivo.

**Primary Dependencies**: Nenhuma nova. Site já depende apenas de Google Fonts (Space Grotesk, Instrument Sans) via CDN; nenhuma lib de JS além de um pequeno `<script>` inline no rodapé (tracking do link de WhatsApp), não afetado por esta feature.

**Storage**: N/A — não há dados dinâmicos; todo o conteúdo é texto estático em `index.html`.

**Testing**: Sem suíte de testes automatizados no repositório. Validação é manual: (a) `grep` no arquivo para garantir zero ocorrências do nome/preço antigos, (b) inspeção visual no navegador em desktop e em viewport ≤860px (breakpoint mobile existente).

**Target Platform**: Página web estática servida como arquivo (`index.html`), compatível com navegadores desktop e mobile modernos.

**Project Type**: Site estático de página única (single-file marketing page).

**Performance Goals**: N/A — feature não introduz assets, scripts ou requisições novas; deve preservar o tempo de carregamento atual.

**Constraints**: Não alterar o preço da assinatura principal (R$ 190/mês na entrega original desta feature; reajustado em 2026-07-30 para R$ 290/mês fora do escopo desta feature); não introduzir build step, framework ou dependência nova; manter o padrão visual (cores, tipografia, espaçamento, formato de card) já definido no arquivo para não destoar do restante da página.

**Scale/Scope**: Um único arquivo (`index.html`, 382 linhas). Edições concentradas em ~4 seções: hero/destaque (se aplicável), ecossistema de bônus (linhas ~168-206), comparativo de valor (linhas ~209-264) e bloco final de preço (linhas ~266-284).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` ainda está no estado de template (placeholders `[PRINCIPLE_1_NAME]` etc.), sem princípios ratificados para este projeto. Não há gates de constituição aplicáveis no momento — gate considerado **PASS (N/A)** por ausência de constituição definida. Nenhuma violação a justificar.

## Project Structure

### Documentation (this feature)

```text
specs/001-product-catalog-update/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── checklists/
│   └── requirements.md  # /speckit-specify quality checklist
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

Não há `contracts/` nesta feature: o projeto não expõe API, CLI ou qualquer interface programática — é uma página HTML estática consumida diretamente por navegadores. Não existe contrato a documentar além do próprio conteúdo HTML (coberto por `data-model.md` e `quickstart.md`).

### Source Code (repository root)

```text
index.html      # Único arquivo alterado por esta feature (conteúdo estático)
index_old.html  # Versão anterior arquivada — NÃO editar (fora de escopo)
ds-build/       # Tooling do design system — não consumido por index.html, fora de escopo
.design-sync/   # Notas/config do design system — fora de escopo
```

**Structure Decision**: Site de arquivo único sem separação `src/`/`tests/` (não se aplica a uma landing page estática hand-rolled). Toda a implementação acontece dentro de `index.html`, editando os trechos existentes in-place. Nenhum arquivo novo é criado; nenhuma opção de estrutura (single project / web app / mobile) do template se aplica literalmente — documentado aqui como exceção por ser conteúdo estático, não software com camadas.

## Complexity Tracking

*Sem violações de constituição a justificar (nenhuma constituição ratificada) e sem complexidade estrutural adicional — feature é edição de conteúdo em arquivo único.*
