import { AnimationStyles, ITheme, mergeStyleSets, ZIndexes } from "@fluentui/react";

export const getLoadingOverlayStyles = (theme: ITheme) => mergeStyleSets({
    overlay: {
        //kept under Fluent's portalled layers
        zIndex: ZIndexes.Layer - 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        //a tint of the theme's surface, blurred behind like Fluent's acrylic
        backgroundColor: `color-mix(in srgb, ${theme.semanticColors.bodyBackground} 70%, transparent)`,
        backdropFilter: 'blur(4px)',
    },
    message: {
        color: theme.semanticColors.bodyText,
        fontWeight: 600,
    },
});
