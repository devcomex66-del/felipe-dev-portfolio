# Felipe — Portfólio de Desenvolvimento

Portfólio profissional com projetos em Java, Python, JavaScript e desenvolvimento Web.

## Projetos

| Projeto | Tecnologia | Descrição |
|---|---|---|
| [TaskFlow](projects/taskflow) | JavaScript | Gerenciador de tarefas com filtros e persistência local |
| [FinanSee](projects/finansee-api) | Java | [Aplicação pública](https://finansee-api-felipe.onrender.com/) com Spring Boot, JPA e dashboard |
| [Insight Sales](projects/insight-sales) | Python | [Dashboard público](https://felipe-dev-portfolio-eq4jdivn3iqrxdhitnr7ns.streamlit.app/) de análise de vendas com Pandas e Streamlit |
| [Nexo Studio](projects/nexo-studio) | Web | Landing page responsiva, animada e acessível |

## Estrutura

```text
.
├── index.html                 # Portfólio principal
├── styles.css
├── app.js
└── projects/
    ├── taskflow/
    ├── finansee-api/
    ├── insight-sales/
    └── nexo-studio/
```

## Executar o portfólio

Abra `index.html` ou inicie um servidor estático:

```bash
npx serve .
```

Cada projeto possui seu próprio README com instruções e decisões técnicas.

## Publicação

- O portfólio, TaskFlow e Nexo Studio são publicados automaticamente pelo GitHub Pages.
- O `render.yaml` configura a API FinanSee e um PostgreSQL no Render.
- O Insight Sales pode ser publicado no Streamlit Community Cloud usando `projects/insight-sales/app.py` como arquivo principal.

## Contato

Os links profissionais e o e-mail serão atualizados antes da divulgação final.
