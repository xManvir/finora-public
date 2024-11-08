package com.github.eecs3311f24.project_finora.finora.auth.registration

import com.fasterxml.jackson.annotation.JsonIgnore
import com.fasterxml.jackson.annotation.JsonProperty
import org.springframework.http.HttpStatus
import org.springframework.http.HttpStatusCode
import org.springframework.http.ResponseEntity
import java.io.Serializable

internal abstract class RegistrationResponse(
    @JsonIgnore
    val statusCode: HttpStatusCode,
) : Serializable {
    @JsonIgnore
    fun getResponse(): ResponseEntity<Serializable> {
        return ResponseEntity(this, statusCode)
    }

    internal abstract class ResponseError(@JsonProperty val message: String, statusCode: HttpStatusCode) :
        RegistrationResponse(statusCode)

    internal class Ok() : RegistrationResponse(HttpStatus.OK)

    internal class UsernameTaken :
        ResponseError(statusCode = HttpStatus.CONFLICT, message = "Username has already been taken.")

    internal class BadArgument(message: String) : ResponseError(statusCode = HttpStatus.BAD_REQUEST, message = message)

}
