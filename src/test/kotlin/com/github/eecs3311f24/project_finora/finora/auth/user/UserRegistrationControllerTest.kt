package com.github.eecs3311f24.project_finora.finora.auth.user;

import com.github.eecs3311f24.project_finora.finora.auth.AuthPackage
import com.github.eecs3311f24.project_finora.finora.auth.registration.RegistrationRequest
import com.github.eecs3311f24.project_finora.finora.auth.registration.UserRegistrationController
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.http.HttpStatusCode
import org.springframework.http.ResponseEntity
import org.springframework.transaction.annotation.Transactional
import java.io.Serializable
import kotlin.test.Test
import kotlin.test.assertEquals

@SpringBootTest
@AuthPackage
@Transactional
class UserRegistrationControllerTest(
    @Autowired val controller: UserRegistrationController,
    @Autowired val dao: UserAuthDAO,
) {

    fun getValidRequests(): List<RegistrationRequest> {
        return listOf(
            RegistrationRequest("user129", "4310jfioal"),
            RegistrationRequest("as09jg4ioal", "sua213"),
            RegistrationRequest("us03kvha-_d82kf", "635as4g98sd4g6as4e86sd4g56asg45as6")
        )
    }

    fun getInvalidRequests(): List<RegistrationRequest> {
        return listOf(
            RegistrationRequest("as3", "sdagiop4nmraop"),
            RegistrationRequest("asfoinas", "saso"),
            RegistrationRequest("asefds;a", "asg4oianssfd"),
            RegistrationRequest("asdga", "90sf3")
        )
    }

    fun handleRegistrations(input: Collection<RegistrationRequest>): Collection<ResponseEntity<Serializable>> {
        return input.map { req -> controller.handleUserRegistration(req) }
    }

    @Test
    fun test_validUserRegister01() {
        val requests = getValidRequests()
        handleRegistrations(requests)
            .forEach { res -> assertEquals(HttpStatusCode.valueOf(200), res.statusCode) }
        requests.forEach { req -> assert(dao.doesUserExist(req.username)) }
        // Already registered, conflict
        requests.map { req -> controller.handleUserRegistration(req) }
            .forEach { res -> assertEquals(HttpStatusCode.valueOf(409), res.statusCode) }
    }

    @Test
    fun test_invalidUserRegister01() {
        val requests = getInvalidRequests()
        handleRegistrations(requests).forEach { res -> assertEquals(HttpStatusCode.valueOf(400), res.statusCode) }
    }

}
