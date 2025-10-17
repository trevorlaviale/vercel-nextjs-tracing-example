import { diag, DiagConsoleLogger, DiagLogLevel } from "@opentelemetry/api";
import {
  isOpenInferenceSpan,
  OpenInferenceSimpleSpanProcessor,
} from "@arizeai/openinference-vercel";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { registerInstrumentations } from "@opentelemetry/instrumentation";

diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.DEBUG);

export function register() {
  const provider = new NodeTracerProvider({
    resource: resourceFromAttributes({
      model_id: "vercel-testing",
      model_version: "1.0.0",
    }),
    spanProcessors: [
      new OpenInferenceSimpleSpanProcessor({
        exporter: new OTLPTraceExporter({
          url: "https://otlp.arize.com/v1/traces",
          headers: {
            space_id: process.env.ARIZE_SPACE_ID || "",
            api_key: process.env.ARIZE_API_KEY || "",
          },
        }),
        spanFilter: isOpenInferenceSpan,
      }),
    ],
  });
  registerInstrumentations({});
  provider.register();
}
