---
name: opentelemetry
description: "Instrument services with OpenTelemetry traces, metrics and logs. Test OTLP collection, trace propagation and exporter failures."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["opentelemetry", "otel", "tracing", "metrics", "observability", "collector"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# OpenTelemetry

Start with one request that you can identify at both ends of a service call. Record the SDK version, service name, signal, exporter protocol, Collector distribution and destination. The example targets the core Collector 0.167.0. That release removed the Jaeger receiver and Zipkin receiver and exporter from core. Check the installed distribution's components before reusing an older configuration. [Collector releases](https://github.com/open-telemetry/opentelemetry-collector-releases/releases)

## Prove the local trace path

Save this as `local.yaml` and run `otelcol validate --config=local.yaml` followed by `otelcol --config=local.yaml`. Use a local process for this example. Container loopback belongs to the container. Detailed debug output can include every attribute, so use only synthetic traffic here.

```yaml
receivers:
  otlp:
    protocols:
      http:
        endpoint: 127.0.0.1:4318
exporters:
  debug:
    verbosity: detailed
service:
  pipelines:
    traces:
      receivers: [otlp]
      exporters: [debug]
```

From a second terminal run this Python 3 probe. It sends one sampled span without an application SDK.

```python
import json
import secrets
import time
from urllib.request import Request, urlopen

end = time.time_ns()
span = {
    "traceId": secrets.token_hex(16),
    "spanId": secrets.token_hex(8),
    "name": "local-probe",
    "flags": 1,
    "startTimeUnixNano": str(end - 1_000_000),
    "endTimeUnixNano": str(end),
}
payload = {"resourceSpans": [{"scopeSpans": [{"spans": [span]}]}]}
request = Request("http://127.0.0.1:4318/v1/traces",
                  data=json.dumps(payload).encode(),
                  headers={"Content-Type": "application/json"})
with urlopen(request, timeout=5) as response:
    print(response.status, response.read(), span["traceId"])
```

Expect HTTP 200. Inspect any `partialSuccess` details and find the printed trace ID next to `local-probe` in the Collector log. This isolates the receiver and local pipeline. To test delivery, add the intended exporter to the same pipeline and look up a new ID in the backend. [Collector configuration](https://opentelemetry.io/docs/collector/configuration/) · [OTLP](https://opentelemetry.io/docs/specs/otlp/)

## Follow a real request

- **Nothing arrives.** Check HTTP versus gRPC. OTLP/HTTP uses signal paths such as `/v1/traces`. The signal-specific HTTP endpoint should include the path. Check sampling, SDK startup order and flush on short jobs.
- **The trace splits at the next service.** Inspect outgoing `traceparent` and incoming extraction. Verify that the downstream server span uses the same trace ID and the outgoing client span as parent. For queued work, propagate context in message metadata and inspect links for batched consumers.
- **Local traces work but the backend is empty.** Compare accepted spans, exporter failures and queue depth over the same interval. Check destination, TLS, tenant and time filters. Tail sampling needs the spans for one trace routed to the same decision maker.
- **Metrics or logs are missing.** Add an enabled pipeline for each signal and a compatible exporter. Use route templates and bounded dimensions for metrics. Keep request IDs in logs or traces. Check that logs written inside an active span carry its trace and span IDs.

For a manual span, make it active around the work, record errors and end it in a finally block. Check existing framework instrumentation first to avoid double-counting a request.
