import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, thunkAPI) => {
  try {
    const res = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    });

    const data = await res.json();
    if (!res.ok) return thunkAPI.rejectWithValue(data);

    localStorage.setItem('token', data.token);
    localStorage.setItem('current-user', JSON.stringify(data.user));
    return data;
  } catch (err) {
    return thunkAPI.rejectWithValue({ error: 'Something went wrong' });
  }
});


export const registerUser = createAsyncThunk('auth/registerUser', async (userData, thunkAPI) => {
  try {
    const res = await fetch('http://localhost:3000/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    const data = await res.json();
    if (!res.ok) return thunkAPI.rejectWithValue(data);
    return data;
  } catch (err) {
    return thunkAPI.rejectWithValue({ error: 'Something went wrong' });
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: localStorage.getItem('current-user')
      ? JSON.parse(localStorage.getItem('current-user'))
      : null,
    token: localStorage.getItem('token'),
    loading: false,
    error: false,
    message: '',
    userValid: true,
    success: false
  },
  reducers: {
    logout: (state) => {
      state.currentUser = null;
      state.token = null;
      state.loading = false;
      state.error = false;
      state.message = '';
      state.success = false;
      localStorage.removeItem('token');
      localStorage.removeItem('current-user');
    },
    clearMessage: (state) => {
      state.message = '';
    },
    setInitialState:(state)=>{
        state.loading = false
        state.error=false
        state.success=false
        state.message=''
    },
    logOut:(state)=>{
      state.token = null;
      state.currentUser = null
    }
  },
  extraReducers: (builder) => {

    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.message = '';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.currentUser = action.payload.user;
        state.message = action.payload.message;
        state.success = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload?.error || 'Login failed';
        state.success = false;
      });


    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.message = '';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload?.error || 'Signup failed';
        state.success = false;
      });
  }
});

export const tokenSelector = (state)=>state.auth.token

export const successSelector = (state)=>state.auth.success

export const userValidSelector = (state)=>state.auth.userValid

export const errorSelector = (state)=>state.auth.error

export const loadingSelector = (state)=>state.auth.loading

export const currentUserSelector = (state)=>state.auth.currentUser

export const messageSelector = (state)=>state.auth.message

export const { logout, clearMessage ,setInitialState} = authSlice.actions;


export default authSlice.reducer;
