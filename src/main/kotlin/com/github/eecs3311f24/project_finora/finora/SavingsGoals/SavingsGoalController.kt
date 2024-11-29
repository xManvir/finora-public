package com.github.eecs3311f24.project_finora.finora.SavingsGoals

import org.springframework.web.bind.annotation.*
import org.springframework.http.ResponseEntity

@RestController
@RequestMapping("/api/savingsGoals")
@CrossOrigin(origins = ["http://localhost:3000"]) // Adjust origin as needed
class SavingsGoalsController(val savingsGoalRepo: SavingsGoalsRepository) {

    // Add a new savings goal
    @PostMapping
    fun addSavingsGoal(@RequestBody request: SavingsGoalRequest): ResponseEntity<String> {
        if (request.userId.isEmpty() || request.amount <= 0) {
            return ResponseEntity.badRequest().body("Invalid data")
        }

        val savingsGoal = SavingsGoals(
            userId = request.userId,
            title = request.title,
            description = request.description,
            target = request.amount,
            current = 0
        )
        savingsGoalRepo.save(savingsGoal)
        return ResponseEntity.ok("Savings goal recorded")
    }

    // Get all savings goals for a user
    @GetMapping("/{userId}")
    fun getSavingsGoalsByUser(@PathVariable userId: String): ResponseEntity<List<SavingsGoals>> {
        val goals = savingsGoalRepo.findByUserId(userId)
        return ResponseEntity.ok(goals)
    }

    // Update an existing savings goal
    @PutMapping("/{id}")
    fun updateSavingsGoal(
        @PathVariable id: Long,
        @RequestBody updatedGoal: SavingsGoalRequest
    ): ResponseEntity<SavingsGoals> {
        val existingGoal = savingsGoalRepo.findById(id)
        if (existingGoal.isPresent) {
            val goal = existingGoal.get().apply {
                title = updatedGoal.title
                description = updatedGoal.description
                target = updatedGoal.amount
            }
            savingsGoalRepo.save(goal)
            return ResponseEntity.ok(goal)
        }
        return ResponseEntity.notFound().build()
    }

    // Delete a savings goal
    @DeleteMapping("/{id}")
    fun deleteSavingsGoal(@PathVariable id: Long): ResponseEntity<String> {
        if (savingsGoalRepo.existsById(id)) {
            savingsGoalRepo.deleteById(id)
            return ResponseEntity.ok("Savings goal deleted")
        }
        return ResponseEntity.notFound().build()
    }
}

data class SavingsGoalRequest(
    val userId: String,
    val title: String,
    val description: String,
    val amount: Double
)
