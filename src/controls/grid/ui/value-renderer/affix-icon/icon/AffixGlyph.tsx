import { css, Icon } from "@fluentui/react";
import type { IAffixIconRenderProps } from "../components";

/** A named icon, or the image at `iconUrl`. */
export const AffixGlyph = (props: IAffixIconRenderProps) => <Icon className={css(props.className)} title={props.title} iconName={props.iconName} imageProps={props.iconUrl ? { src: props.iconUrl } : undefined} />;
