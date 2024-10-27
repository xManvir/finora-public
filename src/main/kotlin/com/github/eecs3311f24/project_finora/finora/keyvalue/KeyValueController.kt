package com.github.eecs3311f24.project_finora.finora.keyvalue

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = ["http://localhost:3000"])
class KeyValueController(val repo: KeyValueRepository) {
    @GetMapping("/{key}")
    fun getValue(@PathVariable key: String): ResponseEntity<Map<String, String>> {
        val keyVal = repo.findById(key);
        val value = keyVal.orElseThrow {
            ResponseStatusException(HttpStatus.NOT_FOUND, "Key not found.")
        }.value
        return ResponseEntity.ok(mapOf("value" to value))
    }

    @PutMapping("/{key}")
    fun putValue(@PathVariable key: String, @RequestBody request: KeyValueSetRequest): ResponseEntity<String> {
        if(request.userId.isEmpty()){
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "UserID is required") //TESTING PURPOSES
        }
        println("Received request from userId: ${request.userId}")

        repo.save(KeyValue(key, request.value));
        return ResponseEntity.ok("Response recorded")
    }
}
