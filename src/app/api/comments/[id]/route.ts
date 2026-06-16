import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromCookies } from '@/lib/auth';

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const user = await getUserFromCookies();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const params = await props.params;
    const comment = await prisma.comment.findUnique({ where: { id: params.id } });
    
    if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
    if (comment.authorId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    await prisma.comment.delete({ where: { id: params.id } });

    return NextResponse.json({ message: 'Deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
