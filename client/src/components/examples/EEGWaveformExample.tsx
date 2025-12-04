import { EEGWaveform } from "../charts/EEGWaveform";

// todo: remove mock functionality
const generateChannelData = (length: number) =>
  Array.from({ length }, () => (Math.random() - 0.5) * 2);

const mockChannels = [
  { name: "FP1-F7", data: generateChannelData(256) },
  { name: "F7-T7", data: generateChannelData(256) },
  { name: "T7-P7", data: generateChannelData(256) },
  { name: "P7-O1", data: generateChannelData(256) },
  { name: "FP1-F3", data: generateChannelData(256) },
  { name: "F3-C3", data: generateChannelData(256) },
  { name: "C3-P3", data: generateChannelData(256) },
  { name: "P3-O1", data: generateChannelData(256) },
];

export default function EEGWaveformExample() {
  return <EEGWaveform channels={mockChannels} sampleRate={256} duration={30} />;
}
