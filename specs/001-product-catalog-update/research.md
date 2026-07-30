# Phase 0 Research: Atualização do Catálogo de Produtos

Nenhum item do Technical Context ficou marcado como `NEEDS CLARIFICATION` — o projeto é um site estático de arquivo único e as decisões técnicas são diretas. Os pontos abaixo documentam as decisões de implementação que não estavam explícitas no spec (foco em negócio) mas que a mudança exige.

## 1. Layout da grade de bônus (3 → 4 cards)

**Decision**: Trocar, apenas na seção "Um ecossistema digital imbatível" (linha ~174 de `index.html`), o grid de 3 colunas fixas (`grid-template-columns:repeat(3, 1fr)`) por um layout de 2 colunas × 2 linhas no desktop (`repeat(2, 1fr)`), mantendo 1 coluna em mobile via a media query já existente (`@media (max-width: 860px) { .grid-2, .grid-3 { grid-template-columns: 1fr !important; } }`). Como a classe `.grid-3` é reaproveitada em outras seções da página com 3 itens (linhas 99 e 293), a mudança é feita apenas no `style` inline daquele bloco específico (sem alterar a classe global `.grid-3`), evitando efeito colateral nas outras grades de 3 colunas.

**Rationale**: A seção passa a ter 4 bônus (E-mail Profissional, ReviewPro, App AgregaLink, Agenda Inteligente). Um grid de 3 colunas fixas deixaria o 4º card sozinho numa linha, quebrando o alinhamento visual e destoando do padrão de simetria usado no resto da página (FR-008 pede consistência de apresentação entre os itens inclusos).

**Alternatives considered**:
- Manter `repeat(3, 1fr)` e deixar o 4º card órfão numa linha isolada — rejeitado: visualmente desequilibrado, larguras de card diferentes na última linha.
- Forçar 4 colunas fixas no desktop (`repeat(4, 1fr)`) — rejeitado: com `max-width:1280px` e padding interno de 32px por card, o texto de descrição (2 linhas, ~15px) ficaria muito espremido, prejudicando legibilidade.
- Criar uma nova classe CSS global (`.grid-4`) — desnecessário para uma única seção; ajuste inline é suficiente e mais barato de revisar.

## 2. Onde o nome/preço do ReviewPro precisam ser trocados

**Decision**: Os pontos confirmados por busca textual em `index.html` são: (a) card de bônus na seção ecossistema (linha ~189, título + selo de valor na linha ~187), (b) item de lista no comparativo de valor, coluna "Presença Digital Completa" (linha ~247), (c) item de lista no bloco final de preço (linha ~279). Não há outras ocorrências do termo "Review Catcher" no restante do arquivo (hero, meta tags, script de WhatsApp).

**Rationale**: Confirmado via grep no arquivo inteiro antes do planejamento — evita editar às cegas ou deixar ocorrência esquecida (risco coberto por FR-002/SC-001).

**Alternatives considered**: N/A — é levantamento de fato, não uma escolha de design.

## 3. Onde o novo bônus "Agenda Inteligente" precisa aparecer

**Decision**: Mesmos três pontos usados pelos demais bônus inclusos: card na seção ecossistema (novo `Bônus 4`), linha nova na lista de itens do comparativo de valor (coluna "Presença Digital Completa", após a linha do App AgregaLink), e linha nova na lista de itens do bloco final de preço (após a menção a "Review Catcher + App AgregaLink inclusos" — nesse ponto o texto passa a citar os três bônus).

**Rationale**: Espelha FR-008/SC-005 (consistência entre as três listagens de itens inclusos) e o padrão já usado por ReviewPro e App AgregaLink.

**Alternatives considered**: Citar o Agenda Inteligente apenas na seção de ecossistema e omitir do comparativo/bloco de preço — rejeitado, pois o spec (FR-008) exige presença nos três pontos para não parecer um bônus "menor" que os demais.

## 4. Total ilustrativo do comparativo ("Agência tradicional")

**Decision**: Não recalcular o total "R$ 6.900+ no primeiro ano" nem a linha "Blindagem de avaliações R$ 89" da coluna "Agência tradicional" como parte desta feature.

**Rationale**: Já documentado como Assumption no spec — o "+" indica que o valor é ilustrativo/arredondado, e o pedido do usuário não solicitou recálculo dessa comparação. Além disso, a linha "Blindagem de avaliações R$ 89" já é próxima do novo valor de referência do ReviewPro (R$ 89,90), então o desalinhamento introduzido é mínimo.

**Alternatives considered**: Recalcular precisamente somando os novos valores (R$ 89,90 + R$ 49,90) — rejeitado por estar fora do escopo pedido e por exigir decisões adicionais (ex.: se o Agenda Inteligente entra na comparação "Agência tradicional" também) que o usuário não especificou.
