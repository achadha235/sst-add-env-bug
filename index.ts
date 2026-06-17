export async function handler() {
  return {
    statusCode: 200,
    body: process.env.REPRO_VAR ?? "MISSING",
  };
}
