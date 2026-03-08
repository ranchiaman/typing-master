# Simple Counter Example - Step by Step

## 🎯 What is This Example?

The **Counter** is the simplest NgRx example. It's perfect for learning because:
- ✅ No API calls (no Effects needed)
- ✅ Simple state (just one number)
- ✅ Easy to follow flow
- ✅ You can see changes instantly

## 📊 Counter State Structure

```typescript
CounterState {
  count: 0  // That's it!
}
```

---

## 🔄 How Counter Works

### Step 1: Initial State
```
Store = { count: 0 }
```

### Step 2: User Clicks "+1" Button
```
Template: <button (click)="increment()">+1</button>
Component: this.store.dispatch(increment())
```

### Step 3: Action Dispatched
```
Action: increment
```

### Step 4: Reducer Updates State
```typescript
on(increment, (state) => ({
  count: state.count + 1  // 0 + 1 = 1
}))
```

### Step 5: New State in Store
```
Store = { count: 1 }
```

### Step 6: Selector Reads New Value
```typescript
count$ = selectCount  // Gets 1
```

### Step 7: Template Shows New Count
```html
<div>{{ count$ | async }}</div>  <!-- Displays: 1 -->
```

---

## 📁 File Breakdown

### 1. counter.model.ts - Define State Shape
```typescript
export interface CounterState {
  count: number;
}

export const initialCounterState: CounterState = {
  count: 0,
};
```
**Purpose:** Define what data the counter store holds

---

### 2. counter.actions.ts - Define Events
```typescript
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');
```
**Purpose:** Define possible events (what can happen)

---

### 3. counter.reducer.ts - Update State
```typescript
export const counterReducer = createReducer(
  initialCounterState,
  
  on(increment, (state) => ({
    count: state.count + 1,
  })),
  
  on(decrement, (state) => ({
    count: state.count - 1,
  })),
  
  on(reset, (state) => ({
    count: 0,
  })),
);
```
**Purpose:** Handle actions and update state

---

### 4. counter.selectors.ts - Query State
```typescript
export const selectCount = createSelector(
  selectCounterState,
  (state: CounterState) => state.count
);
```
**Purpose:** Get the count value from store

---

### 5. counter.component.ts - Connect Everything
```typescript
export class CounterComponent {
  count$: Observable<number>;

  constructor(private store: Store) {
    // Subscribe to count
    this.count$ = this.store.select(selectCount);
  }

  increment(): void {
    this.store.dispatch(increment());
  }
}
```
**Purpose:** Connect template to store

---

### 6. counter.component.html - Display & Control
```html
<div>{{ count$ | async }}</div>
<button (click)="increment()">+1</button>
```
**Purpose:** Show count and dispatch actions

---

## 🎬 Complete Flow Example

### Scenario: User clicks "+1" three times

```
Click 1:
  increment() 
  → dispatch(increment)
  → reducer: 0 → 1
  → selector emits 1
  → template shows: 1

Click 2:
  increment() 
  → dispatch(increment)
  → reducer: 1 → 2
  → selector emits 2
  → template shows: 2

Click 3:
  increment() 
  → dispatch(increment)
  → reducer: 2 → 3
  → selector emits 3
  → template shows: 3
```

---

## ⚙️ Immutability (Why `{ count: state.count + 1 }`)

### ❌ WRONG - Mutating State
```typescript
state.count++;  // Don't do this!
return state;
```

### ✅ CORRECT - Creating New Object
```typescript
return { count: state.count + 1 };  // Always create new object
```

**Why?** NgRx needs to detect changes. Creating a new object is how it knows the state changed.

---

## 🔑 Key Concepts in Counter

| Concept | In Counter | Example |
|---------|-----------|---------|
| **Action** | An event | User clicks button |
| **Reducer** | Updates state | count + 1 |
| **Store** | Holds state | { count: 3 } |
| **Selector** | Gets data | selectCount |
| **Observable** | Streams data | count$ |

---

## 📌 Important: Effects Not Needed!

The Plain CRUD example uses Effects because it needs to call an API.

**Counter doesn't need Effects** because:
- No API calls
- No async operations
- Just synchronous state updates

```
SIMPLE (Counter):
User Action → Reducer → Selector → Template

COMPLEX (CRUD):
User Action → Effect → API Call → Return Result → Reducer → Selector → Template
```

---

## 🚀 Try This

1. Click "+1" → count increases
2. Click "-1" → count decreases
3. Click Reset → count goes back to 0
4. Open Browser DevTools → Application → Redux DevTools
5. See every action dispatched and state change!

---

## 🎓 Next Steps

1. **Understand Counter** - You're here!
2. **Study CRUD Example** - Learn Effects and API calls
3. **Combine Both** - Use counter with CRUD in real app
4. **Build Your Own** - Create a TODO app with NgRx

---

## 📝 Code Comparison: Counter vs CRUD

### Counter (Simple)
```
Models ↓
Actions ↓
Reducer ↓
Selectors ↓
Component ↓
Template
```

### CRUD (Advanced)
```
Models ↓
Actions ↓
Effects ↓ (handles API)
Reducer ↓
Selectors ↓
Service ↓ (makes HTTP calls)
Component ↓
Template
```

**The difference:** Effects intercepts actions and handles async work!

---

## 💡 Pro Tips

1. **Use Redux DevTools** to visualize state changes
2. **Always create new objects** in reducers (immutability)
3. **Use selectors** instead of direct store access
4. **Use async pipe** in templates to auto-unsubscribe
5. **Dispatch from buttons** to trigger actions

---

Happy learning! 🎉
