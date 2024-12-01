package com.github.eecs3311f24.project_finora.finora

import com.github.eecs3311f24.project_finora.finora.Accounts.AccountDao
import com.github.eecs3311f24.project_finora.finora.Accounts.AccountEntity
import com.github.eecs3311f24.project_finora.finora.Accounts.AccountFlag
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Component

const val DEFAULT_ACCOUNT_NAME = "Savings"

@Component
class UserInitializer(@Autowired val accountDao: AccountDao) {

    /**
     * To be called once when creating a user
     */
    fun initUser(id : Long) {
        createDefaultAccount(id)
    }

    fun createDefaultAccount(userId : Long) {
        val acc = AccountEntity(userId, DEFAULT_ACCOUNT_NAME, flag = AccountFlag.DEFAULT_SAVINGS)
        accountDao.addAccount(acc)
    }
}
