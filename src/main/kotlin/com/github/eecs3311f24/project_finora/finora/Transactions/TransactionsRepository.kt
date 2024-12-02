package com.github.eecs3311f24.project_finora.finora.Transactions

import com.github.eecs3311f24.project_finora.finora.Transactions.Transactions
import org.springframework.data.domain.Sort
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository

@Repository
interface TransactionsRepository : JpaRepository<Transactions, Long> {
    fun findByUserId(userId: String, sort: Sort): List<Transactions>
    fun findByAccount(account: Long, sort: Sort): List<Transactions>
}
