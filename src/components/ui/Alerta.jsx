function Alerta() {
    return (

        <div className="flex flex-col gap-3 mt-2">
            <div id="toast-success" className="flex items-center w-full max-w-sm p-4 text-background-900 bg-white rounded-card shadow-card border border-background-200" role="alert">
                <div className="inline-flex items-center justify-center shrink-0 w-7 h-7 text-success-800 bg-success-100 rounded">
                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11.917 9.724 16.5 19 7.5" />
                    </svg>
                    <span className="sr-only">Check icon</span>
                </div>
                <div className="ms-3 text-sm font-normal">Item moved successfully.</div>
                <button type="button" className="ms-auto flex items-center justify-center text-background-900 hover:text-background-950 bg-transparent box-border border border-transparent hover:bg-background-100 focus:ring-4 focus:ring-background-300 font-medium leading-5 rounded text-sm h-8 w-8 focus:outline-none" data-dismiss-target="#toast-success" aria-label="Close">
                    <span className="sr-only">Close</span>
                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 17.94 6M18 18 6.06 6" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default Alerta;