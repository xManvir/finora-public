package com.github.eecs3311f24.project_finora.finora.Transactions

import com.fasterxml.jackson.annotation.JsonProperty

data class TransactionsSetRequest(
    @JsonProperty("userId")
    val userId: String,

    @JsonProperty("amount")
    val amount: Number,

    @JsonProperty("category")
    val category: String,

    @JsonProperty("date")
    val date: String,

    @JsonProperty("description")
    val description: String,
)
