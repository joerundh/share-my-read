"use client"

import { useUser } from "@clerk/nextjs";

export default function AuthGate({ children }) {
    const { isLoaded, isSignedIn } = useUser();

    if (!isLoaded) {
        return (
            <p className={"w-full center"}>Loading...</p>
        )
    }

    if (!isSignedIn) {
        return (
            <>
                <p className={"w-full"}>Log in to see and read all reviews in full.</p>
            </>
        )
    }

    return (
        <>
        {
            children
        }
        </>
    )
}