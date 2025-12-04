import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Book, FileText, ExternalLink, ChevronRight } from "lucide-react";
import { useState } from "react";

interface DocSection {
  id: string;
  title: string;
  items: {
    id: string;
    title: string;
    content: string;
  }[];
}

interface ExternalLink {
  id: string;
  title: string;
  description: string;
  url: string;
}

interface DocumentationPanelProps {
  sections: DocSection[];
  externalLinks: ExternalLink[];
}

export function DocumentationPanel({ sections, externalLinks }: DocumentationPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState<string>(sections[0]?.id || "");
  const [selectedItem, setSelectedItem] = useState<string>(sections[0]?.items[0]?.id || "");

  const currentSection = sections.find((s) => s.id === selectedSection);
  const currentItem = currentSection?.items.find((i) => i.id === selectedItem);

  const filteredSections = searchQuery
    ? sections.map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.content.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter((s) => s.items.length > 0)
    : sections;

  return (
    <div className="grid grid-cols-[280px_1fr] gap-6" data-testid="documentation-panel">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Documentation</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search docs..."
              className="pl-9"
              data-testid="input-search-docs"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[400px]">
            <div className="p-2 space-y-4">
              {filteredSections.map((section) => (
                <div key={section.id}>
                  <div className="px-3 py-1 text-xs font-semibold uppercase text-muted-foreground">
                    {section.title}
                  </div>
                  <div className="space-y-0.5 mt-1">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer text-sm hover-elevate ${
                          selectedItem === item.id ? "bg-muted" : ""
                        }`}
                        onClick={() => {
                          setSelectedSection(section.id);
                          setSelectedItem(item.id);
                        }}
                        data-testid={`doc-item-${item.id}`}
                      >
                        <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            {currentItem ? (
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <span>{currentSection?.title}</span>
                  <ChevronRight className="w-4 h-4" />
                  <span>{currentItem.title}</span>
                </div>
                <h2 className="text-xl font-semibold mb-4">{currentItem.title}</h2>
                <div
                  className="prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: currentItem.content }}
                />
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Book className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a topic from the sidebar</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">External Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {externalLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-lg border hover-elevate"
                  data-testid={`external-link-${link.id}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm">{link.title}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
