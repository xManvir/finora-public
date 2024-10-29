package com.github.eecs3311f24.project_finora.finora.auth.user

import jakarta.persistence.*
import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.crypto.factory.PasswordEncoderFactories
import org.springframework.security.crypto.password.PasswordEncoder
import kotlin.jvm.JvmName
import kotlin.jvm.Transient

@Entity
internal class UserEntity(

    @Column(unique = true)
    @get:JvmName("getUsernameGenerated")
    var username: String,
    hashedPassword: String,
    @OneToMany
    @get:JvmName("getAuthoritiesGenerated")
    @Transient //TODO: Fix so it's working without this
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

    private companion object PasswordHasher {
        val encoder: PasswordEncoder = PasswordEncoderFactories.createDelegatingPasswordEncoder()
    }


    /**
     * Set by Hibernate through reflection
     */
    @Id
    @GeneratedValue
    override val id: Long? = null

    var hashedPassword = hashedPassword
        set(value) {
            encoder.encode(value)
        }

    @Transient
    var hidePassword = false

    override fun getAuthorities() = authorities.toMutableSet()

    override fun getPassword() = when (hidePassword) {
        true -> null
        false -> hashedPassword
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

}
