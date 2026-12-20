import type { FileRejection } from "react-dropzone";
import { toast } from "sonner";

import { formatBytes } from "./utils";

// Displays a toast when a file is rejected based on their error reason
export const handleRejectedFiles = (rejectedFiles: FileRejection[], maxSize: number) =>
  rejectedFiles.length > 0 &&
  rejectedFiles.forEach(({ errors, file }) => {
    errors.forEach((error) => {
      switch (error.code) {
        case "file-invalid-type":
          toast.error(`Datei ${file.name} wurde abgelehnt.`, {
            description: `${file.type.toUpperCase()}-Dateien sind nicht zulässig.`,
            duration: 10000,
          });
          break;
        case "file-too-large":
          toast.error(`Datei ${file.name} wurde abgelehnt.`, {
            description: `Die Dateien dürfen maximal ${formatBytes(maxSize)} groß sein.`,
            duration: 10000,
          });
          break;
        case "file-too-small":
          toast.error(`Datei ${file.name} wurde abgelehnt.`, {
            description: `Die Dateien müssen mindestens ${formatBytes(maxSize)} groß sein.`,
            duration: 10000,
          });
          break;
        case "too-many-files":
          toast.error(`Die Dateien wurden abgelehnt.`, {
            description: `Es wurden zu viele Dateien ausgewählt.`,
            duration: 10000,
          });
          break;
        default:
          toast.error("Datei konnte nicht ausgewählt werden.", {
            description: `Datei ${file.name} wurde abgelehnt.`,
            duration: 10000,
          });
      }
    });
  });
