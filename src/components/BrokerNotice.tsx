import { placeholders } from "@/content/site";

export function BrokerNotice() {
  return (
    <aside className="trust" aria-label="How Calabrate is paid and regulated">
      <div className="wrap">
        <p>
          <strong>Calabrate Financing is a credit broker, not a lender.</strong>{" "}
          Finance is subject to status and to the provider’s criteria. We may
          receive a commission from lenders. {placeholders.companyNumber} /{" "}
          {placeholders.fca}. {placeholders.brokerFee}
        </p>
      </div>
    </aside>
  );
}
