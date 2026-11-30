# WhatsApp conversion setup

Website container: **GTM-W63JP7H8**. Business destination: **+90 546 510 61 72**.

The website pushes `whatsapp_click` only on activation of a WhatsApp link, including the contact form's final **WhatsApp’ta aç** link. Page views, phone clicks, ad clicks and **Mesajı hazırla** do not emit this event. No name, message, amount, query string or other form content is included. Same-tab navigation waits for GTM's callback, with a 1.2-second fallback if tracking is unavailable. It measures opening WhatsApp, not sending a message.

## Required account setup (not performed by the website code)

1. In Google Ads create a **Website** conversion action named **WhatsApp Button Click**, category **Contact**, using manual code / Google Tag Manager. Choose **Count: One** for leads. Copy its conversion ID and conversion label.
2. In GTM container GTM-W63JP7H8, configure the Google tag for that Ads account and a Conversion Linker on all pages, following the tag setup instructions shown in your account. Configure consent settings to match the site's consent implementation and visitors; adding GTM alone does not implement consent collection.
3. Create a **Custom Event** trigger: event name exactly `whatsapp_click`, all custom events matching that name.
4. Create a **Google Ads Conversion Tracking** tag with the actual conversion ID and label from step 1; fire it only on the trigger in step 3. Do not add a second generic link-click trigger or a page-view trigger to this conversion. Do not also import the same event from GA4 as another primary conversion.
5. Preview with Tag Assistant: a page load, telephone click and form preview should not fire the conversion. Hero, footer, mobile bar and final form WhatsApp links should each fire one event and one Ads conversion tag per activation. Confirm the WhatsApp destination remains correct.
6. Publish the GTM container. Push the website changes to GitHub and let Netlify deploy. Verify the deployed website with Tag Assistant; local event tests alone do not prove Google Ads received a conversion.
7. Enable Google Ads auto-tagging and use this action as the campaign's **primary** conversion goal. Remove unrelated page-view/call actions from the campaign's conversion goals if WhatsApp is the only intended outcome. Google Ads attributes eligible conversions to prior ad interactions; do not filter the website event by presence of `gclid`, since returning visitors and other click IDs may be involved.

Google Ads still reports and charges eligible **ad clicks** separately. Choosing WhatsApp clicks as conversions does not turn a CPC campaign into payment only for WhatsApp leads.

## WhatsApp directly in the ad

If your account is eligible: **Campaigns → Assets → + → Message**, choose WhatsApp and enter the active WhatsApp Business number **+905465106172**. Suggested starter message: **Merhaba, Kastamonu’da hurda satmak istiyorum. Teklif alabilir miyim?**

Message assets can open a conversation directly from the ad and do not pass through this website. Their reporting and conversion goals are separate from the website event. Availability and display are controlled by Google; the website cannot force the button to appear. Do not substitute an unapproved external WhatsApp sitelink for this asset.

Sources:
- https://developers.google.com/tag-platform/tag-manager/datalayer
- https://support.google.com/google-ads/answer/16669591
- https://support.google.com/google-ads/answer/16669188
