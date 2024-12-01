package com.github.eecs3311f24.project_finora.finora.Accounts

import jakarta.persistence.ElementCollection
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.Id
import jakarta.persistence.Inheritance
import jakarta.persistence.MappedSuperclass
import jakarta.persistence.Table

@MappedSuperclass
sealed class Account(var name : String) {
    @Id
    val id : Long = 0;
    val value : Double = 0.0;
}

@Entity
class AccountEntity(
    val userId : Long,
    name: String,
    @ElementCollection
    val subAccounts : MutableSet<SubAccountEntity> = emptySet<SubAccountEntity>().toMutableSet(),
) : Account(name)

@Entity
class SubAccountEntity(name : String) : Account(name)
