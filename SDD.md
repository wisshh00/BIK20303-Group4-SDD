# e-Eats Software Design Document

## Chapter 9: Software Design Documentation

### 9.1 Process Design Language (PDL)

Module: Delivery Runner — Accept Delivery (PDL)

```text
PROCEDURE AcceptDelivery(orderID)
    INPUT: orderID
    OUTPUT: Confirmation message OR error message

    IF runner is available THEN
        assignedOrderID <- orderID
        availabilityStatus <- "Busy"
        RETURN "Delivery accepted"
    ELSE
        RETURN "Runner is not available"
    END IF
END PROCEDURE
```

### 9.2 Design Document Structure

The e-Eats software design is documented using different views of

the system. These views help explain the system's structure,

components, data, and interactions.

The existing project report is available in the `archive` folder.


### 9.3 Design Document Process

This document is maintained as living documentation using Git and

GitHub. Group members make changes on separate branches and submit

pull requests for peer review.


The group uses pull requests to review proposed changes before

merging them into the main branch.

### Module: User Login (PDL)
```text
PROCEDURE AuthenticateUser(email, password)
    INPUT: email (String), password (String)
    OUTPUT: userSession (userRole) OR ErrorMessage

    IF email IS EMPTY OR password IS EMPTY THEN
        RETURN "Error: Email and password are required"
    END IF

    normalizedEmail <- ToLowerCase(Trim(email))
    userRecord <- QueryUserByEmail(normalizedEmail)

    IF userRecord DOES NOT EXIST THEN
        RETURN "Error: Incorrect email or password"
    END IF

    computedHash <- ComputePBKDF2Hash(password, userRecord.salt)
    IF computedHash != userRecord.hash THEN
        RETURN "Error: Incorrect email or password"
    END IF

    IF userRecord.disabled IS TRUE THEN
        RETURN "Error: This account is inactive. Please contact the administrator"
    END IF

    userSession <- CreateUserSession(userRecord.userID, userRecord.userRole)
    RETURN "Login successful", userSession
END PROCEDURE