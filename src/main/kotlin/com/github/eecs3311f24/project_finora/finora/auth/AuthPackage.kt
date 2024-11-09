package com.github.eecs3311f24.project_finora.finora.auth

/**
 * Used for package privacy. Kotlin lacks package private, this serves as an alternative.
 *
 * Use `@AuthPackage` for code that should not be accessible outside the 'auth' package
 * Use `@OptIn(AuthPackage::class)` for classes that should have access to package private
 * auth classes but shouldn't be labeled as `@AuthPackage`.
 */
@RequiresOptIn(message = "For use internally in auth package")
annotation class AuthPackage
