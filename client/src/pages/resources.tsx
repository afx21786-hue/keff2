import Layout from "@/components/layout";
import { FileText, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const ARTICLES = [
  { title: "State of Kerala Startup Ecosystem Report 2024", type: "Report", date: "Jan 15, 2025" },
  { title: "Guide to Government Grants for Early Stage Startups", type: "Guide", date: "Feb 10, 2025" },
  { title: "Understanding Angel Tax and Exemptions", type: "Article", date: "Mar 05, 2025" },
];

const DOWNLOADS = [
  { title: "Pitch Deck Template", size: "2.5 MB", format: "PPTX" },
  { title: "Financial Model Template", size: "1.2 MB", format: "XLSX" },
  { title: "Co-Founder Agreement Draft", size: "0.5 MB", format: "DOCX" },
  { title: "KEF Brand Assets", size: "15 MB", format: "ZIP" },
];

export default function Resources() {
  return (
    <Layout>
      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Resources</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Curated tools, templates, and insights to help you build better.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Articles / Reports */}
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-2xl font-display font-bold text-primary border-b border-border pb-4">Latest Insights</h2>
              <div className="space-y-6">
                {ARTICLES.map((article, i) => (
                  <div key={i} className="flex flex-col md:flex-row gap-6 items-start group cursor-pointer">
                    <div className="w-full md:w-48 aspect-video bg-muted rounded-lg shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <div className="text-accent text-xs font-bold uppercase tracking-wider mb-2">{article.type} • {article.date}</div>
                      <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{article.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                      </p>
                      <Button variant="link" className="p-0 h-auto mt-2 text-primary font-semibold">Read More <ExternalLink size={14} className="ml-1" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Downloads Sidebar */}
            <div className="space-y-8">
              <h2 className="text-2xl font-display font-bold text-primary border-b border-border pb-4">Downloads</h2>
              <div className="bg-muted/30 rounded-2xl p-6 border border-border">
                <ul className="space-y-4">
                  {DOWNLOADS.map((download, i) => (
                    <li key={i} className="flex items-center justify-between p-3 bg-white rounded-lg border border-border hover:border-accent transition-colors group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <FileText size={20} className="text-muted-foreground group-hover:text-accent" />
                        <div>
                          <div className="font-medium text-sm text-primary">{download.title}</div>
                          <div className="text-xs text-muted-foreground">{download.format} • {download.size}</div>
                        </div>
                      </div>
                      <Button size="icon" variant="ghost" className="text-primary group-hover:text-accent">
                        <Download size={18} />
                      </Button>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-primary text-white">View All Downloads</Button>
              </div>

              <div className="bg-primary rounded-2xl p-6 text-white text-center">
                <h3 className="font-bold text-lg mb-2">Annual Report 2024</h3>
                <p className="text-sm text-white/70 mb-4">Complete breakdown of KEF's impact and financial summary.</p>
                <Button variant="secondary" className="w-full">Download PDF</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
