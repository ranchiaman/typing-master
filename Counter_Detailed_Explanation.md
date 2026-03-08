# Counter Example - Complete Detailed Explanation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [File 1: Models (State Definition)](#file-1-models)
3. [File 2: Actions (Events)](#file-2-actions)
4. [File 3: Reducer (State Update Logic)](#file-3-reducer)
5. [File 4: Selectors (Read State)](#file-4-selectors)
6. [File 5: Component (Connect UI)](#file-5-component)
7. [File 6: Template (User Interface)](#file-6-template)
8. [Module Configuration](#module-configuration)
9. [Complete Flow Example](#complete-flow-example)

---

## Architecture Overview

Think of NgRx like a **bank account**:

```
┌─────────────────────────────────────────┐
│         ANGULAR COMPONENT               │
│  (Customer wanting to withdraw money)   │
└────────────────┬────────────────────────┘
                 │ Dispatch Action
                 ↓
┌─────────────────────────────────────────┐
│     ACTIONS (Events)                    │
│  "Withdraw $100" or "Deposit $50"       │
└────────────────┬────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────┐
│     REDUCER (Bank Teller)               │
│  Processes action                       │
│  "Withdraw $100" → subtract from account│
└────────────────┬────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────┐
│     STORE (Bank Account)                │
│  { balance: 900, history: [...] }       │
└────────────────┬────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────┐
│     SELECTOR (Bank Statement)           │
│  "Your balance is: $900"                │
└────────────────┬────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────┐
│     COMPONENT (Get Updated Data)        │
│  Display balance: $900                  │
└─────────────────────────────────────────┘
```

---

# File 1: Models - State Definition

**Location:** `src/app/counter/store/counter.model.ts`

```typescript
// Step 1: MODELS - Define the shape of counter state

export interface CounterState {
  count: number;
}

export const initialCounterState: CounterState = {
  count: 0,  // Start at 0
};
```

## Detailed Breakdown:

### Line 1: `export interface CounterState {`
```
What is an interface?
→ A TypeScript blueprint/contract that defines what an object MUST contain
→ Like a template that says "Every CounterState object MUST have a 'count' property"
```

### Line 2: `count: number;`
```
What does this mean?
→ The CounterState object MUST have a property named 'count'
→ That property must be of type 'number' (not string, not boolean, only numbers)
→ Examples: 0, 1, -5, 100, etc.
```

### Line 5: `export const initialCounterState: CounterState = {`
```
What does this do?
→ Creates a constant (unchangeable value) named 'initialCounterState'
→ The ':CounterState' part says "this object must follow the CounterState blueprint"
→ This is the STARTING STATE when the app loads
```

### Line 6: `count: 0,`
```
What does this mean?
→ Set the initial count value to 0
→ When user opens the page, counter starts at 0, not 5 or 100, but 0
```

## Real World Example:

```typescript
// For a bank account
export interface BankAccountState {
  balance: number;
  transactions: string[];
  accountHolder: string;
}

export const initialBankAccountState: BankAccountState = {
  balance: 1000,
  transactions: [],
  accountHolder: "John Doe"
};
```

---

# File 2: Actions - Define Events

**Location:** `src/app/counter/store/counter.actions.ts`

```typescript
// Step 2: ACTIONS - Define events that can happen

import { createAction } from '@ngrx/store';

export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');
```

## Detailed Breakdown:

### Line 1: `import { createAction } from '@ngrx/store';`
```
What is this?
→ Importing 'createAction' function from NgRx library
→ 'createAction' is a tool that creates action objects
→ Like importing a pen to write with
```

### Line 3: `export const increment = createAction('[Counter] Increment');`

Let's break this down:

```
'export'
  → Share this with other files that import it
  → Makes it available everywhere in the app

'const increment'
  → Create a constant named 'increment'
  → Can never change its value

'createAction()'
  → NgRx function that creates an ACTION
  → An action is an EVENT/COMMAND dispatched in the app

'[Counter] Increment'
  → String that describes the action
  → Format: [Source] ActionName
  → [Counter] = the feature (Counter feature)
  → Increment = what happened (counted up)
  → Used for debugging and Redux DevTools
```

## What is an Action?

An **Action** is an object that represents "something happened":

```typescript
// When you do: store.dispatch(increment())
// Behind the scenes, it creates an object like:

{
  type: "[Counter] Increment"
}
```

## Actions in Our Counter:

### 1. `increment` - Count goes UP
```
User clicks "+1" button
  → dispatch(increment())
  → Action sent to reducer
  → Reducer: count = count + 1
```

### 2. `decrement` - Count goes DOWN
```
User clicks "-1" button
  → dispatch(decrement())
  → Action sent to reducer
  → Reducer: count = count - 1
```

### 3. `reset` - Count goes BACK TO ZERO
```
User clicks "Reset" button
  → dispatch(reset())
  → Action sent to reducer
  → Reducer: count = 0
```

## Real World Actions:

```typescript
// For a TODO app
export const addTodo = createAction(
  '[Todo Page] Add Todo',
  props<{ title: string }>()  // Can pass data with action
);

export const deleteTodo = createAction(
  '[Todo Page] Delete Todo',
  props<{ id: number }>()
);

// Usage in component:
store.dispatch(addTodo({ title: 'Learn NgRx' }));
store.dispatch(deleteTodo({ id: 5 }));
```

---

# File 3: Reducer - Update State Logic

**Location:** `src/app/counter/store/counter.reducer.ts`

```typescript
// Step 3: REDUCER - Update state based on actions

import { createReducer, on } from '@ngrx/store';
import { CounterState, initialCounterState } from './counter.model';
import * as CounterActions from './counter.actions';

export const counterReducer = createReducer(
  initialCounterState,
  
  // When increment action happens, add 1
  on(CounterActions.increment, (state) => ({
    count: state.count + 1,
  })),
  
  // When decrement action happens, subtract 1
  on(CounterActions.decrement, (state) => ({
    count: state.count - 1,
  })),
  
  // When reset action happens, go back to 0
  on(CounterActions.reset, (state) => ({
    count: 0,
  })),
);
```

## Detailed Breakdown:

### Line 1: `import { createReducer, on } from '@ngrx/store';`
```
Imports two functions from NgRx:

1. createReducer
   → Function that creates a reducer
   → A reducer is something that "reduces" actions into state changes

2. on
   → Function that pairs an action with state update logic
   → "ON this action, DO this update"
```

### Line 3 & 4: Import Models and Actions
```typescript
import { CounterState, initialCounterState } from './counter.model';
import * as CounterActions from './counter.actions';
```

```
CounterState
  → The interface defining what state looks like

initialCounterState
  → The starting state { count: 0 }

CounterActions
  → All actions (increment, decrement, reset)
```

### Line 6-7: Create Reducer
```typescript
export const counterReducer = createReducer(
  initialCounterState,
```

```
What does this do?
→ Creates a reducer function named 'counterReducer'
→ 'initialCounterState' is the starting state
→ When app starts, state = { count: 0 }
```

### Lines 9-12: Handle INCREMENT Action
```typescript
on(CounterActions.increment, (state) => ({
  count: state.count + 1,
})),
```

Breaking it down:

```
on(CounterActions.increment, (state) => ({...}))

'on'
  → NgRx function means "when this happens"

'CounterActions.increment'
  → Listen for the increment action
  → "When user clicks +1 button"

'(state) => ({...})'
  → Arrow function that takes current state
  → Returns new state

'count: state.count + 1'
  → Take current count
  → Add 1 to it
  → Return new object with updated count
```

### Real Example:

```
BEFORE:  state = { count: 5 }
ACTION:  increment dispatched
AFTER:   state = { count: 6 }

Here's what happens:
1. state.count = 5
2. state.count + 1 = 6
3. Return { count: 6 }
```

### Lines 14-17: Handle DECREMENT Action
```typescript
on(CounterActions.decrement, (state) => ({
  count: state.count - 1,
})),
```

```
Same as increment, but SUBTRACT instead
BEFORE:  state = { count: 5 }
ACTION:  decrement dispatched
AFTER:   state = { count: 4 }
```

### Lines 19-22: Handle RESET Action
```typescript
on(CounterActions.reset, (state) => ({
  count: 0,
})),
```

```
Set count back to 0, ignoring current value
BEFORE:  state = { count: 100 }
ACTION:  reset dispatched
AFTER:   state = { count: 0 }
```

## Key Concept: Immutability

**WRONG ❌:**
```typescript
on(CounterActions.increment, (state) => {
  state.count++;  // DON'T DO THIS
  return state;   // Bad! Modified original
})
```

**CORRECT ✅:**
```typescript
on(CounterActions.increment, (state) => ({
  count: state.count + 1,  // Good! Created new object
}))
```

### Why Immutability Matters:

```
When you create a new object, NgRx can detect the change:

state = { count: 5 }      ← Old reference
↓
user clicks +1
↓
state = { count: 6 }      ← New reference (different object)
↓
NgRx detects: "Different reference = change occurred!"
↓
Updates all subscribers (selectors, components)
```

If you mutate the old object, NgRx won't detect the change:

```
state = { count: 5 }      ← Reference A
↓
state.count++             ← Modify object at Reference A
↓
state = { count: 6 }      ← Still Reference A!
↓
NgRx detects: "Same reference = no change detected"
↓
Components don't update ❌
```

---

# File 4: Selectors - Read State

**Location:** `src/app/counter/store/counter.selectors.ts`

```typescript
// Step 4: SELECTORS - Query the state

import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CounterState } from './counter.model';

// Get the counter slice of state
export const selectCounterState = createFeatureSelector<CounterState>('counter');

// Get just the count value
export const selectCount = createSelector(
  selectCounterState,
  (state: CounterState) => state.count
);
```

## Detailed Breakdown:

### Line 1: Imports
```typescript
import { createFeatureSelector, createSelector } from '@ngrx/store';
```

```
createFeatureSelector
  → Gets a feature/slice of the store
  → Like saying "Give me the 'counter' part of the store"

createSelector
  → Transforms data from store
  → Like saying "From the counter, give me just the count value"
```

### Lines 5-6: Feature Selector
```typescript
export const selectCounterState = createFeatureSelector<CounterState>('counter');
```

Breaking it down:

```
'export'
  → Share with other files

'const selectCounterState'
  → Name of this selector

'createFeatureSelector<CounterState>('counter')'
  → Get the 'counter' feature from the store
  → 'counter' = name registered in StoreModule.forRoot()
  → Returns the entire CounterState: { count: number }
```

### Example:
```typescript
// If store is:
store = {
  posts: [...],
  counter: { count: 5 },
  user: { name: 'John' }
}

// selectCounterState gives you:
{ count: 5 }
```

### Lines 9-13: Count Selector
```typescript
export const selectCount = createSelector(
  selectCounterState,
  (state: CounterState) => state.count
);
```

Breaking it down:

```
'selectCounterState'
  → Input: start from counter state { count: 5 }

'(state: CounterState) => state.count'
  → Transform function
  → Takes the counter state
  → Returns just the count value: 5

Result:
  → Instead of { count: 5 }, you get: 5
```

## Why Use Selectors?

### Without Selectors:
```typescript
// You'd have to do this in component:
store.select('counter').subscribe(counterState => {
  console.log(counterState.count);  // Access nested
})
```

### With Selectors:
```typescript
// Much cleaner:
store.select(selectCount).subscribe(count => {
  console.log(count);  // Direct access
})
```

## Selector Benefits:

1. **Reusability** - Use same selector in multiple components
2. **Memoization** - Only emits when value actually changes
3. **Composability** - Combine multiple selectors
4. **Testability** - Easy to test selector logic

### Real World Example:

```typescript
// For a shopping cart
export const selectCartItems = createSelector(
  selectCartState,
  (state: CartState) => state.items
);

export const selectCartTotal = createSelector(
  selectCartItems,
  (items) => items.reduce((sum, item) => sum + item.price, 0)
);

export const selectCartItemCount = createSelector(
  selectCartItems,
  (items) => items.length
);

// Component can use:
total$ = store.select(selectCartTotal);     // Get total
count$ = store.select(selectCartItemCount); // Get count
```

---

# File 5: Component - Connect UI to Store

**Location:** `src/app/counter/counter.component.ts`

```typescript
// Step 5: COMPONENT - Use the store

import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as CounterActions from './store/counter.actions';
import * as CounterSelectors from './store/counter.selectors';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
})
export class CounterComponent {
  // Subscribe to count from store
  count$: Observable<number>;

  constructor(private store: Store) {
    this.count$ = this.store.select(CounterSelectors.selectCount);
  }

  // Dispatch actions
  increment(): void {
    this.store.dispatch(CounterActions.increment());
  }

  decrement(): void {
    this.store.dispatch(CounterActions.decrement());
  }

  reset(): void {
    this.store.dispatch(CounterActions.reset());
  }
}
```

## Detailed Breakdown:

### Lines 1-6: Imports
```typescript
import { Component } from '@angular/core';
```
→ Angular decorator to create a component

```typescript
import { Store } from '@ngrx/store';
```
→ The central store that holds all state

```typescript
import { Observable } from 'rxjs';
```
→ RxJS Observable - represents data that changes over time

```typescript
import * as CounterActions from './store/counter.actions';
import * as CounterSelectors from './store/counter.selectors';
```
→ Import all actions and selectors

### Lines 8-11: Component Decorator
```typescript
@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
})
```

```
'@Component'
  → Angular decorator marking this as a component

'selector: 'app-counter''
  → HTML tag name: <app-counter></app-counter>
  → How you use this component in templates

'templateUrl: './counter.component.html''
  → Points to the HTML template file
```

### Lines 13-14: Create Observable
```typescript
count$: Observable<number>;
```

```
'count$'
  → $ = convention for "this is an Observable"
  → Like a stream of numbers that can change

'Observable<number>'
  → Type definition
  → "This observable emits numbers (not strings, not objects, just numbers)"
  → 0, 1, 2, 3, etc.
```

### Lines 16-18: Constructor
```typescript
constructor(private store: Store) {
  this.count$ = this.store.select(CounterSelectors.selectCount);
}
```

Breaking it down:

```
'constructor(private store: Store)'
  → Inject the Store
  → 'private' = only accessible inside this component
  → 'store' = variable name to use it

'this.store.select(CounterSelectors.selectCount)'
  → Access the store
  → Use selectCount selector
  → Get only the count value from state
  → Watch for any changes to that value

'this.count$ = ...'
  → Assign the observable to count$
  → Now count$ emits every time count changes
```

### What Happens:

```
Step 1: Component constructor runs
  ↓
Step 2: Store is injected
  ↓
Step 3: selectCount selector attached to observable
  ↓
Step 4: count$ now emits the current count (0)
  ↓
Step 5: Template subscribes to count$ with async pipe
  ↓
Step 6: Template shows: 0
  ↓
Step 7: User clicks +1 button
  ↓
Step 8: increment() is called
  ↓
Step 9: store.dispatch(increment()) happens
  ↓
Step 10: Reducer updates state from 0 to 1
  ↓
Step 11: selectCount emits new value (1)
  ↓
Step 12: count$ receives 1
  ↓
Step 13: Template updates display to: 1
```

### Lines 20-27: Dispatch Actions

```typescript
increment(): void {
  this.store.dispatch(CounterActions.increment());
}
```

Breaking it down:

```
'increment(): void'
  → Method named 'increment'
  → Returns nothing (void)
  → Called when user clicks "+1" button

'this.store.dispatch(CounterActions.increment())'
  → Access the store
  → dispatch() = send an action
  → CounterActions.increment() = the action to send
  → Like saying "Hey store, increment button was clicked!"
```

### What Does Dispatch Do?

```
dispatch(action)
  ↓
Send action through the system:
  ↓
1. Reducer catches it
  ↓
2. Reducer processes it
  ↓
3. Reducer updates state
  ↓
4. Selectors emit new value
  ↓
5. Component receives new value through Observable
  ↓
6. Template updates UI
```

---

# File 6: Template - User Interface

**Location:** `src/app/counter/counter.component.html`

```html
<div style="
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  max-width: 400px;
  margin: 20px auto;
  color: white;
">
  <h2>Simple Counter Example</h2>
  
  <div style="
    font-size: 60px;
    font-weight: bold;
    border: 3px solid white;
    padding: 20px 40px;
    border-radius: 10px;
    min-width: 200px;
    text-align: center;
  ">
    {{ count$ | async }}
  </div>
  
  <div style="display: flex; gap: 10px;">
    <button (click)="decrement()">➖ Decrement</button>
    <button (click)="reset()">🔄 Reset</button>
    <button (click)="increment()">➕ Increment</button>
  </div>
</div>
```

## Detailed Breakdown:

### Display Count: `{{ count$ | async }}`

```html
{{ count$ | async }}
```

Breaking it down:

```
'{{ }}'
  → Interpolation syntax
  → Shows a value in the template
  → Angular replaces this with the actual value

'count$'
  → The observable from the component
  → Emits values: 0, 1, 2, 3, etc.

'| async'
  → Angular pipe
  → Pipe = transformation function
  → async = automatically subscribe to observable
  → Unwraps the observable and shows the value
```

### What Async Pipe Does:

```typescript
// Without async pipe:
count$: Observable<number>  // Observable: [0, 1, 2, 3...]
```

```html
<!-- You'd have to manually subscribe: -->
{{ count$ }}  <!-- Displays: "Observable {..." -->
```

```html
<!-- With async pipe: -->
{{ count$ | async }}  <!-- Automatically subscribes -->
                      <!-- Displays: 0, then 1, then 2, etc. -->
```

### Buttons: `(click)="method()"`

```html
<button (click)="increment()">➕ Increment</button>
```

Breaking it down:

```
'(click)'
  → Event binding
  → Listen for click events
  → When user clicks button...

'"increment()"'
  → Call the increment() method in component
  → Which does: store.dispatch(increment())
```

### How Button Works:

```
User clicks "+1" button
  ↓
Angular detects (click) event
  ↓
Runs: this.increment()
  ↓
Which does: this.store.dispatch(increment())
  ↓
Action goes to reducer
  ↓
Reducer updates state: count 0 → 1
  ↓
Selector emits new value: 1
  ↓
count$ observable receives: 1
  ↓
Template async pipe gets new value: 1
  ↓
Template renders: 1
  ↓
User sees count changed!
```

---

# Module Configuration

**Location:** `src/app/app.module.ts`

```typescript
import { counterReducer } from './counter/store/counter.reducer';

@NgModule({
  declarations: [
    AppComponent,
    CounterComponent
  ],
  imports: [
    StoreModule.forRoot({ 
      posts: postReducer, 
      counter: counterReducer 
    }),
  ],
})
export class AppModule { }
```

## Detailed Breakdown:

### Registering the Reducer:
```typescript
StoreModule.forRoot({ 
  counter: counterReducer 
})
```

```
'StoreModule.forRoot()'
  → Initialize NgRx store at root level
  → Configure which reducers are available
  → 'forRoot' = do this once at app startup

'counter: counterReducer'
  → Key: 'counter' - name of this state slice
  → Value: counterReducer - function that manages this state
  → Store will have: { counter: { count: 0 } }
```

### Store Structure After Configuration:

```typescript
// Before any configuration
store = undefined

// After StoreModule.forRoot()
store = {
  posts: {  // From postReducer
    posts: [],
    loading: false,
    error: null
  },
  counter: {  // From counterReducer
    count: 0
  }
}
```

---

# Complete Flow Example

## Scenario: User Clicks "+1" Button Three Times

### INITIAL STATE:
```
Store: { counter: { count: 0 } }
Template displays: 0
```

---

### CLICK 1: User clicks "+1" button

```
Step 1: User clicks button
  ↓ (click)="increment()" fires
Step 2: Component calls increment()
  ↓
Step 3: increment() does:
  this.store.dispatch(CounterActions.increment())
  ↓
Step 4: NgRx receives action:
  { type: "[Counter] Increment" }
  ↓
Step 5: Reducer catches action
  on(increment, (state) => ({ count: state.count + 1 }))
  ↓
Step 6: Reducer processes:
  state = { count: 0 }
  state.count + 1 = 0 + 1 = 1
  Return { count: 1 }
  ↓
Step 7: Store updates:
  Store: { counter: { count: 1 } }
  ↓
Step 8: Selector detects change
  selectCount notices: 0 → 1
  ↓
Step 9: Observable emits new value
  count$ emits: 1
  ↓
Step 10: Async pipe receives 1
  {{ count$ | async }} = 1
  ↓
Step 11: Template re-renders
  Display: 1 ✅
```

---

### CLICK 2: User clicks "+1" button again

```
Step 1: User clicks button
  ↓
Step 2: increment() called
  ↓
Step 3: dispatch(increment())
  ↓
Step 4: Reducer processes:
  state = { count: 1 }  ← Previous value
  state.count + 1 = 1 + 1 = 2
  Return { count: 2 }
  ↓
Step 5: Store updates:
  Store: { counter: { count: 2 } }
  ↓
Step 6: Selector emits: 2
  ↓
Step 7: Template shows: 2 ✅
```

---

### CLICK 3: User clicks "+1" button again

```
Step 1-6: Same process
  ↓
Step 5: Reducer:
  state = { count: 2 }  ← Previous value
  state.count + 1 = 2 + 1 = 3
  Return { count: 3 }
  ↓
Step 6: Store: { counter: { count: 3 } }
  ↓
Step 7: Template shows: 3 ✅
```

---

### FINAL STATE:
```
Store: { counter: { count: 3 } }
Template displays: 3
```

---

## Alternative: User Clicks "Reset" Button

```
Current state: { counter: { count: 5 } }
User clicks Reset
  ↓
dispatch(reset())
  ↓
Reducer processes:
  on(reset, (state) => ({ count: 0 }))
  → Ignores current value
  → Sets count = 0
  ↓
Store: { counter: { count: 0 } }
  ↓
Template shows: 0 ✅
```

---

# Visual Diagram of Data Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    USER INTERACTION                          │
│              (Click +1, -1, or Reset button)                │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    COMPONENT                                 │
│  increment() / decrement() / reset()                         │
│  dispatch(action)                                            │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    ACTION                                    │
│  { type: "[Counter] Increment" }                             │
│  { type: "[Counter] Decrement" }                             │
│  { type: "[Counter] Reset" }                                 │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    REDUCER                                   │
│  on(action, (state) => { return new state })                │
│  Pure function: same input = same output                     │
│  Always creates new object (immutability)                    │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    STORE                                     │
│  { counter: { count: 0 } }  ← Updated                       │
│  Single source of truth for all state                        │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    SELECTOR                                  │
│  selectCount selector watches store                          │
│  Emits new value: 1, 2, 3...                                 │
│  Memoized (only emits on actual change)                      │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    OBSERVABLE                                │
│  count$ stream receives: 1, 2, 3...                          │
│  Automatically emits new values                              │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    ASYNC PIPE                                │
│  {{ count$ | async }}                                        │
│  Subscribes automatically                                    │
│  Unsubscribes on component destroy                           │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ↓
┌──────────────────────────────────────────────────────────────┐
│                    TEMPLATE UPDATE                           │
│  HTML re-renders with new value                              │
│  User sees: 1, then 2, then 3                                │
└──────────────────────────────────────────────────────────────┘
```

---

# Key Concepts Summary

## 1. Models (counter.model.ts)
- Defines the structure of state
- `CounterState { count: number }`
- `initialCounterState { count: 0 }`

## 2. Actions (counter.actions.ts)
- Defines possible events
- `increment`, `decrement`, `reset`
- Dispatched from components

## 3. Reducer (counter.reducer.ts)
- Pure functions that update state
- Takes action and current state
- Returns new state
- Must be immutable

## 4. Selectors (counter.selectors.ts)
- Query state from store
- Transform and memoize results
- `selectCount` = only the count value
- Efficient (only recomputes when input changes)

## 5. Component (counter.component.ts)
- Dispatches actions via buttons
- Subscribes to selectors via observables
- count$ = stream of count values

## 6. Template (counter.component.html)
- Displays data: `{{ count$ | async }}`
- Triggers actions: `(click)="increment()"`
- Uses async pipe to avoid manual subscription

---

# Complete Code Map

```
counter/
├── store/
│   ├── counter.model.ts      ← Define state shape
│   ├── counter.actions.ts    ← Define events
│   ├── counter.reducer.ts    ← Update logic
│   └── counter.selectors.ts  ← Read state
├── counter.component.ts      ← Logic & dispatch
└── counter.component.html    ← UI & display
```

Each file has ONE responsibility:
- **Models:** What does state look like?
- **Actions:** What can happen?
- **Reducers:** How do we update state?
- **Selectors:** How do we read state?
- **Component:** How do we use it?
- **Template:** How do we display it?

---

# Practice Exercises

## Exercise 1: Trace a Click
Without looking at code, trace what happens when user clicks "+1":
1. Which method runs?
2. What action is dispatched?
3. Which reducer handler catches it?
4. What's the new state?
5. Which selector emits?
6. How does template update?

## Exercise 2: Add a New Action
Add a new action `incrementBy` that increases count by custom amount:
```typescript
// In actions
export const incrementBy = createAction(
  '[Counter] Increment By',
  props<{ amount: number }>()
);

// In reducer
on(incrementBy, (state, { amount }) => ({
  count: state.count + amount,
}))

// In component
incrementByFive(): void {
  this.store.dispatch(incrementBy({ amount: 5 }));
}
```

## Exercise 3: Add New Button
Add a button in template that calls incrementByFive()

## Exercise 4: Debug with Redux DevTools
Open browser DevTools → Find Redux DevTools extension
See every action dispatched and state change in real-time

---

# Common Mistakes Explained

### 1. Mutating State ❌
```typescript
// WRONG
on(increment, (state) => {
  state.count++;  ← Mutating!
  return state;
})
```

Fix: Create new object
```typescript
// CORRECT
on(increment, (state) => ({
  count: state.count + 1,  ← New object
}))
```

### 2. Forgetting Async Pipe ❌
```html
<!-- WRONG - Shows 'Observable {}' -->
<div>{{ count$ }}</div>
```

Fix: Add async pipe
```html
<!-- CORRECT - Shows actual number -->
<div>{{ count$ | async }}</div>
```

### 3. Not Importing in Module ❌
```typescript
// WRONG - CounterComponent not declared
@NgModule({
  declarations: [AppComponent]
})
```

Fix: Add to declarations
```typescript
// CORRECT
@NgModule({
  declarations: [AppComponent, CounterComponent]
})
```

### 4. Using Wrong Selector ❌
```typescript
// WRONG
this.count$ = this.store.select(selectCounterState);
// Result: { count: 5 } (object)
```

Fix: Use correct selector
```typescript
// CORRECT
this.count$ = this.store.select(selectCount);
// Result: 5 (number)
```

---

# Summary

**NgRx Store is like a restaurant:**

1. **Customer (Component)** orders food (dispatches action)
2. **Cashier (Reducer)** processes order and updates kitchen state (updates store)
3. **Kitchen (Store)** prepares food and stores state
4. **Bell (Selector)** alerts when food is ready (emits new value)
5. **Waiter (Async Pipe)** brings food to table (updates template)
6. **Customer gets food (UI updates)**

Everything flows through the store. Components don't directly modify state. Actions describe what happened. Reducers respond. Selectors read the result. Templates display it.

---

That's the complete Counter example explained in detail! 🎉
