"use client";

import { FormEvent, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { IconArrow } from "@/components/icons";
import { siteConfig } from "@/lib/site";

const topics = [
  "Наличност",
  "Сериен механизъм",
  "Поръчка по заявка",
  "Рамков механизъм",
  "Дървени дисплеи",
  "Друго",
] as const;

const fieldClass =
  "mt-2 w-full border border-line bg-paper px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:bg-foam";

export function ContactForm() {
  const product = useSearchParams().get("produkt") ?? undefined;
  const formId = useId();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = product
      ? `Запитване: ${product}`
      : topic
        ? `Запитване: ${topic}`
        : "Запитване от сайта на МЕТМА";

    const body = [
      `Име: ${name}`,
      company ? `Фирма: ${company}` : null,
      `Телефон: ${phone}`,
      `Имейл: ${email}`,
      topic ? `Тема: ${topic}` : null,
      product ? `Продукт: ${product}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setSending(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div>
        <p className="eyebrow">Запитване</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.65rem]">
          Изпрати съобщение
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Наличност, серийни модели или поръчка по заявка — отговаряме от Пазарджик.
        </p>
      </div>

      {product ? (
        <p className="border border-line bg-mist px-4 py-3 text-sm text-ink">
          Продукт: <span className="font-medium">{product}</span>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-name`} className="text-sm font-medium">
            Име <span className="text-brand">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Име и фамилия"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-company`} className="text-sm font-medium">
            Фирма <span className="font-normal text-muted">(по желание)</span>
          </label>
          <input
            id={`${formId}-company`}
            name="company"
            autoComplete="organization"
            placeholder="Име на фирмата"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="text-sm font-medium">
            Телефон <span className="text-brand">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+359…"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="text-sm font-medium">
            Имейл <span className="text-brand">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@firma.bg"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-topic`} className="text-sm font-medium">
            Тема <span className="text-brand">*</span>
          </label>
          <select
            id={`${formId}-topic`}
            name="topic"
            required
            defaultValue={product ? "Сериен механизъм" : ""}
            className={`${fieldClass} appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236a6661' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Избери тема
            </option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-message`} className="text-sm font-medium">
            Съобщение <span className="text-brand">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            required
            rows={5}
            placeholder="Модел, количество, срок…"
            defaultValue={product ? `Интересувам се от: ${product}` : undefined}
            className={`${fieldClass} min-h-[8rem] resize-y sm:min-h-[9rem]`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="btn min-h-12 w-full justify-center gap-2 disabled:opacity-60 sm:w-auto sm:min-w-[12rem]"
        >
          {sending ? "Подготвяне…" : "Изпрати запитване"}
          {!sending ? <IconArrow className="h-4 w-4" /> : null}
        </button>
        <a
          href={siteConfig.mobileHref}
          className="inline-flex min-h-12 items-center justify-center border border-line px-5 text-sm font-medium transition hover:border-ink sm:justify-start"
        >
          {siteConfig.mobile}
        </a>
      </div>

      <p className={`text-sm leading-6 ${sent ? "text-ink" : "text-muted"}`} aria-live="polite">
        {sent
          ? `Отваря се пощенската програма с готово писмо до ${siteConfig.email}. Ако не се отвори, пишете директно на този адрес или се обадете.`
          : `Формата подготвя имейл до ${siteConfig.email}. Може и директно по телефона.`}
      </p>
    </form>
  );
}
