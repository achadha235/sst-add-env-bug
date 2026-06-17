# sst-add-env-bug

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.14. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

## Instructions

1. Deploy this to a stage (non-dev stage)

2. Check the Lambda function URL, it should show 'should-exist'

3. Uncomment the environment variable UNCOMMENT_STEP_3 in `sst.config.ts`

4. Deploy again, and check the Lambda function URL - it will show 'MISSING'

## Workaround

If you trigger a change within the FunctionEnvironmentUpdate, this results in a diff and so its applied. So if you always pass the current timestamp it ends up 'fixing' the issue
