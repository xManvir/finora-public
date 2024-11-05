package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.crypto.factory.PasswordEncoderFactories
import org.springframework.security.crypto.password.PasswordEncoder
import kotlin.test.Test
import kotlin.test.assertEquals

@AuthPackage
@SpringBootTest
internal class UserEntityTest() {

    val passwordEncoder: PasswordEncoder = PasswordEncoderFactories.createDelegatingPasswordEncoder()

    @Test
    fun test_createUser01() {
        val result = UserEntity.build("user123456", "123456")
        assert(result.isSuccess)
        val entity = result.getOrThrow()
        assertEquals("user123456", entity.username)
        assert(passwordEncoder.matches("123456", entity.hashedPassword))
    }

}
