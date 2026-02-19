
/**
 * @typedef {Object} GameState
 * @property {Vec2} camera 
 * @property {[number, number] | null} axis_left
 * @property {[number, number] | null} axis_right
 * @property {boolean} button_1
 * @property {boolean} button_1_token
 * @property {boolean} button_2
 * @property {boolean} button_2_token
 * @property {SpaceLocation} space_location
 * @property {GameRunningState} game_running_state
 * @property {Vec2[]} stones
 * @property {number} hull_damage
 * @property {Equipment[]} equipment
 * @property {Mission} mission
 * @property {PlayerControl | null} player_control
 * @property {Terminal | null} terminal
 * @property {any[]} dockables
 */

/**
 * @typedef {Object} Terminal
 * @property {number} terminal_option_index
 * @property {TerminalOption[]} terminal_options
 * @property {Vec2} pos
 */

/** @typedef {"BOARD_SHIP" | "ACCESS_SHIP_TERMINAL" | "ENGINE_STATUS"} TerminalOption */

/**
 * @typedef {Object} PlayerControl
 * @property {ControlType} type
 * @property {string} id
 */

/** @typedef {"BOX_2D_CONTROL" | "TERMINAL"} ControlType */

/** @typedef {"RENDER_BOX2D" | "RENDER_UI"} RenderPass */

/** @typedef { "SPAWN_ASTRONAUT" | "EXIT_NEBULA" | "PLAYER_DAMAGE" | "COLLECT_WARP_DRIVE"} GameEvent */

/** @typedef {"DEEP_SPACE" | "NEBULA" | "ANDROMEDA"} SpaceLocation */

/** @typedef {"NONE" | "FIND_WARP_DRIVE" | "FIND_BOSS"} Mission */

/** @typedef {"RUNNING" | "GAME_OVER_SUCCESS" | "GAME_OVER_DEAD"} GameRunningState */

/** @typedef {"WARP_DRIVE"} Equipment */

/** @typedef {Record<string, erlRawBodyWrapper>} JsonAssets */

/**
 * @typedef {Object} erlBodyWrapper 
 * @property {any} ApplyImpulse
 * @property {any} GetPosition
 * @property {any} SetLinearDamping
 * @property {any} SetAngularDamping 
 * @property {any} GetTransform
 * @property {any} GetFixtureList
 * @property {string} name
 * @property {string} id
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
