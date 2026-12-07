// Endorsely, the affiliate program: its script reads the affiliate's code in the address (?via=), asks Endorsely for a
// referral id, and keeps it in window.endorsely_referral and in a cookie "endorsely_referral". The /start form sends that
// id with the sign-up, so the paid plan can later be credited to the affiliate.

/** The organization id of our Endorsely program (not a secret: it is in every page). */
export const ENDORSELY_ID = '92bd2c3e-b8c4-4bdb-95a6-a18a3bd6f219';

/**
 * When the script loads. The founder decides, on the lawyer's answer about consent for this cookie:
 * - 'consent': only after the visitor accepts the cookie banner, in the same gate as Tag Manager; the cookie is
 *   deleted on Decline. The links to /start carry ?via= so that a visitor who accepts later is still credited.
 * - 'always': on every page from the start, whatever the banner says.
 */
export const ENDORSELY_LOAD: 'consent' | 'always' = 'consent';
