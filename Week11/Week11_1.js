// Week 11 - Asynchronous JavaScript & Vite

// Synchronous vs Asynchronous
// Sync = ทำงานเรียงคิว ทีละอัน รออันก่อนเสร็จก่อน
console.log("first")
console.log("second")
console.log("last")
// output: first -> second -> last

// Async = ไม่ต้องรอ ฝากไว้แล้วทำอย่างอื่นต่อได้เลย
console.log("first")
setTimeout(() => console.log("second..."), 5000) // setTimeout(function, delay)
console.log("last")
// output: first -> last -> second (หลัง 5 วิ)
// เพราะมีการหน่วงเวลาจาก setTimeout

// ทำไมต้องมี Async
// - ไม่ block program ให้ค้าง
// - เหมาะกับการ fetch data จาก API
// - UX ดีขึ้น ไม่ต้องรอจนหน้าค้าง


// Promise - การจัดการ Async อย่างมีระเบียบ
// Promise มี 3 สถานะ
// 1. pending - กำลังรอผลลัพธ์
// 2. fulfilled - สำเร็จ (resolve)
// 3. rejected - ล้มเหลว (reject)

function testPromise(hasProblem){
    return new Promise((resolve, reject) => {
        setTimeout(() => (
            hasProblem ? reject("Fail Working") : resolve("Fully Complete")
        ), 5000);
    });
}

// ถ้าเรียกแบบนี้จะได้แค่ Promise {pending}
// console.log("first")
// const workingState = testPromise(false)
// console.log(workingState) // Promise {pending}
// console.log("last")
// เพราะ setTimeout ยังไม่เสร็จ แต่โค้ดวิ่งต่อไปแล้ว


// วิธีแก้ - ใช้ .then .catch
console.log("first")
testPromise(true)
    .then((workingStatus) => {
        console.log(workingStatus) // ได้ "Fully Complete" ถ้า hasProblem = false
        console.log("last")
    })
    .catch((errorMessage) => {
        console.log(errorMessage) // ได้ "Fail Working" ถ้า hasProblem = true
    })

// .then() - รอผลลัพธ์จาก resolve
// .catch() - จับ error จาก reject


// Async/Await - วิธีเขียนที่อ่านง่ายกว่า
console.log("first")
async function runWorking() {
    try {
        const workingStatus = await testPromise(false)
        console.log(workingStatus)
        console.log("last")
    } catch (errorMessage) {
        console.log(errorMessage)
    }
}
runWorking()

// ข้อดี async/await
// - อ่านง่ายกว่า .then .catch
// - เขียนคล้าย sync แต่ทำงานแบบ async
// - ใช้ try/catch จัดการ error ได้


// ตัวอย่างจริงจาก integrated project

// การ fetch data แบบ .then .catch
fetch('https://bscit.sit.kmutt.ac.th/api/courses')
    .then(response => response.json())
    .then(data => {
        console.log('Courses:', data)
    })
    .catch(error => {
        console.error('Error:', error)
    })

// การ fetch data แบบ async/await (ใช้ใน project จริง)
async function fetchCourses() {
    try {
        const response = await fetch('https://bscit.sit.kmutt.ac.th/api/courses')
        const data = await response.json()
        console.log('Courses:', data)
        return data
    } catch (error) {
        console.error('Error:', error)
        throw error
    }
}


// ตัวอย่างจาก integrated ที่ใช้จริงใน Sprint 2

// 1. Check Authentication กับ Keycloak
async function checkAuth() {
    try {
        const token = localStorage.getItem('token')
        if (!token) return false
        
        const response = await fetch('/api/auth/verify', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return response.ok
    } catch (error) {
        console.error('Auth failed:', error)
        return false
    }
}

// 2. Update Study Plan (PBI-5)
async function updateStudyPlan(planId, data) {
    try {
        const response = await fetch(`/api/study-plans/${planId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        
        if (!response.ok) throw new Error('Update failed')
        
        return await response.json()
    } catch (error) {
        console.error('Error:', error)
        throw error
    }
}

// 3. โหลดหลาย API พร้อมกัน - ใช้ Promise.all()
async function loadDashboardData() {
    try {
        // รอให้ทั้ง 3 requests เสร็จพร้อมกัน เร็วกว่ารอทีละอัน
        const [courses, studyPlan, reservations] = await Promise.all([
            fetch('/api/courses').then(r => r.json()),
            fetch('/api/study-plan').then(r => r.json()),
            fetch('/api/reservations').then(r => r.json())
        ])
        
        return { courses, studyPlan, reservations }
    } catch (error) {
        console.error('Error:', error)
        throw error
    }
}
