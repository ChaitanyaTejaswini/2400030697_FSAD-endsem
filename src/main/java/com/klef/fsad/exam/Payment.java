package com.klef.fsad.exam;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private LocalDate date;
    private String status;
    private Double amount;
    private String method;

    public Payment() {}

    public Payment(String name, LocalDate date, String status, Double amount, String method) {
        this.name = name;
        this.date = date;
        this.status = status;
        this.amount = amount;
        this.method = method;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public LocalDate getDate() { return date; }
    public String getStatus() { return status; }
    public Double getAmount() { return amount; }
    public String getMethod() { return method; }

    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setDate(LocalDate date) { this.date = date; }
    public void setStatus(String status) { this.status = status; }
    public void setAmount(Double amount) { this.amount = amount; }
    public void setMethod(String method) { this.method = method; }
}
