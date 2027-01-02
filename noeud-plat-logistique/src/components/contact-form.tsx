import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const prepared = `Bonjour NOEUD PLAT,\n\nNom complet : ${name}\nTéléphone : ${phone}\n\n${message}`;
    setPreparedMessage(prepared);
    setWhatsAppUrl(`https://wa.me/22890031621?text=${encodeURIComponent(prepared)}`);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div className="mb-7 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight text-navy">Contact direct</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">Présentez votre demande.</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-navy">
            Nom complet
            <Input
              className="mt-2 font-normal"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Votre nom"
              autoComplete="name"
              required
            />
          </label>
          <label className="block text-sm font-semibold text-navy">
            Votre téléphone
            <Input
              className="mt-2 font-normal"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+228 90 00 00 00"
              autoComplete="tel"
              required
            />
          </label>
        </div>
        <label className="block text-sm font-semibold text-navy">
          Comment pouvons-nous vous aider ?
          <Textarea
            className="mt-2 font-normal"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Présentez brièvement votre demande..."
            required
          />
        </label>
        <Button type="submit" size="lg" className="w-full rounded-xl">
          Préparer mon message
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
      {whatsAppUrl && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5" role="status">
          <p className="text-sm font-semibold text-emerald-900">Votre message est prêt.</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-emerald-800">{preparedMessage}</p>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            Relire dans WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Vos informations ne sont pas enregistrées sur ce site. Le message sera préparé dans WhatsApp et vous pourrez le relire avant de l’envoyer.
      </p>
    </div>
  );
}
