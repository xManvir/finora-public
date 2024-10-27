package com.github.eecs3311f24.project_finora.finora.keyvalue

import com.fasterxml.jackson.annotation.JsonProperty

data class KeyValueSetRequest(
    @JsonProperty("value")
    val value: String,

    @JsonProperty("userId")
    val userId: String //get userID to auth user request
)
