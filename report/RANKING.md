# PlayTube discussion order

[Report](00.INDEX.md) · [Vulnerability notes](vulnerabilities/index.md) · [Suggestion notes](suggestions/index.md)

Each row is one conversation. The first link opens the main note. The other links cover details of the same decision. This replaces the old severity scores and implementation estimates.

## Already discussed · 2

| Discussion | Notes |
| --- | --- |
| Signing keys at startup | [V01](vulnerabilities/01.hardcoded-fallback-jwt-secrets.md) |
| Passwords in the former logger | [V02](vulnerabilities/02.plaintext-passwords-written-to-logs.md) |

## Up next · 21

| Discussion | Notes |
| --- | --- |
| Cross-site requests and missing origin information | [V03](vulnerabilities/03.no-csrf-protection-with-cross-site-cookies.md) · [V18](vulnerabilities/18.cors-allows-requests-with-no-origin.md) |
| Size, file type and temporary storage for uploads | [V04](vulnerabilities/04.unauthenticated-file-upload-to-public-directory.md) |
| Request limits and when the server runs checks | [V05](vulnerabilities/05.no-rate-limiting-on-any-endpoint.md) · [S03](suggestions/03.security-middleware-baseline.md) |
| What deletion actually removes | [V06](vulnerabilities/06.account-deletion-is-a-noop.md) · [S12](suggestions/12.atomic-cascade-deletes.md) |
| Whose watch history or likes the app uses | [V07](vulnerabilities/07.unauthenticated-write-to-any-users-watch-history.md) · [S05](suggestions/05.optional-auth-middleware.md) |
| Which profile details are public | [V08](vulnerabilities/08.user-object-overexposure.md) · [V09](vulnerabilities/09.email-addresses-exposed-on-public-endpoints.md) |
| What happens to other sessions after a password change | [V10](vulnerabilities/10.password-change-does-not-revoke-sessions.md) |
| Video visibility across pages | [V11](vulnerabilities/11.unpublished-videos-readable-by-id.md) · [S08](suggestions/08.service-layer-extraction.md) |
| Page sizes and how lists report more results | [V13](vulnerabilities/13.unbounded-pagination-and-unpaginated-search.md) · [S09](suggestions/09.shared-pagination-contract.md) |
| Which inputs PlayTube accepts | [V14](vulnerabilities/14.weak-registration-validation.md) · [V12](vulnerabilities/12.nosql-operator-injection.md) · [S02](suggestions/02.central-validation-layer.md) · [S21](suggestions/21.content-length-limits.md) |
| What the browser receives after login or registration | [V16](vulnerabilities/16.tokens-returned-in-response-body.md) · [S04](suggestions/04.unify-auth-session-model.md) |
| How suspension and deactivation affect signed-in users | [V17](vulnerabilities/17.auth-middleware-ignores-account-status.md) |
| When the API reports success | [V20](vulnerabilities/20.silent-authorization-failures.md) · [S16](suggestions/16.consistent-response-envelope.md) |
| Missing configuration for external services | [S01](suggestions/01.fail-fast-env-config.md) |
| Repeated client request code | [S06](suggestions/06.single-http-client-with-interceptors.md) |
| Duplicate likes and subscriptions | [S07](suggestions/07.database-indexes-and-unique-constraints.md) |
| What automated tests cover | [S13](suggestions/13.add-a-test-suite.md) |
| Unexpected sign-outs during simultaneous refreshes | [S14](suggestions/14.fix-refresh-token-rotation-race.md) |
| Repeated or missing feed items | [S15](suggestions/15.deterministic-feed-pagination.md) |
| Waiting for a page and waiting for a session | [S17](suggestions/17.missing-suspense-boundaries.md) · [S18](suggestions/18.client-loading-gate-blocks-public-pages.md) |
| Replacing profile images in Cloudinary | [S19](suggestions/19.cloudinary-asset-lifecycle.md) |

## When needed · 4

| Discussion | Notes |
| --- | --- |
| Direct cloud uploads if transfer costs grow | [S10](suggestions/10.direct-to-cloudinary-uploads.md) |
| Request tracing when rebuilding logging | [S11](suggestions/11.structured-logging-with-redaction.md) |
| Older mail code and unused fields during cleanup | [S20](suggestions/20.remove-dead-code.md) · [V15](vulnerabilities/15.smtp-tls-verification-disabled-and-debug-logging.md) · [V19](vulnerabilities/19.dead-privilege-fields.md) |
| Health checks when setting up uptime monitoring | [S22](suggestions/22.health-check-should-be-public.md) |
