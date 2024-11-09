package com.github.eecs3311f24.project_finora.finora.auth.user

import org.springframework.security.core.CredentialsContainer
import org.springframework.security.core.userdetails.UserDetails

/**
 * Main interface used for user info outside of `auth.user` package. Immutable.
 */
interface UserDetailsWithId : UserDetails, CredentialsContainer {
    /**
     * The user id, or null if not set.
     */
    val id: Long?
    fun isPasswordSet(): Boolean
    fun isIdSet(): Boolean
}
