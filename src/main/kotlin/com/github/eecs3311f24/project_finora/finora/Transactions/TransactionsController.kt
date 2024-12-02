package com.github.eecs3311f24.project_finora.finora.Transactions

import org.springframework.data.domain.Sort
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = ["http://localhost:3000"])
class TransactionsController(val transactionRepo: TransactionsRepository) {
    @PostMapping
    fun addTransaction(@RequestBody request: TransactionRequest): ResponseEntity<String> {
        if (request.userId.isEmpty() ||
                        request.amount <= 0 ||
                        request.category.isEmpty() ||
                        request.date.isEmpty()
        ) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid data")
        }

        val transaction =
                Transactions(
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
        val transactions =
                transactionRepo.findByUserId(userId, Sort.by(Sort.Direction.DESC, "date"))
        return ResponseEntity.ok(transactions)
    }

    @PutMapping("/{transactionId}")
    fun updateTransaction(
            @PathVariable transactionId: Long,
            @RequestBody request: TransactionRequest
    ): ResponseEntity<String> {
        val existingTransaction = transactionRepo.findById(transactionId)

        if (existingTransaction.isPresent) {
            val transaction =
                    existingTransaction.get().apply {
                        this.amount = request.amount
                        this.category = request.category
                        this.date = request.date
                        this.description = request.description
                    }

            transactionRepo.save(transaction)
            return ResponseEntity.ok("Transaction updated successfully")
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found")
        }
    }

    @DeleteMapping("/{transactionId}")
    fun deleteTransaction(@PathVariable transactionId: Long): ResponseEntity<String> {
        return if (transactionRepo.existsById(transactionId)) {
            transactionRepo.deleteById(transactionId)
            ResponseEntity.ok("Transaction deleted successfully")
        } else {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found")
        }
    }
}

data class TransactionRequest(
        val userId: String,
        val amount: Double,
        val category: String,
        val date: String,
        val description: String? = null
)
