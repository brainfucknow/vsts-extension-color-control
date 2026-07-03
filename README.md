# Priority Color Control

A custom control for the Azure DevOps work item form that shows a picklist field as a color-coded radio list. This fork modernizes the [deprecated Microsoft extension](https://github.com/microsoft/vsts-extension-color-control) with one specific purpose in mind: the **Priority** field.

![Priority](img/priority.png)

When placed on a work item form without any configuration, the control binds to `Microsoft.VSTS.Common.Priority` and renders the standard values 1–4 as:

| Value | Label    | Color                                                  |
| ----- | -------- | ------------------------------------------------------ |
| 1     | Critical | ![#d13438](https://placehold.co/15x15/d13438/d13438.png) `#d13438` |
| 2     | High     | ![#ca5010](https://placehold.co/15x15/ca5010/ca5010.png) `#ca5010` |
| 3     | Medium   | ![#ffb900](https://placehold.co/15x15/ffb900/ffb900.png) `#ffb900` |
| 4     | Low      | ![#107c10](https://placehold.co/15x15/107c10/107c10.png) `#107c10` |

Any other picklist field (String or Integer with allowed values) still works — configure the `FieldName`, `Colors` and `Labels` inputs on the control.

## What was modernized

* Migrated from the retired `vss-web-extension-sdk` (VSS.SDK / AMD loader) to [`azure-devops-extension-sdk`](https://github.com/microsoft/azure-devops-extension-sdk) v4 and [`azure-devops-extension-api`](https://github.com/microsoft/azure-devops-extension-api).
* Removed the jQuery and Q dependencies — plain DOM APIs and native Promises/async-await.
* TypeScript 5 with `strict` mode, webpack 5 with a single config for dev/production.
* Replaced the PhantomJS/karma test setup with mocha + ts-node.
* Restored the extension manifest (`azure-devops-extension.json`, deleted when the original extension was deprecated), rescoped to the Priority use case.
* The `FieldName` input is now optional and defaults to `Microsoft.VSTS.Common.Priority`, with priority-appropriate default colors and labels.

## Build

```
npm install
npm test            # unit tests (mocha + ts-node)
npm run build       # production bundle into dist/
npm run package     # build + create the .vsix package
```

For local development against a test organization:

```
npm run package:dev # packages with configs/dev.json (baseUri https://localhost:9090)
npm run dev         # start the webpack dev server on https://localhost:9090
```

> **Note:** the manifest is configured with the `brainfucknow` publisher. To publish under your own marketplace account, change `publisher` in `azure-devops-extension.json` (and `configs/dev.json`), or pass `--publisher <id>` to `tfx`.

## Install and use

1. Run `npm run package` to produce the `.vsix`, or download it from CI.
2. Publish it to your publisher on the [Visual Studio Marketplace](https://marketplace.visualstudio.com/manage) (share it privately with your organization), then install it in the organization.
3. Go to **Organization settings → Process**, open your (inherited) process, pick a work item type, and add a **Priority color control** to the layout (`... → Add custom control`).
4. Leave the field input empty to get the Priority defaults, or configure:
   * **FieldName** – any String/Integer field with allowed values.
   * **Labels** – semicolon-separated labels, e.g. `Critical;High;Medium;Low`.
   * **Colors** – semicolon-separated CSS colors, e.g. `red;orange;yellow;green` or hex values.

> On-premises Azure DevOps Server with XML process customization still works via `witadmin` — add a `ControlContribution` with id `<publisher>.priority-color-control.color-control-contribution` to the form layout. See the [original README](https://github.com/microsoft/vsts-extension-color-control/blob/master/README.md#usage) for the full walkthrough.

## Structure

```
/scripts            - TypeScript source (+ *.tests.ts unit tests)
/styles             - Control styles
/img                - Image assets for the extension and marketplace listing
/configs            - tfx override files for dev/release packaging
index.html          - Control entry page (loads the webpack bundle)
azure-devops-extension.json - Extension manifest
webpack.config.js   - Build (dev + production)
```
