
const pool = require("./database")

// 1. Get all courses
async function getAllCourses() {
    const [result] = await pool.query(
        "select * from courses"
    )

    return result
}


// 2. Get course by ID
async function getCourseById(courseId) {
    const [result] = await pool.query(
        "select * from courses where id = ?",
        [courseId]
    )

    return result.length > 0 ? result[0] : null
}


// 3. Create a new course
async function createCourse(name, description, startDate, endDate, totalPlannedHours) {
    const [result] = await pool.query(
        "insert into courses (course_name, description, start_date, end_date, total_planned_hours) values (?, ?, ?, ?, ?)",
        [name, description, startDate, endDate, totalPlannedHours]
    )

    return result.insertId
}


// 4. Update course details
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await pool.query(
        "update courses set course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? where id = ?",
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    )

    return result.affectedRows
}


// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await pool.query(
        "update courses set status = ? where id = ?",
        [status, courseId]
    )

    return result.affectedRows
}


// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await pool.query(
        "delete from courses where id = ?",
        [courseId]
    )

    return result.affectedRows
}


// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [result] = await pool.query(
        "select * from courses where status = ?",
        [status]
    )

    return result
}


// Export all functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
}
