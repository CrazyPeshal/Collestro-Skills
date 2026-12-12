# Observability capabilities

**12 entries.** Part of the [Capability Atlas](../README.md). Load at most five at a time; cite the capability ID and run its verification check.

| ID | Capability | Source | V/F | Effort | Summary |
|---|---|---|---|---:|---|
| CAP-0246 | The Release Alert Gets a Test Case | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 5/5 | S | The release alert gets a test case with a synthetic failure series. |
| CAP-0247 | The Ship Task Must Add Metrics | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 5/5 | S | The ship task must add metrics for a new service: scrape job, metric names, and the first release alert rules tied to user impact. |
| CAP-0252 | Cheap Honest Exposition | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 4/5 | M | Cheap, honest exposition: the multi-dimensional model plus pull scraping means instrumentation is a library call, not a special release event; metrics arrive as a property of the artifact. |
| CAP-0256 | Monitoring Exists Before Release | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 4/5 | S | Monitoring exists before release: the pull model means the target list and the alert rules are deployed before the new build takes traffic. |
| CAP-0261 | Ship Alert Rules with the Release Pull | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 4/5 | S | Ship alert rules with the release pull request; run promtool check rules and promtool test rules in CI. |
| CAP-0265 | Watch the New Series During the Canary | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 4/5 | S | Watch the new series during the canary batch; roll back on the release alert, not on vibes. |
| CAP-0270 | An Alert Only Fires After the Condition | [prometheus/prometheus](https://github.com/prometheus/prometheus) | 3/4 | S | An alert only fires after the condition holds for the duration, which is the standard mechanism that separates a blip from a problem. |
| CAP-0273 | Start the Collector with the Release Config | [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) | 5/5 | S | Start the collector with the release config in a staging environment and read its startup log: every component listed must appear as built and started. |
| CAP-0292 | The Release Needs a Stable Local Telemetry | [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) | 4/5 | S | The release needs a stable local telemetry path for the monitoring stack in section 11. |
| CAP-0500 | Never an Invented Metric Testimonial Logo Wall | [nutlope/hallmark](https://github.com/nutlope/hallmark) | 4/4 | S | Never an invented metric, testimonial, logo wall or case-study count. (46a). |
| CAP-0867 | Collect Less by Default | [continuedev/continue](https://github.com/continuedev/continue) | 4/4 | S | Collect less by default: the final release's removal of telemetry and authentication is a pattern worth copying for any tool that must run inside restricted environments . |
| CAP-0888 | Assuming the Absence of Telemetry Means | [continuedev/continue](https://github.com/continuedev/continue) | 3/4 | S | Assuming the absence of telemetry means the absence of logs; local logs remain and are themselves sensitive. |

