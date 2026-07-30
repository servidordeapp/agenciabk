# Data Model: Atualização do Catálogo de Produtos

Não há banco de dados nem estado dinâmico — este "modelo" descreve as entidades de **conteúdo** que aparecem em `index.html` e onde cada atributo é renderizado, para orientar as edições de forma consistente entre as três seções afetadas.

## Entidade: Bônus (item incluso na assinatura)

Representa um produto/ferramenta ofertado como incluso na assinatura "Presença Digital Completa". Três instâncias já existem hoje (E-mail Profissional, ReviewPro, App AgregaLink); uma quarta é criada por esta feature (Agenda Inteligente).

| Atributo | Descrição | Regra |
|---|---|---|
| `nome` | Nome exibido do produto | Único, usado de forma idêntica nas 3 seções (ecossistema, comparativo, bloco de preço) |
| `descricao_curta` | 1-2 frases explicando o que o bônus faz | Usada apenas no card da seção ecossistema |
| `valor_referencia` | Preço de mercado se vendido separadamente | Formato `R$ X,XX/mês`; exibido no selo do card e (quando aplicável) refletido na coluna "Agência tradicional" do comparativo |
| `status_inclusao` | Indica que o item é gratuito dentro da assinatura | Renderizado como selo "R$ X,XX/mês grátis" (ecossistema) e como item com `✓` nas listas (comparativo, bloco de preço) |

### Instâncias

| `nome` | `valor_referencia` | Observação |
|---|---|---|
| E-mail Profissional Corporativo | — (sem selo de valor, badge "Incluso") | Sem alteração nesta feature |
| **ReviewPro** (antes "Review Catcher") | R$ 89,90/mês (antes R$ 29,90/mês) | Nome e valor alterados por FR-001/FR-003 |
| App AgregaLink | R$ 29,90/mês | Sem alteração nesta feature |
| **Agenda Inteligente** (novo) | R$ 49,90/mês | Nova instância criada por FR-005/FR-006/FR-007 |

## Entidade: Assinatura (plano principal)

| Atributo | Valor | Regra |
|---|---|---|
| `nome` | Presença Digital Completa | Sem alteração |
| `preco_mensal` | R$ 290/mês (reajustado em 2026-07-30, fora do escopo original desta feature — era R$ 190/mês na entrega) | Os bônus continuam "grátis dentro da assinatura", não somam ao valor cobrado |
| `bonus_inclusos` | Lista de `Bônus` cujo `status_inclusao` = incluso | Passa de 3 para 4 itens; deve ser enumerada de forma idêntica nas 3 seções que a listam |

## Locais de renderização (mapa seção → atributo exibido)

| Seção (arquivo `index.html`) | O que mostra por bônus | Bônus afetados nesta feature |
|---|---|---|
| Ecossistema de bônus (~L168-206) | Card completo: `nome`, `descricao_curta`, selo `valor_referencia` + "grátis"/"Incluso" | ReviewPro (editar), Agenda Inteligente (criar card) |
| Comparativo de valor — coluna "Presença Digital Completa" (~L241-259) | Linha com `✓` + `nome` (+ parênteses descritivos quando existente, ex. "blindagem de reputação") | ReviewPro (editar texto do item), Agenda Inteligente (adicionar item) |
| Bloco final de preço (~L266-284) | Linha resumida com `✓` + `nome`, agrupando múltiplos bônus na mesma linha quando fizer sentido | ReviewPro (editar texto), Agenda Inteligente (adicionar à linha ou nova linha) |

Nenhuma transição de estado é aplicável — trata-se de conteúdo estático, sem ciclo de vida em runtime.
