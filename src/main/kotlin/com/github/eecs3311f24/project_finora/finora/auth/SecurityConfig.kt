package com.github.eecs3311f24.project_finora.finora.auth

import com.github.eecs3311f24.project_finora.finora.auth.user.FinoraUserDetailsService
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.annotation.web.invoke
import org.springframework.security.web.SecurityFilterChain

/**
 * Class to configure spring security. Put relevant beans inside.
 */
@Configuration
@EnableWebSecurity
class SecurityConfig {

    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http {
            authorizeHttpRequests {
                authorize("/user", authenticated)
                authorize(anyRequest, permitAll)
            }
            formLogin { }
            cors { }
            csrf { disable() }
        }

        return http.build()
    }

    /**
     * Use FinoraUserDetailsService for auth
     */
    @Bean
    fun finoraUserDetailsService() = FinoraUserDetailsService()


}
