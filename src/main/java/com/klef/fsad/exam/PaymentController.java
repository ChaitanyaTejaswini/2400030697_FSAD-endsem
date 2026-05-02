package com.klef.fsad.exam;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    @Autowired
    private ClientDemo clientDemo;

    @PostMapping
    public Payment insert(@RequestBody Payment payment) {
        return clientDemo.insertPayment(payment);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        return clientDemo.deleteById(id);
    }

    @GetMapping
    public List<Payment> getAll() {
        return clientDemo.getAllPayments();
    }
}
