import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { useState, useEffect } from "react";

interface Channel {
  name: string;
  data: number[];
}

interface EEGWaveformProps {
  channels: Channel[];
  sampleRate?: number;
  duration?: number;
}

export function EEGWaveform({ channels, sampleRate = 256, duration = 10 }: EEGWaveformProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => (prev + 0.1) % duration);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Card data-testid="eeg-waveform" className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base font-medium">EEG Channels</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentTime(Math.max(0, currentTime - 1))}
                data-testid="button-skip-back"
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsPlaying(!isPlaying)}
                data-testid="button-play-pause"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentTime(Math.min(duration, currentTime + 1))}
                data-testid="button-skip-forward"
              >
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-0 overflow-hidden">
          {channels.map((channel, idx) => (
            <div
              key={channel.name}
              className="flex items-center border-b border-border last:border-b-0"
              data-testid={`channel-${channel.name}`}
            >
              <div className="w-16 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/50 shrink-0">
                {channel.name}
              </div>
              <div className="flex-1 h-12 relative overflow-hidden">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 1000 48"
                  preserveAspectRatio="none"
                  className="text-foreground"
                >
                  <path
                    d={generateWaveformPath(channel.data, 1000, 48, currentTime)}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function generateWaveformPath(
  data: number[],
  width: number,
  height: number,
  offset: number
): string {
  const points = data.map((value, i) => {
    const x = (i / data.length) * width;
    const y = height / 2 + (value * height) / 3 * Math.sin(offset * 2 + i * 0.1);
    return `${x},${y}`;
  });
  return `M ${points.join(" L ")}`;
}
