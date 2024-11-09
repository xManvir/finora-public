package com.github.eecs3311f24.project_finora.finora.auth.registration

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import com.github.eecs3311f24.project_finora.finora.auth.user.CreateUserStatus
import com.github.eecs3311f24.project_finora.finora.auth.user.PrivilegedUserAuthDAO
import com.github.eecs3311f24.project_finora.finora.auth.user.UserCreationResult
import com.github.eecs3311f24.project_finora.finora.auth.user.UserEntity
import jakarta.validation.Validator
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatusCode
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.io.Serializable

@OptIn(AuthPackage::class)
@RestController
@RequestMapping("/auth/registration")
class UserRegistrationController @Autowired internal constructor(
    private val userAuth: PrivilegedUserAuthDAO,
) {

    @PostMapping("")
    fun handleUserRegistration(@RequestBody request: RegistrationRequest): ResponseEntity<Serializable> {
        return registerUser(request.username, request.password).getResponse()
    }

    private fun registerUser(username: String, password: String): RegistrationResponse {
        return when (val creationResult = UserEntity.build(username, password)) {

            is UserCreationResult.Err ->
                RegistrationResponse.BadArgument(creationResult.getMessages())

            is UserCreationResult.Ok -> {
                val status = userAuth.createNewUser(creationResult.user)
                when (status) {
                    CreateUserStatus.SUCCESS -> RegistrationResponse.Ok()
                    CreateUserStatus.USERNAME_ALREADY_EXISTS -> RegistrationResponse.UsernameTaken()
                }
            }
        }
    }

}
