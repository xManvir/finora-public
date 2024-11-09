package com.github.eecs3311f24.project_finora.finora.auth.registration

import com.fasterxml.jackson.annotation.JsonProperty

data class RegistrationRequest(
    @JsonProperty
    val username: String,
    @JsonProperty
    val password: String,
)
