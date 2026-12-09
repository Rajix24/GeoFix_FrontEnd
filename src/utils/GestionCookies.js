import Cookies from "js-cookie"


export function getUserFromCookies(){
    const current_user = JSON.parse(Cookies.get("user"))
    if(!current_user){
        throw new Error("user not found ")
    }
    return current_user
}