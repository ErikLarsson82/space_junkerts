
/**
 * @typedef {Object} GameState
 * @property {Vec2} camera 
 * @property {[number, number] | null} axis_left
 * @property {[number, number] | null} axis_right
 * @property {boolean} button_1
 * @property {SpaceLocation} space_location
 * @property {GameRunningState} game_running_state
 * @property {Vec2[]} stones
 * @property {number} hull_damage
 * @property {Equipment[]} equipment
 * @property {Mission} mission
 */

/**
 * @typedef {"RENDER_BOX2D" | "RENDER_UI"} RenderPass
 */

/**
 * @typedef {Object} erlBodyWrapper 
 * @property {any} ApplyImpulse
 * @property {any} GetPosition
 * @property {any} SetLinearDamping
 * @property {any} GetTransform
 * @property {any} GetFixtureList
 * @property {any} remove // Now this.... is pod racing
 */

/**
 * @typedef {Object} erlRawBodyWrapper 
 * @property {any} allowSleep
 * @property {any} autoClearForces
 * @property {any} body
 * @property {any} allowSleep
 */

/**
 * @typedef {Object} erlWorldWrapper
 * @property {any} SetDebugDraw
 * @property {any} SetContactListener
 * @property {any} Step
 * @property {any} DrawDebugData
 * @property {any} GetBodyList
 * @property {any} DestroyBody
 */

/**
 * @typedef {Object} GameObject
 * @property {(gamestate: GameState, world: erlWorldWrapper, json: any, event_handler: import("./event_handler").EventHandler) => void} init
 * @property {(arg0: GameState, arg1: erlWorldWrapper, arg2: import("./event_handler").EventHandler) => void} update
 * @property {(render_pass: RenderPass, gamestate: GameState, world: erlWorldWrapper,context: CanvasRenderingContext2D, spritesheets: SpriteSheetMap) => void} draw
 */

/**
 * @typedef { "EXIT_NEBULA" | "PLAYER_DAMAGE" | "COLLECT_WARP_DRIVE"} GameEvent
 */

/**
 * @typedef {Object} Vec2
 * @property {number} x
 * @property {number} y
 */

/**
 * @typedef {Object<string, HTMLImageElement>} SpriteSheetMap
 */

/**
 * @typedef {Object} Star
 * @property {number} x
 * @property {number} y
 * @property {number} depth
 */

/**
 * @typedef {"DEEP_SPACE" | "NEBULA" | "ANDROMEDA"} SpaceLocation
 */

/**
 * @typedef {"NONE" | "FIND_WARP_DRIVE" | "FIND_BOSS"} Mission
 */

/**
 * @typedef {"RUNNING" | "GAME_OVER_SUCCESS" | "GAME_OVER_DEAD"} GameRunningState
 */

/**
 * @typedef {"WARP_DRIVE"} Equipment
 */

/**
 * @typedef {Record<string, erlRawBodyWrapper>} JsonAssets
 */