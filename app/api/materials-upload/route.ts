import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    const allowedExtensions = ['pdf', 'docx'];
    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!allowedExtensions.includes(extension || '') && !allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only PDF and DOCX files are allowed.' },
        { status: 400 }
      );
    }

    // Parse file based on type
    const arrayBuffer = await file.arrayBuffer();

    if (extension === 'pdf' || file.type === 'application/pdf') {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const pdfParse = require('pdf-parse');
      const data = await pdfParse(Buffer.from(arrayBuffer));

      const cleanedContent = data.text
        .replace(/\s+/g, ' ')
        .replace(/Page \d+ of \d+/gi, '')
        .split('\n')
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0)
        .join('\n\n');

      return NextResponse.json({
        success: true,
        data: {
          fileName: file.name,
          fileType: 'pdf',
          content: cleanedContent,
          extractedAt: new Date().toISOString(),
          title: file.name.replace(/\.(pdf|docx)$/i, '').replace(/[_-]/g, ' '),
          size: file.size,
        },
      });
    } else {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer: Buffer.from(arrayBuffer) });

      const cleanedContent = result.value
        .replace(/\s+/g, ' ')
        .split('\n')
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0)
        .join('\n\n');

      return NextResponse.json({
        success: true,
        data: {
          fileName: file.name,
          fileType: 'docx',
          content: cleanedContent,
          extractedAt: new Date().toISOString(),
          title: file.name.replace(/\.(pdf|docx)$/i, '').replace(/[_-]/g, ' '),
          size: file.size,
        },
      });
    }
  } catch (error) {
    console.error('Material upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process file. Please ensure the file is not corrupted.' },
      { status: 500 }
    );
  }
}
