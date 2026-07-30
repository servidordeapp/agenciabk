# Feature Specification: Atualização do Catálogo de Produtos (ReviewPro + Agenda Inteligente)

**Feature Branch**: `001-product-catalog-update`

**Created**: 2026-07-30

**Status**: Completed

**Input**: User description: "1. Precisamos alterar o nome de \"Review Catcher\" para \"ReviewPro\". 2. o preço do \"ReviewPro\" deve ser reajustado para R$ 89,90. 3. Deve ser adicionado no ecosistema o sistema \"Agenda Inteligente\", um sistema de agendamento para profissionais que precisam agendar horário para atender os seus clientes, o seu preço é de R$ 49,90 e está incluso na assinatura do Presença digital"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Renomear "Review Catcher" para "ReviewPro" (Priority: P1)

Como visitante do site da Agência BK, quero ver o produto de blindagem de reputação identificado consistentemente como "ReviewPro" em todos os lugares em que ele é mencionado, para que eu não tenha dúvida sobre qual ferramenta faz parte da assinatura.

**Why this priority**: É a base para as outras mudanças — o preço reajustado e a lista de bônus só fazem sentido se o nome exibido estiver correto e consistente em todo o site.

**Independent Test**: Pode ser testado revisando todas as seções do site (destaques, ecossistema de bônus, comparativo de valor, bloco de preço) e confirmando que nenhuma ocorrência do nome antigo permanece e que "ReviewPro" aparece em todos os pontos equivalentes.

**Acceptance Scenarios**:

1. **Given** o visitante está navegando pela seção "Um ecossistema digital imbatível", **When** ele lê o card de bônus referente à blindagem de reputação, **Then** o nome exibido é "ReviewPro".
2. **Given** o visitante está lendo o comparativo "Agência tradicional vs. Agência BK", **When** ele vê a lista de itens inclusos na assinatura, **Then** o item aparece como "ReviewPro (blindagem de reputação)".
3. **Given** o visitante está no bloco final de preço da assinatura, **When** ele lê a lista de itens inclusos, **Then** o texto referencia "ReviewPro" e não "Review Catcher".

---

### User Story 2 - Reajustar o preço de referência do ReviewPro (Priority: P1)

Como visitante avaliando o valor da assinatura, quero ver o valor de mercado do ReviewPro atualizado para R$ 89,90/mês, para que eu entenda corretamente quanto essa ferramenta economiza dentro da assinatura.

**Why this priority**: O preço de referência sustenta o argumento de valor ("ferramentas que sozinhas custariam mais caro"). Um valor desatualizado torna a comparação de economia incorreta.

**Independent Test**: Pode ser testado conferindo que todo local do site que exibe o valor de referência do ReviewPro mostra R$ 89,90/mês (incluso na assinatura) e que nenhum valor antigo (R$ 29,90) permanece associado a ele.

**Acceptance Scenarios**:

1. **Given** o visitante vê o selo de valor no card de bônus do ReviewPro, **When** ele lê o valor, **Then** o selo mostra "R$ 89,90/mês grátis".
2. **Given** o visitante compara o custo fragmentado ("Agência tradicional") com a assinatura, **When** ele vê o item equivalente ao ReviewPro na coluna tradicional, **Then** o valor exibido é consistente com R$ 89,90.

---

### User Story 3 - Adicionar "Agenda Inteligente" ao ecossistema de bônus (Priority: P2)

Como visitante que atende clientes com hora marcada (ex.: prestador de serviço, profissional autônomo), quero saber que a assinatura Presença Digital Completa também inclui um sistema de agendamento ("Agenda Inteligente"), para que eu perceba mais valor agregado na assinatura e possa organizar os horários de atendimento dos meus clientes.

**Why this priority**: Expande a proposta de valor do ecossistema, mas depende do nome/preço do ReviewPro já estarem corretos (Stories 1 e 2) para manter a página consistente antes de adicionar um novo item.

**Independent Test**: Pode ser testado verificando que a seção de bônus do ecossistema passa a ter um card (ou item equivalente) para "Agenda Inteligente", com descrição do que a ferramenta faz, valor de referência de R$ 49,90/mês e indicação de que está incluída na assinatura — e que esse item também aparece nas demais listas de itens inclusos (comparativo e bloco de preço final).

**Acceptance Scenarios**:

1. **Given** o visitante está na seção "Um ecossistema digital imbatível", **When** ele percorre os cards de bônus, **Then** encontra um card "Agenda Inteligente" descrevendo agendamento de horários para atender clientes, com selo "R$ 49,90/mês grátis".
2. **Given** o visitante está no comparativo de valor, **When** ele vê a lista de itens inclusos na coluna "Presença Digital Completa", **Then** "Agenda Inteligente" aparece como item incluso.
3. **Given** o visitante está no bloco final de preço da assinatura, **When** ele lê a lista resumida de itens inclusos, **Then** "Agenda Inteligente" está listado junto com ReviewPro e App AgregaLink.

---

### Edge Cases

- Se houver qualquer outra menção textual indireta ao nome antigo (ex.: em textos alternativos, comentários de marketing, mensagens pré-preenchidas de WhatsApp), ela também deve ser atualizada para "ReviewPro" — nenhuma ocorrência do nome antigo pode restar em conteúdo visível ao usuário.
- O valor de referência do ReviewPro deve ser atualizado em todos os pontos onde aparecer (selo do card de bônus e linha equivalente no comparativo de custo fragmentado), não apenas em um local.
- O novo item "Agenda Inteligente" deve seguir o mesmo padrão visual e estrutural (badge "Incluso"/valor, título, descrição) já usado pelos outros bônus, para não parecer uma oferta separada ou de segunda categoria.
- Se a soma de valores do comparativo "Agência tradicional" (hoje ilustrada como "R$ 6.900+ no primeiro ano") for mantida como número arredondado/ilustrativo, isso deve continuar claro pelo símbolo "+"; não é obrigatório recalcular esse total com precisão centavo a centavo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site MUST exibir o nome "ReviewPro" em todo local onde anteriormente exibia "Review Catcher" (card de bônus no ecossistema, lista de itens do comparativo de valor, lista de itens do bloco final de preço, e qualquer outra menção textual ao produto).
- **FR-002**: O site MUST NOT conter nenhuma ocorrência remanescente do nome "Review Catcher" em conteúdo visível ao visitante.
- **FR-003**: O site MUST exibir o valor de referência do ReviewPro como "R$ 89,90/mês" em todo local onde um valor de referência para esse produto é mostrado, substituindo o valor anterior de R$ 29,90.
- **FR-004**: O site MUST descrever o ReviewPro mantendo sua proposta de valor atual (blindagem de reputação: direcionar avaliações positivas ao Google e capturar feedback negativo internamente), sem alteração de escopo funcional — apenas nome e preço mudam.
- **FR-005**: O site MUST incluir um novo item no ecossistema de bônus chamado "Agenda Inteligente", descrito como um sistema de agendamento de horários para profissionais que atendem clientes.
- **FR-006**: O site MUST exibir o valor de referência do "Agenda Inteligente" como "R$ 49,90/mês".
- **FR-007**: O site MUST indicar que "Agenda Inteligente" está incluso na assinatura "Presença Digital Completa", seguindo o mesmo padrão de indicação ("incluso"/"grátis dentro da assinatura") usado para os demais bônus (ReviewPro, App AgregaLink).
- **FR-008**: O site MUST listar "Agenda Inteligente" em todos os pontos do site onde os itens inclusos na assinatura "Presença Digital Completa" são enumerados (seção de ecossistema, comparativo de valor, bloco final de preço), de forma consistente com os demais itens inclusos.
- **FR-009**: O site MUST manter o preço da assinatura "Presença Digital Completa" (R$ 290/mês, reajustado após esta feature — ver nota de amendment abaixo) inalterado por esta feature, já que a solicitação original tratava apenas do nome/preço de referência do ReviewPro e da inclusão do Agenda Inteligente como bônus — não pedia reajuste do valor da assinatura em si.

### Key Entities

- **ReviewPro**: Ferramenta de blindagem de reputação (antes chamada "Review Catcher"). Atributos: nome exibido, descrição/proposta de valor, preço de referência (R$ 89,90/mês), status de inclusão na assinatura (incluso/grátis).
- **Agenda Inteligente**: Novo sistema de agendamento de horários para profissionais atenderem seus clientes. Atributos: nome exibido, descrição, preço de referência (R$ 49,90/mês), status de inclusão na assinatura (incluso/grátis).
- **App AgregaLink**: Bônus existente (página de links), usado como referência de padrão visual/estrutural para o novo item Agenda Inteligente. Não sofre alteração de nome ou preço nesta feature.
- **Assinatura Presença Digital Completa**: Plano principal que agrega os bônus (ReviewPro, App AgregaLink, Agenda Inteligente) e demais serviços (site, hospedagem, e-mail corporativo, manutenção). Preço R$ 290/mês (reajustado após a entrega desta feature — ver Amendments).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% das menções ao produto de blindagem de reputação no site exibem "ReviewPro"; zero ocorrências do nome "Review Catcher" permanecem visíveis.
- **SC-002**: 100% dos locais que exibem valor de referência do ReviewPro mostram R$ 89,90/mês; zero ocorrências do valor anterior (R$ 29,90) permanecem associadas a esse produto.
- **SC-003**: Um visitante que leia a seção de ecossistema consegue identificar 3 bônus inclusos na assinatura (ReviewPro, App AgregaLink, Agenda Inteligente), cada um com nome, descrição e valor de referência próprios.
- **SC-004**: Um visitante consegue entender, sem explicação adicional, que "Agenda Inteligente" serve para agendar horários de atendimento com clientes — validável perguntando a um leitor não técnico o que a ferramenta faz após ler apenas o card/descrição.
- **SC-005**: Todos os pontos do site que listam os itens inclusos na assinatura "Presença Digital Completa" (ecossistema, comparativo, bloco de preço) citam os mesmos 3 bônus de forma consistente entre si.

## Assumptions

- O escopo desta feature é limitado ao conteúdo do site (textos, nomes, preços de referência exibidos); não envolve construção de nenhum sistema de agendamento real nem alteração de integrações/back-end — "Agenda Inteligente" é tratado aqui como um item de catálogo/vitrine, assim como os demais bônus já listados no site.
- O preço da assinatura "Presença Digital Completa" não muda com esta feature, pois o pedido não solicitou reajuste do plano principal — apenas do valor de referência do ReviewPro e a inclusão do Agenda Inteligente como bônus. (O preço foi reajustado separadamente logo após a entrega, de R$ 190/mês para R$ 290/mês — ver Amendments.)
- O total ilustrativo do comparativo "Agência tradicional" ("R$ 6.900+ no primeiro ano") pode permanecer como número arredondado/ilustrativo (indicado pelo "+"), não sendo obrigatório recalcular centavo a centavo após a repactuação do ReviewPro ou a adição do Agenda Inteligente.
- O card de "Agenda Inteligente" seguirá o mesmo padrão visual (badge de valor, título, duas linhas de descrição) já usado pelos cards de ReviewPro e App AgregaLink, para manter consistência de apresentação.
- Nenhuma outra área do site (fora das seções de ecossistema de bônus, comparativo de valor e bloco final de preço) faz referência ao nome ou preço do ReviewPro; caso alguma seja encontrada durante a implementação, deve seguir a mesma regra do FR-001/FR-003.

## Amendments

- **2026-07-30**: Preço da assinatura "Presença Digital Completa" reajustado de R$ 190/mês para **R$ 290/mês**, fora do escopo original desta feature (FR-009/Assumptions acima descreviam o comportamento correto *no momento da entrega*, quando o valor ainda era R$ 190/mês). Atualizado em `index.html` nos dois pontos onde o preço aparece (bloco comparativo e bloco final de preço). O total ilustrativo "R$ 6.900+ no primeiro ano" (coluna "Agência tradicional") não foi recalculado — permanece como referência arredondada, sem relação direta com o novo valor da assinatura.
