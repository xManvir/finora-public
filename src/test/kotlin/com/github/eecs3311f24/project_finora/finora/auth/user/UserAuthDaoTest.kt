package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.transaction.annotation.Transactional
import kotlin.test.Test
import kotlin.test.assertEquals

@AuthPackage
@SpringBootTest
@Transactional
internal class UserAuthDaoTest(@Autowired var dao: PrivilegedUserAuthDAO) {

    fun addUser(username: String, password: String) {
        val buildResult = UserEntity.build(username, password);
        assert(buildResult is UserCreationResult.Ok)
        dao.createNewUser((buildResult as UserCreationResult.Ok).user)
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
        assert(invalidUsername is UserCreationResult.Err)
    }

    @Test
    fun test_createUserPasswordTooShort() {
        val passwordTooShort = UserEntity.build("User531", "12345")
        assert(passwordTooShort is UserCreationResult.Err)
    }
}
