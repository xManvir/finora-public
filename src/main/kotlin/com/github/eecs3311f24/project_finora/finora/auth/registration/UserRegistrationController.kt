package com.github.eecs3311f24.project_finora.finora.auth.registration

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import com.github.eecs3311f24.project_finora.finora.auth.user.PrivilegedUserAuthDAO
import com.github.eecs3311f24.project_finora.finora.auth.user.UserEntity
import jakarta.validation.Validator
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatusCode
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@OptIn(AuthPackage::class)
@RestController
@RequestMapping("/auth/registration")
class UserRegistrationController @Autowired internal constructor(
    private val userAuth: PrivilegedUserAuthDAO,
    private val validator: Validator
) {

    @PostMapping("")
    fun handleUserRegistration(@RequestBody request: RegistrationRequest): ResponseEntity<RegistrationResponse> {
        // TODO: Validate username and password, return 400 if bad
        val status = userAuth.createNewUser(UserEntity(request.username, request.password))
        return when (status) {
            PrivilegedUserAuthDAO.CreateUserStatus.SUCCESS -> ResponseEntity(ResponseOk(), HttpStatusCode.valueOf(201))
            PrivilegedUserAuthDAO.CreateUserStatus.USERNAME_ALREADY_EXISTS -> ResponseEntity(
                ResponseError("Username already exists"),
                HttpStatusCode.valueOf(409)
            )

            else -> ResponseEntity(ResponseError("Other error"), HttpStatusCode.valueOf(400))
        }
    }

}
