from pathlib import Path

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import streamlit as st


st.set_page_config(page_title="Insight Sales", page_icon="📊", layout="wide")

COLORS = ["#275d46", "#91b85b", "#d7e96d", "#e5a84b", "#d06a55"]
DATA_PATH = Path(__file__).parent / "data" / "sales.csv"


@st.cache_data
def load_data() -> pd.DataFrame:
    data = pd.read_csv(DATA_PATH, parse_dates=["date"])
    data["month"] = data["date"].dt.to_period("M").astype(str)
    data["profit"] = data["revenue"] - data["cost"]
    data["margin"] = data["profit"] / data["revenue"]
    return data


def brl(value: float) -> str:
    formatted = f"{value:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return f"R$ {formatted}"


def apply_theme() -> None:
    st.markdown(
        """
        <style>
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
        .stApp { background: #f4f5ef; color: #18231d; font-family: 'DM Sans', sans-serif; }
        h1, h2, h3 { font-family: 'Manrope', sans-serif !important; letter-spacing: -.03em; }
        [data-testid="stSidebar"] { background: #163c2c; }
        [data-testid="stSidebar"] * { color: #edf5ef !important; }
        [data-testid="stMetric"] { background: white; border: 1px solid #e0e5df; border-radius: 14px; padding: 18px; }
        [data-testid="stMetricLabel"] { color: #748078; font-weight: 700; }
        [data-testid="stMetricValue"] { font-family: 'Manrope', sans-serif; }
        .block-container { padding-top: 2.5rem; padding-bottom: 3rem; }
        .hero-label { color:#275d46; font-size:11px; letter-spacing:.16em; font-weight:800; margin-bottom:4px; }
        .hero-copy { color:#748078; margin-top:-8px; }
        div[data-testid="stPlotlyChart"] { background:white; border:1px solid #e0e5df; border-radius:16px; padding:8px; }
        </style>
        """,
        unsafe_allow_html=True,
    )


apply_theme()
df = load_data()

with st.sidebar:
    st.markdown("## ◈ Insight Sales")
    st.caption("PAINEL DE CONTROLE")
    st.markdown("---")
    regions = st.multiselect("Regiões", sorted(df["region"].unique()), default=sorted(df["region"].unique()))
    categories = st.multiselect("Categorias", sorted(df["category"].unique()), default=sorted(df["category"].unique()))
    sellers = st.multiselect("Vendedores", sorted(df["seller"].unique()))
    date_range = st.date_input(
        "Período",
        value=(df["date"].min().date(), df["date"].max().date()),
        min_value=df["date"].min().date(),
        max_value=df["date"].max().date(),
    )
    st.markdown("---")
    st.caption("Dados demonstrativos • Atualização automática")

filtered = df[df["region"].isin(regions) & df["category"].isin(categories)]
if sellers:
    filtered = filtered[filtered["seller"].isin(sellers)]
if len(date_range) == 2:
    start, end = pd.Timestamp(date_range[0]), pd.Timestamp(date_range[1])
    filtered = filtered[filtered["date"].between(start, end)]

st.markdown('<p class="hero-label">ANÁLISE DE PERFORMANCE</p>', unsafe_allow_html=True)
st.title("Visão geral de vendas")
st.markdown('<p class="hero-copy">Transformando dados comerciais em decisões mais inteligentes.</p>', unsafe_allow_html=True)

if filtered.empty:
    st.warning("Nenhum resultado encontrado para os filtros selecionados.")
    st.stop()

revenue = filtered["revenue"].sum()
profit = filtered["profit"].sum()
orders = filtered["order_id"].nunique()
ticket = revenue / orders

col1, col2, col3, col4 = st.columns(4)
col1.metric("Faturamento", brl(revenue), f"{len(filtered)} itens")
col2.metric("Lucro", brl(profit), f"{profit / revenue:.1%} margem")
col3.metric("Pedidos", f"{orders:,}".replace(",", "."), f"{filtered['units'].sum()} unidades")
col4.metric("Ticket médio", brl(ticket))

monthly = filtered.groupby("month", as_index=False).agg(revenue=("revenue", "sum"), profit=("profit", "sum"))
category = filtered.groupby("category", as_index=False).agg(revenue=("revenue", "sum")).sort_values("revenue")

left, right = st.columns([1.7, 1])
with left:
    st.subheader("Evolução mensal")
    figure = go.Figure()
    figure.add_trace(go.Scatter(x=monthly["month"], y=monthly["revenue"], name="Faturamento", mode="lines+markers", line={"color": COLORS[0], "width": 3}))
    figure.add_trace(go.Scatter(x=monthly["month"], y=monthly["profit"], name="Lucro", mode="lines+markers", line={"color": COLORS[2], "width": 3}))
    figure.update_layout(margin=dict(l=10, r=10, t=20, b=10), height=340, paper_bgcolor="white", plot_bgcolor="white", hovermode="x unified", legend_orientation="h")
    st.plotly_chart(figure, use_container_width=True)

with right:
    st.subheader("Vendas por categoria")
    figure = px.bar(category, x="revenue", y="category", orientation="h", color="category", color_discrete_sequence=COLORS)
    figure.update_layout(showlegend=False, margin=dict(l=10, r=10, t=20, b=10), height=340, paper_bgcolor="white", plot_bgcolor="white", xaxis_title=None, yaxis_title=None)
    st.plotly_chart(figure, use_container_width=True)

region_data = filtered.groupby("region", as_index=False).agg(revenue=("revenue", "sum"), profit=("profit", "sum"))
seller_data = filtered.groupby("seller", as_index=False).agg(revenue=("revenue", "sum"), orders=("order_id", "nunique"), profit=("profit", "sum")).sort_values("revenue", ascending=False)

left, right = st.columns([1, 1.7])
with left:
    st.subheader("Participação regional")
    figure = px.pie(region_data, names="region", values="revenue", hole=.62, color_discrete_sequence=COLORS)
    figure.update_layout(margin=dict(l=10, r=10, t=20, b=10), height=350, paper_bgcolor="white", legend_orientation="h")
    st.plotly_chart(figure, use_container_width=True)
with right:
    st.subheader("Ranking de vendedores")
    display = seller_data.rename(columns={"seller": "Vendedor", "revenue": "Faturamento", "orders": "Pedidos", "profit": "Lucro"})
    st.dataframe(
        display,
        hide_index=True,
        use_container_width=True,
        column_config={
            "Faturamento": st.column_config.NumberColumn(format="R$ %.2f"),
            "Lucro": st.column_config.NumberColumn(format="R$ %.2f"),
            "Pedidos": st.column_config.NumberColumn(format="%d"),
        },
    )

with st.expander("Explorar dados detalhados"):
    st.dataframe(filtered.sort_values("date", ascending=False), hide_index=True, use_container_width=True)
    st.download_button("Baixar dados filtrados em CSV", filtered.to_csv(index=False).encode("utf-8"), "vendas_filtradas.csv", "text/csv")
