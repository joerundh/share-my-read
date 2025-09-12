import Link from "next/link";

export default function Custom404() {
    return (
        <>
            <h2 className={"text-lg font-bold text-center"}>Not found</h2>
            <p>The page you were looking for was not found.</p>
            <p>
                <Link href={"/"} className={"cursor-pointer hover:underline"} title={"Go to front page"}>Click here to go to the front page</Link>
            </p>
        </>
    );
}