package dev.portfolio.finansee.dto;

import dev.portfolio.finansee.domain.TransactionType;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
    @NotBlank @Size(max=100) String description,
    @NotNull @DecimalMin(value="0.01") BigDecimal amount,
    @NotNull TransactionType type,
    @NotBlank @Size(max=40) String category,
    @NotNull LocalDate date
) {}
