import { ConfusionMatrix } from "../charts/ConfusionMatrix";

export default function ConfusionMatrixExample() {
  return (
    <ConfusionMatrix
      truePositive={142}
      falsePositive={18}
      trueNegative={1245}
      falseNegative={15}
    />
  );
}
