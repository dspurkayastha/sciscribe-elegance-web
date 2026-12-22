import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Refund and cancellation policy" };

export default function Refund() {
  return (
    <Legal title="Refunds" lede="When you can get your money back, and how.">
      <h2>When we refund</h2>
      <ul>
        <li><b>Late delivery:</b> a full refund if we don&apos;t deliver within the agreed time plus 2 business days, unless the delay came from late information or files from you.</li>
        <li><b>Quality:</b> a partial or full refund if a quality problem can&apos;t be fixed through the included revisions.</li>
        <li><b>Duplicate payment:</b> refunded in full.</li>
        <li><b>Cancellation before work starts:</b> refunded, less a 15% administration fee.</li>
        <li><b>Cancellation during the work:</b> refunded in proportion to the work not yet done.</li>
      </ul>
      <h2>When we don&apos;t</h2>
      <ul>
        <li>After the 7-day revision window following delivery.</li>
        <li>Because a journal, examiner or institution rejected the work. We don&apos;t guarantee acceptance.</li>
        <li>Payment gateway or bank fees (usually 2 to 3%), which are not refundable.</li>
      </ul>
      <h2>Revisions</h2>
      <p>Up to two rounds of revisions within 7 days of delivery are included at no extra cost, within the scope of the original order.</p>
      <h2>How to ask</h2>
      <p>Email <a href={`mailto:${site.refundsEmail}`}>{site.refundsEmail}</a> with your invoice number and the reason. We review requests within 2 business days and process approved refunds within 7 business days to the original payment method.</p>
    </Legal>
  );
}
