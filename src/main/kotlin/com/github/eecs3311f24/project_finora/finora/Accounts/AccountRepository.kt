package com.github.eecs3311f24.project_finora.finora.Accounts

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.data.domain.Sort
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.repository.findByIdOrNull
import org.springframework.stereotype.Component

interface AccountRepository : JpaRepository<AccountEntity, Long> {
    fun findByUserId(userId: Long, sort: Sort): List<AccountEntity>
    fun findByUserIdAndName(userId: Long, name: String): Set<AccountEntity>
}

interface IAccountRepository : JpaRepository<Account, Long> {

}

fun <T, ID> JpaRepository<T, ID>.getByIdOrNull(id : ID) : T? {
    return try {
        this.getByIdOrNull(id)
    } catch (e : Exception) {
        null
    }
}

@Component
class AccountDao(@Autowired val accountRepo : AccountRepository, @Autowired val iRepo : IAccountRepository) {

    fun findById(accId : Long) : Account? {
        return iRepo.findByIdOrNull(accId)
    }

    fun findByUserId(userId: Long) : Collection<AccountEntity> {
        return accountRepo.findByUserId(userId, Sort.unsorted())
    }

    fun addAccount(acc : AccountEntity) : Result{
        if (accountRepo.findByUserIdAndName(acc.userId, acc.name).isNotEmpty()) return Result.Err.AccountAlreadyExists
        accountRepo.save(acc)
        return Result.Ok
    }
    fun findByUserIdAndName(userId: Long, name: String): Set<AccountEntity> {
        return accountRepo.findByUserIdAndName(userId, name)
    }

    fun addSubAccount(parentAccountId : Long, subAccountEntity: SubAccountEntity) : Result {
        val parent = accountRepo.getByIdOrNull(parentAccountId) ?: return Result.Err.ParentAccountDoesntExist
        // Check if already exists
//        if (iRepo.existsById(subAccountEntity.id)) return false
        if (parent.subAccounts.any { sub -> sub.name == subAccountEntity.name }) return Result.Err.AccountAlreadyExists
        parent.subAccounts.add(subAccountEntity)
        accountRepo.save(parent)
        return Result.Ok
    }

    sealed interface Result{
        sealed class Err(val message : String) : Result{
            data object ParentAccountDoesntExist : Err("Parent account doesn't exist")
            data object AccountAlreadyExists : Err("Account already exists")
        }
        data object Ok : Result
    }


}
