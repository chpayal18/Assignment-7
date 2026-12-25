const mysql2 =require("mysql2")
const dotenv= require("dotenv")
dotenv.config()
const users = require("./users")
const courses = require("./courses")
const modules = require("./modules")

async function main() {
    try {

        // ==============================
        // USERS MANAGEMENT
        // ==============================

        console.log("\n========== USERS MANAGEMENT ==========")

        // 1. Get all users
        let result = await users.getAllUsers()
        console.log("All Users:")
        console.log(result)

        // 2. Get user by ID
        result = await users.getUserById(1)
        console.log("User by ID:")
        console.log(result)

        // 3. Get user by Email
        result = await users.getUserByEmail("mrunal@gmail.com")
        console.log("User by Email:")
        console.log(result)

        // 4. Create a new user
        const id = await users.createUser(
            "Shreya",
            "shreya@gmail.com",
            "1234567",
            "8459838878",
            "Student",
            "Student"
        )
        console.log("New User ID:", id)

        // 5. Update user details
        result = await users.updateUser(
        id,
            "Shreya Patil",
            "9876543210",
            "Trainer"
        )
        console.log("Updated User Rows:", result)

        // 6. Update user status
        result = await users.updateUserStatus(id, "inactive")
        console.log("Updated User Status Rows:", result)

        // 7. Delete user
        result = await users.deleteUser(id)
        console.log("Deleted User Rows:", result)


        // ==============================
        // COURSES MANAGEMENT
        // ==============================

        console.log("\n========== COURSES MANAGEMENT ==========")

        // 1. Get all courses
        result = await courses.getAllCourses()
        console.log("All Courses:")
        console.log(result)

        // 2. Get course by ID
        result = await courses.getCourseById(1)
        console.log("Course by ID:")
        console.log(result)

        // 3. Create a new course
        const courseId = await courses.createCourse(
            "MERN Stack",
            "Full Stack Web Development",
            "2026-12-01",
            "2027-03-01",
            120
        )
        console.log("New Course ID:", courseId)

        // 4. Update course details
        result = await courses.updateCourse(
            courseId,
            "Advanced MERN Stack",
            "Advanced Full Stack Web Development",
            "2026-12-01",
            "2027-03-01",
            150
        )
        console.log("Updated Course Rows:", result)

        // 5. Update course status
        result = await courses.updateCourseStatus(courseId, "inactive")
        console.log("Updated Course Status Rows:", result)

        // 6. Delete course
        result = await courses.deleteCourse(courseId)
        console.log("Deleted Course Rows:", result)

        // 7. Get courses by status
        result = await courses.getCoursesByStatus("active")
        console.log("Courses by Status:")
        console.log(result)


        // ==============================
        // MODULES MANAGEMENT
        // ==============================

        console.log("\n========== MODULES MANAGEMENT ==========")

        // 1. Get all modules
        result = await modules.getAllModules()
        console.log("All Modules:")
        console.log(result)

        // 2. Get module by ID
        result = await modules.getModuleById(1)
        console.log("Module by ID:")
        console.log(result)

        // 3. Get modules by Course ID
        result = await modules.getModulesByCourse(1)
        console.log("Modules by Course ID:")
        console.log(result)

        // 4. Create a new module
        const moduleId = await modules.createModule(
            1,
            "React JS",
            "Introduction to React JS",
            30
        )
        console.log("New Module ID:", moduleId)

        // 5. Update module details
        result = await modules.updateModule(
            moduleId,
            "Advanced React JS",
            "Advanced React JS Concepts",
            40
        )
        console.log("Updated Module Rows:", result)

        // 6. Update module status
        result = await modules.updateModuleStatus(moduleId, "inactive")
        console.log("Updated Module Status Rows:", result)

        // 7. Delete module
        result = await modules.deleteModule(moduleId)
        console.log("Deleted Module Rows:", result)

    }
    catch (error) {
        console.log("Error:", error)
    }
}

main()
