// Week 14 - Date and Time in JavaScript

// สัปดาห์นี้อาจารย์เช็คโปรเจค Sprint 2 ของแต่ละกลุ่ม
// แล้วสอนเรื่อง Date/Time เพื่อเตรียมสำหรับ Sprint 3-4

// Date Object พื้นฐาน
const now = new Date()
console.log(now) // วันเวลาปัจจุบัน

// สร้าง Date จากค่าต่างๆ
const specificDate = new Date('2024-11-19')
const anotherDate = new Date(2024, 10, 19) // เดือน 10 = พฤศจิกายน (นับจาก 0)

// Date methods
console.log(now.getFullYear()) // ปี
console.log(now.getMonth()) // เดือน (0-11)
console.log(now.getDate()) // วันที่ (1-31)
console.log(now.getDay()) // วันในสัปดาห์ (0-6, 0=อาทิตย์)
console.log(now.getHours()) // ชั่วโมง
console.log(now.getMinutes()) // นาที
console.log(now.getSeconds()) // วินาที


// Date Formatting - แปลง format ตามต้องการ
// ตัวอย่างที่อาจารย์สอน

const date = new Date()

// Format 1: dd/mm/yyyy
const day = String(date.getDate()).padStart(2, '0')
const month = String(date.getMonth() + 1).padStart(2, '0')
const year = date.getFullYear()
const formattedDate = `${day}/${month}/${year}`
console.log(formattedDate) // 19/11/2024

// Format 2: yyyy-mm-dd
const isoFormat = `${year}-${month}-${day}`
console.log(isoFormat) // 2024-11-19


// Intl.DateTimeFormat - อาจารย์สอนใหม่
// ใช้สำหรับ format วันที่ตาม locale และ timezone

// ดึง user preference จาก system
const userPreference = Intl.DateTimeFormat().resolvedOptions()
console.log(userPreference.timeZone) // Asia/Bangkok
console.log(userPreference.locale) // en-US หรือ th-TH

// Format ตาม locale
const thaiFormat = new Intl.DateTimeFormat('th-TH').format(new Date())
console.log(thaiFormat) // 19/11/2567

const usFormat = new Intl.DateTimeFormat('en-US').format(new Date())
console.log(usFormat) // 11/19/2024

const jpFormat = new Intl.DateTimeFormat('ja-JP').format(new Date())
console.log(jpFormat) // 2024/11/19

// Format แบบกำหนดเอง
const customFormat = new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
}).format(new Date())
console.log(customFormat) // วันอังคารที่ 19 พฤศจิกายน 2567


// Timezone handling
// เปลี่ยน timezone ได้ด้วย options

const bangkokTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Bangkok',
    hour: '2-digit',
    minute: '2-digit'
}).format(new Date())
console.log(bangkokTime) // 10:30 AM

const tokyoTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    hour: '2-digit',
    minute: '2-digit'
}).format(new Date())
console.log(tokyoTime) // 12:30 PM (เร็วกว่า Bangkok 2 ชม.)

const londonTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit'
}).format(new Date())
console.log(londonTime) // 03:30 AM


// Date Comparison - เปรียบเทียบวันเวลา
// อาจารย์สอนว่าใช้ได้กับ Sprint 3-4

const openTime = new Date('2024-11-19 12:00')
const closeTime = new Date('2024-11-20 12:00')

// ใช้เครื่องหมายเปรียบเทียบได้เลย
if (openTime < closeTime) {
    console.log('openTime comes before closeTime')
}

if (openTime > closeTime) {
    console.log('openTime comes after closeTime')
}

// เช็คว่าเวลาไหนมาก่อน
console.log(openTime < closeTime) // true
console.log(openTime > closeTime) // false
console.log(openTime <= closeTime) // true
console.log(openTime >= closeTime) // false


// เช็คความเท่ากัน - ระวัง!
// *** ไม่สามารถใช้ === ได้ ***

const aTime = new Date('2024-11-19 11:59')
const bTime = new Date('2024-11-19 11:59')

console.log(aTime === bTime) // false! เพราะเป็นคนละ object
console.log(aTime == bTime) // false! เหมือนกัน

// วิธีเช็คที่ถูก - แปลงเป็น timestamp
console.log(aTime.getTime() === bTime.getTime()) // true
console.log(+aTime === +bTime) // true (+ แปลงเป็น number)


// Validate Time Range - สำหรับ Sprint 3-4
// ตัวอย่าง: จองได้ตั้งแต่วันนี้เที่ยงถึงพรุ่งนี้เที่ยง

const now2 = new Date()
const bookingStart = new Date('2024-11-19 12:00')
const bookingEnd = new Date('2024-11-20 12:00')

function isValidBookingTime(bookingTime) {
    return bookingTime >= bookingStart && bookingTime <= bookingEnd
}

const userBooking = new Date('2024-11-19 15:00')
console.log(isValidBookingTime(userBooking)) // true

const invalidBooking = new Date('2024-11-21 15:00')
console.log(isValidBookingTime(invalidBooking)) // false


// ใช้ใน Integrated Project
// ตัวอย่างจริง

// 1. แสดงวันที่จอง
function displayReservationDate(reservation) {
    const date = new Date(reservation.createdAt)
    const formatted = new Intl.DateTimeFormat('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date)
    
    return `จองเมื่อ: ${formatted}`
}

// 2. เช็คว่าจองในช่วงเวลาที่ถูกต้องไหม
function validateReservationTime(startTime, endTime) {
    const start = new Date(startTime)
    const end = new Date(endTime)
    const now = new Date()
    
    // ต้องจองล่วงหน้าอย่างน้อย 1 วัน
    const minBookingTime = new Date(now.getTime() + 24 * 60 * 60 * 1000)
    
    if (start < minBookingTime) {
        return { valid: false, message: 'ต้องจองล่วงหน้าอย่างน้อย 1 วัน' }
    }
    
    if (start >= end) {
        return { valid: false, message: 'เวลาเริ่มต้องน้อยกว่าเวลาสิ้นสุด' }
    }
    
    return { valid: true }
}

// 3. คำนวณระยะเวลา
function getReservationDuration(startTime, endTime) {
    const start = new Date(startTime)
    const end = new Date(endTime)
    const diffMs = end - start
    const diffHours = diffMs / (1000 * 60 * 60)
    return `${diffHours} ชั่วโมง`
}