declare module 'hls.js' {
    export default class Hls {
        static isSupported(): boolean;
        constructor(config?: any);
        attachMedia(media: HTMLMediaElement): void;
        loadSource(source: string): void;
        on(event: string, callback: (event: string, data: any) => void): void;
        off(event: string, callback: (event: string, data: any) => void): void;
        destroy(): void;
        recoverMediaError(): void;

        static readonly Events: {
            ERROR: string;
            MEDIA_ATTACHED: string;
            MEDIA_DETACHING: string;
            MANIFEST_PARSED: string;
        };

        static readonly ErrorTypes: {
            NETWORK_ERROR: string;
            MEDIA_ERROR: string;
            OTHER_ERROR: string;
        };
    }
}
