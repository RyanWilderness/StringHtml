import { ReactElement, createElement, useEffect, useRef } from "react";
import { StringHtmlContainerProps } from "../typings/StringHtmlProps";

const LOG = "[StringHtml]";

const suppressResizeObserverErrors = (e: ErrorEvent): boolean | void => {
    const msg = e.message || "";
    if (msg.includes("ResizeObserver loop")) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        e.preventDefault();
        return true;
    }
};
window.addEventListener("error", suppressResizeObserverErrors, true);

/**
 * StringHtml
 *
 * On mount, fires the configured microflow (fire-and-forget). The microflow
 * is expected to write the result string into the bound String attribute.
 * The widget renders `stringAttribute.value` either as HTML (via
 * dangerouslySetInnerHTML) or as plain text, based on `renderAsHtml`.
 */
export function StringHtml({
    stringAttribute,
    microflow,
    renderAsHtml,
    class: className,
    style,
    tabIndex
}: StringHtmlContainerProps): ReactElement {
    const hasExecuted = useRef(false);

    console.log(`${LOG} render`, {
        renderAsHtml,
        stringAttributeStatus: stringAttribute?.status,
        stringAttributeValue: stringAttribute?.value,
        stringAttributeReadOnly: stringAttribute?.readOnly,
        microflowDefined: !!microflow,
        microflowCanExecute: microflow?.canExecute,
        microflowIsExecuting: microflow?.isExecuting,
        hasExecutedBefore: hasExecuted.current
    });

    useEffect(() => {
        console.log(`${LOG} useEffect fired`, {
            hasExecutedBefore: hasExecuted.current,
            microflowDefined: !!microflow,
            microflowCanExecute: microflow?.canExecute
        });
        if (hasExecuted.current) {
            console.log(`${LOG} skip execute — already ran once`);
            return;
        }
        if (!microflow) {
            console.warn(`${LOG} skip execute — no microflow configured in widget properties`);
            return;
        }
        if (!microflow.canExecute) {
            console.warn(`${LOG} skip execute — microflow.canExecute is false (context not ready or user lacks permission)`);
            return;
        }
        hasExecuted.current = true;
        const startedAt = performance.now();
        console.log(`${LOG} calling microflow.execute() at t=0ms`);
        try {
            // SDK types execute() as `void`, but at runtime some Mendix versions
            // return a Promise. Inspect both shapes so we can see exactly what
            // the microflow handed back.
            const result: unknown = (microflow.execute as () => unknown)();
            console.log(`${LOG} microflow.execute() returned synchronously:`, {
                typeofResult: typeof result,
                isPromise: !!(result && typeof (result as { then?: unknown }).then === "function"),
                value: result
            });

            if (result && typeof (result as { then?: unknown }).then === "function") {
                (result as Promise<unknown>).then(
                    resolved => {
                        console.log(
                            `${LOG} microflow promise RESOLVED after ${(performance.now() - startedAt).toFixed(1)}ms:`,
                            { typeofResolved: typeof resolved, value: resolved }
                        );
                    },
                    rejected => {
                        console.error(
                            `${LOG} microflow promise REJECTED after ${(performance.now() - startedAt).toFixed(1)}ms:`,
                            rejected
                        );
                    }
                );
            } else {
                console.log(`${LOG} microflow returned void (no promise to await). Watch next render for attribute update.`);
            }
        } catch (err) {
            console.error(`${LOG} microflow.execute() threw synchronously:`, err);
        }
    }, [microflow]);

    const value = stringAttribute?.value ?? "";
    console.log(`${LOG} about to render — value:`, JSON.stringify(value), "length:", value.length, "renderAsHtml:", renderAsHtml);

    if (renderAsHtml) {
        return (
            <div
                className={className}
                style={style}
                tabIndex={tabIndex}
                dangerouslySetInnerHTML={{ __html: value }}
            />
        );
    }

    return (
        <div className={className} style={style} tabIndex={tabIndex}>
            {value}
        </div>
    );
}
