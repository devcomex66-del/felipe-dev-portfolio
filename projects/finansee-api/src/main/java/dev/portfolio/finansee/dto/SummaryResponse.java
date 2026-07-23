package dev.portfolio.finansee.dto;
import java.math.BigDecimal;
public record SummaryResponse(BigDecimal income, BigDecimal expenses, BigDecimal balance) {}
