import Cookie  from "js-cookie"
const url = import.meta.env.VITE_API_URL

export async  function User_login(information){
    const response = await fetch(`${url}/auth/login`, {
        method: "POST",
        headers:{
            'Content-type': 'application/json'
        },
        credentials: "include",
        body:JSON.stringify(information)
    })
    const data = await response.json()
    if(!response.ok){
        throw new Error(data.message || data.error || `Login failed (${response.status})`)
    }
    Cookie.set("user", JSON.stringify(data.user))
    return data.user
}
export function auth_logOut(){
    Cookie.remove("access_token") // that is don't removed in from te browser
    Cookie.remove("user")// that has remove rom the browser 
}