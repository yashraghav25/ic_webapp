import { NextResponse } from 'next/server';
import * as xlsx from 'xlsx';

async function fetchExcelBuffer(url: string) {
  try {
    const res = await fetch(url, { cache: 'no-store' }); // Ensure fresh fetch or static
    if (!res.ok) {
      return null;
    }
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
    return data;
  } catch (err) {
    console.error(`Error fetching ${url}:`, err);
    return null;
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    
    // Get the base URL of the deployment from the incoming request
    const origin = new URL(request.url).origin;
    
    // Construct HTTP URLs for the files inside the public directory
    const baseUrl = `${origin}/center-coords/${slug}.xlsx`;
    const extraUrl = `${origin}/center-coords/${slug}-extra.xlsx`;
    
    let allRegistrations: any[] = [];
    
    // Fetch base file over HTTP
    const baseData = await fetchExcelBuffer(baseUrl);
    if (!baseData) {
      return NextResponse.json({ error: 'Invalid centre link (File not found)' }, { status: 404 });
    }
    allRegistrations = [...baseData];
    
    // Fetch extra file over HTTP if it exists
    const extraData = await fetchExcelBuffer(extraUrl);
    if (extraData && Array.isArray(extraData)) {
      allRegistrations = [...allRegistrations, ...extraData];
    }
    
    // Create UI-friendly name out of the slug (iit-delhi -> IIT Delhi)
    const formattedName = slug.split('-').map(word => {
      const upper = word.toUpperCase();
      if (['IIT', 'IIIT', 'ISI', 'BITS'].includes(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');

    return NextResponse.json({
      centre: {
        instituteName: formattedName,
        slug,
        coordinatorName: '',
        coordinatorEmail: ''
      },
      registrations: allRegistrations
    });
  } catch (error) {
    console.error('Error in center API route:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
