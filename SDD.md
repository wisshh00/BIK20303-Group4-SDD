
## 4.0 Data Design

### 4.1 Data Description

The data design explains how information in the e-Eats system is organized and stored. Since the system uses an object-oriented design approach, the data is divided into seven main classes: User, Order, OrderItem, Payment, DeliveryRunner, MenuItem, and NutritionalInfo. Each class has its own information and responsibilities to support the system's functions.

The system stores user information such as names, email addresses, passwords, and user roles. This information is used to manage user accounts and allow different users, such as students, staff, vendors, and runners, to access the system. The MenuItem class stores details about the food offered by the cafeterias, including food names, categories, prices, and availability. Meanwhile, NutritionalInfo stores the nutritional values of each food item, such as calories, protein, carbohydrates, and fat.

The Order and OrderItem classes are used to manage food orders. They store information such as selected food items, quantities, meal customizations, pickup times, and total prices. The Payment class keeps payment details and transaction status for the available payment methods, including FPX, e-Wallet, and Campus Credit. For delivery orders, the DeliveryRunner class stores runner information, assigned orders, availability, and GPS locations. This allows customers to track their food delivery through the system.

The main types of data stored in the e-Eats system are:

1. **User Data** – Stores user details, login information, email addresses, passwords, and user roles.
2. **Menu Data** – Stores food names, categories, cafeteria information, prices, and food availability.
3. **Nutritional Data** – Stores calories, protein, carbohydrates, and fat for each food item.
4. **Order Data** – Stores order details, selected food items, quantities, customizations, pickup times, delivery locations, and order status.
5. **Payment Data** – Stores payment methods, transaction amounts, and payment status.
6. **Delivery Data** – Stores runner details, assigned orders, availability, and GPS location updates.

These data are connected and used together to support the main functions of e-Eats. For example, when a student places an order, the system uses user, menu, order, and payment information to process the transaction. If the student selects runner delivery, the system also uses delivery information to manage the assignment and track the runner's location.

### 4.2 Entity Relationship Diagram (ERD)

The Entity Relationship Diagram (ERD) illustrates the relationships between the main data entities in the e-Eats system. It provides a visual representation of how information is connected and organized to support the system's operations.

The ERD represents the seven main classes used in the system: User, Order, OrderItem, Payment, DeliveryRunner, MenuItem, and NutritionalInfo. These relationships help maintain the connection between users, food items, orders, payments, and delivery information.

**Note:** The original ERD diagram is included in the archived Software Design Document.

### 4.3 Data Dictionary

The data dictionary describes the seven main classes used in e-Eats, including their attributes, data types, methods, and method parameters. The classes are arranged alphabetically.

#### 1. DeliveryRunner

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| runnerID | INT | Unique identification number of the runner |
| runnerName | VARCHAR(50) | Name of the campus runner |
| availabilityStatus | VARCHAR(30) | Current availability of the runner |
| assignedOrderID | INT | Order assigned to the runner |
| latitude | DECIMAL(10,7) | Current latitude of the runner |
| longitude | DECIMAL(10,7) | Current longitude of the runner |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| acceptDelivery() | orderID: INT | Accepts an assigned delivery order |
| updateGPSLocation() | latitude: DECIMAL, longitude: DECIMAL | Updates the runner's current GPS location |

#### 2. MenuItem

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| menuID | INT | Unique identification number of the food item |
| foodName | VARCHAR(50) | Name of the food item |
| category | VARCHAR(50) | Category of the food item |
| cafeteria | VARCHAR(50) | Name of the cafeteria selling the food |
| price | DECIMAL(8,2) | Price of the food item |
| availability | BOOLEAN | Indicates whether the food item is available |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| displayDetails() | None | Displays food name, price, and availability |
| checkAvailability() | None | Checks whether the food item is available |

#### 3. NutritionalInfo

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| nutritionID | INT | Unique identification number of nutritional information |
| menuID | INT | Identifies the related food item |
| calories | DECIMAL(8,2) | Estimated calories of the food item |
| protein | DECIMAL(8,2) | Amount of protein |
| carbohydrates | DECIMAL(8,2) | Amount of carbohydrates |
| fat | DECIMAL(8,2) | Amount of fat |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| calculateNutrition() | quantity: INT | Calculates the estimated nutritional values based on the quantity selected |
| displayNutrition() | None | Displays the estimated calories and nutritional values |

#### 4. Order

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| orderID | INT | Unique identification number of the order |
| userID | INT | Identifies the user who placed the order |
| cafeteria | VARCHAR(50) | Name of the cafeteria preparing the order |
| fulfilmentType | VARCHAR(30) | Shows whether the order is for self-pickup or runner delivery |
| deliveryLocation | VARCHAR(100) | Location where the food should be delivered |
| orderDate | DATETIME | Date and time the order was placed |
| totalAmount | DECIMAL(10,2) | Total amount of the order |
| orderStatus | VARCHAR(30) | Current status of the order |
| pickupTime | TIME | Selected pickup time |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| createOrder() | userID: INT, pickupTime: TIME | Creates a new food order |
| calculateTotal() | None | Calculates the total price of the order |
| updateOrderStatus() | status: VARCHAR | Updates the current order status |

#### 5. OrderItem

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| orderItemID | INT | Unique identification number of the order item |
| orderID | INT | Identifies the related order |
| menuID | INT | Identifies the selected food item |
| quantity | INT | Number of food items ordered |
| customization | VARCHAR(100) | Special requests or customizations for the food |
| unitPrice | DECIMAL(8,2) | Price of one food item |
| subtotal | DECIMAL(10,2) | Total price for the selected food item |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| calculateSubtotal() | None | Calculates the subtotal based on quantity and unit price |
| updateQuantity() | newQuantity: INT | Updates the quantity of the selected food item |

#### 6. Payment

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| paymentID | INT | Unique identification number of the payment |
| orderID | INT | Identifies the order being paid for |
| paymentMethod | VARCHAR(30) | Payment method used by the user |
| amount | DECIMAL(10,2) | Total payment |
| paymentStatus | VARCHAR(30) | Current status of the payment |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| processPayment() | amount: DECIMAL, method: VARCHAR | Processes the payment using the selected method |
| verifyPayment() | transactionStatus: VARCHAR | Checks and updates the payment status |

#### 7. User

**Attributes**

| Attribute | Data Type | Description |
|---|---|---|
| userID | INT | Unique identification number of the user |
| userName | VARCHAR(50) | Full name of the user |
| email | VARCHAR(50) | User's email address |
| password | VARCHAR(60) | User's encrypted password |
| userRole | VARCHAR(30) | User's role in the system |

**Methods**

| Method | Parameter | Description |
|---|---|---|
| login() | email: VARCHAR, password: VARCHAR | Checks the user's login information |
| updateProfile() | userName: VARCHAR, email: VARCHAR | Updates the user's profile information |
# e-Eats Software Design Document


## 5.0 Component Design

The component design describes how the methods in each class perform their tasks. Pseudocode is used to show the basic steps of each method. It helps explain how the main functions of e-Eats work without focusing on complicated programming details.

### 1. DeliveryRunner Class

**Method: acceptDelivery()**

```text
BEGIN
    INPUT orderID
    IF runner is available THEN
        assignedOrderID = orderID
        availabilityStatus = "Busy"
        DISPLAY "Delivery accepted"
    ELSE
        DISPLAY "Runner is not available"
    ENDIF
END
```

**Method: updateGPSLocation()**

```text
BEGIN
    INPUT latitude
    INPUT longitude
    Store the new latitude and longitude
    Update the runner current location
    DISPLAY "GPS location updated successfully"
END
```

### 2. MenuItem Class

**Method: displayDetails()**

```text
BEGIN
    DISPLAY foodName
    DISPLAY price
    DISPLAY availability
END
```

**Method: checkAvailability()**

```text
BEGIN
    IF availability = TRUE THEN
        DISPLAY "Food item is available"
    ELSE
        DISPLAY "Food item is unavailable"
    ENDIF
END
```

### 3. NutritionalInfo Class

**Method: calculateNutrition()**

```text
BEGIN
    INPUT quantity
    totalCalories = calories * quantity
    totalProtein = protein * quantity
    totalCarbohydrates = carbohydrates * quantity
    totalFat = fat * quantity
    DISPLAY totalCalories
    DISPLAY totalProtein
    DISPLAY totalCarbohydrates
    DISPLAY totalFat
END
```

**Method: displayNutrition()**

```text
BEGIN
    DISPLAY calories
    DISPLAY protein
    DISPLAY carbohydrates
    DISPLAY fat
END
```

### 4. Order Class

**Method: createOrder()**

```text
BEGIN
    INPUT userID
    INPUT pickupTime
    Generate orderID
    Set orderDate = current date and time
    Set orderStatus = "Received"
    Save order information
    DISPLAY "Order created successfully"
END
```

**Method: calculateTotal()**

```text
BEGIN
    totalAmount = 0
    FOR each order item
        totalAmount = totalAmount + subtotal
    ENDFOR
    DISPLAY totalAmount
END
```

**Method: updateOrderStatus()**

```text
BEGIN
    INPUT status
    IF status is valid THEN
        orderStatus = status
        DISPLAY "Order status updated successfully"
    ELSE
        DISPLAY "Invalid order status"
    ENDIF
END
```

### 5. OrderItem Class

**Method: calculateSubtotal()**

```text
BEGIN
    subtotal = quantity * unitPrice
    DISPLAY subtotal
END
```

**Method: updateQuantity()**

```text
BEGIN
    INPUT newQuantity
    IF newQuantity > 0 THEN
        quantity = newQuantity
        calculateSubtotal()
        DISPLAY "Quantity updated"
    ELSE
        DISPLAY "Invalid quantity"
    ENDIF
END
```

### 6. Payment Class

**Method: processPayment()**

```text
BEGIN
    INPUT amount
    INPUT method
    IF method = FPX OR method = "e-Wallet" OR method = "Campus Credit" THEN
        Send payment request
        DISPLAY "Payment is being processed"
    ELSE
        DISPLAY "Invalid payment method"
    ENDIF
END
```

**Method: verifyPayment()**

```text
BEGIN
    INPUT transactionStatus
    IF transactionStatus = "Successful" THEN
        paymentStatus = "Paid"
        DISPLAY "Payment successful"
    ELSE
        paymentStatus = "Failed"
        DISPLAY "Payment unsuccessful"
    ENDIF
END
```

### 7. User Class

**Method: login()**

```text
BEGIN
    INPUT email
    INPUT password
    IF email and password match stored information THEN
        DISPLAY "Login successful"
    ELSE
        DISPLAY "Invalid email or password"
    ENDIF
END
```

**Method: updateProfile()**

```text
BEGIN
    INPUT userName
    INPUT email
    Update userName
    Update email
    Save updated profile information
    DISPLAY "Profile updated successfully"
END
```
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
