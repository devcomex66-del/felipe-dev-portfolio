package dev.portfolio.finansee.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;
    @Column(nullable = false, length = 100) private String description;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal amount;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private TransactionType type;
    @Column(nullable = false, length = 40) private String category;
    @Column(nullable = false) private LocalDate date;
    @Column(nullable = false, updatable = false) private LocalDateTime createdAt;

    protected Transaction() {}
    public Transaction(String description, BigDecimal amount, TransactionType type, String category, LocalDate date) {
        this.description=description; this.amount=amount; this.type=type; this.category=category; this.date=date; this.createdAt=LocalDateTime.now();
    }
    public void update(String description, BigDecimal amount, TransactionType type, String category, LocalDate date) { this.description=description; this.amount=amount; this.type=type; this.category=category; this.date=date; }
    public String getId(){return id;} public String getDescription(){return description;} public BigDecimal getAmount(){return amount;} public TransactionType getType(){return type;} public String getCategory(){return category;} public LocalDate getDate(){return date;} public LocalDateTime getCreatedAt(){return createdAt;}
}
