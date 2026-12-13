// import { useState } from "react";
// import { Mail, MessageCircle, X } from "lucide-react";
// import { CONFIG, waLink } from "../config";
// import type { NoteLine } from "../data/Products";

// const FIELD =
//   "w-full rounded-lg border border-[#DCDCEC] bg-white px-3 py-2 text-sm text-[#12123A] placeholder:text-[#8A8CA5] focus:border-[#8E1BC4] focus:outline-none focus:ring-2 focus:ring-[#8E1BC4]/30";

// const PROJECTS = ["Big project", "Home building", "Renovation", "Other"];

// type Props = {
//   lines: NoteLine[];
//   onRemove: (id: string) => void;
//   onClear: () => void;
// };

// export default function QuoteNote({ lines, onRemove, onClear }: Props) {
//   const [ref] = useState(
//     () => "QN-" + Date.now().toString(36).toUpperCase().slice(-5),
//   );
//   const [today] = useState(() =>
//     new Date().toLocaleDateString("en-NG", {
//       day: "numeric",
//       month: "long",
//       year: "numeric",
//     }),
//   );
//   const [name, setName] = useState("");
//   const [project, setProject] = useState("");
//   const [location, setLocation] = useState("");
//   const [notes, setNotes] = useState("");

//   const empty = lines.length === 0;

//   const items = lines.map(({ product, line }, i) => {
//     const spec = line.spec.trim();
//     return `${i + 1}. ${product.name}${spec ? ` (${spec})` : ""}: ${line.qty} ${line.unit.toLowerCase()}`;
//   });

//   const details = [
//     project && `Project: ${project}`,
//     location.trim() && `Delivery location: ${location.trim()}`,
//     notes.trim() && `Notes: ${notes.trim()}`,
//     name.trim() && `Name: ${name.trim()}`,
//   ].filter(Boolean);

//   const message = [
//     `Hello ODAAB, please send me a quotation (${ref}).`,
//     "",
//     ...items,
//     ...(details.length ? ["", ...details] : []),
//   ].join("\n");

//   const mailHref = `mailto:${CONFIG.email}?subject=${encodeURIComponent(
//     `Quotation request ${ref}`,
//   )}&body=${encodeURIComponent(message)}`;

//   const btnOff = "pointer-events-none opacity-45";

//   return (
//     <aside id="quote" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
//       <div className="rounded-2xl border border-[#E4E4F0] border-t-[6px] border-t-[#8E1BC4] bg-white p-6 shadow-sm">
//         <div className="flex items-baseline justify-between gap-3">
//           <h3 className="font-['Barlow_Condensed'] text-3xl font-bold text-[#14145F]">
//             Quotation note
//           </h3>
//           <span className="font-['Barlow_Condensed'] text-lg font-semibold text-[#8E1BC4]">
//             {ref}
//           </span>
//         </div>
//         <p className="text-sm text-[#5A5C78]">{today}</p>

//         {empty ? (
//           <p className="mt-4 rounded-lg bg-[#F1F1F8] p-4 text-sm text-[#5A5C78]">
//             Nothing here yet. Press Add to quote on any product and it appears
//             in this note.
//           </p>
//         ) : (
//           <>
//             <ul className="mt-4 space-y-2 text-sm">
//               {lines.map(({ product, line }) => (
//                 <li
//                   key={product.id}
//                   className="flex items-start justify-between gap-3 border-b border-[#E4E4F0] pb-2"
//                 >
//                   <span className="text-[#12123A]">
//                     {product.name}
//                     {line.spec.trim() && (
//                       <span className="block text-xs text-[#5A5C78]">
//                         {line.spec.trim()}
//                       </span>
//                     )}
//                   </span>
//                   <span className="flex shrink-0 items-center gap-2">
//                     <span className="font-semibold text-[#14145F]">
//                       {line.qty} {line.unit.toLowerCase()}
//                     </span>
//                     <button
//                       type="button"
//                       onClick={() => onRemove(product.id)}
//                       aria-label={`Remove ${product.name}`}
//                       className="rounded p-1 text-[#5A5C78] hover:bg-[#F1F1F8] hover:text-[#E4002B]"
//                     >
//                       <X size={16} aria-hidden="true" />
//                     </button>
//                   </span>
//                 </li>
//               ))}
//             </ul>
//             <button
//               type="button"
//               onClick={onClear}
//               className="mt-2 text-xs font-semibold text-[#5A5C78] underline hover:text-[#E4002B]"
//             >
//               Clear note
//             </button>
//           </>
//         )}

//         <div className="mt-5 space-y-3">
//           <div>
//             <label htmlFor="qName" className="text-sm font-semibold text-[#12123A]">
//               Your name
//             </label>
//             <input
//               id="qName"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               autoComplete="name"
//               placeholder="e.g. Engr. Adeyemi"
//               className={`${FIELD} mt-1`}
//             />
//           </div>
//           <div>
//             <label htmlFor="qProject" className="text-sm font-semibold text-[#12123A]">
//               What are you building?
//             </label>
//             <select
//               id="qProject"
//               value={project}
//               onChange={(e) => setProject(e.target.value)}
//               className={`${FIELD} mt-1`}
//             >
//               <option value="">Select</option>
//               {PROJECTS.map((p) => (
//                 <option key={p} value={p}>
//                   {p}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label htmlFor="qLocation" className="text-sm font-semibold text-[#12123A]">
//               Delivery location
//             </label>
//             <input
//               id="qLocation"
//               value={location}
//               onChange={(e) => setLocation(e.target.value)}
//               placeholder="e.g. Ojo, Lagos"
//               className={`${FIELD} mt-1`}
//             />
//           </div>
//           <div>
//             <label htmlFor="qNotes" className="text-sm font-semibold text-[#12123A]">
//               Anything else we should know
//             </label>
//             <textarea
//               id="qNotes"
//               rows={3}
//               value={notes}
//               onChange={(e) => setNotes(e.target.value)}
//               className={`${FIELD} mt-1`}
//             />
//           </div>
//         </div>

//         <div className="mt-5 grid gap-2">
//           <a
//             href={empty ? undefined : waLink(message)}
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-disabled={empty}
//             className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#E4002B] px-5 py-3 font-bold text-white transition hover:bg-[#c40025] ${
//               empty ? btnOff : ""
//             }`}
//           >
//             <MessageCircle size={20} aria-hidden="true" />
//             Send note on WhatsApp
//           </a>
//           <a
//             href={empty ? undefined : mailHref}
//             aria-disabled={empty}
//             className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#DCDCEC] px-5 py-3 font-bold text-[#14145F] transition hover:border-[#8E1BC4] ${
//               empty ? btnOff : ""
//             }`}
//           >
//             <Mail size={18} aria-hidden="true" />
//             Email this note instead
//           </a>
//         </div>

//         <p className="mt-4 text-xs leading-relaxed text-[#5A5C78]">
//           Minimum order depends on your project, location and quantity. We
//           confirm price, quantity, location and delivery with you on WhatsApp.
//           You pay by transfer after that.
//         </p>
//       </div>
//     </aside>
//   );
// }

import { useState } from "react";
import { Mail, MessageCircle, Minus, Plus, X } from "lucide-react";
import { CONFIG, waLink } from "../config";
import type { QuoteItem } from "../data/Products";

const FIELD =
  "w-full rounded-lg border border-[#DCDCEC] bg-white px-3 py-2 text-sm text-[#12123A] placeholder:text-[#8A8CA5] focus:border-[#8E1BC4] focus:outline-none focus:ring-2 focus:ring-[#8E1BC4]/30";

const MINI =
  "flex h-7 w-7 items-center justify-center rounded-md border border-[#DCDCEC] text-[#14145F] hover:border-[#E4002B] hover:text-[#E4002B]";

const PROJECTS = ["Big project", "Home building", "Renovation", "Other"];

type Props = {
  items: QuoteItem[];
  onQty: (key: string, qty: number) => void; // qty 0 removes the line
  onClear: () => void;
};

export default function QuoteNote({ items, onQty, onClear }: Props) {
  const [ref] = useState(
    () => "QN-" + Date.now().toString(36).toUpperCase().slice(-5),
  );
  const [today] = useState(() =>
    new Date().toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  );
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const empty = items.length === 0;

  const lines = items.map(
    (it, i) =>
      `${i + 1}. ${it.name}${it.variant ? ` (${it.variant})` : ""}: ${it.qty} ${it.unit.toLowerCase()}`,
  );

  const details = [
    project && `Project: ${project}`,
    location.trim() && `Delivery location: ${location.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
    name.trim() && `Name: ${name.trim()}`,
  ].filter(Boolean);

  const message = [
    `Hello ODAAB, please send me a quotation (${ref}).`,
    "",
    ...lines,
    ...(details.length ? ["", ...details] : []),
  ].join("\n");

  const mailHref = `mailto:${CONFIG.email}?subject=${encodeURIComponent(
    `Quotation request ${ref}`,
  )}&body=${encodeURIComponent(message)}`;

  const off = "pointer-events-none opacity-45";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm text-[#5A5C78]">{today}</p>
        <span className="font-['Barlow_Condensed'] text-xl font-semibold text-[#8E1BC4]">
          {ref}
        </span>
      </div>

      {empty ? (
        <p className="mt-4 rounded-lg bg-[#F1F1F8] p-4 text-sm text-[#5A5C78]">
          Nothing here yet. Press Add to quote on any product and it appears in
          this note.
        </p>
      ) : (
        <>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((it) => (
              <li
                key={it.key}
                className="flex items-center justify-between gap-3 border-b border-[#E4E4F0] pb-2"
              >
                <span className="text-[#12123A]">
                  {it.name}
                  {it.variant && (
                    <span className="block text-xs text-[#5A5C78]">
                      {it.variant}
                    </span>
                  )}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    className={MINI}
                    aria-label={`Less ${it.name}`}
                    onClick={() => onQty(it.key, it.qty - 1)}
                  >
                    <Minus size={14} aria-hidden="true" />
                  </button>
                  <span className="min-w-[4.5rem] text-center font-semibold text-[#14145F]">
                    {it.qty} {it.unit.toLowerCase()}
                  </span>
                  <button
                    type="button"
                    className={MINI}
                    aria-label={`More ${it.name}`}
                    onClick={() => onQty(it.key, it.qty + 1)}
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQty(it.key, 0)}
                    aria-label={`Remove ${it.name}`}
                    className="ml-1 rounded p-1 text-[#5A5C78] hover:bg-[#F1F1F8] hover:text-[#E4002B]"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onClear}
            className="mt-2 text-xs font-semibold text-[#5A5C78] underline hover:text-[#E4002B]"
          >
            Clear note
          </button>
        </>
      )}

      <div className="mt-5 space-y-3">
        <div>
          <label htmlFor="qName" className="text-sm font-semibold text-[#12123A]">
            Your name
          </label>
          <input
            id="qName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder="e.g. Engr. Adeyemi"
            className={`${FIELD} mt-1`}
          />
        </div>
        <div>
          <label htmlFor="qProject" className="text-sm font-semibold text-[#12123A]">
            What are you building?
          </label>
          <select
            id="qProject"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className={`${FIELD} mt-1`}
          >
            <option value="">Select</option>
            {PROJECTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qLocation" className="text-sm font-semibold text-[#12123A]">
            Delivery location
          </label>
          <input
            id="qLocation"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Ojo, Lagos"
            className={`${FIELD} mt-1`}
          />
        </div>
        <div>
          <label htmlFor="qNotes" className="text-sm font-semibold text-[#12123A]">
            Anything else we should know
          </label>
          <textarea
            id="qNotes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${FIELD} mt-1`}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-2">
        <a
          href={empty ? undefined : waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={empty}
          className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#E4002B] px-5 py-3 font-bold text-white transition hover:bg-[#c40025] ${
            empty ? off : ""
          }`}
        >
          <MessageCircle size={20} aria-hidden="true" />
          Send note on WhatsApp
        </a>
        <a
          href={empty ? undefined : mailHref}
          aria-disabled={empty}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#DCDCEC] px-5 py-3 font-bold text-[#14145F] transition hover:border-[#8E1BC4] ${
            empty ? off : ""
          }`}
        >
          <Mail size={18} aria-hidden="true" />
          Email this note instead
        </a>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#5A5C78]">
        Minimum order depends on your project, location and quantity. We confirm
        price, quantity, location and delivery with you on WhatsApp. You pay by
        transfer after that.
      </p>
    </div>
  );
}