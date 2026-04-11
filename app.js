function login(user) {
    if (user.type === "student") {
        return "Student Access";
    }
    return "Denied";
}
module.exports = login;

