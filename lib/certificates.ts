// Course Certification System

import QRCode from 'qrcode';

export interface Certificate {
  id: string;
  courseId: string;
  courseName: string;
  courseIcon: string;
  userName: string;
  userRank: string;
  completionDate: string;
  scenariosCompleted: number;
  totalScenarios: number;
  score: number; // percentage
  certificateNumber: string;
  verifiedAt?: string;
}

// Generate a unique certificate number
function generateCertificateNumber(courseId: string, userId: string): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const courseCode = courseId.substring(0, 3).toUpperCase();
  const userSuffix = userId.substring(0, 4).toUpperCase();
  return `ZDF-${courseCode}-${timestamp}-${userSuffix}`;
}

// Check if a course is completed
export function isCourseCompleted(courseId: string, completedScenarios: string[], courseScenarios: string[]): boolean {
  const completedInCourse = courseScenarios.filter(id => completedScenarios.includes(id));
  return completedInCourse.length === courseScenarios.length && courseScenarios.length > 0;
}

// Calculate course completion percentage
export function getCourseCompletionPercent(courseId: string, completedScenarios: string[], courseScenarios: string[]): number {
  if (courseScenarios.length === 0) return 0;
  const completedInCourse = courseScenarios.filter(id => completedScenarios.includes(id));
  return Math.round((completedInCourse.length / courseScenarios.length) * 100);
}

// Generate certificate data
export function generateCertificate(
  courseId: string,
  courseName: string,
  courseIcon: string,
  userName: string,
  userRank: string,
  completedScenarios: string[],
  courseScenarios: string[]
): Certificate | null {
  if (!isCourseCompleted(courseId, completedScenarios, courseScenarios)) {
    return null;
  }

  const completedInCourse = courseScenarios.filter(id => completedScenarios.includes(id));

  // Calculate score based on scenarios completed
  const score = getCourseCompletionPercent(courseId, completedScenarios, courseScenarios);

  return {
    id: generateCertificateNumber(courseId, userName),
    courseId,
    courseName,
    courseIcon,
    userName,
    userRank,
    completionDate: new Date().toISOString(),
    scenariosCompleted: completedInCourse.length,
    totalScenarios: courseScenarios.length,
    score,
    certificateNumber: generateCertificateNumber(courseId, userName),
  };
}

// Save certificate to localStorage
export function saveCertificate(certificate: Certificate): void {
  const certificates = getCertificates();
  // Check if already exists
  const existingIndex = certificates.findIndex(c => c.courseId === certificate.courseId);
  if (existingIndex >= 0) {
    certificates[existingIndex] = certificate;
  } else {
    certificates.push(certificate);
  }
  localStorage.setItem('certificates', JSON.stringify(certificates));
}

// Get all certificates
export function getCertificates(): Certificate[] {
  const stored = localStorage.getItem('certificates');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

// Get certificate for specific course
export function getCertificateForCourse(courseId: string): Certificate | null {
  const certificates = getCertificates();
  return certificates.find(c => c.courseId === courseId) || null;
}

// Delete certificate
export function deleteCertificate(courseId: string): void {
  const certificates = getCertificates().filter(c => c.courseId !== courseId);
  localStorage.setItem('certificates', JSON.stringify(certificates));
}

// Generate certificate HTML for printing
export function generateCertificateHTML(certificate: Certificate): string {
  const formattedDate = new Date(certificate.completionDate).toLocaleDateString('en-ZM', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Certificate of Completion - ${certificate.courseName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Georgia', serif;
      background: linear-gradient(135deg, #0F1419 0%, #1B2838 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .certificate {
      background: linear-gradient(145deg, #1C2128 0%, #0F1419 100%);
      border: 3px solid #C9A227;
      border-radius: 12px;
      padding: 48px;
      max-width: 800px;
      width: 100%;
      text-align: center;
      position: relative;
    }
    .corner {
      position: absolute;
      width: 60px;
      height: 60px;
      border: 3px solid #C9A227;
    }
    .corner-tl { top: 16px; left: 16px; border-right: none; border-bottom: none; }
    .corner-tr { top: 16px; right: 16px; border-left: none; border-bottom: none; }
    .corner-bl { bottom: 16px; left: 16px; border-right: none; border-top: none; }
    .corner-br { bottom: 16px; right: 16px; border-left: none; border-top: none; }
    .header {
      margin-bottom: 32px;
    }
    .logo {
      font-size: 48px;
      margin-bottom: 16px;
    }
    .org-name {
      color: #4A5D23;
      font-size: 14px;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .title {
      color: #C9A227;
      font-size: 32px;
      font-weight: normal;
      margin-bottom: 8px;
    }
    .subtitle {
      color: #8B949E;
      font-size: 14px;
      font-style: italic;
    }
    .body {
      margin: 32px 0;
    }
    .presented-to {
      color: #8B949E;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }
    .name {
      color: #E6EDF3;
      font-size: 36px;
      font-family: 'Brush Script MT', cursive;
      margin-bottom: 16px;
    }
    .description {
      color: #E6EDF3;
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .course-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    .course-name {
      color: #C9A227;
      font-size: 24px;
      margin-bottom: 8px;
    }
    .achievement {
      color: #8B949E;
      font-size: 14px;
    }
    .stats {
      display: flex;
      justify-content: center;
      gap: 48px;
      margin: 32px 0;
      padding: 24px;
      background: rgba(74, 93, 35, 0.1);
      border-radius: 8px;
    }
    .stat {
      text-align: center;
    }
    .stat-value {
      color: #C9A227;
      font-size: 24px;
      font-weight: bold;
    }
    .stat-label {
      color: #8B949E;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .footer {
      margin-top: 32px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .signature {
      text-align: center;
    }
    .sig-line {
      width: 200px;
      border-bottom: 1px solid #8B949E;
      margin-bottom: 8px;
    }
    .sig-name {
      color: #E6EDF3;
      font-size: 14px;
    }
    .sig-title {
      color: #8B949E;
      font-size: 12px;
    }
    .cert-info {
      text-align: right;
    }
    .cert-number {
      color: #8B949E;
      font-size: 10px;
      font-family: monospace;
    }
    .cert-date {
      color: #8B949E;
      font-size: 12px;
    }
    .badge {
      display: inline-block;
      background: #4A5D23;
      color: white;
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-top: 16px;
    }
    @media print {
      body { background: white; }
      .certificate { border-color: #333; }
      .org-name, .title, .course-name, .stat-value, .badge { color: black; }
      .name, .description, .sig-name { color: #333; }
    }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>

    <div class="header">
      <div class="logo">🎖️</div>
      <div class="org-name">Zambia Defence Force</div>
      <div class="title">Certificate of Completion</div>
      <div class="subtitle">ZDF Academy Military Training Program</div>
    </div>

    <div class="body">
      <div class="presented-to">This certifies that</div>
      <div class="name">${certificate.userName}</div>
      <div class="description">
        has successfully completed all requirements for the
      </div>
      <div class="course-icon">${certificate.courseIcon}</div>
      <div class="course-name">${certificate.courseName}</div>
      <div class="achievement">with a score of ${certificate.score}%</div>

      <div class="stats">
        <div class="stat">
          <div class="stat-value">${certificate.scenariosCompleted}</div>
          <div class="stat-label">Scenarios Completed</div>
        </div>
        <div class="stat">
          <div class="stat-value">${certificate.score}%</div>
          <div class="stat-label">Final Score</div>
        </div>
        <div class="stat">
          <div class="stat-value">${certificate.userRank}</div>
          <div class="stat-label">Rank Achieved</div>
        </div>
      </div>

      <div class="badge">Verified Certificate</div>
    </div>

    <div class="footer">
      <div class="signature">
        <div class="sig-line"></div>
        <div class="sig-name">Training Command</div>
        <div class="sig-title">Zambia Defence Force</div>
      </div>
      <div class="cert-info">
        <div class="cert-number">${certificate.certificateNumber}</div>
        <div class="cert-date">${formattedDate}</div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// Print certificate
export function printCertificate(certificate: Certificate): void {
  const html = generateCertificateHTML(certificate);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.print();
    };
  }
}

// Generate QR code data URL for certificate
export async function generateCertificateQR(certificate: Certificate): Promise<string> {
  const verificationUrl = `https://zdf-academy.app/verify/${certificate.certificateNumber}`;

  try {
    const qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      width: 120,
      margin: 1,
      color: {
        dark: '#1B2838',
        light: '#E6EDF3',
      },
    });
    return qrDataUrl;
  } catch (error) {
    console.error('Failed to generate QR code:', error);
    return '';
  }
}

// Generate certificate HTML with QR code for printing
export async function generateCertificateHTMLWithQR(certificate: Certificate): Promise<string> {
  const formattedDate = new Date(certificate.completionDate).toLocaleDateString('en-ZM', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const qrCodeUrl = await generateCertificateQR(certificate);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Certificate of Completion - ${certificate.courseName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Georgia', serif;
      background: linear-gradient(135deg, #0F1419 0%, #1B2838 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .certificate {
      background: linear-gradient(145deg, #1C2128 0%, #0F1419 100%);
      border: 3px solid #C9A227;
      border-radius: 12px;
      padding: 48px;
      max-width: 800px;
      width: 100%;
      text-align: center;
      position: relative;
    }
    .corner {
      position: absolute;
      width: 60px;
      height: 60px;
      border: 3px solid #C9A227;
    }
    .corner-tl { top: 16px; left: 16px; border-right: none; border-bottom: none; }
    .corner-tr { top: 16px; right: 16px; border-left: none; border-bottom: none; }
    .corner-bl { bottom: 16px; left: 16px; border-right: none; border-top: none; }
    .corner-br { bottom: 16px; right: 16px; border-left: none; border-top: none; }
    .header { margin-bottom: 32px; }
    .logo { font-size: 48px; margin-bottom: 16px; }
    .org-name { color: #4A5D23; font-size: 14px; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 8px; }
    .title { color: #C9A227; font-size: 32px; font-weight: normal; margin-bottom: 8px; }
    .subtitle { color: #8B949E; font-size: 14px; font-style: italic; }
    .body { margin: 32px 0; }
    .presented-to { color: #8B949E; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px; }
    .name { color: #E6EDF3; font-size: 36px; font-family: 'Brush Script MT', cursive; margin-bottom: 16px; }
    .description { color: #E6EDF3; font-size: 16px; line-height: 1.6; margin-bottom: 24px; }
    .course-icon { font-size: 48px; margin-bottom: 16px; }
    .course-name { color: #C9A227; font-size: 24px; margin-bottom: 8px; }
    .achievement { color: #8B949E; font-size: 14px; }
    .stats { display: flex; justify-content: center; gap: 48px; margin: 32px 0; padding: 24px; background: rgba(74, 93, 35, 0.1); border-radius: 8px; }
    .stat { text-align: center; }
    .stat-value { color: #C9A227; font-size: 24px; font-weight: bold; }
    .stat-label { color: #8B949E; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
    .footer { margin-top: 32px; display: flex; justify-content: space-between; align-items: flex-end; }
    .signature { text-align: center; }
    .sig-line { width: 200px; border-bottom: 1px solid #8B949E; margin-bottom: 8px; }
    .sig-name { color: #E6EDF3; font-size: 14px; }
    .sig-title { color: #8B949E; font-size: 12px; }
    .cert-info { text-align: right; }
    .cert-number { color: #8B949E; font-size: 10px; font-family: monospace; }
    .cert-date { color: #8B949E; font-size: 12px; }
    .badge { display: inline-block; background: #4A5D23; color: white; padding: 8px 16px; border-radius: 4px; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-top: 16px; }
    .qr-section { margin-top: 24px; padding: 16px; background: rgba(201, 162, 39, 0.1); border-radius: 8px; }
    .qr-label { color: #8B949E; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
    .qr-code { width: 120px; height: 120px; margin: 0 auto; }
    .qr-url { color: #C9A227; font-size: 10px; font-family: monospace; margin-top: 8px; }
    @media print { body { background: white; } .certificate { border-color: #333; } .org-name, .title, .course-name, .stat-value, .badge { color: black; } .name, .description, .sig-name { color: #333; } }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>

    <div class="header">
      <div class="logo">🎖️</div>
      <div class="org-name">Zambia Defence Force</div>
      <div class="title">Certificate of Completion</div>
      <div class="subtitle">ZDF Academy Military Training Program</div>
    </div>

    <div class="body">
      <div class="presented-to">This certifies that</div>
      <div class="name">${certificate.userName}</div>
      <div class="description">has successfully completed all requirements for the</div>
      <div class="course-icon">${certificate.courseIcon}</div>
      <div class="course-name">${certificate.courseName}</div>
      <div class="achievement">with a score of ${certificate.score}%</div>

      <div class="stats">
        <div class="stat">
          <div class="stat-value">${certificate.scenariosCompleted}</div>
          <div class="stat-label">Scenarios Completed</div>
        </div>
        <div class="stat">
          <div class="stat-value">${certificate.score}%</div>
          <div class="stat-label">Final Score</div>
        </div>
        <div class="stat">
          <div class="stat-value">${certificate.userRank}</div>
          <div class="stat-label">Rank Achieved</div>
        </div>
      </div>

      <div class="badge">Verified Certificate</div>

      ${qrCodeUrl ? `
      <div class="qr-section">
        <div class="qr-label">Scan to Verify</div>
        <img src="${qrCodeUrl}" alt="QR Code" class="qr-code" />
        <div class="qr-url">zdf-academy.app/verify/${certificate.certificateNumber}</div>
      </div>
      ` : ''}
    </div>

    <div class="footer">
      <div class="signature">
        <div class="sig-line"></div>
        <div class="sig-name">Training Command</div>
        <div class="sig-title">Zambia Defence Force</div>
      </div>
      <div class="cert-info">
        <div class="cert-number">${certificate.certificateNumber}</div>
        <div class="cert-date">${formattedDate}</div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// Verify certificate by certificate number
export function verifyCertificate(certificateNumber: string): Certificate | null {
  const certificates = getCertificates();
  const certificate = certificates.find(c => c.certificateNumber === certificateNumber);

  if (certificate) {
    // Update verifiedAt timestamp
    certificate.verifiedAt = new Date().toISOString();
    saveCertificate(certificate);
  }

  return certificate || null;
}

// Get all certificates (including unverified)
export function getAllCertificates(): Certificate[] {
  return getCertificates();
}
