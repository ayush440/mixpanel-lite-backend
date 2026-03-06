# Mixpanel Lite API Documentation

## Authentication
Base URL: `/api/auth`

### 1. Register User
- **URL**: `/register`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "role": "user"
  }
  ```
- **Response**: `201 Created` with user object and JWT token.

### 2. Login User
- **URL**: `/login`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**: `200 OK` with user object and JWT token.

---

## Analytics
Base URL: `/api/analytics`

### 1. Track Event
- **URL**: `/track`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "projectId": "proj-1",
    "event": "page_view",
    "store_id": "Store-A",
    "userId": "user_123",
    "state": "California",
    "city": "Los Angeles",
    "device_id": "iOS"
  }
  ```

### 2. Get Chart Data
- **URL**: `/chart`
- **Method**: `GET`
- **Query Params**: `projectId`, `event`, `from` (YYYY-MM-DD), `to` (YYYY-MM-DD)
- **Response**: Array of `{ "date": "YYYY-MM-DD", "value": number }`

### 3. Get Breakdown Data
- **URL**: `/breakdown`
- **Method**: `GET`
- **Query Params**: `projectId`, `event`, `breakdown` (e.g., store_id), `from`, `to`
- **Response**: Array of items with count and percentage.

### 4. Export CSV
- **URL**: `/export`
- **Method**: `GET`
- **Query Params**: `projectId`, `event`, `from`, `to`
- **Response**: Returns a downloadable `.csv` file.

### 5. Seed Dummy Data
- **URL**: `/seed`
- **Method**: `GET`
- **Description**: populates the database with 500 random events for testing.

---

## Projects (Protected)
Base URL: `/api/projects`
*Requires `Authorization: Bearer <token>` header.*

### 1. Create Project
- **URL**: `/`
- **Method**: `POST`
- **Body**: `{ "name": "My Project" }`

### 2. Get All Projects
- **URL**: `/`
- **Method**: `GET`

---

## Upload (Protected)
Base URL: `/api/upload`
*Requires `Authorization: Bearer <token>` header.*

### 1. Upload Image (ImageKit)
- **URL**: `/`
- **Method**: `POST`
- **Body**: `multipart/form-data` with key `image`.
