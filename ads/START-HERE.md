# Kastamonu scrap seller search campaign

Prepared for **Sabırlar**, located in **Kuzeykent Sanayi, Kastamonu Merkez**.

Final website: **https://kastamonuhurdaci.sabirlar.com/**  
Call/WhatsApp: **0546 510 61 72** (`+905465106172`).

These are draft advertising assets. Nothing has been uploaded to Google Ads, enabled, or assigned a budget.

## Files to use

| File | Contents |
| --- | --- |
| `AD-COPY-TR.md` | Readable Turkish copy: 8 responsive search ads, each with 15 headlines and 4 descriptions, with character counts. |
| `responsive-search-ads.csv` | The same ads in a wide CSV with numbered headline/description columns. All ads are marked Paused. |
| `keywords.csv` | 68 candidate keyword phrases, each prepared in exact and phrase match: 136 rows, grouped by seller intent and material. |
| `negative-keywords.csv` | Starter exclusions for jobs, games, tenders, vehicle incentives and explicitly irrelevant purchase intent. |
| `optional-exclusions.csv` | Material exclusions to use only if the business does not accept that material. |
| `sitelinks.csv` | Six service sitelinks with two description lines each and individual final URLs. |
| `callouts.csv` | Eight short service callouts. |
| `other-assets.json` | Call asset, business name, structured snippet values and location notes. |
| `campaign-assets.json` | Structured source data for the full ad copy. |
| `generate-assets.mjs` | Recreates the files and validates character limits and matching local landing pages. Run from any directory with `node ads/generate-assets.mjs` from the project root. |

The CSVs are prepared as organized handoff files. If using Google Ads Editor, review its import field mapping and preview before applying changes. Import ads and keywords as separate files; select/map the keyword match type field. Do not assume CSV import also creates all campaign settings, targeting, conversion actions or budgets. Callouts, snippets and sitelinks can be entered manually using the supplied values.

## Recommended structure

One Search campaign: **Sabırlar | Kastamonu Hurda | Search**.

| Ad group | Buyer/seller intent | Landing page |
| --- | --- | --- |
| Kastamonu Hurdacı | People searching for a local scrap buyer, nearby hurdacı, adresten alım or where to sell metal. Includes Kuzeykent/Sanayi local variants. | `/` |
| Bakır Hurda | Selling copper wire, pipe, lama or stripped copper. | `/hizmetler/bakir-hurda/` |
| Kablo Hurda | Selling insulated electrical and installation cable. | `/hizmetler/kablo-hurda/` |
| Demir Hurda | Selling steel/iron profiles, sheet and construction iron. | `/hizmetler/demir-hurda/` |
| Alüminyum Hurda | Selling aluminium profiles, sheet and rims. | `/hizmetler/aluminyum-hurda/` |
| Sarı ve Pirinç Hurda | Selling brass valves, taps and fittings. | `/hizmetler/sari-hurda/` |
| Toplu Hurda Alımı | Business, workshop, depot and bulk metal disposal/sale. | `/hizmetler/toplu-hurda/` |
| Hurda Fiyatı ve Teklif | Local price searches that can become quote requests. | `/hurda-fiyatlari/` |

These eight groups are an asset library, not a requirement to spread a small budget across all eight. Start with the local general group and the material groups the business wants most; enable others when the available budget and actual search demand support them. The price group can be evaluated separately because some visitors are researching rather than ready to sell.

## Intent and keyword rationale

Core: `kastamonu hurdacı`, `kastamonu hurda alımı`, `kastamonu hurda alan yerler`, `kastamonu hurda satmak`.

Local: `kastamonu merkez hurdacı`, `kuzeykent hurdacı`, `kastamonu sanayi hurdacı`, `kuzeykent sanayi hurdacı`.

Material-specific: local combinations of `bakır`, `kablo`, `demir`, `alüminyum`, `sarı`, `pirinç`, `hurda alımı`, `hurda alan` and `hurda satmak`.

The phrases are seller-intent candidates, informed by the business's actual services and current local search-result language. They are **not a measured ranking of popular queries**. No Keyword Planner account or search-volume export was available. Before assigning spend, use Keyword Planner with the Kastamonu geographic target to inspect available volume ranges, variants and forecasts. Do not attach invented search volumes or CPC estimates to this list.

Exact and phrase match are supplied as a focused starting set. They can still match close variants and related intent; review the actual search terms report after launch. Broad match terms have not been supplied by default. Do not automatically duplicate all of these into broad match.

Do not add generic `hurda`, `satmak`, `satılık`, `fiyat` or `alım` as campaign-wide negative terms: they can exclude legitimate sellers. Avoid excluding all other city names without reviewing the actual search terms: a relevant seller can mention a neighboring place or compare regional prices.

The last two rows of the starter negative list are exact-match exclusions for unqualified generic research (`hurda bakır`, `hurda demir`), explicitly marked optional. Leave those out if you want to test those queries. Optional material exclusions must also be reviewed against the actual accepted materials.

## Campaign setup notes

- **Network:** Search campaign. The assets here do not create Display, Performance Max or Video campaigns.
- **Language:** Turkish ad copy, Turkish-language targeting as the initial setup.
- **Location:** Start with Kastamonu Merkez / the actual collection area. For a strictly local service, use the location option for people **in or regularly in** the selected area, rather than people who only show interest in it. Add the other serviceable Kastamonu districts deliberately; distance and collection economics should guide the coverage. No exact pin or radius was invented for the Sanayi location.
- **Schedule:** Use the hours in which calls and WhatsApp enquiries can actually be answered. No 24/7 availability has been claimed.
- **Budget and bidding:** No amount, bid cap or CPA has been selected. Enter the actual budget in the account. Base any conversion-focused bidding on properly configured lead measurement, not just page visits or form previews.
- **Phone:** Add **+905465106172**, country **TR**, as a call asset. It is present on the landing page for verification. The digits are deliberately omitted from ad headlines/descriptions; Google’s policy directs phone promotion to call assets.
- **Business name:** `Sabırlar`. Use the supplied logo as the business logo where the account supports the asset and any required verification is complete.
- **Structured snippet:** Select the Turkish interface equivalent of **Service catalog**. Use the six service values in `other-assets.json`.
- **Sitelinks:** Use the six different service URLs. Each leads to a separate substantive page, not six fragments on the same homepage.
- **Pinning:** No headlines are pinned. Pin only if a particular message must always show; otherwise allow combinations to be tested.

## What the copy promises

The ads emphasize material-specific evaluation, location, photo enquiries, planned collection and payment after weighing/agreement. They do not claim highest prices, guaranteed prices, immediate collection, free transport, 24-hour operation or an unverified license.

## Conversion measurement

The website currently loads no Google Ads or analytics tag. Its form creates a WhatsApp message preview locally, then opens WhatsApp only when the visitor chooses. That is the requested contact flow.

Separate these events when measurement is added:

- A telephone link click: call attempt; not proof of an answered call.
- A WhatsApp link click: chat opening; not proof a message was sent.
- Preparing the message preview: an intermediate interaction; not a completed lead.
- A verified conversation or qualified enquiry: a meaningful lead outcome, if recorded by the business and measured appropriately.

The `sabirlar:contact` browser event provides `channel` and `path` as integration hooks. Add the account’s approved measurement and consent setup before using those events for reporting or bidding. No conversion ID, conversion label or tracking account was invented.

## Before enabling ads

Deploy the website, connect **kastamonuhurdaci.sabirlar.com**, and confirm HTTPS and every destination. Review the copy, phone, accepted materials and actual service coverage in Google Ads. Keep the assets paused until the campaign settings and contact response process are ready.

Website copy and asset quality can support relevance; they do not guarantee a top ad position, approval, volume or sales.

## Sources checked November 30, 2026

- [Google Ads responsive search ads](https://support.google.com/google-ads/answer/7684791): 30-character headlines, 90-character descriptions, up to 15 headlines and 4 descriptions.
- [Search campaign format requirements](https://support.google.com/google-ads/answer/17092074): asset specifications.
- [Sitelink assets](https://support.google.com/google-ads/answer/2375416): individual destinations, short text and descriptions.
- [Callout assets](https://support.google.com/google-ads/answer/6079510): 25-character callouts.
- [Phone numbers in ad text](https://support.google.com/adspolicy/answer/14848200): use call assets rather than writing phone numbers in ad text.
- [Call assets](https://support.google.com/google-ads/answer/2453991): number format and verification.
- [Geographic targeting](https://support.google.com/google-ads/answer/2453995): physical presence and location of interest.

