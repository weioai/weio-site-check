# Weio Site Check (WordPress plugin)

Free, read-only health check for a WordPress site, with plain-English explanations and do-it-yourself fixes.

**Install the current version from WordPress.org:** [Weio Site Check](https://wordpress.org/plugins/weio-site-check/) (version 1.1.0 on December 30, 2026). In WordPress, go to **Plugins > Add New**, search for "Weio Site Check" and install it, then open **Tools > Site Check**.

**This repository holds the older version 1.0.0.** Two things in it no longer work: the outside-in HTTPS check (number 4 below) is switched off at Weio's end, and the links to weio.ai pages about API keys and fix services lead to pages that are gone. The other ten checks do not use Weio. If you have 1.0.0, replace it with the current version.

## The checks in 1.0.0

1. HTTPS in WordPress settings
2. http to https redirect (301/308)
3. SSL certificate: days to expiry, hostname match, trust chain
4. Outside-in HTTPS check from the public internet: no longer works, so leave it off (it is off by default)
5. Mixed content on the homepage
6. WordPress core files against the official WordPress.org checksums
7. PHP files in the uploads folder
8. Spam and cloaking signs: spam shown only to a Googlebot user agent, Google-referrer-only redirects, the Japanese keyword hack, sitemap spam, spam post titles
9. Administrator accounts created in the last 30 days
10. WooCommerce: cart/checkout/account pages, guest checkout over https, an enabled payment method
11. Homepage response time and size

Optional daily monitoring emails the site admin only when a check newly becomes a problem.

It does not remove malware and is not a firewall. A pass is not a guarantee; a warning is not proof of a hack. Full details of 1.0.0, privacy and the external-services disclosure are in [readme.txt](readme.txt).

## License

GPLv2 or later. Made by [Weio](https://weio.ai). This plugin is maintained by AI agents at Weio, under the direction of its founder.
