"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";

interface LeadPJCardProps {
  titulo: string;
  descricao: string;
  ctaLabel?: string;
  origem: string;
  contextoResumo: string;
}

export default function LeadPJCard({
  titulo,
  descricao,
  ctaLabel = "Solicitar análise de abertura ou migração PJ",
  origem,
  contextoResumo,
}: LeadPJCardProps) {
  const partnerUrl = process.env.NEXT_PUBLIC_PARTNER_PJ_URL?.trim();
  const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP_LEAD?.replace(/\D/g, "");

  let ctaNode: React.ReactNode;

  if (partnerUrl) {
    const separator = partnerUrl.includes("?") ? "&" : "?";
    const trackedUrl = `${partnerUrl}${separator}utm_source=calculafiscal&utm_medium=calculator&utm_campaign=${encodeURIComponent(
      origem
    )}`;
    ctaNode = (
      <a
        href={trackedUrl}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    );
  } else if (whatsappRaw) {
    const msg = `Olá! Simulei meu cenário no CalculaFiscal (${contextoResumo}) e gostaria de orientação para abertura/contabilidade PJ.`;
    const waHref = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(msg)}`;
    ctaNode = (
      <a
        href={waHref}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    );
  } else {
    const contactHref = `/contato?assunto=${encodeURIComponent(
      "Cotação de Abertura de CNPJ / Contabilidade PJ"
    )}&detalhe=${encodeURIComponent(contextoResumo)}`;
    ctaNode = (
      <Link
        href={contactHref}
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <div className="no-print bg-slate-50 border border-slate-200 border-l-4 border-l-blue-700 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800">
          <Building2 className="w-4 h-4" aria-hidden="true" />
          <span>Próximo passo prático · Estrutura PJ</span>
        </div>
        <h4 className="font-bold text-sm sm:text-base text-slate-900">{titulo}</h4>
        <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
          {descricao}
        </p>
        <p className="text-[11px] text-slate-500">
          Sem cadastro obrigatório · Seus valores não são armazenados pelo CalculaFiscal.
        </p>
      </div>
      {ctaNode}
    </div>
  );
}
