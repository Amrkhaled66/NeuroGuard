import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Download } from "lucide-react";

interface Session {
  id: string;
  subject: string;
  sessionCount: number;
  seizures: number;
  missed: number;
  falseAlarms: number;
  accuracy: number;
  recall: number;
}

interface SessionTableProps {
  sessions: Session[];
  onView?: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function SessionTable({ sessions, onView, onDownload }: SessionTableProps) {
  return (
    <Card data-testid="session-table">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Session Analysis</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold uppercase">Subject</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Sessions</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Seizures</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Missed</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">False Alarms</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Accuracy</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Recall</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session, idx) => (
                <TableRow
                  key={session.id}
                  className={idx % 2 === 0 ? "bg-background" : "bg-muted/30"}
                  data-testid={`session-row-${session.id}`}
                >
                  <TableCell className="font-medium">{session.subject}</TableCell>
                  <TableCell className="text-center font-mono">{session.sessionCount}</TableCell>
                  <TableCell className="text-center font-mono">{session.seizures}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={session.missed > 0 ? "destructive" : "secondary"}
                      className="font-mono"
                    >
                      {session.missed}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={session.falseAlarms > 2 ? "secondary" : "secondary"}
                      className={`font-mono ${session.falseAlarms > 2 ? "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" : ""}`}
                    >
                      {session.falseAlarms}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {(session.accuracy * 100).toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {(session.recall * 100).toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView?.(session.id)}
                        data-testid={`button-view-${session.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDownload?.(session.id)}
                        data-testid={`button-download-${session.id}`}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
