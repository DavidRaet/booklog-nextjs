import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
    { params }: { params: { id: string } }
) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json(
            { error: 'Unauthorized access' },
            { status: 401 }
        );
    }

    try {
        const book = await prisma.book.findUnique({
            where: {
                id: params.id,
                user_id: session.user.id
            },
            include: { user: true }
        });

        if (!book) {
            return NextResponse.json(
                { error: "Book not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(book, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch book" },
            { status: 500 }
        );
    }
}


export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json(
            { error: 'Unauthorized access' },
            { status: 401 }
        );
    }

    try {
        const body = await request.json();

        const existingBook = await prisma.book.findFirst({
            where: {
                id: params.id,
                user_id: session.user.id
            }
        });

        if (!existingBook) {
            return NextResponse.json(
                { error: "Book not found or unauthorized access" },
                { status: 404 }
            );
        }
        const book = await prisma.book.update({
            where: {
                id: params.id,
            },
            data: body,
            include: {
                user: true
            }
        });

        return NextResponse.json(book, { status: 200 });
    } catch (error) {
        console.error("Error creating book", error);
        return NextResponse.json(
            { error: "Failed to create book" },
            { status: 500 }
        );
    }
}


export async function DELETE(
    { params }: { params: { id: string } }
) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json(
            { error: 'Unauthorized access' },
            { status: 401 }
        );
    }


    try {
        const existingBook = await prisma.book.findFirst({
            where: {
                id: params.id,
                user_id: session.user.id
            }
        });

        if (!existingBook) {
            return NextResponse.json(
                { error: "Book not found or unauthorized access" },
                { status: 404 }
            );
        }
        await prisma.book.delete({
            where: { id: params.id }
        });

        return NextResponse.json(
            { message: "Book deleted successfully" },
            { status: 204 }
        );
    } catch (error) {
        console.error("Error creating book", error);
        return NextResponse.json(
            { error: "Failed to create book" },
            { status: 500 }
        );
    }
}