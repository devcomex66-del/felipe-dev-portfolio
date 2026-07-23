package dev.portfolio.finansee.service;

import dev.portfolio.finansee.domain.*;
import dev.portfolio.finansee.dto.*;
import dev.portfolio.finansee.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class TransactionService {
    private final TransactionRepository repository;
    public TransactionService(TransactionRepository repository){this.repository=repository;}
    @Transactional(readOnly=true) public List<TransactionResponse> list(LocalDate start, LocalDate end){
        var data=(start!=null&&end!=null)?repository.findByDateBetweenOrderByDateDesc(start,end):repository.findAll();
        return data.stream().map(TransactionResponse::from).toList();
    }
    @Transactional public TransactionResponse create(TransactionRequest r){return TransactionResponse.from(repository.save(new Transaction(r.description(),r.amount(),r.type(),r.category(),r.date())));}
    @Transactional public TransactionResponse update(String id, TransactionRequest r){var t=find(id);t.update(r.description(),r.amount(),r.type(),r.category(),r.date());return TransactionResponse.from(t);}
    @Transactional public void delete(String id){repository.delete(find(id));}
    @Transactional(readOnly=true) public SummaryResponse summary(){
        var income=repository.findAll().stream().filter(t->t.getType()==TransactionType.INCOME).map(Transaction::getAmount).reduce(BigDecimal.ZERO,BigDecimal::add);
        var expenses=repository.findAll().stream().filter(t->t.getType()==TransactionType.EXPENSE).map(Transaction::getAmount).reduce(BigDecimal.ZERO,BigDecimal::add);
        return new SummaryResponse(income,expenses,income.subtract(expenses));
    }
    private Transaction find(String id){return repository.findById(id).orElseThrow(()->new ResourceNotFoundException("Transação não encontrada"));}
}
