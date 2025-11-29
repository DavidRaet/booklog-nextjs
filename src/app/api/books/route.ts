import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma'
import type { Rating } from '@/types/models'
export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json(
            { error: 'Unauthorized access' },
            { status: 401 }
        );
    }

    try {
        const books = await prisma.book.findMany({
            where: {
                user_id: session.user.id
            },
            include: {
                user: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return NextResponse.json(books, { status: 200 });
    } catch (error) {
        console.error("Error fetching books", error);
        return NextResponse.json(
            { error: "Failed to fetch books" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json(
            { error: 'Unauthorized access' },
            { status: 401 }
        );
    }

    try {
        const body = await request.json();
        const { title, author, genre, rating, review } = body;

        const book = await prisma.book.create({
            data: {
                title,
                author,
                genre,
                rating: rating as Rating,
                review,
                user_id: session.user.id
            },
            include: {
                user: true
            }
        });
        return NextResponse.json(book, { status: 201 });
    } catch (error) {
        console.error("Error creating book", error);
        return NextResponse.json(
            { error: "Failed to create book" },
            { status: 500 }
        );
    }
}

