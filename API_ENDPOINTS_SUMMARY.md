# API Endpoints Implementation Summary

## Configuration
✅ **Base URL:** `http://10.10.51.247:500`  
✅ **Base Path:** `/api/v1/auth/`  
✅ **Full Path:** `http://10.10.51.247:500/api/v1/auth/{endpoint}`

---

## Endpoint Mapping

| # | Method | Endpoint | Status | Implemented In | Notes |
|---|---------|----------|--------|----------------|-------|
| 1 | **POST** | `/register` | ✅ Complete | `authProvider.tsx` | Line 63, called in `register()` function |
| 2 | **POST** | `/login` | ✅ Complete | `authProvider.tsx` | Line 63, called in `login()` function |
| 3 | **POST** | `/google` | ✅ Complete | `authProvider.tsx` | Line 100, called in `loginWithGoogle()` function |
| 4 | **GET** | `/user` | ✅ Complete | `authProvider.tsx` + `api.ts` | New `getUserProfile()` function added |
| 5 | **PATCH** | `/user` | ✅ Complete | `authProvider.tsx` + `api.ts` | New `updateUserProfile()` function added |
| 6 | **DELETE** | `/user` | ⏸️ Not Implemented | `api.ts` (commented) | Intentionally skipped per requirements |

---

## Changes Made

### 1. Created `/lib/api.ts`
Standalone utility functions for all API calls:
- `registerUser(token, userData)`
- `loginUser(token)`
- `googleAuth(token, userData)`
- `getUser(token?)` ← **NEW**
- `updateUser(userData, token?)` ← **NEW**
- `deleteUser(token?)` ← **NOT IMPLEMENTED (throws error)**

### 2. Updated `/lib/authProvider.tsx`

#### Endpoint Path Corrections:
```diff
- ${process.env.NEXT_PUBLIC_API_URL}/auth/register
+ ${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/register

- ${process.env.NEXT_PUBLIC_API_URL}/auth/login
+ ${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login

- ${process.env.NEXT_PUBLIC_API_URL}/auth/google-auth
+ ${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google
```

#### New Functions Added:
```typescript
// Get user profile from backend
getUserProfile(): Promise<any>

// Update user profile
updateUserProfile(userData): Promise<any>
```

#### Extended AuthContextType:
```typescript
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  getUserProfile: () => Promise<any>;                    // ← NEW
  updateUserProfile: (userData: {...}) => Promise<any>;  // ← NEW
}
```

### 3. Environment Configuration
Create `.env.local` with:
```env
NEXT_PUBLIC_API_URL=http://10.10.51.247:500
```

---

## Request/Response Format Compliance

All endpoints follow the specified format:

### Request Headers (All Endpoints):
```
Authorization: Bearer <firebase_token>
Content-Type: application/json  // For POST/PATCH with body
```

### Response Format (All Endpoints):
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* UserData */ }
}
```

### Error Handling:
All functions handle both `result.error` and `result.message` for error responses.

---

## How to Use

### Option 1: Use AuthProvider Hook (Recommended for Components)
```typescript
import { useAuth } from '@/lib/authProvider';

const { getUserProfile, updateUserProfile } = useAuth();

// Get user
const profile = await getUserProfile();

// Update user
await updateUserProfile({ name: "New Name", timezone: "UTC" });
```

### Option 2: Use API Utilities (For Server-Side or Utils)
```typescript
import { getUser, updateUser } from '@/lib/api';

// Get user (auto-fetches token)
const profile = await getUser();

// Update user (auto-fetches token)
await updateUser({ name: "New Name" });
```

---

## Testing the Implementation

### Test Registration:
```typescript
await register("John Doe", "john@example.com", "password123");
// Calls: POST http://10.10.51.247:500/api/v1/auth/register
```

### Test Login:
```typescript
await login("john@example.com", "password123");
// Calls: POST http://10.10.51.247:500/api/v1/auth/login
```

### Test Google Auth:
```typescript
await loginWithGoogle();
// Calls: POST http://10.10.51.247:500/api/v1/auth/google
```

### Test Get User:
```typescript
const profile = await getUserProfile();
// Calls: GET http://10.10.51.247:500/api/v1/auth/user
```

### Test Update User:
```typescript
await updateUserProfile({ name: "Jane Doe", timezone: "America/New_York" });
// Calls: PATCH http://10.10.51.247:500/api/v1/auth/user
```

---

## Important Notes

1. ⚠️ **Port Number:** The URL uses port `500` as specified. If the backend is actually on port `5000`, update `.env.local`.

2. ✅ **All Auth Headers:** Every request includes `Authorization: Bearer <firebase_token>` header.

3. ✅ **Content-Type:** POST/PATCH requests with body include `Content-Type: application/json` header.

4. ✅ **Error Handling:** All functions try `result.error` first, then `result.message`, then default message.

5. ⏸️ **DELETE Endpoint:** Intentionally not implemented. Function exists but throws error. Ready to uncomment when needed.

6. ✅ **TypeScript Types:** All functions are properly typed with interfaces for request/response data.

---

## File Structure

```
/home/sonika/dolearn_front/
├── lib/
│   ├── api.ts                      # ← NEW: Standalone API utilities
│   ├── authProvider.tsx            # ← UPDATED: Added new functions, fixed endpoints
│   └── firebase.ts
├── app/
│   └── signin/
│       └── page.tsx                # Uses authProvider
├── .env.local                      # ← CREATE THIS: Add API URL
├── API_IMPLEMENTATION.md           # ← NEW: Full documentation
└── API_ENDPOINTS_SUMMARY.md        # ← NEW: This file
```

---

## Next Steps

1. ✅ Create `.env.local` file with `NEXT_PUBLIC_API_URL=http://10.10.51.247:500`
2. ✅ Ensure Firebase credentials are in `.env.local`
3. 🧪 Test all endpoints with actual backend
4. 🔍 Verify backend is on port `500` (not `5000`)
5. 📝 Implement DELETE endpoint when ready (uncomment in `api.ts`)

---

## Support

If you encounter any issues:
1. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
2. Verify Firebase token is being generated
3. Check browser console for detailed error messages
4. Verify backend server is running and accessible
5. Confirm backend endpoints match exactly: `/api/v1/auth/{endpoint}`

