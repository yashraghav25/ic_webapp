import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getCentreNameFromSlug } from '@/lib/centre-mapping';
import ExcelJS from 'exceljs';

const prisma = new PrismaClient();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    
    const centreName = getCentreNameFromSlug(slug);
    
    if (!centreName) {
      return NextResponse.json({ error: 'Invalid centre link' }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const isExport = searchParams.get('export') === 'true';

    if (isExport) {
      // Fetch all registrations for this centre
      const registrations = await prisma.registration.findMany({
        where: {
          centre1: centreName,
        },
        orderBy: {
          createdAt: 'asc',
        },
      });

      // Create workbook and worksheet
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Registrations');

      // Define columns
      worksheet.columns = [
        { header: 'Full Name', key: 'fullName', width: 30 },
        { header: 'Email', key: 'email', width: 30 },
        { header: 'Phone', key: 'phone', width: 20 },
        { header: 'Institute', key: 'institute', width: 40 },
        { header: 'Track 1', key: 'track1', width: 20 },
        { header: 'Track 2', key: 'track2', width: 20 },
        { header: 'Track 3', key: 'track3', width: 20 },
      ];

      // Add rows
      registrations.forEach((reg) => {
        worksheet.addRow({
          fullName: reg.fullName,
          email: reg.email,
          phone: reg.phone,
          institute: reg.institute,
          track1: reg.track1,
          track2: reg.track2,
          track3: reg.track3,
        });
      });

      // Style the header
      worksheet.getRow(1).font = { bold: true };

      // Generate buffer
      const buffer = await workbook.xlsx.writeBuffer();

      // Return as downloadable file
      const filename = `${slug}-registrations.xlsx`;
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    }

    // Normal data fetching for Dashboard
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = (page - 1) * limit;

    const [registrations, totalCount] = await Promise.all([
      prisma.registration.findMany({
        where: {
          centre1: centreName,
        },
        orderBy: {
          createdAt: 'asc',
        },
        skip,
        take: limit,
      }),
      prisma.registration.count({
        where: {
          centre1: centreName,
        },
      }),
    ]);

    return NextResponse.json({
      centre: {
        instituteName: centreName.replace(/ ★$/, ''), // Remove star for display if present
        slug,
        coordinatorName: '',
        coordinatorEmail: ''
      },
      registrations,
      pagination: {
        total: totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
      }
    });
  } catch (error) {
    console.error('Error in center API route:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
