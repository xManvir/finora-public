package com.github.eecs3311f24.project_finora.finora.auth.user

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.stereotype.Service

/**
 * Used by spring security
 */
@Service
class FinoraUserDetailsService : UserDetailsService {

    @Autowired
    private lateinit var userAuth: UserAuthDAO

    override fun loadUserByUsername(username: String): UserDetails {
        return userAuth.getUserByUsername(username)
            ?: throw UsernameNotFoundException(username)
    }

}
