/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "sst-add-env-bug",
      removal: "remove",
      home: "aws",
    };
  },
  async run() {
    const fn = new sst.aws.Function("MyFunction", {
      handler: "index.handler",
      url: true,
      environment: {
        MAIN_ENV_VAR: "value",
        // UNCOMMENT_STEP_3: "value",
      },
    });
    fn.addEnvironment({
      REPRO_VAR: "should-exist",
      // WORKAROUND: Comment this out as a workaround for the bug.
      // CURRENT_TIME: new Date().getMilliseconds().toString(),
    });
    return { functionName: fn.name };
  },
});
