import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
]

const usageCode = `
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
`;

const componentReference = [
    { component: "<Table>", description: "The wrapper component for the entire table." },
    { component: "<TableHeader>", description: "The header of the table, contains <TableRow> with <TableHead> cells." },
    { component: "<TableBody>", description: "The body of the table, contains <TableRow> with <TableCell> cells." },
    { component: "<TableFooter>", description: "The footer of the table, can be used for summaries." },
    { component: "<TableRow>", description: "A row in the table, used within <TableHeader>, <TableBody>, or <TableFooter>." },
    { component: "<TableHead>", description: "A header cell, used within a <TableRow> in the <TableHeader>." },
    { component: "<TableCell>", description: "A standard data cell, used within a <TableRow> in the <TableBody>." },
    { component: "<TableCaption>", description: "A caption for the table, providing a title or description." },
]


export default function TablePage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Table</h1>
      <p className="text-muted-foreground mb-12">
        A responsive table component for displaying data.
      </p>

      {/* Usage */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Usage</h2>
        <div className="bg-muted text-muted-foreground p-4 rounded-lg">
          <pre><code>{usageCode.trim()}</code></pre>
        </div>
      </section>

      {/* Basic Table */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Basic Table</h2>
        <p className="text-muted-foreground mb-4">A simple table with a header and body.</p>
        <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.slice(0, 3).map((invoice) => (
                  <TableRow key={invoice.invoice}>
                    <TableCell className="font-medium">{invoice.invoice}</TableCell>
                    <TableCell>{invoice.paymentStatus}</TableCell>
                    <TableCell>{invoice.paymentMethod}</TableCell>
                    <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      </section>

      {/* Table with Caption */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Table with Caption</h2>
        <p className="text-muted-foreground mb-4">You can add a caption to the table to provide context.</p>
        <div className="rounded-lg border">
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.slice(0, 3).map((invoice) => (
                  <TableRow key={invoice.invoice}>
                    <TableCell className="font-medium">{invoice.invoice}</TableCell>
                    <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      </section>

      {/* Table with Footer */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Table with Footer</h2>
        <p className="text-muted-foreground mb-4">A footer can be used to display summary information.</p>
        <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.invoice}>
                    <TableCell className="font-medium">{invoice.invoice}</TableCell>
                    <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell>Total</TableCell>
                  <TableCell className="text-right">$1,750.00</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
        </div>
      </section>
      
      {/* Table with Badges */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Table with Badges</h2>
        <p className="text-muted-foreground mb-4">Combine with other components like Badges for richer displays.</p>
        <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.slice(0, 4).map((invoice) => (
                  <TableRow key={invoice.invoice}>
                    <TableCell className="font-medium">{invoice.invoice}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          invoice.paymentStatus === 'Paid' ? 'default' : 
                          invoice.paymentStatus === 'Pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {invoice.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      </section>

      {/* Custom Styling */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">Custom Styling</h2>
        <p className="text-muted-foreground mb-4">
          You can easily apply custom styles, like striped rows, using Tailwind CSS utility classes.
        </p>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice, index) => (
                <TableRow key={invoice.invoice} className={cn(index % 2 === 0 ? 'bg-muted/50' : '')}>
                  <TableCell className="font-medium">{invoice.invoice}</TableCell>
                  <TableCell>{invoice.paymentMethod}</TableCell>
                  <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Component Reference */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-primary">Component Reference</h2>
        <p className="text-muted-foreground mb-4">
          The `Table` is composed of several parts that you can use to build your table structure.
        </p>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {componentReference.map((ref) => (
                <TableRow key={ref.component}>
                  <TableCell className="font-mono font-medium">{ref.component}</TableCell>
                  <TableCell>{ref.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  )
}