package com.github.eecs3311f24.project_finora.finora.auth.user

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import org.springframework.data.repository.CrudRepository
import org.springframework.stereotype.Repository

@AuthPackage
@Repository
internal interface UserRepository : CrudRepository<UserEntity, Long> {

    fun findByUsernameIgnoreCase(username: String): UserEntity?

    fun existsByUsernameIgnoreCase(username: String): Boolean

}
