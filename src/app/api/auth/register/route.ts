import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import prisma from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
    try{
        const body = await request.json();

        const result = registerSchema.safeParse(body);

        if(!result.success){
            return NextResponse.json(
                {
                message: "Invalid registration details.",
                },
                {status: 400},
            )
        }

        const {name,email,password} = result.data;

        //check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: {
                email: email
            }
        })

        if(existingUser){
            return NextResponse.json(
                {
                    message: "User already exists with this email"
                },
                {status: 409},
            )
        };

        //hash password
        const passwordHash = await bcrypt.hash(password,10);

        //create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash
            },
            select: {
                id: true,
                name: true,
                email: true
            },
        });

        return NextResponse.json(
            {
                message: "Account created successfully"
            },
            {status: 201},
        );
    }
    catch(err){
        console.error("Registration error", err);

        return NextResponse.json(
            {
                message: "Something went wrong. Please try again"
            },
            {status: 500}
        )
    }
}