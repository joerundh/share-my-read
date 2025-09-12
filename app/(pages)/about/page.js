export default function Page() {
    return (
        <>
            <h2 className={"w-full text-lg font-bold"}>About Share My Read</h2>
            <p className={"w-full"}>Share My Read is a site to browse through books, the information on which are acquired via the Gutendex API, and if one is so willing (and, ideally, one has also read the books), leave reviews of them. These reviews are then also available for other users to see, and potentially to give a thumbs-up to.</p>
            <p className={"w-full"}>Concerning restrictions, there are a few. In order to view the reviews of others, one has to sign up and log in. One may also only submit one review of a given book. One may give a thumb-up to the reviews of other uses, but one may not give to one's own reviews.</p>
            <p className={"w-full"}>beyond that, even without logging in, one may use search tool for books with titles, authors etc., and view the books' profiles, with authors' names and summary of the books (at least of those for which it is available, this is a question about the API). Anyone may also go to a book's profile and see how many reviews it has, and its mean rating, computed from the ratings given by the users.</p>
        </>
    )
}