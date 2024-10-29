package com.github.eecs3311f24.project_finora.finora.Transactions

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = ["http://localhost:3000"])
class TransactionsController(val transactionRepo: TransactionsRepository) {
    @PostMapping
    fun addTransction(@RequestBody request: TransactionRequest): ResponseEntity<String> {
        if (request.userId.isEmpty() || request.amount <= 0 || request.category.isEmpty() || request.date.isEmpty()) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid data")
        }

        val transaction = Transactions(
            userId = request.userId,
            amount = request.amount,
            category = request.category,
            date = request.date,
            description = request.description
        )

        transactionRepo.save(transaction)
        return ResponseEntity.ok("Transactions recorded")
    }

    @GetMapping("/{userId}")
    fun getTransactionsByUser(@PathVariable userId: String): ResponseEntity<List<Transactions>> {
        val transactions = transactionRepo.findByUserId(userId)
        return ResponseEntity.ok(transactions)
    }
}

data class TransactionRequest(
    val userId: String,
    val amount: Double,
    val category: String,
    val date: String,
    val description: String? = null
)