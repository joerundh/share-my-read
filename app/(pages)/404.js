import Link from "next/link";

export default function Custom404() {
    return (
        <>
            <h2 className={"text-lg font-bold center"}>Not found</h2>
            <p>The page you were looking for was not found.</p>
            <p>
                <Link href={"/"} className={"Go home"}>Go to front page</Link>
            </p>
        </>
    );
}