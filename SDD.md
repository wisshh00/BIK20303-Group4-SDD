# e-Eats Software Design Document

## Chapter 9: Software Design Documentation

### 9.1 Process Design Language (PDL)

This section describes the logic of individual e-Eats modules using pseudocode. Each module identifies its inputs, the decisions it makes, and the result it returns.

#### Module: Delivery Runner — Accept Delivery (PDL)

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

#### Module: User Login (PDL)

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
```

#### Module: Nutritional Information — Calculate Nutrition (PDL)

```text
PROCEDURE CalculateNutrition(menuID, quantity)
    INPUT: menuID, quantity
    OUTPUT: Total calories, protein, carbohydrates and fat OR error message

    IF quantity <= 0 THEN
        RETURN "Error: Quantity must be greater than zero"
    END IF

    nutritionInfo <- QueryNutritionByMenuID(menuID)

    IF nutritionInfo DOES NOT EXIST THEN
        RETURN "Error: Nutritional information not found"
    END IF

    totalCalories <- nutritionInfo.calories * quantity
    totalProtein <- nutritionInfo.protein * quantity
    totalCarbohydrates <- nutritionInfo.carbohydrates * quantity
    totalFat <- nutritionInfo.fat * quantity

    RETURN totalCalories, totalProtein, totalCarbohydrates, totalFat
END PROCEDURE
```

#### Module: Place Order (PDL)

```text
PROCEDURE PlaceOrder()
    INPUT: Customer selections for the order, fulfilment and payment
    OUTPUT: Order confirmation OR payment failure message

    DISPLAY available food menus
    SELECT cafeteria
    SELECT food item
    INPUT quantity

    CALCULATE total price
    CALCULATE nutritional values
    ADD food item to cart

    DISPLAY cart details
    SELECT pickup or delivery

    IF delivery is selected THEN
        INPUT delivery destination
        ADD delivery fee to total price
    ELSE
        SELECT pickup time
    END IF

    SELECT payment method
    PROCESS payment

    IF payment is successful THEN
        SAVE order details
        RETURN order confirmation
    ELSE
        RETURN "Payment failed"
    END IF
END PROCEDURE
```

### 9.2 Design Document Structure

The [e-Eats project report](./archive/report_softwaredesign_gp4-281-29.pdf) contains the full system design. The table below shows where to find each part.

| Report section | What it covers |
| --- | --- |
| 1. Introduction | The purpose and scope of e-Eats for UTHM cafeterias. |
| 2. System Overview | How customers, vendors, campus runners, and administrators use the system. |
| 3. System Architecture | The system layers, functional packages, and relationships between components. |
| 4. Data Design | The data used by the system and the definitions in the data dictionary. |
| 5. Component Design | The logic and pseudocode for individual components. |
| 6. Human Interface Design | The user screens and the actions available on each screen. |
| 7. Requirements Matrix | How the design addresses the project requirements. |

### 9.3 Design Document Process

The group maintains `SDD.md` on GitHub. Each member starts from the latest version of `main`, creates a personal branch, and adds their module under Section 9.1. They then commit the change, push their branch, and open a pull request.

A teammate reviews the pseudocode before it is merged into `main`. The reviewer checks whether the inputs and outputs are clear and whether each decision leads to the expected result.

For the [Accept Delivery module](https://github.com/wisshh00/BIK20303-Group4-SDD/pull/1), Izzati reviewed Darwish’s pseudocode. For the [User Login module](https://github.com/wisshh00/BIK20303-Group4-SDD/pull/2), Darwish reviewed Izzati’s pseudocode. Both pull requests were approved and merged.
