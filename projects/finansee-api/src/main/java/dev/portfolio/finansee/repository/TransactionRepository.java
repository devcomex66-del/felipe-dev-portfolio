package dev.portfolio.finansee.repository;
import dev.portfolio.finansee.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
public interface TransactionRepository extends JpaRepository<Transaction,String> {
    List<Transaction> findByDateBetweenOrderByDateDesc(LocalDate start, LocalDate end);
}
