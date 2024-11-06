package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import kotlin.test.Test
import kotlin.test.assertEquals

@AuthPackage
@SpringBootTest
internal class UserAuthDaoTest(@Autowired var dao: PrivilegedUserAuthDAO) {

    fun addUser(username: String, password: String) {
        dao.createNewUser(UserEntity.build(username, password).getOrThrow())
    }

    fun addUsers() {
        addUser("user123", "123456")
        addUser("test_these-chars", "0asf=-bks34 ';lsa")
        addUser("somebody", "9+321dg")
    }

    @Test
    fun test_userDaoRetrieval() {
        addUsers()
        val user1 = dao.getUserEntityByUsername("test_these-chars")!!
        assertEquals("test_these-chars", user1.username)
    }

    @Test
    fun test_createUserInvalidUsername() {
        val invalidUsername = UserEntity.build("Invalid-Chars:.,", "123456")
        assert(invalidUsername.isFailure)
    }

    @Test
    fun test_createUserPasswordTooShort() {
        val passwordTooShort = UserEntity.build("User531", "12345")
        assert(passwordTooShort.isFailure)
    }
}
