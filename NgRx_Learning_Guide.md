# NgRx Learning Guide - Step by Step

## 🎯 What is NgRx?

NgRx is a **state management library** for Angular. Think of it like a single **source of truth** for all your application data.

### Without NgRx (Problem):
- Component A has data
- Component B needs the same data
- Component C modifies the data
- Components get out of sync ❌

### With NgRx (Solution):
- All data stored in one **Store** (a centralized database)
- Components read from the Store
- Components dispatch Actions to modify data
- Everything stays in sync ✅

---

## 📚 NgRx Architecture (4 Main Parts)

```
1. Component (User clicks "Create Post")
         ↓
2. Action (dispatch: createPost({ title, body }))
         ↓
3. Reducer (update state: add post to posts array)
         ↓
4. Effects (call API, return success/failure)
         ↓
Store (centralized data) → Component gets updated data
```

---

## 1️⃣ MODELS - Define Data Structure

**File:** `store/models/post.model.ts`

```typescript
// The shape of data
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// The shape of state (what store contains)
export interface PostState {
  posts: Post[];        // Array of posts
  loading: boolean;     // Is data loading?
  error: string | null; // Error message if failed
}

// Initial/empty state
export const initialPostState: PostState = {
  posts: [],
  loading: false,
  error: null,
};
```

### What it means:
- `Post` = one post object
- `PostState` = everything the store has about posts
- `initialPostState` = default empty state when app starts

---

## 2️⃣ ACTIONS - Events/Commands

**File:** `store/actions/post.actions.ts`

```typescript
// Action = "something happened" event
export const loadPosts = createAction('[Post Page] Load Posts');
// Meaning: "User wants to load posts"

export const loadPostsSuccess = createAction(
  '[Post API] Load Posts Success',
  props<{ posts: Post[] }>()
);
// Meaning: "API returned posts successfully" + the data

export const loadPostsFailure = createAction(
  '[Post API] Load Posts Failure',
  props<{ error: string }>()
);
// Meaning: "API failed" + error message
```

### Action Pattern:
1. **loadPosts** - Initial request starts
2. **loadPostsSuccess** - API returned data ✅
3. **loadPostsFailure** - API failed ❌

**Real world analogy:**
- loadPosts = "Order food"
- loadPostsSuccess = "Food arrived"
- loadPostsFailure = "Restaurant closed"

---

## 3️⃣ REDUCERS - State Update Logic

**File:** `store/reducers/post.reducer.ts`

```typescript
// Reducer = pure function that updates state
export const postReducer = createReducer(
  initialPostState,  // Start with empty state
  
  // When loadPosts action happens
  on(PostActions.loadPosts, (state) => ({
    ...state,        // Keep current state
    loading: true,   // Set loading flag
    error: null,     // Clear error
  })),
  
  // When loadPostsSuccess action happens
  on(PostActions.loadPostsSuccess, (state, { posts }) => ({
    ...state,        // Keep current state
    posts,           // Update posts with new data
    loading: false,  // Clear loading flag
    error: null,     // Clear error
  })),
  
  // When loadPostsFailure action happens
  on(PostActions.loadPostsFailure, (state, { error }) => ({
    ...state,        // Keep current state
    loading: false,  // Clear loading flag
    error,           // Set error message
  })),
);
```

### Key Concept - Immutability:
```
WRONG ❌
state.posts.push(newPost);  // Mutating original

CORRECT ✅
{ ...state, posts: [...state.posts, newPost] }  // Creating new object
```

---

## 4️⃣ EFFECTS - Async Operations (API Calls)

**File:** `store/effects/post.effects.ts`

```typescript
// Effects = handle side effects (API calls, etc)
@Injectable()
export class PostEffects {
  
  loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      // When someone dispatches loadPosts action
      ofType(PostActions.loadPosts),
      
      // Switch to API call
      switchMap(() =>
        this.postService.getPosts().pipe(
          // If API succeeds
          map((posts) => PostActions.loadPostsSuccess({ posts })),
          
          // If API fails
          catchError((error) =>
            of(PostActions.loadPostsFailure({ error: error.message }))
          )
        )
      )
    )
  );
}
```

### Flow:
1. Component dispatches `loadPosts`
2. Effect catches it
3. Calls `postService.getPosts()` (API)
4. On success → dispatch `loadPostsSuccess` with data
5. On failure → dispatch `loadPostsFailure` with error
6. Reducer receives action and updates state

---

## 5️⃣ SELECTORS - Read From Store

**File:** `store/selectors/post.selectors.ts`

```typescript
// Selectors = "queries" to get data from store
export const selectPostState = createFeatureSelector<PostState>('posts');

// Get all posts
export const selectAllPosts = createSelector(
  selectPostState,
  (state: PostState) => state.posts
);

// Get loading status
export const selectPostsLoading = createSelector(
  selectPostState,
  (state: PostState) => state.loading
);

// Get error message
export const selectPostsError = createSelector(
  selectPostState,
  (state: PostState) => state.error
);
```

### What they do:
- `selectAllPosts` = "Give me all posts"
- `selectPostsLoading` = "Is it loading?"
- `selectPostsError` = "Any errors?"

---

## 6️⃣ SERVICE - API Communication

**File:** `services/post.service.ts`

```typescript
@Injectable()
export class PostService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  
  // Get posts from API
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}?_limit=5`);
  }
  
  // Create post via API
  createPost(post: Omit<Post, 'id'>): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, post);
  }
}
```

### Why separate?
- Service = API communication logic
- Effects = handle service calls side effects
- Reducer = update state with results
- Selector = read state in component

---

## 7️⃣ COMPONENT - Use Store Data

**File:** `app.component.ts`

```typescript
export class AppComponent implements OnInit {
  // Observable streams from store
  posts$: Observable<Post[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  
  constructor(private store: Store) {
    // Subscribe to store using selectors
    this.posts$ = this.store.select(PostSelectors.selectAllPosts);
    this.loading$ = this.store.select(PostSelectors.selectPostsLoading);
    this.error$ = this.store.select(PostSelectors.selectPostsError);
  }
  
  ngOnInit(): void {
    // Dispatch action to load posts
    this.store.dispatch(PostActions.loadPosts());
  }
  
  createPost(): void {
    // Dispatch action to create post
    this.store.dispatch(
      PostActions.createPost({ 
        post: { title: 'New', body: 'Content', userId: 1 } 
      })
    );
  }
}
```

**In template:**
```html
<!-- async pipe unwraps observable and subscribes -->
<div *ngIf="loading$ | async">Loading...</div>
<div *ngFor="let post of (posts$ | async)">{{ post.title }}</div>
```

---

## 🔄 Complete Flow Example: CREATE A POST

```
1. User clicks "Create Post" button
   ↓
2. Component calls: store.dispatch(createPost({ title, body }))
   ↓
3. Action created: createPost action
   ↓
4. Reducer catches action: loading = true
   ↓
5. Effect catches action: calls postService.createPost()
   ↓
6a. If API succeeds → dispatch createPostSuccess with new post data
   ↓
7a. Reducer catches createPostSuccess → adds post to posts array
   ↓
8a. Selector emits new posts → Component template updates ✅

OR

6b. If API fails → dispatch createPostFailure with error
   ↓
7b. Reducer catches createPostFailure → sets error message
   ↓
8b. Selector emits error → Component shows error message ❌
```

---

## 📊 State Structure Example

```typescript
Store = {
  posts: {
    posts: [
      { id: 1, title: 'First Post', body: '...', userId: 1 },
      { id: 2, title: 'Second Post', body: '...', userId: 1 },
    ],
    loading: false,
    error: null
  },
  // other slices of state...
}
```

---

## 🎓 Key Concepts Summary

| Concept | What | When |
|---------|------|------|
| **Action** | Event/command | When something happens |
| **Reducer** | State updater | After action dispatched |
| **Effect** | Side effects handler | When async needed |
| **Selector** | Data query | When component needs data |
| **Store** | Central state | Always available |

---

## ✅ Checklist to Understand Each File

- [ ] Models: Define `Post` and `PostState` structure
- [ ] Actions: Create actions for load/create/update/delete
- [ ] Reducer: Handle each action, update state immutably
- [ ] Effects: Listen to actions, call API, dispatch result
- [ ] Selectors: Select specific data from state
- [ ] Service: Make HTTP calls
- [ ] App Module: Register store, effects
- [ ] Component: Dispatch actions, subscribe to selectors

---

## 🚀 Next Steps

1. Open each file in this order
2. Match patterns with this guide
3. Ask specific questions about any section
4. Try modifying code to see what breaks!
