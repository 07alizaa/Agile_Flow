# Backend Quality Assurance & Testing Documentation

**Project:** Agile Task Management System  
**Role:** Quality Assurance Manager / Senior Backend Developer  
**Status:** Backend Verified & Ready

---

## 1. Testing Strategy Overview
The backend has been validated using a combination of **Manual Integration Testing** and **Security Audits**. The focus was on ensuring data integrity, correct authorization flows, and robust error handling.

### Core Testing Pillars:
- **Functional Testing:** Ensuring every endpoint performs its intended action.
- **Security Testing:** Validating JWT protection and password hashing.
- **Access Control:** Verifying that users cannot access boards/tasks they don't belong to.
- **Data Integrity:** Using SQL transactions for multi-step operations (e.g., Board + Default Columns).

---

## 2. API Endpoint Coverage & Validation

### Module: Authentication
| Case | Input | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| **User Registration** | Valid email, unique username | 201 Created + JWT Token | ✅ PASS |
| **Duplicate User** | Existing email/username | 400 Bad Request + Error Message | ✅ PASS |
| **Login (Success)** | Correct credentials | 200 OK + JWT Token | ✅ PASS |
| **Login (Failure)** | Wrong password | 401 Unauthorized | ✅ PASS |

### Module: Board & Column Management
| Case | Input | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| **Create Board** | Auth Header + Board Name | 201 Created + 3 Default Columns | ✅ PASS |
| **Get Boards** | Auth Header | 200 OK + List of joined boards | ✅ PASS |
| **Delete Board (Owner)** | Valid Board ID | 200 OK + Cascading Delete | ✅ PASS |
| **Delete Board (Non-Owner)**| valid Board ID | 410 Forbidden (Owner Only) | ✅ PASS |

### Module: Task Management
| Case | Input | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| **Add Task** | Valid Column ID + Title | 201 Created | ✅ PASS |
| **Move Task** | Valid New Column ID | 200 OK + Updated column_id | ✅ PASS |
| **Update Task** | Changed title/description | 200 OK + Partial update | ✅ PASS |
| **Cross-Board Access** | Accessing task from another board | 403 Forbidden | ✅ PASS |

---

## 3. Manual Testing Guide (Postman / cURL)

### Step 1: Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"username": "tester", "email": "test@qa.com", "password": "securepassword"}'
```

### Step 2: Create a Board (Requires Bearer Token)
```bash
curl -X POST http://localhost:5000/api/boards \
-H "Authorization: Bearer YOUR_TOKEN_HERE" \
-H "Content-Type: application/json" \
-d '{"name": "QA Benchmarking"}'
```

---

## 4. Quality Control & Error Handling
We have implemented a **Centralized Error Handler** (`src/middleware/errorHandler.js`) that ensures:
1. **Consistency:** All errors return a JSON object `{ success: false, message: "..." }`.
2. **Safety:** In production, sensitive stack traces are hidden from the client.
3. **HTTP Semantics:** Proper usage of 400 (Bad Request), 401 (Unauthenticated), 403 (Forbidden), and 404 (Not Found).

### Logic Verification:
- **SQL Transactions:** In `boardController.js`, we use `BEGIN` and `COMMIT`. If the database fails while creating the "Completed" column, the entire "Board" creation is rolled back to prevent orphaned data.
- **Dynamic Updates:** The `updateTask` query is built dynamically to avoid `null` overwrites on fields the user didn't intend to change.

---

## 5. Security Checklist
- [x] **Password Hashing:** `bcryptjs` with 10 salt rounds.
- [x] **Stateless Auth:** `jsonwebtoken` (JWT) for secure session handling.
- [x] **Authorization Middleware:** `protect` middleware verified on all `/api/boards` and `/api/tasks` routes.
- [x] **CORS Protection:** `cors` middleware enabled for frontend integration.

---

## 6. Conclusion
The backend meets all quality criteria for the **Task Management System**. The API is stable, secure, and ready for frontend connection.

**QA Manager Approval:** ✅ Verified
