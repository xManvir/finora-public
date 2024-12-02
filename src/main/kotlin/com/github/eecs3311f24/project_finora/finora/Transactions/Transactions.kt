package com.github.eecs3311f24.project_finora.finora.Transactions

import jakarta.persistence.*

@Entity
@Table(name = "transactions")
class Transactions (
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val transactionId: Long = 0,
    var userId: String,
    var amount: Double,
    var category: String,
    var date: String,
    var description: String?= null,
    var account: Long? = null
){
}
