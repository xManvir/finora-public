package com.github.eecs3311f24.project_finora.finora.auth.user

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/login")
class LoginController (@Autowired val authDAO: UserAuthDAO){
    @GetMapping("/id")
    fun getUserId(): String? {
        return when (val id = (authDAO.getCurrentUser()?.id)) {
            null -> null;
            else -> id.toString();
        }
    }

    @GetMapping("/username")
    fun getUsername(): String? {
        return authDAO.getCurrentUser()?.username
    }
}
