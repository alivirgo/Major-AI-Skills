---
name: nginx-hardening
description: "Review NGINX reverse proxies for TLS, forwarded headers, upstream identity, rate limits and response policies. Validate a staged configuration and plan rollback."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["nginx", "hardening", "tls", "rate-limit", "reverse-proxy", "security-headers"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# NGINX reverse proxy hardening

Draw the path of one request before changing directives. Mark where TLS terminates, which peers NGINX trusts, where the client address comes from and which component sets response headers. Start from `nginx -V` and the rendered configuration of the deployment. Inspect `nginx -T` locally since included files may contain secrets. The upstream releases reviewed here are stable 1.30.9 and mainline 1.31.11. Check vendor backports and compiled modules for packaged builds. [NGINX downloads](https://nginx.org/en/download.html)

## Establish the trust boundary

For a public edge receiving clients directly, overwrite forwarded identity headers consumed by the application. For a proxy behind a load balancer, configure the real IP module only for the known proxy addresses and header contract. Verify the resulting address with an ordinary staging request. If every visitor appears as the same load balancer, per-address limits will throttle them together.

Choose a fixed upstream and an expected host. Decide which server handles unmatched hostnames on each listener. For HTTPS upstreams, enable certificate verification, give NGINX the trusted CA bundle and match `proxy_ssl_name` to the certificate. Enable `proxy_ssl_server_name` when the upstream requires SNI. [Proxy directives](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)

## Test a route in isolation

This standalone `nginx.conf` binds only to loopback. It assumes an HTTP test service on port 18081 that accepts `/api/` paths. The two-request rate and body limit are illustrative. Measure the expected traffic and payloads before choosing production values.

```nginx
events {}
http {
    limit_req_zone $binary_remote_addr zone=per_client:1m rate=2r/s;
    server {
        listen 127.0.0.1:18080;
        server_name localhost;
        add_header X-Content-Type-Options nosniff always;

        location /api/ {
            client_max_body_size 1m;
            limit_req zone=per_client burst=5 nodelay;
            limit_req_dry_run on;
            limit_req_status 429;
            proxy_connect_timeout 3s;
            proxy_read_timeout 30s;
            proxy_set_header Host localhost;
            proxy_set_header X-Forwarded-For $remote_addr;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_set_header Forwarded "";
            proxy_pass http://127.0.0.1:18081;
        }
        location / { return 404; }
    }
}
```

With no URI after the upstream address, `/api/items` reaches this backend as `/api/items`. A trailing slash on this simple prefix mapping would replace the matched prefix with `/`. Dry run records excess requests while allowing them through. Review `$limit_req_status` in a staging log before enabling enforcement. A 429 is expected only after enforcement. [Rate limiting](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html)

## Apply the policy to the real listener

- On the TLS terminator, confirm certificate chain, hostname and renewal. Configure TLS 1.2 and 1.3 on the appropriate default listener. Use `http2 on;` on supported builds if the service needs HTTP/2. Set HSTS on HTTPS only after confirming continued HTTPS availability. Include subdomains only when all of them are ready.
- Check success, redirect and error responses. A nested `add_header` normally replaces inherited headers. For versions supporting `add_header_inherit merge;`, review merged headers for duplicates. Use a content policy designed for the actual page. [Header inheritance](https://nginx.org/en/docs/http/ngx_http_headers_module.html)
- Set upload limits per route. Give streaming and WebSocket endpoints their own buffering, timeout and upgrade handling. Check an upload and an idle stream before sharing defaults across routes.

## Verify and revert

Test the candidate with the same binary, prefix, modules and configuration path as the running service. `nginx -t` checks configuration and referenced files. Verify upstream behavior separately. In the loopback example, expect `/` to return 404 with `nosniff`. For `/api/items` check the backend's received path, client address and status. A 502 points first to the upstream or its protocol.

Save the previous configuration and deployment revision. After an authorized graceful reload through the service manager, recheck the active listener, error log, upstream failures and normal traffic. Restore the previous revision and retest it if known-good requests fail.
