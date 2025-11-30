// Week 15 - Sprint 4 Demo และเตรียมสอบครั้งที่ 3

// สัปดาห์นี้ไม่มีเนื้อหาใหม่
// อาจารย์เช็คโปรเจค Sprint 3
// แล้วอธิบาย Sprint 4 ให้ดู
// ประกาศเรื่องสอบครั้งที่ 3

// Sprint 4 - Course Reservation System
// มี 3 sections หลัก

// Section 1: Reservation Period
// แสดงช่วงเวลาที่เปิดให้จอง
const reservationPeriod = {
    startDate: '2024-11-25',
    startTime: '09:00',
    endDate: '2024-11-26',
    endTime: '12:00'
}

// เช็ควว่าอยู่ในช่วงเวลาจองหรือไม่
function isReservationOpen(period) {
    const now = new Date() // ตอน test ต้องกำหนดเอง
    const start = new Date(period.startDate + ' ' + period.startTime)
    const end = new Date(period.endDate + ' ' + period.endTime)
    
    return now >= start && now <= end
}

// ถ้า period close ห้ามทำ transaction ใดๆ
// ห้ามทั้ง declare plan และ reserve course


// Section 2: Your Reservations
// แสดงวิชาที่จองไว้

const reservations = [
    {
        courseCode: 'INT242',
        courseName: 'Full-Stack Development',
        credits: 3
    }
]

// ปุ่ม Remove - ลบวิชาที่จองไว้
function handleRemove(e) {
    // ต้องดึงชื่อวิชาออกมาแสดงใน confirm dialog
    // วิธีที่อาจารย์แนะนำ: ใช้ closest()
    
    const courseCard = e.target.closest('.course-card')
    const courseName = courseCard.querySelector('.course-name').textContent
    
    const confirm = window.confirm(`คุณต้องการลบวิชา ${courseName} หรือไม่?`)
    
    if (confirm) {
        // 1. ลบออกจาก reservations
        // 2. คืนปุ่ม Reserve กลับมา
        // 3. อัปเดต credits ที่เหลือ
    }
}


// closest() - ขึ้นไปหา parent ที่ใกล้ที่สุด
// อาจารย์เน้นว่าต้องเข้าใจตัวนี้

const button = document.querySelector('.remove-btn')
button.addEventListener('click', (e) => {
    // e.target = button
    // ต้องการข้อมูลจาก parent
    
    // วิธีที่ 1: ใช้ closest
    const card = e.target.closest('.course-card')
    
    // วิธีที่ 2: ใช้ parentElement (ต้องนับชั้น)
    // const card = e.target.parentElement.parentElement
    
    // closest ดีกว่าเพราะไม่ต้องนับชั้น
})

// closest จะไปหา parent ที่ match selector
// ไม่ไปหา sibling
// capWord = ไปที่ parent และ ancestor


// Section 3: Course Offerings
// แสดงวิชาที่เปิดให้จองในเทอมนั้น

const courseOfferings = [
    {
        id: 1,
        code: 'INT161',
        name: 'Introduction to Programming',
        credits: 3,
        track: 'full-stack'
    },
    {
        id: 2,
        code: 'INT242',
        name: 'Full-Stack Development',
        credits: 3,
        track: 'full-stack'
    }
]


// Highlight courses ที่เป็นของ track ที่เลือก
function highlightTrackCourses(selectedTrack) {
    const courses = document.querySelectorAll('.course-item')
    
    courses.forEach(course => {
        const track = course.dataset.track
        
        if (track === selectedTrack) {
            course.classList.add('highlight')
        } else {
            course.classList.remove('highlight')
        }
    })
}

// แต่ถ้าไม่เลือก track ก็ไม่ต้อง highlight


// Cumulative Credit Limit
// รวมเครดิตของเทอมนี้ห้ามเกิน 9

let totalCredits = 0
const MAX_CREDITS = 9

function canReserveCourse(courseCredits) {
    return (totalCredits + courseCredits) <= MAX_CREDITS
}

function reserveCourse(course) {
    if (!canReserveCourse(course.credits)) {
        alert('ไม่สามารถจองได้ เกินจำนวนเครดิตสูงสุด')
        return
    }
    
    // เพิ่มเข้า reservations
    totalCredits += course.credits
    
    // อัปเดต UI
    // 1. เปลี่ยนปุ่มเป็น Remove
    // 2. disable ปุ่มอื่นถ้าเครดิตเต็ม
}


// Enable/Disable ปุ่มตาม credits ที่เหลือ
function updateButtons() {
    const remainingCredits = MAX_CREDITS - totalCredits
    const buttons = document.querySelectorAll('.reserve-btn')
    
    buttons.forEach(btn => {
        const credits = parseInt(btn.dataset.credits)
        
        if (credits > remainingCredits) {
            btn.disabled = true
        } else {
            btn.disabled = false
        }
    })
}


// Remove Course
function removeCourse(courseId) {
    // 1. หาวิชาใน reservations
    const course = reservations.find(c => c.id === courseId)
    
    // 2. ลดเครดิต
    totalCredits -= course.credits
    
    // 3. ลบออกจาก array
    const index = reservations.findIndex(c => c.id === courseId)
    reservations.splice(index, 1)
    
    // 4. คืนปุ่ม Reserve กลับมา
    const btn = document.querySelector(`[data-id="${courseId}"]`)
    btn.textContent = 'Reserve'
    btn.classList.remove('remove-btn')
    btn.classList.add('reserve-btn')
    
    // 5. อัปเดตปุ่มอื่นๆ
    updateButtons()
}


// Rules สำคัญ

// 1. ถ้า period closed ห้ามทำอะไรเลย
if (!isReservationOpen(period)) {
    // disable ทุกปุ่ม
    // ห้าม declare plan
    // ห้าม reserve course
}

// 2. อนุญาตให้จองวิชาได้โดยไม่เลือก plan
// ไม่ว่า plan status จะเป็น:
// - changed
// - cancelled  
// - no plan
// ก็ยังจองวิชาได้

// 3. Cumulative credit ห้ามเกิน 9
// disable ปุ่มที่จะทำให้เกิน

// 4. Remove course
// - แสดง dialog confirm
// - ต้องมีชื่อวิชาใน dialog
// - คืนปุ่มกลับมา
// - อัปเดต credits
// - อัปเดตปุ่มอื่นๆ


// ตัวอย่างการใช้ closest()

// HTML Structure:
// <div class="course-card" data-id="1">
//   <div class="course-info">
//     <h3 class="course-name">INT242</h3>
//   </div>
//   <div class="actions">
//     <button class="remove-btn">Remove</button>
//   </div>
// </div>

function handleRemoveClick(e) {
    // e.target = button.remove-btn
    
    // หาข้อมูลวิชา
    const card = e.target.closest('.course-card')
    const courseId = card.dataset.id
    const courseName = card.querySelector('.course-name').textContent
    
    // แสดง confirm
    const confirmed = confirm(`ต้องการลบวิชา ${courseName}?`)
    
    if (confirmed) {
        removeCourse(courseId)
        // ลบ card ออกจาก DOM
        card.remove()
    }   
}