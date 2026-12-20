"use client";

import type { DropzoneProps, FileRejection } from "react-dropzone";
import * as React from "react";
import { UploadIcon, X } from "lucide-react";
import Dropzone from "react-dropzone";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatBytes } from "@/components/uploadshad/utils";
import { cn } from "@/lib/utils";

import { handleRejectedFiles } from "./file-validation";

export interface FileInputProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Value of the uploader.
   * @type File[]
   * @default undefined
   * @example value={files}
   */
  value: File[];

  /**
   * Function to be called when the value changes.
   * @type React.Dispatch<React.SetStateAction<File[]>>
   * @default undefined
   * @example onValueChange={(files) => setFiles(files)}
   */
  onValueChange: (files: File[]) => void;

  /**
   * Accepted file types for the uploader.
   * @type { [key: string]: string[]}
   * @default
   * ```ts
   * { "image/*": [] }
   * ```
   * @example accept={["image/png", "image/jpeg"]}
   */
  accept?: DropzoneProps["accept"];

  /**
   * Maximum file size for the uploader.
   * @type number | undefined
   * @default 1024 * 1024 * 2 // 2MB
   * @example maxsize={1024 * 1024 * 2} // 2MB
   */
  maxsize?: DropzoneProps["maxSize"];

  /**
   * Maximum number of files for the uploader.
   * @type number | undefined
   * @default 1
   * @example maxfiles={5}
   */
  maxfiles?: DropzoneProps["maxFiles"];

  /**
   * Whether the uploader is disabled.
   * @type boolean
   * @default false
   * @example disabled
   */
  disabled?: boolean;
}

interface FileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  file: File;
  onRemove: () => void;
}

const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>((props, ref) => {
  const {
    className,
    maxfiles = 1,
    onValueChange,
    value: files,
    disabled = false,
    maxsize = 1024 * 1024 * 2,
    accept = { "image/*": [] },
    ...dropzoneProps
  } = props;

  const onDrop = React.useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      handleRejectedFiles(rejectedFiles, maxsize);
      if (acceptedFiles.length === 0) return;

      if (files.length + acceptedFiles.length > maxfiles) {
        toast.error("Ups, das geht nicht.", {
          description: `Sie können nicht mehr als ${maxfiles} Dateien anhängen.`,
          duration: 10000,
        });
        return;
      }

      onValueChange([...files, ...acceptedFiles]);
    },
    [files, maxfiles, maxsize, onValueChange],
  );

  const isDisabled = disabled || files.length >= maxfiles;

  return (
    <div className="relative flex w-full flex-col gap-6 overflow-hidden">
      <Dropzone
        onDrop={onDrop}
        accept={accept}
        maxSize={maxsize}
        maxFiles={maxfiles}
        multiple={maxfiles > 1}
        disabled={isDisabled}
      >
        {({ getRootProps, getInputProps, isDragActive }) => (
          <div
            {...getRootProps()}
            className={cn(
              "group border-muted-foreground/25 hover:bg-muted/25 relative grid h-52 w-full cursor-pointer place-items-center rounded-lg border-2 border-dashed px-5 py-2.5 text-center transition",
              "ring-offset-background focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
              isDragActive && "border-muted-foreground/50",
              isDisabled && "pointer-events-none opacity-60",
              className,
            )}
            {...dropzoneProps}
          >
            <input {...getInputProps()} />
            <div
              ref={ref}
              {...props}
              className="flex flex-col items-center justify-center gap-4 sm:px-5"
            >
              <div className="rounded-full border border-dashed p-3">
                <UploadIcon className="text-muted-foreground size-7" aria-hidden="true" />
              </div>
              {/* Extract with Children for custom rendering options */}
              {isDragActive ? (
                <FileInputActiveContent>
                  <p className="text-muted-foreground font-medium">
                    Legen Sie die Dateien hier ab
                  </p>
                </FileInputActiveContent>
              ) : (
                <FileInputContent>
                  <p className="text-muted-foreground font-medium">
                    <span className="hidden sm:block">
                      Ziehen Sie Dateien hierher und legen Sie sie dort ab, oder klicken
                      Sie, um Dateien auszuwählen
                    </span>
                    <span className="sm:hidden">
                      Tippen Sie hier, um Dateien auszuwählen
                    </span>
                  </p>
                  <p className="text-muted-foreground/70 text-sm">
                    Sie können
                    {maxfiles > 1
                      ? ` ${maxfiles === Infinity ? "multiple" : maxfiles}
                        Dateien (mit jeweils bis zu ${formatBytes(maxsize)}) `
                      : ` eine Datei mit bis zu ${formatBytes(maxsize)}`}
                    hochladen
                  </p>
                </FileInputContent>
              )}
            </div>
          </div>
        )}
      </Dropzone>
      {files?.length ? (
        <ScrollArea className="h-fit w-full px-3">
          <div className="max-h-48 space-y-4">
            {files?.map((file, index) => (
              <FileInputCard
                key={index}
                file={file}
                onRemove={() => onValueChange(files.filter((_, i) => i !== index))}
              />
            ))}
          </div>
        </ScrollArea>
      ) : null}
    </div>
  );
});
FileInput.displayName = "FileInput";

const FileInputCard = React.forwardRef<HTMLDivElement, FileCardProps>(
  ({ file, onRemove, ...props }, ref) => {
    const [preview, setPreview] = React.useState<string>();

    React.useEffect(() => {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }, [file]);

    return (
      <div className="relative flex items-center space-x-4" {...props} ref={ref}>
        <div className="flex flex-1 space-x-4">
          {preview ? (
            <img
              src={preview}
              alt={file.name}
              width={48}
              height={48}
              loading="lazy"
              className="aspect-square shrink-0 rounded-md object-cover"
            />
          ) : null}
          <div className="flex w-full flex-col gap-2">
            <div className="space-y-px">
              <p className="text-foreground/80 line-clamp-1 text-sm font-medium">
                {file.name}
              </p>
              <p className="text-muted-foreground text-xs">{formatBytes(file.size)}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-7"
            onClick={onRemove}
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Datei entfernen</span>
          </Button>
        </div>
      </div>
    );
  },
);
FileInputCard.displayName = "UploadShad.FileInput.FileInputCard";

const FileInputActiveContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, ...props }, ref) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3" ref={ref} {...props}>
      {children}
    </div>
  );
});
FileInputActiveContent.displayName = "UploadShad.FileInput.FileInputActiveContent";

const FileInputContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, ...props }, ref) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3" ref={ref} {...props}>
      {children}
    </div>
  );
});
FileInputContent.displayName = "UploadShad.FileInput.FileInputContent";

export { FileInput, FileInputContent, FileInputActiveContent };
