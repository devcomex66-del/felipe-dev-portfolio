# FinanSee API

API REST para controle de receitas e despesas, criada com Java 21 e Spring Boot 4.1.

## Diferenciais

- Arquitetura em camadas e DTOs imutáveis
- Validação de entrada e erros padronizados
- Filtro de transações por período
- Resumo de receitas, despesas e saldo
- H2 para desenvolvimento e PostgreSQL via Docker
- Health check com Spring Actuator

## Executar

Requisitos: JDK 21. O Maven Wrapper já está incluído.

```bash
./mvnw spring-boot:run
```

No Windows: `mvnw.cmd spring-boot:run`.

A API fica em `http://localhost:8080/api/transactions` e o console H2 em `http://localhost:8080/h2-console`.

## Exemplo

```bash
curl -X POST http://localhost:8080/api/transactions \
  -H "Content-Type: application/json" \
  -d '{"description":"Freelance","amount":1500.00,"type":"INCOME","category":"Trabalho","date":"2026-07-22"}'
```

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/transactions` | Lista transações |
| GET | `/api/transactions?start=2026-07-01&end=2026-07-31` | Filtra por período |
| GET | `/api/transactions/summary` | Calcula o resumo |
| POST | `/api/transactions` | Cria uma transação |
| PUT | `/api/transactions/{id}` | Atualiza uma transação |
| DELETE | `/api/transactions/{id}` | Exclui uma transação |

## Produção com PostgreSQL

```bash
docker compose up -d
set DB_URL=jdbc:postgresql://localhost:5432/finansee
set DB_USER=finansee
set DB_PASSWORD=finansee
mvnw.cmd spring-boot:run
```
