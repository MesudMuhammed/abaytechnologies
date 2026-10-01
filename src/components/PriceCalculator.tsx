import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calculator, Check, ChevronRight, Languages, Minus, Plus, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EXTRA_LANGUAGE_PRICE,
  EXTRA_PAGE_PRICE,
  formatBirr,
  paymentOptions,
  proServices,
  standardPages,
  websiteTypes,
} from "@/data/pricingData";

type SelectionGroupProps = {
  title: string;
  options: typeof standardPages;
  selected: string[];
  onChange: (id: string) => void;
};

const SelectionGroup = ({ title, options, selected, onChange }: SelectionGroupProps) => (
  <fieldset className="border-t border-border pt-6">
    <legend className="mb-4 font-heading text-lg font-bold">{title}</legend>
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const active = selected.includes(option.id);
        return (
          <label
            key={option.id}
            className={`flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-colors ${
              active ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/50"
            }`}
          >
            <span className="flex items-center gap-3 text-sm font-semibold">
              <input
                type="checkbox"
                checked={active}
                onChange={() => onChange(option.id)}
                className="h-4 w-4 accent-primary"
              />
              {option.name}
            </span>
            <span className="whitespace-nowrap text-xs font-bold text-primary">+{formatBirr(option.price)}</span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

const QuantityControl = ({
  id,
  label,
  value,
  max,
  unitPrice,
  icon: Icon,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  max: number;
  unitPrice: number;
  icon: typeof Languages;
  onChange: (value: number) => void;
}) => (
  <div className="flex flex-col gap-4 rounded-lg border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Icon aria-hidden="true" />
      </span>
      <div>
        <label htmlFor={id} className="block text-sm font-bold">{label}</label>
        <span className="text-xs text-muted-foreground">{formatBirr(unitPrice)} each</span>
      </div>
    </div>
    <div className="flex h-11 items-center self-end overflow-hidden rounded-md border border-border sm:self-auto">
      <Button type="button" variant="ghost" size="icon" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label={`Decrease ${label.toLowerCase()}`}>
        <Minus />
      </Button>
      <output id={id} aria-live="polite" className="w-12 text-center text-sm font-black">{value}</output>
      <Button type="button" variant="ghost" size="icon" onClick={() => onChange(Math.min(max, value + 1))} disabled={value === max} aria-label={`Increase ${label.toLowerCase()}`}>
        <Plus />
      </Button>
    </div>
  </div>
);

const PriceCalculator = () => {
  const [websiteTypeId, setWebsiteTypeId] = useState(websiteTypes[0].id);
  const [pages, setPages] = useState<string[]>(["about", "contact"]);
  const [payments, setPayments] = useState<string[]>([]);
  const [services, setServices] = useState<string[]>(["seo", "analytics", "content"]);
  const [extraPages, setExtraPages] = useState(0);
  const [languages, setLanguages] = useState(0);

  const toggle = (setValue: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setValue((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const estimate = useMemo(() => {
    const websiteType = websiteTypes.find((item) => item.id === websiteTypeId) ?? websiteTypes[0];
    const selectedItems = [
      ...standardPages.filter((item) => pages.includes(item.id)),
      ...paymentOptions.filter((item) => payments.includes(item.id)),
      ...proServices.filter((item) => services.includes(item.id)),
    ];
    const extras = extraPages * EXTRA_PAGE_PRICE;
    const translations = languages * EXTRA_LANGUAGE_PRICE;
    const total = websiteType.price + selectedItems.reduce((sum, item) => sum + item.price, 0) + extras + translations;
    return { websiteType, selectedItems, extras, translations, total };
  }, [websiteTypeId, pages, payments, services, extraPages, languages]);

  const requestDetails = [
    `Website estimate: ${formatBirr(estimate.total)}`,
    `Website type: ${estimate.websiteType.name}`,
    ...estimate.selectedItems.map((item) => item.name),
    extraPages ? `${extraPages} additional page${extraPages === 1 ? "" : "s"}` : "",
    languages ? `${languages} additional language${languages === 1 ? "" : "s"}` : "",
  ].filter(Boolean).join("\n");
  const requestUrl = `/project-request?service=${encodeURIComponent("Website Design & Development")}&budget=${encodeURIComponent(formatBirr(estimate.total))}&details=${encodeURIComponent(requestDetails)}`;

  return (
    <section id="calculator" className="scroll-mt-24 py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase text-primary">
            <Calculator className="h-4 w-4" aria-hidden="true" /> Instant estimate
          </span>
          <h2 className="font-heading text-3xl font-black md:text-5xl">Website Price Calculator</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-foreground/65 md:text-base">
            Build a website package around your needs and see an estimated price instantly.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-lg border border-border bg-card shadow-2xl lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.75fr)]">
          <div className="space-y-7 p-5 md:p-8 lg:p-10">
            <div>
              <label htmlFor="website-type" className="mb-3 block font-heading text-lg font-bold">Website type</label>
              <select
                id="website-type"
                value={websiteTypeId}
                onChange={(event) => setWebsiteTypeId(event.target.value)}
                className="h-14 w-full rounded-md border border-border bg-background px-4 text-sm font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {websiteTypes.map((option) => (
                  <option key={option.id} value={option.id}>{option.name} — {formatBirr(option.price)}</option>
                ))}
              </select>
              <p className="mt-2 text-xs text-muted-foreground">{estimate.websiteType.description}</p>
              <div className="mt-5 rounded-lg border border-primary/30 bg-primary/5 p-4" aria-live="polite">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h3 className="text-sm font-bold">Included in {formatBirr(estimate.websiteType.price)}</h3>
                  <span className="shrink-0 text-xs font-bold text-primary">Base price</span>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {estimate.websiteType.includedFeatures?.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <SelectionGroup title="Essential pages" options={standardPages} selected={pages} onChange={(id) => toggle(setPages, id)} />
            <QuantityControl id="additional-pages" label="Additional simple pages" value={extraPages} max={30} unitPrice={EXTRA_PAGE_PRICE} icon={ReceiptText} onChange={setExtraPages} />
            <SelectionGroup title="Payment systems" options={paymentOptions} selected={payments} onChange={(id) => toggle(setPayments, id)} />
            <SelectionGroup title="Professional add-ons" options={proServices} selected={services} onChange={(id) => toggle(setServices, id)} />
            <QuantityControl id="additional-languages" label="Additional local languages" value={languages} max={10} unitPrice={EXTRA_LANGUAGE_PRICE} icon={Languages} onChange={setLanguages} />
          </div>

          <aside className="border-t border-border bg-background/70 p-5 lg:border-l lg:border-t-0 lg:p-8" aria-label="Price estimate summary">
            <div className="lg:sticky lg:top-28">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground"><ReceiptText aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground">Your estimate</p>
                  <h3 className="font-heading text-xl font-black">Project summary</h3>
                </div>
              </div>

              <div className="space-y-3 border-y border-border py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">{estimate.websiteType.name}</span>
                  <span className="whitespace-nowrap font-bold">{formatBirr(estimate.websiteType.price)}</span>
                </div>
                {estimate.selectedItems.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 text-foreground/70">
                    <span className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item.name}</span>
                    <span className="whitespace-nowrap">{formatBirr(item.price)}</span>
                  </div>
                ))}
                {extraPages > 0 && <div className="flex justify-between gap-4 text-foreground/70"><span>{extraPages} additional pages</span><span>{formatBirr(estimate.extras)}</span></div>}
                {languages > 0 && <div className="flex justify-between gap-4 text-foreground/70"><span>{languages} additional languages</span><span>{formatBirr(estimate.translations)}</span></div>}
                {estimate.selectedItems.length === 0 && extraPages === 0 && languages === 0 && (
                  <p className="text-xs text-muted-foreground">Choose options to customize your website.</p>
                )}
              </div>

              <div className="py-6">
                <p className="text-xs font-bold uppercase text-muted-foreground">Estimated total</p>
                <output aria-live="polite" className="mt-1 block font-heading text-4xl font-black text-primary">{formatBirr(estimate.total)}</output>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Estimate excludes VAT. Your final quote may change after the project consultation.</p>
              </div>

              <Button asChild size="lg" className="h-14 w-full text-base font-bold">
                <Link to={requestUrl}>Request This Package <ChevronRight aria-hidden="true" /></Link>
              </Button>
              <p className="mt-4 text-center text-xs text-foreground/55">No payment required · We reply with a confirmed quote</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default PriceCalculator;