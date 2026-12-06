# Contact API: design before code

Phase 5 of the rebuild: a Spring Boot 3.5 / Java 17 service in `apps/api`
that receives the contact form and emails it to me. These are the decisions
taken before writing it; the code should follow them or update this file.

## Endpoint

`POST /api/contact` with a JSON body.

| Response | When                                                                  |
| -------- | --------------------------------------------------------------------- |
| 200      | Sent, or the honeypot was filled (the bot learns nothing)             |
| 400      | Validation failed; body is a `ProblemDetail`                          |
| 429      | Too many requests from this client; `Retry-After` set                 |
| 503      | The mail could not be sent; the form shows email and Telegram instead |

## Input

A `record` validated with Bean Validation (`@Valid`), never an entity. Errors
are mapped to `ProblemDetail` in one `@ControllerAdvice`.

| Field     | Rule                                 |
| --------- | ------------------------------------ |
| `name`    | required, at most 100 characters     |
| `email`   | required, valid address, at most 254 |
| `message` | required, 20 to 5000 characters      |
| `website` | honeypot: must stay empty            |

`name` and `message` are trimmed in the record's compact constructor, because
`@Size` counts whitespace. `@Size` counts UTF-16 units, as HTML `maxlength`
does, so the form uses the same numbers. The minimum filters "hi" and "test";
it is not the spam defence. The honeypot and the rate limit are.

## Delivery

The first version sends the email synchronously and stores nothing, so a
failure is reported honestly (503) instead of being lost behind a 202. The
controller talks to a `ContactInbox` interface; storing messages in
PostgreSQL later is a new implementation, not a redesign.

Mail goes through Spring's `JavaMailSender`, so choosing the SMTP provider
is configuration, decided with the deployment (phase 6).

## Rate limiting

A `RateLimiter` interface returns a `RateLimitDecision` record (allowed,
retry after). The first implementation is a hand-written, in-memory fixed
window keyed by client IP, written on purpose to learn the mechanics.
Bucket4j (token bucket, no burst at the window boundary) is the documented
alternative; switching is a new implementation of the same interface.

The hand-written version has to:

- evict expired windows so the map does not grow forever;
- take a `Clock`, so tests control time;
- document the boundary burst (up to twice the limit across two windows)
  with a test.

Behind a proxy, the client IP comes from `X-Forwarded-For` only when the
proxy is trusted (`server.forward-headers-strategy`); otherwise the header
is spoofable. Settled with the deployment.

## Tests

- the record's validation rules, with a `Validator`;
- the controller with `@WebMvcTest`: 200, 400, 429 and 503;
- the rate limiter with a fixed `Clock`;
- mail delivery against GreenMail;
- Testcontainers once there is a database.
