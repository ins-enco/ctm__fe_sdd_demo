import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authenticate } from '@/features/auth/mock/mockAuth'
import type { DemoUser } from '@/features/auth/mock/mockAuth'

export interface AuthState {
  isAuthenticated: boolean
  user: DemoUser | null
  status: 'idle' | 'loading' | 'error'
  errorMessage: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  status: 'idle',
  errorMessage: null,
}

export const signIn = createAsyncThunk<
  DemoUser,
  { email: string; password: string },
  { rejectValue: string }
>('auth/signIn', async ({ email, password }, { rejectWithValue }) => {
  const user = await authenticate(email, password)
  if (user === null) {
    return rejectWithValue('Invalid email or password.')
  }
  return user
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.status = 'idle'
      state.errorMessage = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.status = 'loading'
        state.errorMessage = null
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.status = 'idle'
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(signIn.rejected, (state, action) => {
        state.status = 'error'
        state.errorMessage = action.payload ?? 'An unexpected error occurred.'
      })
  },
})

export const { clearAuthError } = authSlice.actions
export default authSlice.reducer
