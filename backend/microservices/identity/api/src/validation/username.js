function isValidUsername(username){
    const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,30}$/;

    if (!username || typeof(username) !== "string" || !USERNAME_REGEX.test(username)){
        return false;
    }

    return true;
}

module.exports = { isValidUsername };