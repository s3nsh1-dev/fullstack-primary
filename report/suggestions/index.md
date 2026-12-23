# PlayTube · 22 suggestions

[Report](../00.INDEX.md) · [Discussion order](../RANKING.md)

Each suggestion has a distinct focus. When two notes cover one decision, the last column links to the main discussion.

| Note | Review | Discuss with |
| --- | --- | --- |
| [S01 · Missing configuration for external services](01.fail-fast-env-config.md) | Code checked | Main topic |
| [S02 · Consistency across forms](02.central-validation-layer.md) | Code checked | [V14](../vulnerabilities/14.weak-registration-validation.md) |
| [S03 · When the server runs request checks](03.security-middleware-baseline.md) | Design choice | [V05](../vulnerabilities/05.no-rate-limiting-on-any-endpoint.md) |
| [S04 · Registration and login store different user data](04.unify-auth-session-model.md) | Code checked | [V16](../vulnerabilities/16.tokens-returned-in-response-body.md) |
| [S05 · Personal details on a public page](05.optional-auth-middleware.md) | Design choice | [V07](../vulnerabilities/07.unauthenticated-write-to-any-users-watch-history.md) |
| [S06 · Repeated API request code](06.single-http-client-with-interceptors.md) | Code checked | Main topic |
| [S07 · Duplicate likes and subscriptions](07.database-indexes-and-unique-constraints.md) | Schema checked | Main topic |
| [S08 · Duplicate video list logic](08.service-layer-extraction.md) | Code checked | [V11](../vulnerabilities/11.unpublished-videos-readable-by-id.md) |
| [S09 · Different page fields for similar lists](09.shared-pagination-contract.md) | Code checked | [V13](../vulnerabilities/13.unbounded-pagination-and-unpaginated-search.md) |
| [S10 · Direct uploads to Cloudinary](10.direct-to-cloudinary-uploads.md) | Optional | Later |
| [S11 · Tracing a request through the server](11.structured-logging-with-redaction.md) | Deferred | Later |
| [S12 · Partial deletion of related data](12.atomic-cascade-deletes.md) | Code checked | [V06](../vulnerabilities/06.account-deletion-is-a-noop.md) |
| [S13 · Automated checks for user actions](13.add-a-test-suite.md) | Code checked | Main topic |
| [S14 · Overlapping refreshes and unexpected sign-outs](14.fix-refresh-token-rotation-race.md) | Needs reproduction | Main topic |
| [S15 · The feed can repeat a whole page](15.deterministic-feed-pagination.md) | Reproduced locally | Main topic |
| [S16 · HTTP status and response body disagree](16.consistent-response-envelope.md) | Code checked | [V20](../vulnerabilities/20.silent-authorization-failures.md) |
| [S17 · Feedback while a page downloads](17.missing-suspense-boundaries.md) | Code checked | Main topic |
| [S18 · Public pages wait for the session check](18.client-loading-gate-blocks-public-pages.md) | Code checked | [S17](17.missing-suspense-boundaries.md) |
| [S19 · Profile image IDs during replacement](19.cloudinary-asset-lifecycle.md) | Code checked | Main topic |
| [S20 · Separate old maintenance helpers from active features](20.remove-dead-code.md) | Cleanup | Later |
| [S21 · Length limits for posts and titles](21.content-length-limits.md) | Code checked | [V14](../vulnerabilities/14.weak-registration-validation.md) |
| [S22 · Health checks for an uptime monitor](22.health-check-should-be-public.md) | Conditional | Later |
