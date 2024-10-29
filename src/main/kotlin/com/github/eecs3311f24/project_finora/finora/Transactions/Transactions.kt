package com.github.eecs3311f24.project_finora.finora.Transactions

import jakarta.persistence.*

@Entity
@Table(name = "transactions")
class Transactions (
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val expenseId: Long = 0,
    val userId: String,
    val amount: Double,
    val category: String,
    val date: String,
    val description: String?= null,
){
}
