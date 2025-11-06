import axios from 'axios'

const  api = axios.create({
    baseURL: "http://localhost:8080/"
})
export const UserSignUp = async (data)=>{
    api.post("/user/signup",data)
}
export const UserSignIn = async (data)=>{
    api.post("/user/signin",data)
}
export const getDashboardDetails = async (token)=>{
    api.get("/user/dashboard",{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
}
export const getWorkouts = async (token, date) =>
    await api.get(`/user/workout${date}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  
  export const addWorkout = async (token, data) =>
    await api.post(`/user/workout`, data, {
      headers: { Authorization: `Bearer ${token}` },
    })