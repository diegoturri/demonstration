function isValidEmail(email){
    const EMAIL_REGEX = /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;

    if (!email || typeof email !== "string" || email.length > 255 || !EMAIL_REGEX.test(email)){
        return false;
    }
    return true;
}

module.exports = {isValidEmail};