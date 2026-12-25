
const pool = require("./database")

// 1. Get all modules
async function getAllModules() {
    const [result] = await pool.query(
        "SELECT * FROM modules"
    )

    return result
}


// 2. Get module by ID
async function getModuleById(moduleId) {
    const [result] = await pool.query(
        "SELECT * FROM modules WHERE id = ?",
        [moduleId]
    )

    return result.length > 0 ? result[0] : null
}


// 3. Get modules by Course ID
async function getModulesByCourse(courseId) {
    const [result] = await pool.query(
        "SELECT * FROM modules WHERE course_id = ?",
        [courseId]
    )

    return result
}


// 4. Create a new module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await pool.query(
        "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)",
        [courseId, moduleName, description, plannedHours]
    )

    return result.insertId
}


// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await pool.query(
        "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE id = ?",
        [moduleName, description, plannedHours, moduleId]
    )

    return result.affectedRows
}


// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await pool.query(
        "UPDATE modules SET status = ? WHERE id = ?",
        [status, moduleId]
    )

    return result.affectedRows
}


// 7. Delete module
async function deleteModule(moduleId) {
    const [result] = await pool.query(
        "DELETE FROM modules WHERE id = ?",
        [moduleId]
    )

    return result.affectedRows
}


// Export all functions
module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
}
