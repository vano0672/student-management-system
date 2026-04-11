function login(user) {
    if (user.type === "student") {
        return "Student Access";
    }
<<<<<<< HEAD
    if (user.role === "admin") {
        return "Welcome Admin";
    }
    return "Access Denied";
=======
    return "Denied";
>>>>>>> feature-role-update
}
module.exports = login;
