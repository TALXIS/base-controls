import { useTheme } from '@theme';
import React, { useMemo } from 'react';
import { ShimmerElementType } from '@fluentui/react';
import { Shimmer } from '@ui';
import { getSkeletonShimmerStyles } from './styles';

export interface ISkeletonShimmerProps {
    sectionCount?: number;
    fieldsPerSection?: number;
    showNotifications?: boolean;
    showRibbon?: boolean;
}

/** A shimmer shaped like the form. */
export const SkeletonShimmer = (props: ISkeletonShimmerProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getSkeletonShimmerStyles(theme), [theme]);
    const {
        sectionCount = 6,
        fieldsPerSection = 5,
        showNotifications = false,
        showRibbon = true,
    } = props;

    const sections = Array.from({ length: sectionCount }, (_, sectionIndex) => sectionIndex);
    const fields = Array.from({ length: fieldsPerSection }, (_, fieldIndex) => fieldIndex);
    const tabWidths = [48, 56, 44, 52];

    return (
        <div className={styles.root}>
            {showNotifications && (
                <div className={styles.notifications}>
                    <Shimmer
                        className={styles.notification}
                        shimmerElements={[{ type: ShimmerElementType.line, width: '72%', height: 28 }]}
                    />
                </div>
            )}
            {showRibbon && (
                <div className={styles.ribbon}>
                    <Shimmer
                        shimmerElements={[{ type: ShimmerElementType.line, width: '100%', height: 32 }]}
                    />
                </div>
            )}
            <div className={styles.tabs}>
                {tabWidths.map((width, tabIndex) => (
                    <div key={tabIndex} className={styles.tabMarker}>
                        <Shimmer
                            shimmerElements={[{ type: ShimmerElementType.line, width, height: 12 }]}
                        />
                    </div>
                ))}
            </div>
            <div className={styles.body}>
                {sections.map((sectionIndex) => (
                    <div key={sectionIndex} className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <Shimmer
                                shimmerElements={[{ type: ShimmerElementType.line, width: 180, height: 16 }]}
                            />
                        </div>
                        <div className={styles.sectionContent}>
                            {fields.map((fieldIndex) => (
                                <div key={fieldIndex} className={styles.field}>
                                    <Shimmer
                                        className={styles.fieldLabel}
                                        shimmerElements={[{ type: ShimmerElementType.line, width: '100%', height: 14 }]}
                                    />
                                    <Shimmer
                                        className={styles.fieldControl}
                                        shimmerElements={[{ type: ShimmerElementType.line, width: '100%', height: 24 }]}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
