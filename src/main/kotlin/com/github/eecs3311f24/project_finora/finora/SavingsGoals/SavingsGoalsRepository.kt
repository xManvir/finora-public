package com.github.eecs3311f24.project_finora.finora.SavingsGoals

import org.springframework.data.jpa.repository.JpaRepository

interface SavingsGoalsRepository : JpaRepository<SavingsGoal, Long> {
    fun findByUserId(userId: String): List<SavingsGoal>
}
