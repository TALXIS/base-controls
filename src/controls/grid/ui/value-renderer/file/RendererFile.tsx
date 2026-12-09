import { useMemo, useState } from "react";
import { Icon, Image, ImageFit, Link } from "@fluentui/react";
import { getFileIconName } from "./getFileIconName";
import { getRendererFileStyles } from "./styles";

/** A file or an image, as a record holds one. */
export interface IFileValue {
    fileName: string;
    /** In bytes, where the host reported one. */
    fileSize?: number;
    /** Where the contents can be fetched from. */
    fileUrl?: string;
    /** A picture of the contents, where the host built one. */
    thumbnailUrl?: string;
    /** The image's thumbnail as base64, where the host returned it with the record. */
    fileContent?: string;
    mimeType?: string;
}

export interface IRendererFileProps {
    file: IFileValue;
    /** Whether it is drawn as a picture of itself. */
    isImage: boolean;
}

/** A file: what it is, what it is called, and a link to its contents. */
export const RendererFile = (props: IRendererFileProps) => {
    const { file, isImage } = props;
    const styles = useMemo(() => getRendererFileStyles(), []);
    //an image whose url fails to load falls back to the icon
    const [hasThumbnailFailed, setHasThumbnailFailed] = useState<boolean>(false);
    //the record's own bytes load without a request
    const thumbnailUrl = file.fileContent ? `data:${file.mimeType ?? 'image/png'};base64,${file.fileContent}` : file.thumbnailUrl ?? file.fileUrl;

    const renderIcon = (): JSX.Element => {
        if (isImage && thumbnailUrl && !hasThumbnailFailed) {
            return <Image
                src={thumbnailUrl}
                alt={file.fileName}
                imageFit={ImageFit.contain}
                className={styles.thumbnail}
                onLoadingStateChange={state => setHasThumbnailFailed(state === 2)} />;
        }
        return <Icon className={styles.icon} iconName={getFileIconName(file.fileName)} />;
    };

    return <div className={styles.fileRoot}>
        {renderIcon()}
        <Link
            className={styles.name}
            title={file.fileName}
            href={file.fileUrl}
            download={file.fileName}
            target='_blank'
            rel='noopener noreferrer'>
            {file.fileName}
        </Link>
    </div>;
};
