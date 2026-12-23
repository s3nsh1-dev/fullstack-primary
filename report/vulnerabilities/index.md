# PlayTube · 20 original vulnerability notes

[Report](../00.INDEX.md) · [Discussion order](../RANKING.md)

These 20 original entries include a removed logger, cleanup items and policy questions. The 13 entries marked “Audit concern” come from the earlier review. Their security impact remains unverified.

| Note | Review | Discuss with |
| --- | --- | --- |
| [V01 · JWT signing secrets have built-in defaults](01.hardcoded-fallback-jwt-secrets.md) | Decision recorded | Reviewed |
| [V02 · The old request logger recorded passwords](02.plaintext-passwords-written-to-logs.md) | Logger removed | Reviewed |
| [V03 · Cross-site requests and login cookies](03.no-csrf-protection-with-cross-site-cookies.md) | Audit concern | Main topic |
| [V04 · Limits and privacy for temporary uploads](04.unauthenticated-file-upload-to-public-directory.md) | Audit concern | Main topic |
| [V05 · Repeated requests and server load](05.no-rate-limiting-on-any-endpoint.md) | Audit concern | Main topic |
| [V06 · Account deletion reports success but keeps the data](06.account-deletion-is-a-noop.md) | Code checked | Main topic |
| [V07 · Whose watch history gets updated?](07.unauthenticated-write-to-any-users-watch-history.md) | Audit concern | Main topic |
| [V08 · Private details in public profiles](08.user-object-overexposure.md) | Audit concern | Main topic |
| [V09 · Email addresses in public results](09.email-addresses-exposed-on-public-endpoints.md) | Audit concern | [V08](08.user-object-overexposure.md) |
| [V10 · Password changes and existing sessions](10.password-change-does-not-revoke-sessions.md) | Audit concern | Main topic |
| [V11 · Visibility of unpublished videos](11.unpublished-videos-readable-by-id.md) | Audit concern | Main topic |
| [V12 · Unexpected input types in database queries](12.nosql-operator-injection.md) | Audit concern | [V14](14.weak-registration-validation.md) |
| [V13 · Large search results and page sizes](13.unbounded-pagination-and-unpaginated-search.md) | Audit concern | Main topic |
| [V14 · Registration and password rules](14.weak-registration-validation.md) | Audit concern | Main topic |
| [V15 · Certificate checks in the older mail service](15.smtp-tls-verification-disabled-and-debug-logging.md) | Inactive path | [S20](../suggestions/20.remove-dead-code.md) · Later |
| [V16 · Login returns tokens in two places](16.tokens-returned-in-response-body.md) | Audit concern | Main topic |
| [V17 · Suspension and deactivation during a session](17.auth-middleware-ignores-account-status.md) | Audit concern | Main topic |
| [V18 · The missing Origin header is a policy question](18.cors-allows-requests-with-no-origin.md) | Policy question | [V03](03.no-csrf-protection-with-cross-site-cookies.md) |
| [V19 · Unused moderation fields](19.dead-privilege-fields.md) | Cleanup | [S20](../suggestions/20.remove-dead-code.md) · Later |
| [V20 · Edits and deletions can report success without a change](20.silent-authorization-failures.md) | Code checked | Main topic |
