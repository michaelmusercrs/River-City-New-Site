
import { NextRequest, NextResponse } from 'next/server';
import { uploadFile } from '@/app/admin/uploads/actions';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const prompt = formData.get('prompt') as string | undefined;

    if (!file) {
      return NextResponse.json({ success: false, message: 'No file uploaded.' }, { status: 400 });
    }

    const result = await uploadFile(file, prompt);
    
    return NextResponse.json(result);

  } catch (error) {
    console.error('API Upload Error:', error);
    const message = error instanceof Error ? error.message : 'An unknown error occurred.';
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
