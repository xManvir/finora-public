# Authentication API

All JSON.

## /auth/registration

### POST

#### Request Fields

|            |          |
| ---------- | -------- |
| `username` | `string` |
| `password` | `string` |


#### Responses

(no body)

Applies to response codes:
> 201 - Created
>
Successfully created account.

|           |          |
| --------- | -------- |
| `message` | `string` <br> Error message.|

Applies to response codes:
> 400 - Bad Parameter

Username or password invalid.

> 409 - Username already exists