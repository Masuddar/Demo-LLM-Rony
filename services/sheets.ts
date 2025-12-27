// Google Sheets Integration Service
// URL: https://script.google.com/macros/s/AKfycbzQaFY-i4-k8ZKAZtF2qk5HnettzwxJSYk90y_7MMx2DRKh-wYsQ8xSU50CNIqE4NeqfA/exec

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzQaFY-i4-k8ZKAZtF2qk5HnettzwxJSYk90y_7MMx2DRKh-wYsQ8xSU50CNIqE4NeqfA/exec';

export interface SheetData {
  studentName: string;
  email: string;
  phone: string;
  courseName: string;
  courseId: string | number;
  paymentMethod: string;
  paymentStatus: 'Success' | 'Pending' | 'Failed' | 'Registration';
  transactionId: string;
  address: string;
  pin: string;
  sourcePage: string;
  timestamp?: string; // Auto-generated
}

export const syncToSheets = async (data: SheetData): Promise<boolean> => {
  // Construct payload with keys matching the Google Sheet Headers EXACTLY
  // Headers based on user info: Student Name | Course | Email | Password | PIN | Adress | Phone Number
  const payload = {
    // Exact Header Matching
    "Student Name": data.studentName,
    "Course": data.courseName,
    "Email": data.email,
    "PIN": data.pin,
    "Adress": data.address, // Matches Typo in Sheet Header
    "Phone Number": data.phone,
    "Password": "Secured", // We do not send real passwords to sheets

    // Redundant keys in case script logic varies
    course: data.courseName, 
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    
    ...data
  };

  // Validate critical fields
  if (!payload.studentName || !payload.phone || !payload.email) {
    console.error("Sheet Sync Error: Missing required fields", payload);
    return false;
  }

  try {
    // 'no-cors' mode is required for Google Apps Script Web Apps triggered from client-side
    await fetch(SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    
    console.log("Data synced to Sheets successfully", payload);
    return true;
  } catch (error) {
    console.error("Failed to sync to sheets", error);
    return false;
  }
};