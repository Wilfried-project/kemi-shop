import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { slugify } from '@/lib/utils';
export const dynamic = 'force-dynamic';

function checkAuth() {
  const token = cookies().get('admin_token')?.value;
  if (!token) return false;
  return verifyToken(token);
}

export async function GET() {
  if (!checkAuth()) return NextResponse.json({ error: 'Non autorise' }, { status: 401 });

  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
    include: { _count: { select: { products: true } } },
  });

  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  if (!checkAuth()) return NextResponse.json({ error: 'Non autorise' }, { status: 401 });

  const body = await req.json();
  const category = await prisma.category.create({
    data: {
      name: body.name,
      slug: body.slug || slugify(body.name),
      description: body.description || null,
      image: body.image || null,
      order: parseInt(body.order || '0'),
      active: body.active !== false,
    },
  });

  return NextResponse.json(category);
}

export async function PUT(req: Request) {
  if (!checkAuth()) return NextResponse.json({ error: 'Non autorise' }, { status: 401 });

  const body = await req.json();
  const category = await prisma.category.update({
    where: { id: body.id },
    data: {
      name: body.name,
      slug: body.slug || slugify(body.name),
      description: body.description || null,
      image: body.image || null,
      order: parseInt(body.order || '0'),
      active: body.active !== false,
    },
  });

  return NextResponse.json(category);
}

export async function DELETE(req: Request) {
  if (!checkAuth()) return NextResponse.json({ error: 'Non autorise' }, { status: 401 });

  const { id } = await req.json();

  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) {
    return NextResponse.json(
      { error: `Impossible de supprimer : ${count} produit(s) dans cette categorie. Deplacez-les d'abord.` },
      { status: 400 }
    );
  }

  await prisma.category.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
