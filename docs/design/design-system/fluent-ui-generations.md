# Fluent UI generations

A generation of Fluent UI is a major line with npm packages of its own, such as Fluent UI React v8 and v9.

## How it works

A host may supply another generation than the frontend uses, as Unified Interface supplies v9 tokens to code components
(FY03). The theme service then maps the host's tokens to those of the frontend.

## Rules

- <a id="ffg-1"></a>FFG-1 DO declare one generation of Fluent UI in each control, and load one in a browser page of a
  host of this repository. In Unified Interface the host decides
  ([FN01](../structure/npm-package.md#how-dataverse-does-it))

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FY03 | The modern look of Unified Interface draws with the tokens of Fluent UI v9. A code component reads them from `context.fluentDesignLanguage`; one that uses Fluent UI v8 maps them with `createV8Theme` | Documentation: [modern theming](https://learn.microsoft.com/power-apps/developer/component-framework/fluent-modern-theming) |

## Related

- [Tokens and themes](tokens-and-themes.md): what the frontend draws with
- [Host services](../hosts/host-services.md): the theme service
- [npm package](../structure/npm-package.md): the generations of Fluent UI that Unified Interface loads (FN01)
