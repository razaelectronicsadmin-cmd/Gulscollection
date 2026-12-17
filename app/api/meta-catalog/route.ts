import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gulscollection.com').replace(/\/$/, '');

function escapeCsv(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value).replace(/\r?\n|\r/g, ' ').trim();
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toAbsoluteUrl(path: string | null | undefined): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const now = new Date();

    const [products, activePromos] = await Promise.all([
      prisma.product.findMany({
        include: { category: true },
        orderBy: { id: 'asc' },
      }),
      prisma.promotionalDiscount.findMany({
        where: {
          isActive: true,
          AND: [
            { OR: [{ startDate: null }, { startDate: { lte: now } }] },
            { OR: [{ endDate: null }, { endDate: { gte: now } }] },
          ],
        },
      }),
    ]);

    const headers = [
      'id',
      'title',
      'description',
      'availability',
      'condition',
      'price',
      'link',
      'image_link',
      'brand',
      'sale_price',
      'google_product_category',
      'gender',
    ];

    const rows = products.map((product) => {
      const priceNum = Number(product.price);
      const priceStr = `${priceNum.toFixed(2)} PKR`;

      // Match active promo: PRODUCT -> CATEGORY -> STOREWIDE
      const promo =
        activePromos.find((p) => p.targetType === 'PRODUCT' && p.targetId === product.id) ||
        activePromos.find((p) => p.targetType === 'CATEGORY' && p.targetId === product.categoryId) ||
        activePromos.find((p) => p.targetType === 'STOREWIDE');

      let salePriceStr = '';
      if (promo && promo.discountType !== 'FREE_SHIPPING') {
        const val = Number(promo.discountValue);
        const discounted =
          promo.discountType === 'PERCENTAGE'
            ? priceNum - (priceNum * val) / 100
            : priceNum - val;
        if (discounted > 0 && discounted < priceNum) {
          salePriceStr = `${discounted.toFixed(2)} PKR`;
        }
      }

      // Image fallback: imageURL -> first item in images JSON
      let mainImage = product.imageURL || '';
      if (!mainImage && product.images) {
        try {
          const parsed = JSON.parse(product.images);
          if (Array.isArray(parsed) && parsed.length > 0) {
            mainImage = parsed[0];
          }
        } catch {
          // ignore malformed JSON
        }
      }

      const genderMap: Record<string, string> = {
        male: 'male',
        men: 'male',
        female: 'female',
        women: 'female',
        unisex: 'unisex',
      };
      const metaGender = genderMap[(product.gender || '').toLowerCase()] || 'unisex';

      const availability = product.stockQuantity > 0 ? 'in stock' : 'out of stock';

      return [
        escapeCsv(product.id),
        escapeCsv(product.name),
        escapeCsv(product.description || product.name),
        escapeCsv(availability),
        escapeCsv('new'),
        escapeCsv(priceStr),
        escapeCsv(`${BASE_URL}/product/${product.id}`),
        escapeCsv(toAbsoluteUrl(mainImage)),
        escapeCsv(product.brand || "Gul's Collection"),
        escapeCsv(salePriceStr),
        escapeCsv(product.category?.name || product.department || ''),
        escapeCsv(metaGender),
      ].join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\n');

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'inline; filename="meta-catalog.csv"',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('Meta catalog feed error:', error);
    return NextResponse.json({ error: 'Failed to generate catalog feed' }, { status: 500 });
  }
}