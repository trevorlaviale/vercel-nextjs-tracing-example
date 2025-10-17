import { diag, DiagConsoleLogger, DiagLogLevel } from "@opentelemetry/api";

diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.DEBUG);

// You can either copy the code in any of the imported files below directly into here or just uncomment the import statements.
// If using node.js best to conditionally import since it will not work at edge runtimes
export async function register() {
  await import("./registerOtelInstrumentation.example");
  // if (process.env.NEXT_RUNTIME === "nodejs") {
  //   await import("./nodeTraceProviderInstrumentation.example");
  //   await import("./nodeSDKInstrumentation.example");
  // }
}
