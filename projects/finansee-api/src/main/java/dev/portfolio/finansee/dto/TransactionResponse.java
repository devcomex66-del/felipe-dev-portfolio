package dev.portfolio.finansee.dto;

import dev.portfolio.finansee.domain.*;
import java.math.BigDecimal;
import java.time.*;

public record TransactionResponse(String id, String description, BigDecimal amount, TransactionType type, String category, LocalDate date, LocalDateTime createdAt) {
    public static TransactionResponse from(Transaction t){ return new TransactionResponse(t.getId(),t.getDescription(),t.getAmount(),t.getType(),t.getCategory(),t.getDate(),t.getCreatedAt()); }
}
