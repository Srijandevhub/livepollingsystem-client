import { createSlice } from "@reduxjs/toolkit";

const getUserId = () => {
  let uid = sessionStorage.getItem("userId");
  if (!uid) {
    uid = "u_" + Math.random().toString(36).slice(2, 9);
    sessionStorage.setItem("userId", uid);
  }
  return uid;
};

const userSlice = createSlice({
    name: 'user',
    initialState: {
        _id: getUserId(),
        name: sessionStorage.getItem("username") || "",
        role: sessionStorage.getItem("role") || "",
        kicked: false
    },
    reducers: {
        setUserRole: (state, action) => {
            const { role } = action.payload;
            state.role = role;
            sessionStorage.setItem("role", role);
        },
        setUserName: (state, action) => {
            state.name = action.payload;
            sessionStorage.setItem("username", action.payload);
        }
    }
})

export const { setUserRole, setUserName } = userSlice.actions
export default userSlice.reducer