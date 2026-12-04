"use client";

import * as React from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { serviceNames } from "@/lib/services-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const WHATSAPP_NUMBER = "6287780223976";

const serviceOptions = [...serviceNames, "Lainnya"];

interface WhatsAppModalProps {
  /** Text shown on the trigger button */
  triggerLabel?: string;
  /** Optional CSS classes for the trigger button */
  triggerClassName?: string;
  /** Variant of the trigger button */
  triggerVariant?: "default" | "outline" | "secondary" | "ghost";
  /** Pre-fill the service field */
  defaultService?: string;
}

export function WhatsAppModal({
  triggerLabel = "WhatsApp",
  triggerClassName,
  triggerVariant = "outline",
  defaultService = "",
}: WhatsAppModalProps) {
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [service, setService] = React.useState(defaultService);
  const [message, setMessage] = React.useState("");

  const handleSend = () => {
    const selectedService = service || "Layanan Lingkungan";
    const text = [
      `Halo! Nama saya *${name}* dari perusahaan *${company}*.`,
      `Saya tertarik untuk berkonsultasi mengenai *${selectedService}*.`,
      "",
      message ? `${message}` : "",
    ]
      .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
      .join("\n")
      .trim();

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
    setOpen(false);
  };

  const isValid = name.trim().length > 0 && company.trim().length > 0;

  return (
    <>
      {/* Trigger */}
      <Button
        variant={triggerVariant}
        className={triggerClassName}
        onClick={() => setOpen(true)}
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        {triggerLabel}
      </Button>

      {/* Backdrop + Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-background text-foreground border rounded-2xl shadow-2xl w-full max-w-md p-6 relative animate-in fade-in-0 zoom-in-95 duration-200">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
              </div>
              <div>
                <h2 className="font-semibold text-lg leading-tight">
                  Hubungi via WhatsApp
                </h2>
                <p className="text-sm text-muted-foreground">
                  Isi form untuk memulai percakapan
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="wa-name">
                  Nama <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="wa-name"
                  placeholder="Nama lengkap Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="wa-company">
                  Nama Perusahaan <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="wa-company"
                  placeholder="PT Contoh Indonesia"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="wa-service">Nama Layanan</Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger id="wa-service">
                    <SelectValue placeholder="Pilih layanan yang diminati" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="wa-message">Pesan</Label>
                <Textarea
                  id="wa-message"
                  placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
                  className="min-h-25 resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {/* Preview */}
              {isValid && (
                <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground leading-relaxed border">
                  <p className="font-medium text-foreground mb-1">
                    Pratinjau pesan:
                  </p>
                  <p>
                    Halo! Nama saya <strong>{name}</strong> dari perusahaan{" "}
                    <strong>{company}</strong>.{" "}
                    {service && (
                      <>
                        Saya tertarik untuk berkonsultasi mengenai{" "}
                        <strong>{service}</strong>.
                      </>
                    )}
                    {message && (
                      <>
                        {"\n\n"}
                        {message}
                      </>
                    )}
                  </p>
                </div>
              )}

              <Button
                onClick={handleSend}
                disabled={!isValid}
                className="w-full bg-[#25D366] hover:bg-[#1da955] text-white"
                size="lg"
              >
                <Send className="mr-2 h-4 w-4" />
                Kirim Pesan
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
