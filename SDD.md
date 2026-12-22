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
#### Module: Delivery Runner — Update GPS Location (PDL)

PROCEDURE UpdateGPSLocation(runnerID, latitude, longitude)
    INPUT: runnerID, latitude, longitude
    OUTPUT: Confirmation message OR error message

    IF runnerID DOES NOT EXIST THEN
        RETURN "Error: Runner not found"
    END IF

    IF latitude IS EMPTY OR longitude IS EMPTY THEN
        RETURN "Error: GPS coordinates are required"
    END IF

    Save latitude and longitude for runnerID
    Update runner's current GPS location

    RETURN "GPS location updated successfully"
END PROCEDURE

#### Module: Menu Management — Check Food Availability (PDL)

PROCEDURE CheckAvailability(menuID)
    INPUT: menuID
    OUTPUT: Availability status OR error message

    menuItem <- QueryMenuItem(menuID)

    IF menuItem DOES NOT EXIST THEN
        RETURN "Error: Food item not found"
    END IF

    IF menuItem.availability IS TRUE AND menuItem.stockAvailability > 0 THEN
        RETURN "Food item is available"
    ELSE
        RETURN "Food item is unavailable"
    END IF
END PROCEDURE

#### Module: Nutritional Information — Calculate Nutrition (PDL)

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

#### Module: Order Management — Create Order (PDL)

PROCEDURE CreateOrder(userID, orderItems, fulfilmentType, pickupTime)
    INPUT: userID, orderItems, fulfilmentType, pickupTime
    OUTPUT: Order confirmation OR error message

    IF userID DOES NOT EXIST THEN
        RETURN "Error: User not found"
    END IF

    IF orderItems IS EMPTY THEN
        RETURN "Error: Please select at least one food item"
    END IF

    FOR each item IN orderItems
        IF item.quantity <= 0 THEN
            RETURN "Error: Invalid food quantity"
        END IF

        IF item IS NOT AVAILABLE THEN
            RETURN "Error: Selected food item is unavailable"
        END IF
    ENDFOR

    IF fulfilmentType IS NOT "Self Pickup" AND
       fulfilmentType IS NOT "Runner Delivery" THEN
        RETURN "Error: Invalid fulfilment method"
    END IF

    Generate orderID
    Set orderDate <- Current date and time
    Set orderStatus <- "Received"

    Save order information
    CalculateTotal(orderItems)

    RETURN "Order created successfully", orderID
END PROCEDURE

#### Module: Payment Management — Process Payment (PDL)

PROCEDURE ProcessPayment(orderID, amount, method)
    INPUT: orderID, amount, method
    OUTPUT: Payment confirmation OR error message

    IF orderID DOES NOT EXIST THEN
        RETURN "Error: Order not found"
    END IF

    IF amount <= 0 THEN
        RETURN "Error: Invalid payment amount"
    END IF

    IF method IS NOT "FPX" AND
       method IS NOT "e-Wallet" AND
       method IS NOT "Campus Credit" THEN
        RETURN "Error: Invalid payment method"
    END IF

    Create payment record
    Set paymentStatus <- "Pending"

    Send payment request to selected payment method

    RETURN "Payment is being processed"
END PROCEDURE

#### Module: Payment Management — Verify Payment (PDL)

PROCEDURE VerifyPayment(paymentID, transactionStatus)
    INPUT: paymentID, transactionStatus
    OUTPUT: Payment status OR error message

    paymentRecord <- QueryPaymentByID(paymentID)

    IF paymentRecord DOES NOT EXIST THEN
        RETURN "Error: Payment record not found"
    END IF

    IF transactionStatus IS "Successful" THEN
        paymentRecord.paymentStatus <- "Paid"
        Update payment record

        Update orderStatus <- "Received"

        RETURN "Payment successful"
    ELSE
        paymentRecord.paymentStatus <- "Failed"
        Update payment record

        RETURN "Payment unsuccessful"
    END IF
END PROCEDURE

#### Module: Order Management — Update Order Status (PDL)

PROCEDURE UpdateOrderStatus(orderID, status)
    INPUT: orderID, status
    OUTPUT: Confirmation message OR error message

    orderRecord <- QueryOrderByID(orderID)

    IF orderRecord DOES NOT EXIST THEN
        RETURN "Error: Order not found"
    END IF

    validStatuses <- ["Received", "Preparing",
                      "Ready for Pickup", "Runner Assigned",
                      "On the Way", "Delivered"]

    IF status IS NOT IN validStatuses THEN
        RETURN "Error: Invalid order status"
    END IF

    orderRecord.orderStatus <- status
    Save updated order information

    Notify customer about the new order status

    RETURN "Order status updated successfully"
END PROCEDURE


<!-- Add each remaining member's PDL module here, before Section 9.2. -->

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
