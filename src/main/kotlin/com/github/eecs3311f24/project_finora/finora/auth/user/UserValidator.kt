package com.github.eecs3311f24.project_finora.finora.auth.user

import jakarta.validation.Constraint
import jakarta.validation.Payload
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size
import kotlin.reflect.KClass

/**
 * Contains constraint definitions for validating a user's authentication information.
 *
 * @see Constraint
 */

const val minMaxCharStr = "must be between {min} and {max} characters"
const val validationFailedStr = "validation failed"

@Pattern(regexp = "[a-zA-Z0-9-_]*", message = "Username can only contain alphanumeric characters, '-' and '_'.")
@Size(min = 6, max = 32, message = "Username $minMaxCharStr.")
@Constraint(validatedBy = [])
annotation class ValidUsername(
    /**
     * These are needed for each [Constraint] annotation, and java compatibility.
     */
    @get:JvmName("message")
    val message: String = "Username $validationFailedStr.",
    @get:JvmName("groups")
    val groups: Array<KClass<Any>> = [],
    @get:JvmName("payload")
    val payload: Array<KClass<Payload>> = []
)

@Size(min = 6, max = 128, message = "Password $minMaxCharStr.")
@Constraint(validatedBy = [])
annotation class ValidPassword(
    @get:JvmName("message")
    val message: String = "Username $validationFailedStr.",
    @get:JvmName("groups")
    val groups: Array<KClass<Any>> = [],
    @get:JvmName("payload")
    val payload: Array<KClass<Payload>> = []
)
