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

window.COOKWARE_UPDATED = "2026-08-11";

window.COOKWARE = [
  /* ---------- Cast iron ---------- */
  {
    id: "lodge-10",
    brand: "Lodge", brandUrl: "https://www.lodgecastiron.com/",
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
    product: "Toughened Nonstick PRO Fry Pan", size: "10\"", sizeClass: 10,
    material: "PTFE nonstick", surface: "PTFE coating",
    status: "pfas",
    statusNote: "Le Creuset's disclosure states many nonstick items contain PFAS and directs shoppers to search specific products.",
    disclosureUrl: "https://www.lecreuset.com/chemical-disclosures-for-cookware.html",
    oven: 500, induction: true, dishwasher: true, price: "100to199"
  }
];
