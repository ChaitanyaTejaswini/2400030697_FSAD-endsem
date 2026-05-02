package com.klef.fsad.exam;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ClientDemo {

    @PersistenceContext
    private EntityManager em;

    // I. Insert using persistent object
    @Transactional
    public Payment insertPayment(Payment p) {
        em.persist(p);
        return p;
    }

    // II. Delete by ID using HQL named parameter
    @Transactional
    public String deleteById(Long id) {
        int rows = em.createQuery("DELETE FROM Payment p WHERE p.id = :id")
                     .setParameter("id", id)
                     .executeUpdate();
        return rows > 0 ? "Deleted successfully" : "Record not found";
    }

    // Fetch all payments using HQL
    public List<Payment> getAllPayments() {
        return em.createQuery("FROM Payment", Payment.class).getResultList();
    }
}
