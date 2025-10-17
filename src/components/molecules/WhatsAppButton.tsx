"use client";

import Link from "next/link";
import { WhatsAppIcon } from "../atoms/WhatsAppIcon";
import { cn, buttonBase, buttonSizes, buttonVariants } from "@/utils/classNames";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  text?: string;
  size?: keyof typeof buttonSizes;
}

/**
 * Molecule: WhatsAppButton
 * Botón de contacto por WhatsApp con estilos reutilizables
 */
export function WhatsAppButton({ 
  phoneNumber = "1234567890",
  text = "Hablemos por WhatsApp",
  size = "lg"
}: WhatsAppButtonProps) {
  return (
    <Link
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonBase,
        buttonSizes[size],
        "gap-3",
        buttonVariants.whatsapp,
        "whitespace-nowrap"
      )}
    >
      <WhatsAppIcon className="w-6 h-6 flex-shrink-0" />
      <span className="whitespace-nowrap">{text}</span>
    </Link>
  );
}

