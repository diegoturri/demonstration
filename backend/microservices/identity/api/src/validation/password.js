function isValidPassword(pwd){
    return typeof pwd === "string" && pwd.length >= 15;
}

module.exports = {isValidPassword};