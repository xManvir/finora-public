package com.github.eecs3311f24.project_finora.finora.Accounts

import jakarta.persistence.Column
import jakarta.persistence.ElementCollection
import jakarta.persistence.Entity
import jakarta.persistence.Enumerated
import jakarta.persistence.GeneratedValue
import jakarta.persistence.Id
import jakarta.persistence.Inheritance
import jakarta.persistence.MappedSuperclass
import jakarta.persistence.Table

@Entity
@Inheritance
class Account(var name : String) {
    @Id
    @GeneratedValue
    val id : Long = 0;
    var value : Double = 0.0;
}

@Entity
class AccountEntity(
    val userId : Long,
    name: String,
    @Enumerated
    @Column(nullable = true)
    val flag: AccountFlag? = null,
    @ElementCollection
    val subAccounts : MutableList<SubAccountEntity> = emptyList<SubAccountEntity>().toMutableList(),
) : Account(name)

@Entity
class SubAccountEntity(name : String) : Account(name)

enum class AccountFlag {
    DEFAULT_SAVINGS
}
