# Design Outline

## User Login Process
```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Sec as Spring Security
    User->>Frontend: Attempts to login with username and password
		Frontend->>Sec: POST Request with username and password
    activate Sec
    Sec->>Database: Request hashed password associated with username
    Database->>Sec: Hashed password matching username
    Sec->>Sec: Hash password from user
    alt Passwords don't match
      Sec->>Frontend: Response with error parameter
      Frontend->>User: Display failed login message
    else Passwords match
      Sec->>Sec: Save authentication for HTTP session
      Sec->>Frontend: Redirect to user home page
      Frontend->>User: Display user home page
    end
```
## Get User Info Process
```mermaid
sequenceDiagram
  actor User
  participant Fe as Frontend
  participant Sec as Spring Security
  participant Con as HTTPController
  participant Db as Database
  User->>Fe: Navigate to webpage
  Fe->>Sec: GET request 
  Sec->>Sec: Check authentication
  alt Not Authenticated
    Sec->>Fe: Redirect to login page
    Fe->>User: Display login page
  else Session Authenticaed
    Sec->>Con: Forward HTTP request

  end
```