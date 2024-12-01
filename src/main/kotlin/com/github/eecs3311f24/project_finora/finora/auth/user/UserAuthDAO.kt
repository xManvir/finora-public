package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.UserInitializer
import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.context.annotation.Primary
import org.springframework.data.repository.findByIdOrNull
import org.springframework.http.HttpStatus
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.stereotype.Component
import org.springframework.web.server.ResponseStatusException

/**
 * Data access object for user authentication.
 */
@Component
interface UserAuthDAO {
    fun doesUserExist(username: String): Boolean
    fun doesUserIdExist(id: Long): Boolean
    fun getUserByUsername(username: String): UserDetailsWithId?
    fun getUserById(id: Long): UserDetailsWithId?
    fun getCurrentUser(): UserDetailsWithId?
    fun getCurrentUserName(): String?
}

/**
 * Used for modifying user auth information
 */
@AuthPackage
@Component
internal interface PrivilegedUserAuthDAO : UserAuthDAO {
    fun getUserEntityByUsername(username: String): UserEntity?
    fun getUserEntityById(id: Long): UserEntity?
    fun createNewUser(newUser: UserEntity): CreateUserStatus
    fun updateUserDetails(editedUser: UserEntity)
}

@AuthPackage
internal enum class CreateUserStatus(val message: String) {
    SUCCESS("User successfully created."),
    USERNAME_ALREADY_EXISTS("Error: Username already exists.")
}

@AuthPackage
@Component
@Primary
private class UserAuthDAOImplementation @Autowired constructor(private val repository: UserRepository,
    @Autowired private val userInitializer: UserInitializer) : PrivilegedUserAuthDAO {

    override fun getCurrentUserName(): String? {
        return SecurityContextHolder.getContext().authentication?.name
    }

    override fun getUserEntityByUsername(username: String): UserEntity? {
        return repository.findByUsernameIgnoreCase(username)
    }

    override fun getUserEntityById(id: Long): UserEntity? {
        return repository.findByIdOrNull(id)
    }

    override fun createNewUser(newUser: UserEntity): CreateUserStatus {
        if (doesUserExist(newUser.username)) return CreateUserStatus.USERNAME_ALREADY_EXISTS
        repository.save(newUser)
        val newId : Long = this.getUserEntityByUsername(newUser.username)?.id ?:
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Error getting user id of newly created user")
        userInitializer.initUser(newId)
        return CreateUserStatus.SUCCESS
    }

    override fun updateUserDetails(editedUser: UserEntity) {
        repository.save(editedUser)
    }

    override fun doesUserExist(username: String): Boolean {
        return (repository.existsByUsernameIgnoreCase(username))
    }

    override fun doesUserIdExist(id: Long): Boolean {
        return repository.existsById(id)
    }

    override fun getUserByUsername(username: String): UserDetailsWithId? {
        return getUserEntityByUsername(username)
    }

    override fun getUserById(id: Long): UserDetailsWithId? {
        return getUserEntityById(id)
    }

    override fun getCurrentUser(): UserDetailsWithId? {
        return getUserByUsername(getCurrentUserName().orEmpty())
    }


}
