package com.github.eecs3311f24.project_finora.finora.auth.registration

import com.fasterxml.jackson.annotation.JsonProperty
import java.io.Serializable

sealed interface RegistrationResponse : Serializable

internal class ResponseOk : RegistrationResponse

internal class ResponseError(@JsonProperty val message: String) : RegistrationResponse
