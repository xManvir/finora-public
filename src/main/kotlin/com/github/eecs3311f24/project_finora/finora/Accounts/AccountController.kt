package com.github.eecs3311f24.project_finora.finora.Accounts

import com.github.eecs3311f24.project_finora.finora.auth.user.UserAuthDAO
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.io.Serializable

@RestController
@RequestMapping("/api/accounts")
class AccountController(val accountDao : AccountDao, val authDao : UserAuthDAO) {

    @GetMapping("/getall")
    fun getAll() : ResponseEntity<Serializable> {
        val userId = authDao.getCurrentUser()?.id ?: return NotLoggedInResponse
        val accounts = accountDao.findByUserId(userId)
        return ResponseEntity.ok(ListOfAccountsResponse(accounts))
    }

    @PutMapping("/new")
    fun createNewAccount(@RequestBody req : NewAccountRequest) : ResponseEntity<Serializable> {
        val userId = authDao.getCurrentUser()?.id ?: return NotLoggedInResponse
        val acc = AccountEntity(userId, req.name)
        val result = accountDao.addAccount(acc)
        if (result is AccountDao.Result.Err) return result.toResponse()
        return ResponseEntity.ok("Account created")
    }

    @PostMapping("/newsub/{parentId}")
    fun createNewSubAccount(@PathVariable parentId : Long, @RequestBody req: NewAccountRequest) : ResponseEntity<Serializable> {
        // Check parent id exists and belongs to this user
        val parentAcc: Account =
            accountDao.findById(parentId) ?: return ResponseEntity("Parent account not found", HttpStatus.NOT_FOUND)
        if (parentAcc !is AccountEntity) return ResponseEntity("Parent account is subaccount", HttpStatus.BAD_REQUEST)
        val userId = authDao.getCurrentUser()?.id ?: return NotLoggedInResponse
        if (parentAcc.userId != userId) return ResponseEntity("Account number not associated with your account", HttpStatus.FORBIDDEN)
        val result = accountDao.addSubAccount(parentId, SubAccountEntity(req.name))
        return result.toResponse("Subaccount successfully created")
    }

    data object NotLoggedInResponse : ResponseEntity<Serializable>("Not Logged in", HttpStatus.UNAUTHORIZED)

    data class NewAccountRequest(val name : String)

    data class ListOfAccountsResponse(
        val accounts : Collection<AccountEntity>
    ) : Serializable

    data class ErrorResponse(val message: String) : Serializable

    private fun AccountDao.Result.toResponse(successBody: Serializable): ResponseEntity<Serializable> {
        if (this is AccountDao.Result.Err) return this.toResponse()
        return ResponseEntity.ok(successBody)
    }

    private fun AccountDao.Result.Err.toResponse() : ResponseEntity<Serializable> {
        val statusCode : HttpStatus = when (this) {
            AccountDao.Result.Err.AccountAlreadyExists -> HttpStatus.CONFLICT
            AccountDao.Result.Err.ParentAccountDoesntExist -> HttpStatus.NOT_FOUND
        }
        return ResponseEntity(ErrorResponse(this.message), statusCode)
    }


}
