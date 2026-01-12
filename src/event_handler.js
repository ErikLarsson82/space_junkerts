/**
 * @typedef {Object} EventHandler
 * @property {(id: string, fn: (arg0: GameEvent) => void) => void} subscribe
 * @property {(idPrime: string) => void} unsubscribe
 * @property {(event: GameEvent, metadata: any | null) => void} dispatch
 */

/**
 * @typedef {Object} EventSubscribers
 * @property {string} id
 * @property {(arg0: any | null) => void} fn
 */

/** @type {EventSubscribers[]} */
let ids = []

module.exports = {
    init_event_handler: () => {

        /** @type {EventHandler} */
        const ev = {
            subscribe: (id, fn) => {
                ids.push({
                    id,
                    fn
                })
            },
            unsubscribe: (idPrime) => {
                ids = ids.filter(({id}) => id !== idPrime)
            },
            dispatch: (event, metadata) => {
                ids.forEach(({id, fn}) => {
                    if (id === event) {
                        fn(metadata)
                    }
                })
            }
        }

        return ev
    }, 
    
}