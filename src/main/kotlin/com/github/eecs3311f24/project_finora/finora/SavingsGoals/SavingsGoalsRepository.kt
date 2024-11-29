package com.github.eecs3311f24.project_finora.finora.SavingsGoals

import org.springframework.data.jpa.repository.JpaRepository

interface SavingsGoalsRepository : JpaRepository<SavingsGoals, Long> {
    fun findByUserId(userId: String): List<SavingsGoals>
}
