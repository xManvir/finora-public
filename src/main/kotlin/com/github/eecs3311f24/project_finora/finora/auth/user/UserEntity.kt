package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import jakarta.persistence.*
import jakarta.validation.ConstraintViolation
import jakarta.validation.Validation
import jakarta.validation.Validator
import jakarta.validation.executable.ExecutableValidator
import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.crypto.factory.PasswordEncoderFactories
import org.springframework.security.crypto.password.PasswordEncoder
import kotlin.jvm.Transient
import kotlin.reflect.jvm.javaConstructor

@AuthPackage
@Entity
@Table(name = "AUTH")
internal class UserEntity private constructor(

    @ValidUsername
    @Column(unique = true, nullable = false)
    @get:JvmName("getUsernameGenerated")
    var username: String,

    @ValidPassword
    password: String,

    @ElementCollection(targetClass = GrantedAuthority::class, fetch = FetchType.EAGER)
    @Convert(converter = GrantedAuthorityConverter::class)
    @CollectionTable(name = "AUTH_AUTHORITIES")
    @Column(nullable = false)
    @get:JvmName("getAuthoritiesGenerated")
    var authorities: MutableSet<GrantedAuthority> = mutableSetOf(SimpleGrantedAuthority("USER")),

    @Column
    @get:JvmName("getAccountNonExpiredGenerated")
    var accountNonExpired: Boolean = true,

    @Column
    @get:JvmName("getAccountNonLockedGenerated")
    var accountNonLocked: Boolean = true,

    @Column
    @get:JvmName("getCredentialsNonExpiredGenerated")
    var credentialsNonExpired: Boolean = true,

    @Column
    @get:JvmName("getEnabledGenerated")
    var enabled: Boolean = true,

    ) : UserDetailsWithId {

    /**
     * Set by Hibernate through reflection
     */
    @Id
    @GeneratedValue
    override val id: Long? = null

    @Column(nullable = false)
    var hashedPassword: String = passwordEncoder.encode(password)
        protected set(@ValidPassword value) {
            passwordEncoder.encode(value)
        }

    @Transient
    var hidePassword = false

    override fun getAuthorities() = authorities

    override fun getPassword() = when (hidePassword) {
        true -> null
        false -> hashedPassword
    }

    fun setPassword(value: String) {
        // TODO
    }

    override fun getUsername() = username
    override fun isAccountNonExpired() = accountNonExpired
    override fun isAccountNonLocked() = accountNonLocked
    override fun isCredentialsNonExpired() = credentialsNonExpired
    override fun isEnabled() = enabled
    override fun eraseCredentials() {
        hidePassword = true
    }

    override fun isPasswordSet(): Boolean {
        return !hidePassword
    }

    override fun isIdSet(): Boolean = true


    companion object {

        private val passwordEncoder: PasswordEncoder = PasswordEncoderFactories.createDelegatingPasswordEncoder()

        private val validator: Validator = Validation.buildDefaultValidatorFactory().validator

        private val executableValidator: ExecutableValidator =
            Validation.buildDefaultValidatorFactory().validator.forExecutables()

        /**
         * Builder
         *
         */
        fun build(
            username: String, rawPassword: String,
            authorities: MutableSet<GrantedAuthority> = mutableSetOf(SimpleGrantedAuthority("USER")),
            accountNonExpired: Boolean = true, accountNonLocked: Boolean = true, credentialsNonExpired: Boolean = true,
            enabled: Boolean = true,
        ): UserCreationResult {
            val violations = executableValidator.validateConstructorParameters(
                ::UserEntity::javaConstructor.get(),
                listOf(
                    username, rawPassword, authorities, accountNonExpired,
                    accountNonLocked, credentialsNonExpired, enabled
                ).toTypedArray()
            )
            if (violations.isEmpty()) return UserCreationResult.Ok(
                UserEntity(
                    username, rawPassword, authorities, accountNonExpired,
                    accountNonLocked, credentialsNonExpired, enabled
                )
            )
            return UserCreationResult.Err(violations)
        }
    }

}

@AuthPackage
internal sealed interface UserCreationResult {
    data class Ok(val user : UserEntity) : UserCreationResult
    data class Err(val errors: Set<ConstraintViolation<UserEntity>>) : UserCreationResult {
        fun getMessages(): String {
            val constraintMessages =  errors.map { v -> v.message }
            return constraintMessages.joinToString(separator = "\n")
        }
    }
}

@Converter
private class GrantedAuthorityConverter : AttributeConverter<GrantedAuthority, String> {
    override fun convertToDatabaseColumn(attribute: GrantedAuthority): String {
        return attribute.toString()
    }

    override fun convertToEntityAttribute(dbData: String): GrantedAuthority {
        return SimpleGrantedAuthority(dbData)
    }

}
