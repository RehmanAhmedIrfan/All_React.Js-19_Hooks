# ⚛️ React 19 Hooks Mastery

Welcome to **React 19 Hooks Mastery** – a curated collection of examples and explanations of all essential React hooks in version 18 and beyond, including real-world use cases and a custom hook tutorial. This repository is built for developers who want to deeply understand how and when to use each React hook.

---

## 🧠 Hooks Covered

### 🔹 Core Hooks

- ✅ `useState`  
  Manage local component state effectively.

- ✅ `useEffect`  
  Handle side effects like data fetching, subscriptions, and more.

- ✅ `useLayoutEffect`  
  Like `useEffect`, but fires **synchronously** after all DOM mutations (used for measuring layout or DOM reads).

### 🧬 State Management Patterns

- ✅ Props Drilling *(Real-Life Example)*  
  Understand why and when prop drilling becomes a problem in deeply nested components.

- ✅ `useContext`  
  Share state globally without props drilling.

- ✅ `useReducer`  
  Manage complex state logic with reducers (an alternative to `useState`).

### 🚀 Performance Optimization

- ✅ `useMemo`  
  Memorize expensive function results to avoid re-computation.

- ✅ `useCallback`  
  Memorize function references to prevent unnecessary re-renders.

- ✅ `useTransition`  
  Improve UI responsiveness by deferring state updates (great for concurrent UI rendering).

### 🧰 DOM and Identifiers

- ✅ `useRef`  
  Persist values across renders or access DOM elements directly.

- ✅ `useId`  
  Generate unique IDs for accessibility and server-side rendering (SSR) compatibility.

---

## 🛠️ Custom Hook: `useFetch`

- ✅ Learn how to create reusable custom hooks
- ✅ Built a powerful `useFetch` hook for handling:
  - API requests
  - Loading states
  - Error handling

```js
const { data, loading, error } = useFetch('https://api.example.com/data');
