package com.github.eecs3311f24.project_finora.finora.SavingsGoals

import jakarta.persistence.*

@Entity
@Table(name = "savings_goals")
data class SavingsGoal(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @Column(nullable = false)
    val userId: String,

    @Column(nullable = false)
    var title: String,

    @Column(nullable = true)
    var description: String = "",

    @Column(nullable = false)
    var target: Double,

    @Column(nullable = false)
    var current: Int = 0,
)
