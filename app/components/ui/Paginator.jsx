export default function Paginator({ pageValue, pageSetter, pageCount }) {
    return (
        <div className={"w-full flex flex-row justify-center items-center gap-3 bg-gray-200 rounded-sm"}>
            {
                pageValue > 0 ?
                    <>
                        <button className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} title={"First page"} onClick={() => pageSetter(0)}>First</button>
                        <button className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} title={"Previous page"} onClick={() => pageSetter(pageValue - 1)}>Prev</button>
                    </>
                :
                    <>
                        <span className={"cursor-default p-2 text-gray-400"}>First</span>
                        <span className={"cursor-default p-2 text-gray-400"}>Prev</span>
                    </>
            }
            {
                pageValue - 2 > 0 ? <span>...</span> : <></>
            }
            {
                [ pageValue - 2, pageValue - 1].filter(x => x >= 0).map(x => (
                    <button key={x} className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} onClick={() => pageSetter(x)}>{x + 1}</button>
                ))
            }
            <span className={"px-2 py-2 bg-slate-400"}>{pageValue + 1}</span>
            {
                ...[ pageValue + 1, pageValue + 2 ].filter(x => x < pageCount).map(x => (
                    <button key={x} className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} onClick={() => pageSetter(x)}>{x + 1}</button>
                ))
            }
            {
                pageValue + 2 < pageCount ? <span>...</span> : <></>
            }
            {
                pageValue < pageCount - 1 ?
                    <>
                        <button className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} title={"Next page"} onClick={() => pageSetter(pageValue + 1)}>Next</button>
                        <button className={"cursor-pointer p-2 hover:border-bottom-1 hover:bg-gray-300"} title={"Last page"} onClick={() => pageSetter(pageCount - 1)}>Last</button>
                    </>
                :
                    <>
                        <span className={"cursor-default p-2 text-gray-400"}>Next</span>
                        <span className={"cursor-default p-2 text-gray-400"}>Last</span>
                    </>
            }
        </div>
    )
}