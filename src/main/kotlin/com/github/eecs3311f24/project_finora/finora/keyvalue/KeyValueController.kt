package com.github.eecs3311f24.project_finora.finora.keyvalue

import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = ["http://localhost:3000"])
class KeyValueController(val repo: KeyValueRepository) {

    @GetMapping("/{key}")
    fun getValue(@PathVariable key: String): String {
        val keyVal = repo.findById(key);
        return keyVal.orElseThrow {
            ->
            ResponseStatusException(HttpStatus.NOT_FOUND, "Key not found.")
        }.value;
    }

    @PutMapping("/{key}")
    fun putValue(@PathVariable key: String, @RequestBody request: KeyValueSetRequest) {
        repo.save(KeyValue(key, request.value));
    }
}
