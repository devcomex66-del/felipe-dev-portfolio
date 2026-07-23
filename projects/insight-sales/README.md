# Insight Sales

Dashboard interativo de análise de vendas desenvolvido em Python com Pandas, Streamlit e Plotly.

## Funcionalidades

- Indicadores de faturamento, lucro, margem e ticket médio
- Filtros por período, região, categoria e vendedor
- Evolução mensal e participação regional
- Ranking de vendedores
- Exploração e exportação dos dados filtrados
- Conjunto de dados demonstrativo reproduzível

## Executar

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
streamlit run app.py
```

O painel abrirá em `http://localhost:8501`.

## Recriar os dados

```bash
python generate_data.py
```

O gerador usa uma semente fixa para produzir 700 vendas consistentes e reproduzíveis.

## Tecnologias

Python 3.12, Pandas, Streamlit, Plotly e análise exploratória de dados.
