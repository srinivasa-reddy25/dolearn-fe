# API Implementation Guide

## Overview
This document describes the API endpoints integration with the backend server.

## Base Configuration

### Environment Variables
Create a `.env.local` file with:
```env
NEXT_PUBLIC_API_URL=http://10.10.51.247:500
```

### API Base Path
All authentication endpoints use the base path: `/api/v1/auth/`

Full URL format: `http://10.10.51.247:500/api/v1/auth/{endpoint}`

---

## Implemented Endpoints

### 1. **POST /api/v1/auth/register**
Register a new user with email/password.

**Headers:**
- `Authorization: Bearer <firebase_token>`
- `Content-Type: application/json`

**Request Body:**
```json
{
  "name": "string (optional)",
  "userType": "student | admin (optional)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "uid": "string",
    "email": "string",
    "name": "string",
    "userType": "student | admin",
    ...
  }
}
```

**Usage in Code:**
```typescript
import { useAuth } from '@/lib/authProvider';

const { register } = useAuth();
await register(name, email, password);
```

---

### 2. **POST /api/v1/auth/login**
Login existing user with email/password.

**Headers:**
- `Authorization: Bearer <firebase_token>`

**Request Body:** None

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "uid": "string",
    "email": "string",
    "name": "string",
    ...
  }
}
```

**Usage in Code:**
```typescript
import { useAuth } from '@/lib/authProvider';

const { login } = useAuth();
await login(email, password);
```

---

### 3. **POST /api/v1/auth/google**
Google authentication (creates new user or logs in existing).

**Headers:**
- `Authorization: Bearer <firebase_token>`
- `Content-Type: application/json`

**Request Body:**
```json
{
  "name": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Google authentication successful",
  "data": {
    "uid": "string",
    "email": "string",
    "name": "string",
    ...
  },
  "isNewUser": true | false
}
```

**Usage in Code:**
```typescript
import { useAuth } from '@/lib/authProvider';

const { loginWithGoogle } = useAuth();
await loginWithGoogle();
```

---

### 4. **GET /api/v1/auth/user**
Get current user data.

**Headers:**
- `Authorization: Bearer <firebase_token>`

**Request Body:** None

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User data retrieved",
  "data": {
    "uid": "string",
    "email": "string",
    "name": "string",
    "timezone": "string",
    "profile": {},
    "preferences": {},
    ...
  }
}
```

**Usage in Code:**
```typescript
import { useAuth } from '@/lib/authProvider';

const { getUserProfile } = useAuth();
const userProfile = await getUserProfile();
console.log(userProfile.data);
```

**Alternative (using API utility):**
```typescript
import { getUser } from '@/lib/api';

const userProfile = await getUser();
console.log(userProfile.data);
```

---

### 5. **PATCH /api/v1/auth/user**
Update user data.

**Headers:**
- `Authorization: Bearer <firebase_token>`
- `Content-Type: application/json`

**Request Body:**
```json
{
  "name": "string (optional)",
  "timezone": "string (optional)",
  "profile": "object (optional)",
  "preferences": "object (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "uid": "string",
    "email": "string",
    "name": "string",
    "timezone": "string",
    "profile": {},
    "preferences": {},
    ...
  }
}
```

**Usage in Code:**
```typescript
import { useAuth } from '@/lib/authProvider';

const { updateUserProfile } = useAuth();
const updated = await updateUserProfile({
  name: "New Name",
  timezone: "America/New_York",
  preferences: { theme: "dark" }
});
console.log(updated.data);
```

**Alternative (using API utility):**
```typescript
import { updateUser } from '@/lib/api';

const updated = await updateUser({
  name: "New Name",
  preferences: { theme: "dark" }
});
console.log(updated.data);
```

---

### 6. **DELETE /api/v1/auth/user** ⚠️ NOT IMPLEMENTED
Delete user account.

**Status:** Currently not implemented as per requirements.

The function exists in `/lib/api.ts` but throws an error. Uncomment the implementation when ready to use.

---

## Files Modified/Created

### Created Files:
1. **`/lib/api.ts`** - Standalone API utility functions for all endpoints
2. **`/API_IMPLEMENTATION.md`** - This documentation file

### Modified Files:
1. **`/lib/authProvider.tsx`** - Updated with:
   - Corrected API endpoints (added `/api/v1/auth/` prefix)
   - Changed `/google-auth` to `/google`
   - Added `getUserProfile()` and `updateUserProfile()` functions
   - Added better error handling with `result.message` fallback

---

## Usage Examples

### Example 1: Get User Profile on Component Mount
```typescript
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/authProvider';

export default function ProfilePage() {
  const { getUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const result = await getUserProfile();
        setProfile(result.data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div>
      {profile && (
        <div>
          <h1>Welcome, {profile.name}</h1>
          <p>Email: {profile.email}</p>
        </div>
      )}
    </div>
  );
}
```

### Example 2: Update User Preferences
```typescript
'use client';

import { useAuth } from '@/lib/authProvider';

export default function SettingsPage() {
  const { updateUserProfile } = useAuth();

  const handleUpdateTimezone = async (timezone: string) => {
    try {
      await updateUserProfile({ timezone });
      alert('Timezone updated!');
    } catch (error) {
      console.error('Failed to update timezone:', error);
    }
  };

  return (
    <div>
      <button onClick={() => handleUpdateTimezone('America/New_York')}>
        Set Timezone to EST
      </button>
    </div>
  );
}
```

### Example 3: Using API Utilities Directly
```typescript
import { getUser, updateUser } from '@/lib/api';

// In an async function or component
const profile = await getUser();
console.log('User data:', profile.data);

const updated = await updateUser({
  name: 'New Name',
  preferences: { theme: 'dark', language: 'en' }
});
console.log('Updated user:', updated.data);
```

---

## Error Handling

All API functions throw errors that should be caught:

```typescript
try {
  const result = await getUserProfile();
  // Handle success
} catch (error) {
  // Error message will be from:
  // 1. result.error (if backend provides it)
  // 2. result.message (standard response message)
  // 3. Default message (if neither is available)
  console.error(error.message);
}
```

---

## Authentication Flow

1. **Firebase Authentication** - User signs in with Firebase
2. **Token Generation** - Firebase generates an ID token
3. **Backend Sync** - Token is sent to backend for validation
4. **Session Management** - Token stored in cookie for middleware
5. **Protected Routes** - Middleware checks cookie on protected routes

---

## Testing Checklist

- [ ] Test email/password registration
- [ ] Test email/password login
- [ ] Test Google authentication
- [ ] Test fetching user profile
- [ ] Test updating user profile (name)
- [ ] Test updating user profile (timezone)
- [ ] Test updating user profile (preferences)
- [ ] Test error handling for invalid tokens
- [ ] Test error handling for network failures
- [ ] Verify correct API paths are used
- [ ] Verify authorization headers are sent correctly

---

## Notes

- The backend URL is set to `http://10.10.51.247:500` (note: might be port 5000, verify with backend team)
- All endpoints require Firebase authentication token
- DELETE user endpoint is intentionally not implemented
- API responses follow a consistent structure: `{ success, message, data }`

