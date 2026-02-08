

interface IRage {
    trigger(event: string, ...args: any[]): void;
    events: {
        add(event: string, fn: (...args: any[]) => any): void;
    };
    debug?: boolean,
}

export const mp = ((): IRage => {

    if ('mp' in window){
        return window.mp as IRage;
    } else {
        return ({
            debug: true,
            trigger(event, ...args) {
                console.log('[Rage]', event, JSON.stringify(args));
            },
            events: {
                add(event, fn){
                    console.log('[Rage/on]', event);
                },
            },
        })
    }
})();