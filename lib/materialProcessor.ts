// Material processor - handles PDF and DOCX parsing
// Uses mammoth for DOCX and pdf-parse for PDF

export interface ParsedMaterial {
  id: string;
  fileName: string;
  fileType: 'pdf' | 'docx';
  content: string;
  extractedAt: string;
  title: string;
  size: number;
}

// Parse PDF file using pdf-parse
export async function parsePDF(fileContent: ArrayBuffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = require('pdf-parse');
  const data = await pdfParse(Buffer.from(fileContent));
  return data.text;
}

// Parse DOCX file using mammoth
export async function parseDOCX(fileContent: ArrayBuffer): Promise<string> {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ buffer: Buffer.from(fileContent) });
  return result.value;
}

// Determine file type from MIME type or extension
export function getFileType(file: File): 'pdf' | 'docx' | null {
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (extension === 'pdf' || file.type === 'application/pdf') {
    return 'pdf';
  }
  if (extension === 'docx' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return 'docx';
  }
  return null;
}

// Extract title from filename
export function extractTitleFromFileName(fileName: string): string {
  // Remove extension and clean up
  const name = fileName.replace(/\.(pdf|docx)$/i, '');
  // Replace underscores and dashes with spaces
  const cleaned = name.replace(/[_-]/g, ' ');
  // Capitalize first letter of each word
  return cleaned.replace(/\b\w/g, c => c.toUpperCase());
}

// Process uploaded file
export async function processMaterial(file: File): Promise<ParsedMaterial> {
  const fileType = getFileType(file);

  if (!fileType) {
    throw new Error('Unsupported file type. Please upload a PDF or DOCX file.');
  }

  const arrayBuffer = await file.arrayBuffer();
  let content: string;

  if (fileType === 'pdf') {
    content = await parsePDF(arrayBuffer);
  } else {
    content = await parseDOCX(arrayBuffer);
  }

  // Clean up extracted text
  content = cleanExtractedContent(content);

  if (content.length < 100) {
    throw new Error('Could not extract enough content from the file. Please ensure the file contains readable text.');
  }

  return {
    id: `material-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    fileName: file.name,
    fileType,
    content,
    extractedAt: new Date().toISOString(),
    title: extractTitleFromFileName(file.name),
    size: file.size,
  };
}

// Clean up extracted text
function cleanExtractedContent(content: string): string {
  return content
    // Remove excessive whitespace
    .replace(/\s+/g, ' ')
    // Remove page numbers and headers/footers that might be repeated
    .replace(/Page \d+ of \d+/gi, '')
    .replace(/^\d+$/gm, '') // Remove isolated numbers
    // Normalize line breaks for readability
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n\n');
}

// Store material in localStorage
export function saveMaterialToStorage(material: ParsedMaterial, courseId?: string): void {
  const existingData = localStorage.getItem('userMaterials');
  const materials: ParsedMaterial[] = existingData ? JSON.parse(existingData) : [];

  // Add course association if provided
  if (courseId) {
    (material as any).courseId = courseId;
  }

  materials.push(material);
  localStorage.setItem('userMaterials', JSON.stringify(materials));
}

// Get all materials from localStorage
export function getMaterialsFromStorage(): ParsedMaterial[] {
  const existingData = localStorage.getItem('userMaterials');
  return existingData ? JSON.parse(existingData) : [];
}

// Delete material from localStorage
export function deleteMaterialFromStorage(materialId: string): void {
  const materials = getMaterialsFromStorage();
  const filtered = materials.filter(m => m.id !== materialId);
  localStorage.setItem('userMaterials', JSON.stringify(filtered));
}
