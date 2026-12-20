import { useState, useSyncExternalStore } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { trackUnavailable } from "@/lib/analytics";
import { contactFormSchema } from "@/lib/schemas";

import { Button } from "../ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
import { FileInput, UploadShad } from "../uploadshad";

const subscribe = () => () => {};
const turnstileSiteKey = "0x4AAAAAAA__yOCf1_23CO_8";
const turnstileOptions = {
  language: "de",
  size: "flexible",
  responseField: false,
} as const;

export function ContactForm() {
  const [showAttachmentsSection, setShowAttachmentsSection] = useState(false);
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const form = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      company: "",
      name: "",
      phone: "",
      email: "",
      message: "",
      attachments: [],
    },
  });

  return (
    <Form {...form}>
      <form
        method="dialog"
        noValidate
        onSubmit={form.handleSubmit(({ attachments }) => {
          trackUnavailable("contact-form", attachments.length);
          if (attachments.length)
            trackUnavailable("attachment-upload", attachments.length);
          toast.error(
            attachments.length
              ? "Das Senden von Nachrichten und Anhängen ist vorübergehend nicht verfügbar."
              : "Das Senden von Nachrichten ist vorübergehend nicht verfügbar.",
          );
        })}
        className="grid grid-cols-1 items-start gap-2 sm:grid-cols-2"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Firma (Optional)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telefon</FormLabel>
              <FormControl>
                <Input type="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Nachricht</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="mt-2 mb-4">
          <Label className="cursor-pointer">
            Ich möchte Dateien anhängen
            <Switch
              checked={showAttachmentsSection}
              onCheckedChange={setShowAttachmentsSection}
            />
          </Label>
        </div>
        {showAttachmentsSection && (
          <FormField
            control={form.control}
            name="attachments"
            render={({ field }) => (
              <FormItem className="mb-6 flex w-full flex-col items-start sm:col-span-2">
                <FormControl className="w-full">
                  <UploadShad>
                    <FileInput
                      maxfiles={5}
                      maxsize={5 * 1024 * 1024}
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  </UploadShad>
                </FormControl>
              </FormItem>
            )}
          />
        )}
        <FormItem className="min-h-[71px] sm:col-span-2">
          <Turnstile
            id="turnstile-widget"
            siteKey={turnstileSiteKey}
            options={turnstileOptions}
          />
        </FormItem>
        <Button type="submit" className="sm:col-span-2" disabled={!isHydrated}>
          Senden
        </Button>
      </form>
    </Form>
  );
}
