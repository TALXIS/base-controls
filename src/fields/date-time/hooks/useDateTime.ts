import { useEffect, useRef } from "react";
import { isDate } from "@talxis/client-libraries";
import { useInputBasedControl } from "@pcf/control/useInputBasedControl";
import { IDateTime, IDateTimeOutputs, IDateTimeParameters } from "../interfaces";
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { ITheme, useTheme } from "@theme";

dayjs.extend(customParseFormat);

export const useDateTime = (props: IDateTime, ref: React.RefObject<HTMLDivElement>): [
    boolean,
    ITheme,
    {
        get: () => Date | undefined;
        getFormatted: () => string | undefined;
        set: (date?: Date, time?: string) => void;
        setDateString: (value: string | undefined) => void;
        clear: () => void;
        parseDateString: (dateString: string) => Date | string;
    },
    {
        shortDatePattern: string
        shortTimePattern: string;
        fullDateTimePattern: string;
    },
] => {

    const boundValue = props.parameters.value;
    const context = props.context;
    const format = boundValue.attributes?.Format ?? boundValue.type;
    const dateFormattingInfo = context.formatting.dateFormattingInfo;
    const lastValidDateRef = useRef<Date | undefined>(undefined);

    const isDateTime = (() => {
        switch (format) {
            case 'DateAndTime':
            case 'Date and Time':
            case 'DateAndTime.DateAndTime':
            case 'datetime': {
                return true;
            }
            default: {
                return false;
            }
        }
    })();

    //MS returns the pattern without correct separator and they do this during formatting
    const shortDatePattern = dateFormattingInfo.shortDatePattern.replace(/\//g, dateFormattingInfo.dateSeparator).toUpperCase();
    const shortTimePattern = dateFormattingInfo.shortTimePattern.replace(/:/g, dateFormattingInfo.timeSeparator).replace('tt', 'A');
    const formatDate = (date: Date | undefined | null | string): string | undefined | null => {
        if (isDate(date)) {
            return context.formatting.formatDateShort(date, isDateTime);
        }
        return date;
    };

    useEffect(() => {
        if (isDate(boundValue.raw)) {
            lastValidDateRef.current = boundValue.raw;
        }
    }, [boundValue.raw]);

    const getDate = (): Date | undefined => {
        if (isDate(boundValue.raw)) {
            return boundValue.raw;
        }
        if (boundValue.error) {
            return lastValidDateRef.current;
        }
        return undefined;
    };

    const parseDateString = (value: string | Date): Date | string => {
        if (isDate(value)) {
            return value;
        }
        const text = value ?? '';
        const result = context.formatting.parser.parseDate(text, { includeTime: isDateTime });
        return result.success ? result.value : text;
    };

    const clearDate = () => {
        onNotifyOutputChanged({
            value: undefined
        });
    };

    const selectDate = (date?: Date, time?: string) => {
        //onSelectDate can trigger on initial click with empty date, do not continue in this case
        //for clearing dates, date.clear should be used
        if (!date && !time) {
            return;
        }
        let dayjsDate = dayjs(date ?? getDate());
        //date selected from calendar, keep the original time
        if (!time) {
            time = dayjs(getDate()).format(shortTimePattern);
        }
        const dayjsTime = dayjs(time, shortTimePattern, true);
        let invalidDateString;
        if (!dayjsTime.isValid()) {
            invalidDateString = `${dayjsDate.format(shortDatePattern)} ${time}`
        }
        dayjsDate = dayjsDate.hour(dayjsTime.hour());
        dayjsDate = dayjsDate.minute(dayjsTime.minute());
        onNotifyOutputChanged({
            value: parseDateString(invalidDateString ?? dayjsDate.toDate()) as any
        });
    };
    const { value, setValue, onNotifyOutputChanged: onNotifyOutputChanged } = useInputBasedControl<string | undefined, IDateTimeParameters, IDateTimeOutputs>('DateTime', props, {
        formatter: formatDate,
        valueExtractor: parseDateString
    });
    const theme = useTheme();

    useEffect(() => {
        const onBlur = () => {
            //unchanged text would put back a date just picked from the calendar
            if (value === formatDate(boundValue.raw)) {
                return;
            }
            onNotifyOutputChanged({
                value: parseDateString(value!) as any
            });
        };
        const input = ref.current?.querySelector('input');
        input?.addEventListener('blur', onBlur);
        return () => {
            input?.removeEventListener('blur', onBlur);
        };
    }, [value]);

    return [
        isDateTime,
        theme,
        {
            get: getDate,
            clear: clearDate,
            getFormatted: () => value,
            set: selectDate,
            setDateString: setValue,
            parseDateString: (dateString: string) => parseDateString(dateString)
        },
        {
            shortDatePattern: shortDatePattern,
            shortTimePattern: shortTimePattern,
            fullDateTimePattern: `${shortDatePattern} ${shortTimePattern}`
        }
    ]
};