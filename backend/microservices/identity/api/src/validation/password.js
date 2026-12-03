export function isValidPassword(pwd){
    return typeof pwd === "string" && pwd.length >= 15;
}