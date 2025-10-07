# Admin-Only Access Control System

## 🔐 Overview

This system ensures that **admins can ONLY access admin pages** and **customers can ONLY access customer pages**. No crossover is allowed.

## 📋 Implementation Details

### 1. **ProtectedRoute Component** (`src/components/ProtectedRoute.jsx`)

Enhanced with two protection modes:

#### `adminOnly={true}`
- Only users with `user.isAdmin === true` can access
- Non-admins are redirected to `/`
- Unauthenticated users are redirected to `/admin/login`

#### `customerOnly={true}`
- Only non-admin users can access
- Admins are automatically redirected to `/admin`
- Unauthenticated users are redirected to `/login`

```jsx
// Admin trying to access customer routes → Redirected to /admin
if (customerOnly && user?.isAdmin) {
  return <Navigate to="/admin" replace />;
}

// Customer trying to access admin routes → Redirected to /
if (adminOnly && !user?.isAdmin) {
  return <Navigate to="/" replace />;
}
```

### 2. **Route Structure** (`src/App.jsx`)

#### Public Routes (Anyone can access)
- `/login` - Customer login
- `/register` - Customer registration
- `/admin/login` - Admin login

#### Customer-Only Routes (Protected with `customerOnly={true}`)
- `/` - Home page
- `/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/profile` - Customer profile

**If an admin tries to access any of these routes, they are redirected to `/admin`**

#### Admin-Only Routes (Protected with `adminOnly={true}`)
- `/admin` - Admin dashboard
- `/admin/manage-products` - Product management
- `/admin/manage-orders` - Order management

**If a customer tries to access any of these routes, they are redirected to `/`**

### 3. **Header Navigation** (`src/components/Header.jsx`)

The header dynamically changes based on user role:

#### For Admins:
**Navigation Links:**
- Dashboard
- Products
- Orders

**Hidden Elements:**
- Search bar
- Cart button
- Home link

**Visible Elements:**
- Profile dropdown
- Theme toggle
- Logout

#### For Customers:
**Navigation Links:**
- Home

**Visible Elements:**
- Search bar
- Cart (with quantity badge)
- Profile dropdown (or Login button)
- Theme toggle

```jsx
{isAuthenticated && user?.isAdmin ? (
  // Admin Navigation
  <Dashboard, Products, Orders links>
) : (
  // Customer Navigation
  <Home link>
)}

// Search and Cart only for customers
{(!isAuthenticated || !user?.isAdmin) && (
  <Search Bar, Cart>
)}
```

### 4. **Auth Redirect Hook** (`src/hooks/useAuthRedirect.js`)

Optional hook for additional protection:

```jsx
import { useAuthRedirect } from '../hooks/useAuthRedirect';

function MyComponent() {
  useAuthRedirect(); // Automatically redirects based on role
  // ...
}
```

## 🚀 How It Works

### Admin Login Flow:
1. Admin logs in at `/admin/login`
2. Backend returns `user.isAdmin = true`
3. Redux stores user data
4. Admin is redirected to `/admin` dashboard
5. If admin tries to visit `/`, `/cart`, etc. → **Redirected to `/admin`**
6. Header shows: Dashboard, Products, Orders (no search/cart)

### Customer Login Flow:
1. Customer logs in at `/login`
2. Backend returns `user.isAdmin = false` (or undefined)
3. Redux stores user data
4. Customer can access home, products, cart, etc.
5. If customer tries to visit `/admin` → **Redirected to `/`**
6. Header shows: Home, Search, Cart

### Logout Flow:
1. User clicks Logout
2. Redux clears `token` and `user`
3. localStorage cleared
4. User redirected to appropriate login page

## 🔒 Security Features

### 1. **Route-Level Protection**
- All customer routes wrapped in `<CustomerLayout />`
- All admin routes wrapped in `<AdminLayout />`
- Automatic redirects prevent unauthorized access

### 2. **Component-Level Protection**
- Header conditionally renders based on `user.isAdmin`
- Search and Cart hidden from admins
- Admin navigation hidden from customers

### 3. **State Management**
- User role stored in Redux
- Persisted in localStorage (token only)
- User data fetched on app load

### 4. **Redirect Logic**
```
Admin tries customer route → /admin
Customer tries admin route → /
Unauthenticated tries protected route → /login or /admin/login
```

## 📱 Mobile Menu

Mobile menu also respects user roles:

### Admin Mobile Menu:
- Dashboard
- Products
- Orders
- Profile
- Logout
- Theme Toggle

### Customer Mobile Menu:
- Home
- Search (in menu)
- Cart
- Profile
- Logout
- Theme Toggle

## 🧪 Testing Checklist

### Admin Tests:
- [ ] Admin can login at `/admin/login`
- [ ] Admin redirected to `/admin` after login
- [ ] Admin cannot access `/`, `/cart`, `/checkout`, `/profile`
- [ ] Admin sees Dashboard, Products, Orders in header
- [ ] Admin does NOT see Search or Cart
- [ ] Admin can logout and is redirected to `/admin/login`

### Customer Tests:
- [ ] Customer can login at `/login`
- [ ] Customer can access `/`, `/cart`, `/checkout`, `/profile`
- [ ] Customer cannot access `/admin/*` routes
- [ ] Customer sees Home, Search, Cart in header
- [ ] Customer does NOT see admin navigation
- [ ] Customer can logout and is redirected to `/login`

### Edge Cases:
- [ ] Direct URL navigation is blocked (e.g., admin typing `/cart` in browser)
- [ ] Browser back button respects role restrictions
- [ ] Refresh page maintains role restrictions
- [ ] Token expiry redirects to appropriate login page

## 🛠️ Backend Requirements

Your backend must return user data with `isAdmin` flag:

```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": true  // ← REQUIRED
  }
}
```

## 📝 Usage Examples

### Protecting a New Admin Route:
```jsx
// In App.jsx
<Route path="/admin" element={<AdminLayout />}>
  <Route path="new-feature" element={<PageWrapper><NewFeature /></PageWrapper>} />
</Route>
```

### Protecting a New Customer Route:
```jsx
// In App.jsx
<Route element={<CustomerLayout />}>
  <Route path="/new-page" element={<PageWrapper><NewPage /></PageWrapper>} />
</Route>
```

### Adding Admin Navigation Link:
```jsx
// In Header.jsx, inside admin navigation section
<li>
  <NavLink to="/admin/new-feature">
    New Feature
  </NavLink>
</li>
```

## 🎯 Key Files Modified

1. ✅ `src/components/ProtectedRoute.jsx` - Enhanced protection logic
2. ✅ `src/App.jsx` - Separated customer and admin routes
3. ✅ `src/components/Header.jsx` - Role-based navigation
4. ✅ `src/hooks/useAuthRedirect.js` - Optional redirect hook

## 🔐 Summary

**Admins:**
- ✅ Can ONLY access `/admin/*` routes
- ✅ Cannot access customer pages (home, cart, checkout, etc.)
- ✅ See admin-specific navigation
- ✅ No search or cart functionality

**Customers:**
- ✅ Can ONLY access customer routes
- ✅ Cannot access `/admin/*` routes
- ✅ See customer-specific navigation
- ✅ Have search and cart functionality

**Security:**
- ✅ Route-level protection
- ✅ Component-level conditional rendering
- ✅ Automatic redirects
- ✅ No manual URL navigation bypass
