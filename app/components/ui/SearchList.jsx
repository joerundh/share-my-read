import { useEffect, useState } from "react";
import SearchListItem from "./SearchListItem";

export default function SearchList({ books }) {
    const [ page, setPage ] = useState(0);
    const [ perPage, setPerPage ] = useState(10);

    const pageCount = Math.ceil(books.length/perPage);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [ page ])

    return (
        <>
            <div className={"w-full p-2 bg-gray-200"}>
                <label className={"w-fit flex flex-row justify-center items-center gap-2"}>
                    <span>Results per page:</span>
                    <select value={perPage} onChange={e => setPerPage(e.target.value)} className={"p-1 border-1 rounded-xs bg-white"}>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                        <option value={20}>20</option>
                    </select>
                </label>
            </div>
            <div className={"p-2 flex flex-col items-stretch gap-2"}>
                {
                    books.length ? 
                        books
                            .slice(page*perPage, (page + 1)*perPage)
                            .map((book, index) => <SearchListItem book={book} key={index}/>)
                    :
                        <p>No results found.</p>
                }
            </div>
            <div className={"w-full flex flex-row justify-center items-center gap-3 bg-gray-200"}>
                {
                    page > 0 ?
                        <>
                            <button className={"p-2 hover:bg-gray-400 cursor-pointer"} title={"First page"} onClick={() => setPage(0)}>First</button>
                            <button className={"p-2 hover:bg-gray-400 cursor-pointer"} title={"Previous page"} onClick={() => setPage(page - 1)}>Prev</button>
                        </>
                    :
                        <>
                            <span className={"p-2 cursor-default text-gray-400"}>First</span>
                            <span className={"p-2 cursor-default text-gray-400"}>Prev</span>
                        </>
                }
                {

                }
                <span className={"p-2 bg-gray-400"}>{page + 1}</span>
                {

                }
                {
                    page < pageCount - 1 ?
                        <>
                            <button className={"p-2 hover:bg-gray-400 cursor-pointer"} title={"Next page"} onClick={() => setPage(page + 1)}>Next</button>
                            <button className={"p-2 hover:bg-gray-400 cursor-pointer"} title={"Last page"} onClick={() => setPage(pageCount - 1)}>Last</button>
                        </>
                    :
                        <>
                            <span className={"p-2 cursor-default text-gray-400"}>Next</span>
                            <span className={"p-2 cursor-default text-gray-400"}>Last</span>
                        </>
                }
            </div>
        </>
    )
}