import { Link } from "react-router"
import useDocumentHead from "../../hooks/use-document-head"

type PaymentNoticeProps = {
    documentTitle: string
    heading: string
    message: string
}

function PaymentNotice({ documentTitle, heading, message }: PaymentNoticeProps) {
    useDocumentHead({ title: documentTitle })

    return (
        <div className="w-full min-h-dvh bg-white flex flex-col">
            <header className="w-full bg-white border-b border-gray-200">
                <div className="container w-full lg:w-6xl mx-auto px-4 sm:px-6 lg:px-0 flex items-center h-16 md:h-20">
                    <Link to="/" className="w-fit">
                        <img src="/assets/images/TUNSE.png" alt="Tunse" />
                    </Link>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center px-5 py-16">
                <div className="w-full max-w-xl text-center flex flex-col gap-3">
                    <h1 className="font-bold text-[#0C2740] text-3xl">{heading}</h1>
                    <p className="text-[#354B60] text-base md:text-lg">{message}</p>
                </div>
            </main>
        </div>
    )
}

export function PaymentCallbackPage() {
    return (
        <PaymentNotice
            documentTitle="Payment received"
            heading="Payment received"
            message="Return to the Tunse app to see your payment status."
        />
    )
}

export function PaymentCancelledPage() {
    return (
        <PaymentNotice
            documentTitle="Payment cancelled"
            heading="Payment cancelled"
            message="Return to the Tunse app to try again."
        />
    )
}
