/**
 * @typedef { "EXIT_NEBULA" | "JANNE_JOFFERT"} Event
 */

/**
 * @typedef {Object} EventHandler
 * @property {(id: string, fn: (arg0: Event) => void) => void} subscribe
 * @property {(idPrime: string) => void} unsubscribe
 * @property {(event: Event) => void} dispatch
 */

/**
 * @typedef {Object} EventObject
 * @property {string} id
 * @property {(arg0: Event) => void} fn
 */

/** @type {EventObject[]} */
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
            dispatch: (event) => {
                ids.forEach(({fn}) => fn(event))
            }
        }

        return ev
    }, 
    
}