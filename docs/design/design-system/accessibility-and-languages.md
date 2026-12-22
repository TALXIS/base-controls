# Accessibility and languages

Each [UI component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) brings its
own accessibility, so no screen adds it. Each text it shows is a label, in every language the frontend supports.

## Rules

- <a id="fal-1"></a>FAL-1 DO make a UI component work in any [region](tokens-and-themes.md#the-parts-of-the-look) and in
  a dark theme. A UI component assumes no background
- <a id="fal-2"></a>FAL-2 DO build keyboard use, focus, contrast and screen reader support into each UI component, and
  test them there
- <a id="fal-3"></a>FAL-3 DO take every text that a UI component shows from labels. A consumer then adds or rewords a
  text without editing the UI component

## Related

- [Tokens and themes](tokens-and-themes.md): regions, themes and density
- [Testing](../structure/testing.md): stories compared in each theme and density
