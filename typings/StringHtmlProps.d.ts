/**
 * This file was generated from StringHtml.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { ActionValue, EditableValue } from "mendix";

export interface StringHtmlContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    stringAttribute: EditableValue<string>;
    microflow?: ActionValue;
    renderAsHtml: boolean;
}

export interface StringHtmlPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode?: "design" | "xray" | "structure";
    stringAttribute: string;
    microflow: {} | null;
    renderAsHtml: boolean;
}
