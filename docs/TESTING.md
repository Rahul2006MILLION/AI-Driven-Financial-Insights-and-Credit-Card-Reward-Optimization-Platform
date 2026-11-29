# CLIQ Testing Strategy & Test Suites

The CLIQ testing harness covers unit, integration, deterministic calculation, security, and build validation.

---

## 1. Test Suite Organization

The suite collects **75 tests** (`pytest --collect-only -q`). Run everything with `cd backend && pytest -q`.

```text
backend/tests/
├── unit/                                        # 40 tests
│   ├── test_reward_engine.py                   # 12 · Decimal precision, caps, exclusions, tie-breaking
│   ├── test_financial_health.py                #  1 · recurring-subscription detection
│   ├── test_multilingual_assistant.py          #  1 · grounded English / Hindi / Kannada responses
│   ├── test_wallet_offers_utilization.py       #  5 · wallet search & updates, duplicates, offer filters, channel-aware utilisation
│   ├── test_hybrid_offer_discovery.py          #  8 · discovery pipeline, quarantine, admin RBAC & review, material changes, live probes
│   └── test_offer_ingestion_infrastructure.py  # 13 · source registry, HTML/PDF/partner/manual channels, validation, freshness, retries
├── security/                                    # 34 tests
│   ├── test_security_audit.py                  #  4 · unauthenticated & invalid/expired JWTs, IDOR isolation, upload validation
│   ├── test_extended_audit.py                  #  5 · security headers, CORS preflight, input validation, prompt injection, document verification
│   ├── test_privacy_gateway.py                 # 13 · PAN/CVV/OTP/Aadhaar/account redaction, minimisation, consent, injection, audit logging
│   ├── test_ai_data_egress_audit.py            #  8 · captured provider payloads, consent lifecycle, cross-user isolation, PII-free audit logs
│   └── test_gemini_smoke_test.py               #  4 · live Gemini smoke call, retired-model rejection, provider-outage fallback, aliases
├── api/
│   └── test_e2e_flow.py                        #  1 · full application journey through the HTTP API
└── probe_sources.py                             # manual script (not a test) to probe offer sources
```

### Network-dependent tests

`test_hybrid_offer_discovery.py`, `test_offer_ingestion_infrastructure.py` and `test_gemini_smoke_test.py::test_live_gemini_endpoint_smoke_test` include tests that make **live HTTP requests** to bank, network and merchant websites and assert on their current behaviour (HTTP status, `robots.txt`, WAF responses). They can fail offline or when a third-party site changes.

Known case (verified 2026-11-29): `test_html_ingestion_channel_and_waf_boundaries` expects `https://www.rupay.co.in/rupay-offers` to be disallowed by `robots.txt`. The site now answers `robots.txt` with an Akamai `403 Access Denied`. The HTML channel only parses `robots.txt` on HTTP 200 and otherwise proceeds, consistent with RFC 9309's treatment of 4xx responses, so the assertion fails although the code is unchanged. Treat this as an environment signal, not a regression; a hermetic version of the test would mock the HTTP layer.

---

## 2. Deterministic Calculation Test Cases

1. **Exact Decimal Precision:** Confirms that fractional calculations do not suffer floating-point inaccuracies (e.g. ₹0.30000000000000004).
2. **Cap Enforcement:** Ensures transactions exceeding monthly caps stop accruing rewards once threshold is met.
3. **Exclusion Validation:** Asserts that fuel and wallet categories return 0% reward when excluded.
4. **Tie-Breaking:** Validates that equal yields prioritize higher percentage, lower annual fee, and card seniority.

---

## 3. Security Test Cases

1. **IDOR Rejection:** User A attempts to read or mutate User B's credit card (`GET /cards/{user_b_card_id}`). Backend asserts HTTP 404 or 403.
2. **Unauthenticated Access:** Calls to protected routes without a valid Bearer token return HTTP 401 Unauthorized.
3. **Payload Sanitization:** Checks that unexpected extra fields are stripped or rejected.
