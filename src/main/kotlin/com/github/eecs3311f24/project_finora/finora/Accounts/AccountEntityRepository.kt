package com.github.eecs3311f24.project_finora.finora.Accounts

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.data.domain.Sort
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.repository.findByIdOrNull
import org.springframework.stereotype.Component

interface AccountEntityRepository : JpaRepository<AccountEntity, Long> {
    fun findByUserId(userId: Long, sort: Sort): List<AccountEntity>
    fun findByUserIdAndName(userId: Long, name: String): Set<AccountEntity>
    fun findByUserIdAndFlag(userId: Long, flag: AccountFlag): Set<AccountEntity>
}

interface AccountRepository : JpaRepository<Account, Long> {

}

fun <T, ID : Any> JpaRepository<T, ID>.getByIdOrNull(id : ID) : T? {
    return try {
        this.getReferenceById(id)
    } catch (e : Exception) {
        null
    }
}

@Component
class AccountDao(@Autowired val accountEntityRepo : AccountEntityRepository, @Autowired val aRepo : AccountRepository) {

    fun findById(accId : Long) : Account? {
        return aRepo.findByIdOrNull(accId)
    }

    fun findByUserId(userId: Long) : Collection<AccountEntity> {
        return accountEntityRepo.findByUserId(userId, Sort.unsorted())
    }

    fun addAccount(acc : AccountEntity) : Result{
        if (accountEntityRepo.findByUserIdAndName(acc.userId, acc.name).isNotEmpty()) return Result.Err.AccountAlreadyExists
        accountEntityRepo.save(acc)
        return Result.Ok
    }
    fun findByUserIdAndName(userId: Long, name: String): Set<AccountEntity> {
        return accountEntityRepo.findByUserIdAndName(userId, name)
    }

    fun addSubAccount(parentAccountId : Long, subAccountEntity: SubAccountEntity) : Result {
        val parent = accountEntityRepo.getByIdOrNull(parentAccountId) ?: return Result.Err.ParentAccountDoesntExist
        if (parent.subAccounts.any { sub -> sub.name == subAccountEntity.name }) return Result.Err.AccountAlreadyExists
        parent.subAccounts.add(subAccountEntity)
        aRepo.save(subAccountEntity)
        accountEntityRepo.save(parent)
        return Result.Ok
    }

    fun setValue(accId: Long, newValue : Double) : Result {
        val acc = this.findById(accId) ?: return Result.Err.AccountDoesntExist
        acc.value = newValue
        aRepo.save(acc)
        return Result.Ok
    }

    fun getDefaultAccount(userId: Long) : AccountEntity? {
        val accs = accountEntityRepo.findByUserIdAndFlag(userId, AccountFlag.DEFAULT_SAVINGS)
        if (accs.isEmpty()) return null
        if (accs.size > 1) {
            System.err.println("Account: User with id $userId has ${accs.size} default savings accounts")
        }
        return accs.elementAt(0)
    }

    sealed interface Result{
        sealed class Err(val message : String) : Result{
            data object ParentAccountDoesntExist : Err("Parent account doesn't exist")
            data object AccountDoesntExist : Err("Account doesn't exist")
            data object AccountAlreadyExists : Err("Account already exists")
        }
        data object Ok : Result
    }


}
