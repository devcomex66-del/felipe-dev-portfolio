package dev.portfolio.finansee.controller;

import dev.portfolio.finansee.dto.*;
import dev.portfolio.finansee.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.time.LocalDate;
import java.util.List;

@RestController @RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService service;
    public TransactionController(TransactionService service){this.service=service;}
    @GetMapping public List<TransactionResponse> list(@RequestParam(required=false) @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate start,@RequestParam(required=false) @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate end){return service.list(start,end);}
    @GetMapping("/summary") public SummaryResponse summary(){return service.summary();}
    @PostMapping public ResponseEntity<TransactionResponse> create(@Valid @RequestBody TransactionRequest request){var result=service.create(request);return ResponseEntity.created(URI.create("/api/transactions/"+result.id())).body(result);}
    @PutMapping("/{id}") public TransactionResponse update(@PathVariable String id,@Valid @RequestBody TransactionRequest request){return service.update(id,request);}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable String id){service.delete(id);}
}
