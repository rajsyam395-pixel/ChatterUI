   import type { ThemeColor } from './schema'

export {
    parseTheme,
    themeColorSchemaV1,
    themeColorSchemaV2,
    themeImportSchema,
    getThemeContrastWarnings,
} from './schema'

export type { ThemeColor } from './schema'

export namespace DefaultColorScheme 
{ export const zenoraMidnight: ThemeColor = {
        version: 2,
        name: 'Zenora Midnight',
        mode: 'dark',
        primary: {
            _100: '#25163D',
            _200: '#38205B',
            _300: '#4D2D7A',
            _400: '#633B9B',
            _500: '#7949BC',
            _600: '#925FD4',
            _700: '#A77AE5',
            _800: '#C4A5F3',
            _900: '#E6D8FF',
        },
        neutral: {
            _100: '#000000',
            _200: '#101014',
            _300: '#19151F',
            _400: '#292431',
            _500: '#494252',
            _600: '#686174',
            _700: '#898293',
            _800: '#B0A9BA',
            _900: '#D8D2E1',
        },
        text: {
            _100: '#F4F0FA',
            _200: '#E5DDED',
            _300: '#C9C0D3',
            _400: '#AAA0B7',
            _500: '#8B8199',
            _600: '#71677E',
            _700: '#574E64',
            _800: '#3D3549',
            _900: '#211B2A',
        },
        error: {
            _100: '#FFE1E1',
            _200: '#FFBABA',
            _300: '#F58B8B',
            _400: '#E66A6A',
            _500: '#D64B4B',
            _600: '#B93636',
            _700: '#962929',
            _800: '#702020',
            _900: '#4B1515',
        },
        warning: {
            _100: '#FFF0C2',
            _200: '#FFE39A',
            _300: '#F9D36D',
            _400: '#E9BD4E',
            _500: '#D4A017',
            _600: '#B88712',
            _700: '#956D0D',
            _800: '#70520A',
            _900: '#503A07',
        },
        shadow: {
            color: '#000000',
            opacity: 0.85,
        },
        chat: {
            text: '#F4F0FA',
            metadata: '#AAA0B7',
            user: {
                background: '#38205B',
                border: '#4D2D7A',
            },
            character: {
                background: '#000000',
                border: '#000000',
            },
            markdown: {
                quote: '#C4A5F3',
                emphasis: '#C9C0D3',
                link: '#B69AFB',
                inlineCode: {
                    background: '#19151F',
                    text: '#E6D8FF',
                },
                codeBlock: {
                    background: '#08070B',
                    text: '#D8D2E1',
                    headerBackground: '#19151F',
                    headerText: '#E6D8FF',
                },
                blockquote: {
                    background: '#101014',
                    text: '#C9C0D3',
                    border: '#925FD4',
                },
                table: {
                    headerBackground: '#19151F',
                    background: '#101014',
                    border: '#38205B',
                },
            },
            section: {
                background: '#08070B',
                headerBackground: '#19151F',
                headerText: '#C9C0D3',
                border: '#38205B',
            },
        },
        context: {
            system: '#5B9BD5',
            history: '#925FD4',
            reserved: '#D4A34B',
            free: '#19151F',
        },
    }
    export const zenoraMidnight: ThemeColor = {
        version: 2,
        name: 'Zenora Midnight',
        mode: 'dark',
        primary: {
            _100: '#25163D',
            _200: '#38205B',
            _300: '#4D2D7A',
            _400: '#633B9B',
            _500: '#7949BC',
            _600: '#925FD4',
            _700: '#A77AE5',
            _800: '#C4A5F3',
            _900: '#E6D8FF',
        },
        neutral: {
            _100: '#000000',
            _200: '#101014',
            _300: '#19151F',
            _400: '#292431',
            _500: '#494252',
            _600: '#686174',
            _700: '#898293',
            _800: '#B0A9BA',
            _900: '#D8D2E1',
        },
        text: {
            _100: '#F4F0FA',
            _200: '#E5DDED',
            _300: '#C9C0D3',
            _400: '#AAA0B7',
            _500: '#8B8199',
            _600: '#71677E',
            _700: '#574E64',
            _800: '#3D3549',
            _900: '#211B2A',
        },
        error: {
            _100: '#FFE1E1',
            _200: '#FFBABA',
            _300: '#F58B8B',
            _400: '#E66A6A',
            _500: '#D64B4B',
            _600: '#B93636',
            _700: '#962929',
            _800: '#702020',
            _900: '#4B1515',
        },
        warning: {
            _100: '#FFF0C2',
            _200: '#FFE39A',
            _300: '#F9D36D',
            _400: '#E9BD4E',
            _500: '#D4A017',
            _600: '#B88712',
            _700: '#956D0D',
            _800: '#70520A',
            _900: '#503A07',
        },
        shadow: {
            color: '#000000',
            opacity: 0.85,
        },
        chat: {
            text: '#F4F0FA',
            metadata: '#AAA0B7',
            user: {
                background: '#38205B',
                border: '#4D2D7A',
            },
            character: {
                background: '#000000',
                border: '#000000',
            },
            markdown: {
                quote: '#C4A5F3',
                emphasis: '#C9C0D3',
                link: '#B69AFB',
                inlineCode: {
                    background: '#19151F',
                    text: '#E6D8FF',
                },
                codeBlock: {
                    background: '#08070B',
                    text: '#D8D2E1',
                    headerBackground: '#19151F',
                    headerText: '#E6D8FF',
                },
                blockquote: {
                    background: '#101014',
                    text: '#C9C0D3',
                    border: '#925FD4',
                },
                table: {
                    headerBackground: '#19151F',
                    background: '#101014',
                    border: '#38205B',
                },
            },
            section: {
                background: '#08070B',
                headerBackground: '#19151F',
                headerText: '#C9C0D3',
                border: '#38205B',
            },
        },
        context: {
            system: '#5B9BD5',
            history: '#925FD4',
            reserved: '#D4A34B',
            free: '#19151F',
        },
    }

      export const lavenderDark = zenoraMidnight
    export const lavenderLight = zenoraMidnight

    export const schemes = [zenoraMidnight]
}
