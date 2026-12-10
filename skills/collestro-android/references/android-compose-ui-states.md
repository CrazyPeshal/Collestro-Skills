# Jetpack Compose UI & UX States Implementation Guide

Maps the *35 UI & UX States Visual Guide* and Material 3 conventions into concrete Jetpack Compose + Kotlin Coroutines/Flow patterns.

## 1. Core State Modeling (Unidirectional Data Flow)

Represent screen state as a single immutable `sealed interface` or `data class` exposed via `StateFlow` from `ViewModel`, collected with `collectAsStateWithLifecycle()`.

```kotlin
sealed interface ScreenUiState<out T> {
    data object Loading : ScreenUiState<Nothing>
    data class Empty(val canCreate: Boolean = true) : ScreenUiState<Nothing>
    data class Success<T>(
        val data: T,
        val isRefreshing: Boolean = false,
        val isOffline: Boolean = false,
        val lastSyncedLabel: String? = null,
    ) : ScreenUiState<T>
    data class Error(
        val message: String,
        val isRetryable: Boolean = true,
    ) : ScreenUiState<Nothing>
}
```

## 2. Applying the 35 UI/UX States in Compose

### Loading & Skeleton States (State 02)
- Use `Modifier.shimmer()` or animated `Brush.linearGradient` placeholder blocks matching the exact layout geometry of the loaded cards/rows.
- Avoid blocking the entire screen with a centered `CircularProgressIndicator` when cached or structural layout can be shown.

### Empty & No-Results States (States 01 & 08)
- **Empty State**: Show clear icon/illustration, concise headline (`"No projects yet"`), one-line value explanation, and a single primary `Button` (`"+ Create project"`).
- **No Results State**: Echo the exact search query (`"No results for '...'"`), suggest spelling/filter adjustments, and provide a one-tap `"Reset filters"` `TextButton`.

### Saving, Progress & Background Processing (States 03, 04, 21)
- **Saving State**: Replace button label with a small `18.dp` `CircularProgressIndicator` + `"Saving..."`, set `enabled = false` to prevent double-submit, and keep form fields visible.
- **Progress State**: For uploads/downloads > 10s, show `LinearProgressIndicator(progress = { fraction })`, file name, size, transfer speed, and a `"Cancel"` action.

### Offline, Reconnecting & Old Data States (States 11, 12, 31, 32)
- Observe `ConnectivityManager.NetworkCallback` via `callbackFlow`.
- **Offline Banner**: Persistent non-modal `Surface` banner at the top of the `Scaffold` body (`"You're offline. Showing saved data."`). Never trap the user in a full-screen blocker when cached Room data is available.
- **Reconnecting**: Show attempt counter (`"Reconnecting (Attempt 2 of 5)..."`) with exponential backoff (`2s`, `4s`, `8s`) plus a manual `"Retry now"` action.
- **Old Data**: Display plain timestamp (`"Last updated 2 hours ago"`) + pull-to-refresh (`PullToRefreshBox`).

### Error, Permission Denied, Session Expired & Conflict States (States 05, 06, 13, 19)
- **Error**: Plain-language explanation of what failed, actionable `"Try again"` button, and secondary support/details action. Never show raw `HttpException` or stack traces.
- **Session Expired**: Preserve unsaved form inputs in `SavedStateHandle` / local Room draft, prompt re-authentication with pre-filled email, and resume seamlessly.
- **Conflict**: Show who modified the record and when, side-by-side comparison, and non-destructive choices (`Merge`, `Keep mine`, `Save as copy`).

### Instant Update, Undo & Unsaved Changes (States 14, 27, 28)
- **Optimistic UI + Undo**: Toggle UI state immediately, launch coroutine, and show `SnackbarHostState.showSnackbar(message, actionLabel = "Undo", duration = SnackbarDuration.Long)`. Roll back cleanly if the network call fails.
- **Unsaved Changes**: Intercept system back with `BackHandler(enabled = hasUnsavedChanges)` and show an `AlertDialog` with 3 explicit actions: `Save & continue`, `Discard`, and `Stay`.

### Accessibility & Touch Targets (State 34)
- Enforce `Modifier.sizeIn(minWidth = 48.dp, minHeight = 48.dp)` on all interactive icons, checkboxes, and buttons (Material 3 minimum).
- Maintain `>= 4.5:1` contrast for body text and `>= 3:1` for large text and UI components.
- Add `Modifier.semantics { contentDescription = ...; heading() }` for TalkBack navigation, and respect `LocalReducedMotion` / system animator duration scale.
