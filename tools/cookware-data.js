/* Safe cookware finder — product data
 *
 * SOURCING RULES (do not break these):
 *  - `disclosureUrl` must be the brand's own California AB 1200 materials disclosure page,
 *    as located by Defend Our Health's July 2026 review of 200+ cookware brands.
 *  - `status` describes what the disclosure SAYS, never whether a pan is "safe".
 *  - If a spec could not be confirmed on the manufacturer's own page, use null.
 *    Null renders as "not verified". Never guess.
 *
 * status values:
 *   "no-pfas"        Brand filed a disclosure and it reports no intentionally added PFAS.
 *   "not-listed"     Brand filed a disclosure naming specific PFAS-containing lines;
 *                    this product's line is not among them.
 *   "unverified-no"  Brand states no PFAS, but no AB 1200 disclosure could be located.
 *   "pfas"           This product's line is named in the brand's own PFAS disclosure.
 *   "unclear"        Could not be determined either way.
 *
 * Brand-level disclosure status last checked: 2026-08-11 (directory data as of end of June 2026).
 */

window.COOKWARE_UPDATED = "2026-08-12";

/* Categories drive the filter UI. `sizes` lists the size buckets shown as chips
 * when that category is in play; `specs` lists which spec fields are meaningful.
 * Adding a category here and tagging products with it is all a new category needs. */
window.COOKWARE_CATEGORIES = {
  "Skillet":   { sizes: [["10", "10 inch"], ["12", "12 inch"]],
                 specs: ["oven", "induction", "dishwasher"] },
  "Air fryer": { sizes: [["small", "Up to 4 qt"], ["medium", "5 to 7 qt"], ["large", "8 qt and up"]],
                 specs: ["basket", "dishwasher"] }
};

window.COOKWARE = [
  /* ---------- Cast iron ---------- */
  {
    id: "lodge-10",
    brand: "Lodge", brandUrl: "https://www.lodgecastiron.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "10.25\"", sizeClass: 10,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Lodge's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.lodgecastiron.com/pages/california-disclosure",
    oven: null, ovenNote: "No coating to break down; bare cast iron has no stated oven limit.",
    induction: true, dishwasher: false, price: "under50"
  },
  {
    id: "lodge-12",
    brand: "Lodge", brandUrl: "https://www.lodgecastiron.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "12\"", sizeClass: 12,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Lodge's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.lodgecastiron.com/pages/california-disclosure",
    oven: null, ovenNote: "No coating to break down; bare cast iron has no stated oven limit.",
    induction: true, dishwasher: false, price: "under50"
  },
  {
    id: "smithey-10",
    brand: "Smithey Ironware", brandUrl: "https://smithey.com/",
    category: "Skillet",
    product: "No. 10 Skillet", size: "10\"", sizeClass: 10,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Smithey's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://smithey.com/pages/ab1200",
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "smithey-12",
    brand: "Smithey Ironware", brandUrl: "https://smithey.com/",
    category: "Skillet",
    product: "No. 12 Skillet", size: "12\"", sizeClass: 12,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Smithey's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://smithey.com/pages/ab1200",
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "200plus"
  },
  {
    id: "finex-10",
    brand: "Finex", brandUrl: "https://www.finexusa.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "10\"", sizeClass: 10,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Finex's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.finexusa.com/pages/california-ab-1200-disclosure",
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "finex-12",
    brand: "Finex", brandUrl: "https://www.finexusa.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "12\"", sizeClass: 12,
    material: "Cast iron", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Finex's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.finexusa.com/pages/california-ab-1200-disclosure",
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "200plus"
  },
  {
    id: "field-8",
    brand: "Field Company", brandUrl: "https://fieldcompany.com/",
    category: "Skillet",
    product: "No. 8 Cast Iron Skillet", size: "10.25\"", sizeClass: 10,
    material: "Cast iron", surface: "Bare metal",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. A disclosure may not be required if the brand adds none of the listed chemicals.",
    disclosureUrl: null,
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "field-10",
    brand: "Field Company", brandUrl: "https://fieldcompany.com/",
    category: "Skillet",
    product: "No. 10 Cast Iron Skillet", size: "11.6\"", sizeClass: 12,
    material: "Cast iron", surface: "Bare metal",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. A disclosure may not be required if the brand adds none of the listed chemicals.",
    disclosureUrl: null,
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "stargazer-105",
    brand: "Stargazer", brandUrl: "https://stargazercastiron.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "10.5\"", sizeClass: 10,
    material: "Cast iron", surface: "Bare metal",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. A disclosure may not be required if the brand adds none of the listed chemicals.",
    disclosureUrl: null,
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "stargazer-12",
    brand: "Stargazer", brandUrl: "https://stargazercastiron.com/",
    category: "Skillet",
    product: "Cast Iron Skillet", size: "12\"", sizeClass: 12,
    material: "Cast iron", surface: "Bare metal",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. A disclosure may not be required if the brand adds none of the listed chemicals.",
    disclosureUrl: null,
    oven: null, ovenNote: "Bare cast iron; no stated oven limit.",
    induction: true, dishwasher: false, price: "100to199"
  },

  /* ---------- Carbon steel ---------- */
  {
    id: "madein-cs-10",
    brand: "Made In", brandUrl: "https://madeincookware.com/",
    category: "Skillet",
    product: "Seasoned Carbon Steel Frying Pan", size: "10\"", sizeClass: 10,
    material: "Carbon steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Made In's disclosure names its non stick lines (frying pan, saute pan, saucepan, rondeau, saucier, stock pot). Carbon steel is not among the lines listed.",
    disclosureUrl: "https://madeincookware.com/pages/ab-1200",
    oven: 1200, induction: true, dishwasher: false, price: "50to99"
  },
  {
    id: "madein-cs-12",
    brand: "Made In", brandUrl: "https://madeincookware.com/",
    category: "Skillet",
    product: "Seasoned Carbon Steel Frying Pan", size: "12\"", sizeClass: 12,
    material: "Carbon steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Made In's disclosure names its non stick lines. Carbon steel is not among the lines listed.",
    disclosureUrl: "https://madeincookware.com/pages/ab-1200",
    oven: 1200, induction: true, dishwasher: false, price: "50to99"
  },
  {
    id: "lodge-cs-12",
    brand: "Lodge", brandUrl: "https://www.lodgecastiron.com/",
    category: "Skillet",
    product: "Seasoned Carbon Steel Skillet", size: "12\"", sizeClass: 12,
    material: "Carbon steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Lodge's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.lodgecastiron.com/pages/california-disclosure",
    oven: null, ovenNote: "Bare carbon steel; no stated oven limit.",
    induction: true, dishwasher: false, price: "under50"
  },
  {
    id: "merten-cs-12",
    brand: "Merten and Storck", brandUrl: "https://www.greenpan.us/collections/merten-x-storck",
    category: "Skillet",
    product: "Carbon Steel Frying Pan", size: "12\"", sizeClass: 12,
    material: "Carbon steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Covered by GreenPan's California disclosure, which reports no intentionally added PFAS.",
    disclosureUrl: "https://www.greenpan.us/pages/california-ab1200-disclosure",
    oven: null, ovenNote: "Bare carbon steel; no stated oven limit.",
    induction: true, dishwasher: false, price: "under50"
  },
  {
    id: "misen-cs-12",
    brand: "Misen", brandUrl: "https://misen.com/",
    category: "Skillet",
    product: "Carbon Steel Pan", size: "12\"", sizeClass: 12,
    material: "Carbon steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Misen's disclosure reports no intentionally added PFAS in current products. Its traditional nonstick line contained PFAS and was discontinued on 31 December 2024.",
    disclosureUrl: "https://misen.shop/pages/disclosures",
    oven: null, ovenNote: "Bare carbon steel; no stated oven limit.",
    induction: true, dishwasher: false, price: "50to99"
  },
  {
    id: "debuyer-mineralb-102",
    brand: "de Buyer", brandUrl: "https://www.debuyer-usa.com/",
    category: "Skillet",
    product: "Mineral B Carbon Steel Fry Pan", size: "10.2\"", sizeClass: 10,
    material: "Carbon steel", surface: "Bare metal",
    status: "unclear",
    statusNote: "No California disclosure page could be located and no clear public statement on intentionally added PFAS was found.",
    disclosureUrl: null,
    oven: null, ovenNote: "Bare carbon steel; no stated oven limit.",
    induction: true, dishwasher: false, price: "50to99"
  },

  /* ---------- Stainless steel ---------- */
  {
    id: "allclad-d3-10",
    brand: "All-Clad", brandUrl: "https://www.all-clad.com/",
    category: "Skillet",
    product: "D3 Stainless Fry Pan", size: "10\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "All-Clad's disclosure names its nonstick lines, including \"D3 Stainless Nonstick\". The uncoated D3 Stainless fry pan is not among the lines listed.",
    disclosureUrl: "https://www.all-clad.com/aboutnonstick",
    oven: 600, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "allclad-d3-12",
    brand: "All-Clad", brandUrl: "https://www.all-clad.com/",
    category: "Skillet",
    product: "D3 Stainless Fry Pan", size: "12\"", sizeClass: 12,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "All-Clad's disclosure names its nonstick lines, including \"D3 Stainless Nonstick\". The uncoated D3 Stainless fry pan is not among the lines listed.",
    disclosureUrl: "https://www.all-clad.com/aboutnonstick",
    oven: 600, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "madein-ss-10",
    brand: "Made In", brandUrl: "https://madeincookware.com/",
    category: "Skillet",
    product: "Stainless Clad Frying Pan", size: "10\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Made In's disclosure names its non stick lines. Stainless Clad is not among them, and the product page states the line is made without PFAS, PFOA or PTFE.",
    disclosureUrl: "https://madeincookware.com/pages/ab-1200",
    oven: 800, induction: true, dishwasher: true, dishwasherNote: "Dishwasher safe, hand wash preferred.",
    price: "100to199"
  },
  {
    id: "madein-ss-12",
    brand: "Made In", brandUrl: "https://madeincookware.com/",
    category: "Skillet",
    product: "Stainless Clad Frying Pan", size: "12\"", sizeClass: 12,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Made In's disclosure names its non stick lines. Stainless Clad is not among them, and the product page states the line is made without PFAS, PFOA or PTFE.",
    disclosureUrl: "https://madeincookware.com/pages/ab-1200",
    oven: 800, induction: true, dishwasher: true, dishwasherNote: "Dishwasher safe, hand wash preferred.",
    price: "100to199"
  },
  {
    id: "heritage-105",
    brand: "Heritage Steel", brandUrl: "https://www.heritagesteel.us/",
    category: "Skillet",
    product: "Titanium Series Fry Pan (316Ti)", size: "10.5\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Heritage Steel's California disclosure reports no intentionally added PFAS; the brand states its cookware is made without PFAS, PTFE, ceramic sol-gel, lead or cadmium.",
    disclosureUrl: "https://www.heritagesteel.us/pages/disclosures",
    oven: 800, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "misen-ss-10",
    brand: "Misen", brandUrl: "https://misen.com/",
    category: "Skillet",
    product: "5-Ply Stainless Skillet", size: "10\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Misen's disclosure reports no intentionally added PFAS in current products.",
    disclosureUrl: "https://misen.shop/pages/disclosures",
    oven: null, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "misen-ss-12",
    brand: "Misen", brandUrl: "https://misen.com/",
    category: "Skillet",
    product: "5-Ply Stainless Skillet", size: "12\"", sizeClass: 12,
    material: "Stainless steel", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Misen's disclosure reports no intentionally added PFAS in current products.",
    disclosureUrl: "https://misen.shop/pages/disclosures",
    oven: null, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "tramontina-tri-10",
    brand: "Tramontina", brandUrl: "https://www.tramontina.com/",
    category: "Skillet",
    product: "Tri-Ply Clad Fry Pan", size: "10\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Tramontina's disclosure says anything nonstick may contain PFAS and directs shoppers to check specific products. Tri-Ply Clad is uncoated stainless, not a nonstick line.",
    disclosureUrl: "https://tramontina.zendesk.com/hc/en-us/articles/12403339967763-Chemicals-Disclosure",
    oven: 500, induction: true, dishwasher: true, price: "under50"
  },
  {
    id: "tramontina-tri-12",
    brand: "Tramontina", brandUrl: "https://www.tramontina.com/",
    category: "Skillet",
    product: "Tri-Ply Clad Fry Pan", size: "12\"", sizeClass: 12,
    material: "Stainless steel", surface: "Bare metal",
    status: "not-listed",
    statusNote: "Tramontina's disclosure says anything nonstick may contain PFAS and directs shoppers to check specific products. Tri-Ply Clad is uncoated stainless, not a nonstick line.",
    disclosureUrl: "https://tramontina.zendesk.com/hc/en-us/articles/12403339967763-Chemicals-Disclosure",
    oven: 500, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "360-105",
    brand: "360 Cookware", brandUrl: "https://www.360cookware.com/",
    category: "Skillet",
    product: "Stainless Steel Fry Pan", size: "10.5\"", sizeClass: 10,
    material: "Stainless steel", surface: "Bare metal",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. A disclosure may not be required if the brand adds none of the listed chemicals.",
    disclosureUrl: null,
    oven: null, induction: true, dishwasher: true, price: "100to199"
  },

  /* ---------- Ceramic coated ---------- */
  {
    id: "caraway-105",
    brand: "Caraway", brandUrl: "https://www.carawayhome.com/",
    category: "Skillet",
    product: "Ceramic Fry Pan", size: "10.5\"", sizeClass: 10,
    material: "Ceramic coated", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "Caraway's California disclosure reports no intentionally added PFAS. The brand states the coating is made without PTFE, PFOA, lead or cadmium.",
    disclosureUrl: "https://www.carawayhome.com/ca-ab1200",
    oven: 550, induction: true, dishwasher: false, dishwasherNote: "Hand wash recommended by the brand.",
    price: "50to99"
  },
  {
    id: "greenpan-valencia-10",
    brand: "GreenPan", brandUrl: "https://www.greenpan.us/",
    category: "Skillet",
    product: "Valencia Pro Ceramic Nonstick Frypan", size: "10\"", sizeClass: 10,
    material: "Ceramic coated", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "GreenPan's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.greenpan.us/pages/california-ab1200-disclosure",
    oven: 600, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "greenpan-valencia-12",
    brand: "GreenPan", brandUrl: "https://www.greenpan.us/",
    category: "Skillet",
    product: "Valencia Pro Ceramic Nonstick Frypan", size: "12\"", sizeClass: 12,
    material: "Ceramic coated", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "GreenPan's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.greenpan.us/pages/california-ab1200-disclosure",
    oven: 600, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "ourplace-alwayspan-105",
    brand: "Our Place", brandUrl: "https://fromourplace.com/",
    category: "Skillet",
    product: "Always Pan 2.0 (ceramic nonstick)", size: "10.5\"", sizeClass: 10,
    material: "Ceramic coated", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "Our Place's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://fromourplace.com/pages/ab1200",
    oven: 450, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "bluediamond-12",
    brand: "Blue Diamond", brandUrl: "https://bluediamondshopping.com/",
    category: "Skillet",
    product: "Ceramic Nonstick Frypan", size: "12\"", sizeClass: 12,
    material: "Ceramic coated", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "Blue Diamond's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://bluediamondshopping.com/pages/california-ab1200-disclosure",
    oven: null, induction: true, dishwasher: true, price: "under50"
  },

  /* ---------- Coating-free titanium and pure ceramic ---------- */
  {
    id: "ourplace-titanium-106",
    brand: "Our Place", brandUrl: "https://fromourplace.com/",
    category: "Skillet",
    product: "Titanium Always Pan Pro", size: "10.6\"", sizeClass: 10,
    material: "Titanium", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Our Place's California disclosure reports no intentionally added PFAS. This line has no coating at all; the nonstick effect comes from a pattern pressed into the titanium.",
    disclosureUrl: "https://fromourplace.com/pages/ab1200",
    oven: 1000, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "xtrema-10",
    brand: "Xtrema", brandUrl: "https://xtrema.com/",
    category: "Skillet",
    product: "Traditions Skillet (100% ceramic)", size: "10\"", sizeClass: 10,
    material: "Pure ceramic", surface: "Ceramic body",
    status: "no-pfas",
    statusNote: "Xtrema's California disclosure reports no intentionally added PFAS. The pan is ceramic all the way through rather than a coating over metal.",
    disclosureUrl: "https://xtrema.com/pages/california-ab-1200",
    oven: null, ovenNote: "Ceramic body; the brand states it tolerates extreme heat but warns against thermal shock.",
    induction: false, inductionNote: "Not induction compatible on its own; the brand suggests a heat diffuser.",
    dishwasher: true, price: "50to99"
  },

  /* ---------- Hybrid, status contested ---------- */
  {
    id: "hexclad-12",
    brand: "HexClad", brandUrl: "https://hexclad.com/",
    category: "Skillet",
    product: "Hybrid Frying Pan", size: "12\"", sizeClass: 12,
    material: "Hybrid", surface: "Unclear",
    status: "unverified-no",
    statusNote: "No California disclosure page could be located. HexClad now markets a proprietary ceramic coating it describes as PTFE-free, but earlier versions of these pans were widely reported to use PTFE. Worth reading the brand's own current wording before buying.",
    disclosureUrl: null,
    oven: null, induction: true, dishwasher: true, price: "100to199"
  },

  /* ---------- Lines the brand's own disclosure names as containing PFAS ---------- */
  {
    id: "allclad-ha1-10",
    brand: "All-Clad", brandUrl: "https://www.all-clad.com/",
    category: "Skillet",
    product: "HA1 Hard Anodized Nonstick Fry Pan", size: "10\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"HA1 (hard anodized) Nonstick\" is named in All-Clad's own PFAS disclosure.",
    disclosureUrl: "https://www.all-clad.com/aboutnonstick",
    oven: 500, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "allclad-ha1-12",
    brand: "All-Clad", brandUrl: "https://www.all-clad.com/",
    category: "Skillet",
    product: "HA1 Hard Anodized Nonstick Fry Pan", size: "12\"", sizeClass: 12,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"HA1 (hard anodized) Nonstick\" is named in All-Clad's own PFAS disclosure.",
    disclosureUrl: "https://www.all-clad.com/aboutnonstick",
    oven: 500, induction: true, dishwasher: true, price: "50to99"
  },
  {
    id: "madein-procoat-10",
    brand: "Made In", brandUrl: "https://madeincookware.com/",
    category: "Skillet",
    product: "ProCoat Non Stick Frying Pan", size: "10\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Non Stick Frying Pan\" is named in Made In's own PFAS disclosure. ProCoat is the brand's PTFE-based coating; its separate CeramiClad line is marketed as PFAS-free.",
    disclosureUrl: "https://madeincookware.com/pages/ab-1200",
    oven: 500, induction: true, dishwasher: false, price: "100to199"
  },
  {
    id: "scanpan-classic-induction-1025",
    brand: "ScanPan", brandUrl: "https://www.scanpan.com/",
    category: "Skillet",
    product: "Classic Induction Fry Pan (STRATANIUM)", size: "10.25\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "STRATANIUM pans in the Classic Induction line are named in ScanPan's own PFAS disclosure.",
    disclosureUrl: "https://www.scanpan.com/declaration",
    oven: 500, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "swissdiamond-xd-1025",
    brand: "Swiss Diamond", brandUrl: "https://swissdiamond.com/",
    category: "Skillet",
    product: "XD Induction Nonstick Fry Pan", size: "10.25\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Nonstick pan bases in the XD Induction line are named in Swiss Diamond's own PFAS disclosure.",
    disclosureUrl: "https://swissdiamond.com/pages/consumer-right-to-know-disclosure",
    oven: 500, induction: true, dishwasher: true, price: "100to199"
  },
  {
    id: "tfal-ultimate-ha-12",
    brand: "T-fal", brandUrl: "https://www.t-fal.com/",
    category: "Skillet",
    product: "Ultimate Hard Anodized Nonstick Fry Pan", size: "12\"", sizeClass: 12,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Ultimate Hard Anodized\" is named in T-fal's own PFAS disclosure.",
    disclosureUrl: "https://www.t-fal.com/ab1200",
    oven: 400, induction: true, dishwasher: true, price: "under50"
  },
  {
    id: "calphalon-nonstick-10",
    brand: "Calphalon", brandUrl: "https://www.calphalon.com/",
    category: "Skillet",
    product: "Nonstick Fry Pan", size: "10\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Calphalon Nonstick Cookware\" is named in Calphalon's own PFAS disclosure.",
    disclosureUrl: "https://www.calphalon.com/product-disclosures.html",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "lecreuset-tns-10",
    brand: "Le Creuset", brandUrl: "https://www.lecreuset.com/",
    category: "Skillet",
    product: "Toughened Nonstick PRO Fry Pan", size: "10\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Le Creuset's disclosure states many nonstick items contain PFAS and directs shoppers to search specific products.",
    disclosureUrl: "https://www.lecreuset.com/chemical-disclosures-for-cookware.html",
    oven: 500, induction: true, dishwasher: true, price: "100to199"
  },

  /* ==================== AIR FRYERS ====================
   * Added 2026-08-12. This category is where the product-level layer earns its keep:
   * air fryer disclosures are filed by MODEL NUMBER, and several brands sell
   * near-identical model numbers with different coatings. Cosori's TurboBlaze is the
   * clearest case—CAF-DC601 and CAF-DC601-C are the same pan to a shopper's eye.
   * `basket` replaces `material` framing here; oven/induction don't apply. */

  /* ---------- Brands whose filing reports no PFAS ---------- */
  {
    id: "breville-smart-oven-air",
    brand: "Breville", brandUrl: "https://www.breville.com/en-us",
    category: "Air fryer",
    product: "Smart Oven Air Fryer Pro", size: "1 cu ft oven", sizeClass: "large",
    material: "Stainless steel", basket: "Stainless steel rack and pan", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Breville's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.breville.com/us/en/learn-more/product-chemical-disclosure.html",
    oven: null, induction: null, dishwasher: null, price: "200plus"
  },
  {
    id: "breville-joule-oven-air",
    brand: "Breville", brandUrl: "https://www.breville.com/en-us",
    category: "Air fryer",
    product: "Joule Oven Air Fryer Pro", size: "0.8 cu ft oven", sizeClass: "large",
    material: "Stainless steel", basket: "Stainless steel rack and pan", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Breville's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.breville.com/us/en/learn-more/product-chemical-disclosure.html",
    oven: null, induction: null, dishwasher: null, price: "200plus"
  },
  {
    id: "greenpan-bistro-air",
    brand: "GreenPan", brandUrl: "https://www.greenpan.us/",
    category: "Air fryer",
    product: "Bistro Clear View Air Fryer", size: "6 qt", sizeClass: "medium",
    material: "Ceramic coated", basket: "Ceramic nonstick", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "GreenPan's California disclosure reports no intentionally added PFAS. The brand states its ceramic coating contains no PTFE, PFOA or other PFAS.",
    disclosureUrl: "https://www.greenpan.us/pages/california-ab1200-disclosure",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "ourplace-wonder-oven",
    brand: "Our Place", brandUrl: "https://fromourplace.com/",
    category: "Air fryer",
    product: "Wonder Oven", size: "Countertop oven", sizeClass: "medium",
    material: "Ceramic coated", basket: "Ceramic nonstick tray", surface: "Ceramic coating",
    status: "no-pfas",
    statusNote: "Our Place's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://fromourplace.com/pages/ab1200",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "tovala-smart-oven",
    brand: "Tovala", brandUrl: "https://www.tovala.com/",
    category: "Air fryer",
    product: "Smart Oven Pro (air fry mode)", size: "Countertop oven", sizeClass: "large",
    material: "Stainless steel", basket: "Stainless steel rack", surface: "Bare metal",
    status: "no-pfas",
    statusNote: "Tovala's California disclosure reports no intentionally added PFAS.",
    disclosureUrl: "https://www.tovala.com/AB1200",
    oven: null, induction: null, dishwasher: null, price: "200plus"
  },

  /* ---------- The model-number trap ---------- */
  {
    id: "cosori-turboblaze-ptfe",
    brand: "Cosori", brandUrl: "https://cosori.com/",
    category: "Air fryer",
    product: "TurboBlaze 6.0-Qt (model CAF-DC601)", size: "6 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Cosori's filing discloses PTFE on a list of air fryer models. Note the brand markets this line's coating as \"premium ceramic\" while the filing for the CAF-DC601 variant lists PTFE. Check the exact model number, not the product name.",
    disclosureUrl: "https://cosori.com/pages/state-cookware-disclosures",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "cosori-turboblaze-ceramic",
    brand: "Cosori", brandUrl: "https://cosori.com/",
    category: "Air fryer",
    product: "TurboBlaze 6.0-Qt ceramic (model CAF-DC601-C)", size: "6 qt", sizeClass: "medium",
    material: "Ceramic coated", basket: "Ceramic nonstick", surface: "Ceramic coating",
    status: "unclear",
    statusNote: "Sold under the same product name as the PTFE version above, distinguished only by the \"-C\" suffix. Cosori's filing covers models individually, so confirm this exact model number appears the way you expect before buying. This is the single easiest mistake to make in this category.",
    disclosureUrl: "https://cosori.com/pages/state-cookware-disclosures",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "cosori-iconic",
    brand: "Cosori", brandUrl: "https://cosori.com/",
    category: "Air fryer",
    product: "Iconic Smart Air Fryer (model CAF-SE601S)", size: "6.5 qt", sizeClass: "medium",
    material: "Stainless steel", basket: "Stainless steel with ceramic coating", surface: "Ceramic coating",
    status: "not-listed",
    statusNote: "Cosori's filing discloses PTFE on a list of air fryer models. This one is marketed explicitly as PFAS-free with a stainless basket, and carries the brand's most specific PFAS-free wording. Confirm the model number against the filing—Cosori sells near-identical numbers with different coatings.",
    disclosureUrl: "https://cosori.com/pages/state-cookware-disclosures",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },

  /* ---------- Named in the brand's own filing ---------- */
  {
    id: "instant-vortex-6",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Vortex 6Qt Air Fryer", size: "6 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"6Qt Vortex Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "instant-vortex-plus-6",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Vortex Plus 6QT Air Fryer", size: "6 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"6QT Vortex Plus Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "instant-vortex-plus-dual-8",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Vortex Plus Dual Basket 8Qt", size: "8 qt", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"8Qt Vortex Plus Dual Basket Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "instant-vortex-pro-10",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Vortex Pro 10Qt Air Fryer Oven", size: "10 qt", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"10Qt Vortex Pro Air Fryer Oven\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "instant-essentials-4",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Essentials 4Qt Air Fryer", size: "4 qt", sizeClass: "small",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"4Qt Essentials Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "instant-vortex-trizone-9",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Vortex Tri-Zone 9Qt Air Fryer", size: "9 qt", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"9qt Instant Vortex Tri-Zone Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "instant-duo-crisp-6",
    brand: "Instant Pot", brandUrl: "https://instantpot.com/",
    category: "Air fryer",
    product: "Duo Crisp 6QT Multicooker + Air Fryer", size: "6 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"6QT DUO Crisp Multicooker + Air Fryer\" is named in Instant Pot's own PFAS disclosure.",
    disclosureUrl: "https://instantpot.com/pages/cookwarechemicaldisclosures",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "beautiful-6qt",
    brand: "Beautiful by Drew Barrymore", brandUrl: "https://beautifulbydrew.com/",
    category: "Air fryer",
    product: "6QT Air Fryer", size: "6 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "The 6QT Air Fryer is named by model number in the brand's own PFAS disclosure.",
    disclosureUrl: "https://beautifulbydrew.com/pages/california-ab1200",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "beautiful-9qt",
    brand: "Beautiful by Drew Barrymore", brandUrl: "https://beautifulbydrew.com/",
    category: "Air fryer",
    product: "9QT Air Fryer", size: "9 qt", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "The 9QT Air Fryer is named by model number in the brand's own PFAS disclosure.",
    disclosureUrl: "https://beautifulbydrew.com/pages/california-ab1200",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "beautiful-air-fry-toaster",
    brand: "Beautiful by Drew Barrymore", brandUrl: "https://beautifulbydrew.com/",
    category: "Air fryer",
    product: "Air Fry Toaster Oven", size: "Countertop oven", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "The Air Fry Toaster Oven is named by model number in the brand's own PFAS disclosure.",
    disclosureUrl: "https://beautifulbydrew.com/pages/california-ab1200",
    oven: null, induction: null, dishwasher: null, price: "50to99"
  },
  {
    id: "nutribullet-magic-air",
    brand: "Nutribullet", brandUrl: "https://www.nutribullet.com/",
    category: "Air fryer",
    product: "Magic Bullet Air Fryer", size: "Compact", sizeClass: "small",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Magic Bullet Air Fryer\" is named in Nutribullet's own PFAS disclosure.",
    disclosureUrl: "http://nutribullet.com/ab1200/",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "nutricook-mini",
    brand: "NutriCook", brandUrl: "https://nutricookworld.com/en-us",
    category: "Air fryer",
    product: "Air Fryer Mini", size: "Compact", sizeClass: "small",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Air Fryer Mini\" is named in NutriCook's own PFAS disclosure.",
    disclosureUrl: "https://nutricookworld.com/en-us/pages/california-ab-1200-disclosure",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "nutricook-vision3",
    brand: "NutriCook", brandUrl: "https://nutricookworld.com/en-us",
    category: "Air fryer",
    product: "Air Fryer 3 Vision", size: "Mid-size", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "\"Air Fryer 3 Vision\" is named in NutriCook's own PFAS disclosure.",
    disclosureUrl: "https://nutricookworld.com/en-us/pages/california-ab-1200-disclosure",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "beelicious-baf802",
    brand: "Beelicious", brandUrl: "https://beelicious.shop/",
    category: "Air fryer",
    product: "32QT Extra Large Air Fryer (BAF-802)", size: "32 qt", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Model BAF-802 is named in Beelicious's own PFAS disclosure.",
    disclosureUrl: "https://beelicious.shop/pages/california-ab-1200",
    oven: null, induction: null, dishwasher: null, price: "50to99"
  },
  {
    id: "elite-gourmet-eaf1010d",
    brand: "Elite Gourmet", brandUrl: "https://shopelitegourmet.com/",
    category: "Air fryer",
    product: "Electric Air Fryer (EAF1010D)", size: "Compact", sizeClass: "small",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Model EAF1010D appears in Elite Gourmet's list of air fryers disclosed to contain PFAS.",
    disclosureUrl: "https://shopelitegourmet.com/pages/california-assembly-bill-no-1200-ab1200-cookware-disclosure",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "dash-air-fryer",
    brand: "Dash", brandUrl: "https://bydash.com/",
    category: "Air fryer",
    product: "Air Fryer", size: "Compact", sizeClass: "small",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Air fryers appear in Dash's list of product types disclosed to contain PFAS.",
    disclosureUrl: "https://bydash.com/pages/ab1200",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "tasty-air-fryer",
    brand: "Tasty", brandUrl: "https://epoca.com/tasty/",
    category: "Air fryer",
    product: "Air Fryer", size: "Mid-size", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "The brand's disclosure states all its products \"may contain\" PFAS. That is the manufacturer's own wording, not a summary.",
    disclosureUrl: "https://epoca.com/tasty-info/",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },

  /* ---------- Filed, but you have to check your own model ---------- */
  {
    id: "ninja-air-fryer-pro",
    brand: "Ninja", brandUrl: "https://www.ninjakitchen.com/",
    category: "Air fryer",
    product: "Air Fryer Pro", size: "5 qt", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "unclear",
    statusNote: "Ninja's disclosure states PFAS are present in certain items manufactured in 2024 or earlier and directs you to check specific models. Manufacture date matters as much as model here, so check the filing against the unit you're buying.",
    disclosureUrl: "https://res.cloudinary.com/sharkninja-na/image/upload/v1762888614/PFAS_Data_list_102025.pdf",
    oven: null, induction: null, dishwasher: true, price: "50to99"
  },
  {
    id: "ninja-crispi",
    brand: "Ninja", brandUrl: "https://www.ninjakitchen.com/",
    category: "Air fryer",
    product: "Crispi Pro (glass containers)", size: "4 qt", sizeClass: "small",
    material: "Glass", basket: "Borosilicate glass with a silica crisper plate", surface: "Glass",
    status: "unclear",
    statusNote: "Glass containers sidestep the coating question, but the crisper plate is a separate component. Ninja's disclosure is date-dependent and model-specific, so this needs checking against your unit rather than assuming.",
    disclosureUrl: "https://res.cloudinary.com/sharkninja-na/image/upload/v1762888614/PFAS_Data_list_102025.pdf",
    oven: null, induction: null, dishwasher: true, price: "200plus"
  },
  {
    id: "hamiltonbeach-air-fryer",
    brand: "Hamilton Beach", brandUrl: "https://hamiltonbeach.com/",
    category: "Air fryer",
    product: "Air Fryer", size: "Mid-size", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "unclear",
    statusNote: "Hamilton Beach files item by item and the disclosure may label the chemical as PTFE rather than PFAS. Look up your exact model on their page.",
    disclosureUrl: "https://hamiltonbeach.com/product-formulation-information",
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "cuisinart-air-fryer-toaster",
    brand: "Cuisinart", brandUrl: "https://www.cuisinart.com/",
    category: "Air fryer",
    product: "Air Fryer Toaster Oven", size: "Countertop oven", sizeClass: "large",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "unclear",
    statusNote: "Cuisinart files item by item and some nonstick items are missing disclosure pages entirely. Check your exact model, and treat a missing page as unknown rather than clean.",
    disclosureUrl: "https://www.cuisinart.com/chemical-disclosure",
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },

  /* ---------- No filing located ---------- */
  {
    id: "typhur-sync",
    brand: "Typhur", brandUrl: "https://typhur.com/",
    category: "Air fryer",
    product: "Sync Air Fryer", size: "9 qt", sizeClass: "large",
    material: "Ceramic coated", basket: "Ceramic nonstick", surface: "Ceramic coating",
    status: "unverified-no",
    statusNote: "The brand markets this as PFAS-free ceramic, but no California disclosure page could be located and the brand does not appear in the Defend Our Health review.",
    disclosureUrl: null,
    oven: null, induction: null, dishwasher: true, price: "200plus"
  },
  {
    id: "fritaire-glass",
    brand: "Fritaire", brandUrl: "https://fritaire.com/",
    category: "Air fryer",
    product: "Self-Cleaning Glass Bowl Air Fryer", size: "5 qt", sizeClass: "medium",
    material: "Glass", basket: "Glass bowl with stainless accessories", surface: "Glass",
    status: "unverified-no",
    statusNote: "A glass bowl avoids the coating question by construction, but no California disclosure page could be located and the brand does not appear in the Defend Our Health review.",
    disclosureUrl: null,
    oven: null, induction: null, dishwasher: true, price: "100to199"
  },
  {
    id: "gourmia-air-fryer",
    brand: "Gourmia", brandUrl: "https://www.gourmia.com/",
    category: "Air fryer",
    product: "Air Fryer", size: "Mid-size", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "unclear",
    statusNote: "No California disclosure page could be located and no clear public statement on intentionally added PFAS was found.",
    disclosureUrl: null,
    oven: null, induction: null, dishwasher: true, price: "under50"
  },
  {
    id: "crockpot-air-fryer",
    brand: "Crock-Pot", brandUrl: "https://www.crock-pot.com/",
    category: "Air fryer",
    product: "Air Fryer", size: "Mid-size", sizeClass: "medium",
    material: "PTFE nonstick", basket: "PTFE nonstick", surface: "PTFE coating",
    status: "unclear",
    statusNote: "No California disclosure page could be located and no clear public statement on intentionally added PFAS was found.",
    disclosureUrl: null,
    oven: null, induction: null, dishwasher: true, price: "50to99"
  }
];
