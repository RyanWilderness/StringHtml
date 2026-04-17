import { ReactElement, createElement } from "react";
import { StringHtmlPreviewProps } from "../typings/StringHtmlProps";

export function preview({ renderAsHtml, stringAttribute }: StringHtmlPreviewProps): ReactElement {
    const placeholder = stringAttribute
        ? `[${stringAttribute}]`
        : renderAsHtml
        ? "HTML content"
        : "Plain text content";
    return <div className="widget-stringhtml-preview">{placeholder}</div>;
}
