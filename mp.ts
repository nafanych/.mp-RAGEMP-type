
interface IRage {
    trigger(event: string, ...args: unknown[]): void;
    events: {
        add<Args extends unknown[]>(event: string, handler: (...args: Args) => void): void;
        call(event: string, ...args: unknown[]): void;
    };
    debug?: boolean;
}

const browserMp: IRage = {
    debug: true,

    trigger(event, ...args) {
        console.log('[Rage/trigger]', event, ...args);
    },

    events: {
        add(event) {
            console.log('[Rage/add]', event);
        },

        call(event, ...args) {
            console.log('[Rage/call]', event, ...args);
        }
    }
};

const rageWindow = typeof window !== 'undefined'
    ? window as Window & { mp?: IRage }
    : undefined;

export const mp = rageWindow?.mp ?? browserMp;
