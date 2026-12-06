import { describe, expect, it } from "vitest"
import App from "../../App"
import { renderWithProviders } from "../../test/testUtils"

describe("payment return pages", () => {
    it("shows a neutral callback message and ignores Paystack query params", () => {
        const { getByRole, getByText, queryByText } = renderWithProviders(<App />, {
            route: "/payment/callback?trxref=TXN_test_ref&reference=TXN_test_ref",
        })

        expect(getByRole("heading", { name: "Payment received" })).toBeInTheDocument()
        expect(getByText("Return to the Tunse app to see your payment status.")).toBeInTheDocument()
        expect(queryByText(/succeed/i)).not.toBeInTheDocument()
        expect(document.body.textContent).not.toContain("TXN_test_ref")
        expect(document.title).toBe("Payment received")
    })

    it("shows the cancelled message and ignores Paystack query params", () => {
        const { getByRole, getByText } = renderWithProviders(<App />, {
            route: "/payment/cancelled?trxref=TXN_test_ref&reference=TXN_test_ref",
        })

        expect(getByRole("heading", { name: "Payment cancelled" })).toBeInTheDocument()
        expect(getByText("Return to the Tunse app to try again.")).toBeInTheDocument()
        expect(document.body.textContent).not.toContain("TXN_test_ref")
        expect(document.title).toBe("Payment cancelled")
    })
})
