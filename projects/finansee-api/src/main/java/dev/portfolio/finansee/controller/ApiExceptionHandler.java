package dev.portfolio.finansee.controller;

import dev.portfolio.finansee.service.ResourceNotFoundException;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class) ResponseEntity<Map<String,Object>> notFound(ResourceNotFoundException e){return response(HttpStatus.NOT_FOUND,e.getMessage(),List.of());}
    @ExceptionHandler(MethodArgumentNotValidException.class) ResponseEntity<Map<String,Object>> invalid(MethodArgumentNotValidException e){var errors=e.getFieldErrors().stream().map(x->x.getField()+": "+x.getDefaultMessage()).toList();return response(HttpStatus.BAD_REQUEST,"Dados inválidos",errors);}
    private ResponseEntity<Map<String,Object>> response(HttpStatus status,String message,List<String> errors){var body=new LinkedHashMap<String,Object>();body.put("timestamp",Instant.now());body.put("status",status.value());body.put("message",message);body.put("errors",errors);return ResponseEntity.status(status).body(body);}
}
