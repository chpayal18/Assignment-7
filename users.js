
const pool = require("./database")

// 1. Get all users
async function getAllUsers() {
    const [result] = await pool.query(
        "select * from users"
    )

    return result
}

// 2. Get user by ID
async function getUserById(id) {
    const [result] = await pool.query(
        "select * from users where id = ?",
        [id]
    )

    return result.length > 0 ? result[0] : null
}

// 3. Get user by Email
async function getUserByEmail(email) {
    const [result] = await pool.query(
        "select * from users where email = ?",
        [email]
    )

    return result.length > 0 ? result[0] : null
}

// 4. Create a new user
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await pool.query(
        "insert into users (name, email, password, phone, designation, role) values (?, ?, ?, ?, ?, ?)",
        [name, email, password, phone, designation, role]
    )

    return result.insertId
}

// 5. Update user details
async function updateUser(id, name, phone, designation) {
    const [result] = await pool.query(
        "update users set name = ?, phone = ?, designation = ? where id = ?",
        [name, phone, designation, id]
    )

    return result.affectedRows
}

// 6. Update user status
async function updateUserStatus(id, status) {
    const [result] = await pool.query(
        "update users set status = ? where id = ?",
        [status, id]
    )

    return result.affectedRows
}

// 7. Delete user
async function deleteUser(id) {
    const [result] = await pool.query(
        "delete from users where id = ?",
        [id]
    )

    return result.affectedRows
}

// Export all functions
module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
}
