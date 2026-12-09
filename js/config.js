/* Kurosaw - config.js
   Address of the catalog API on Render (no slash at the end). The whole catalog comes from here. */
window.API_BASE='https://salt-5fyi.onrender.com';

/* Video ad shown while the player opens (instead of the loading dots).
   AD_VIDEO      = your ad video file (put it in the images folder). Leave it empty ('') to turn the ad off.
   AD_SKIP_AFTER = seconds before the "Skip Ad" button works (it counts down "Skip ad in 10, 9, 8...").
   AD_LINK       = the "Visit now!" link in the top right corner of the ad (empty '' hides it). AD_LINK_TEXT / AD_LINK_LABEL change the text. */
window.AD_VIDEO='images/ad.mp4';
window.AD_LOAD_AT=0;   /* seconds into the ad when the real video starts loading in the background (0 = right away) */
window.AD_SKIP_AFTER=10;
window.AD_LINK='';
window.AD_LINK_LABEL='Visit now!';
window.AD_LINK_TEXT='';
