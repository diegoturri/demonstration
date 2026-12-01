function isValidId(id){
    const MIN_USER_ID = 0;
    const MAX_USER_ID = (2**31)-1;

    if (!id || typeof(id) !== "number" || id < MIN_USER_ID || id > MAX_USER_ID){
        return false;
    }
    return true;
}

module.exports = { isValidId };