
const Box2D = require('./Box2D-module')
const { SCREEN_WIDTH, SCREEN_HEIGHT } = require('./magic_numbers')
const map_loader = require('./util/map_loader')
const init_gamepad = require('./gamepads/gamepad_interface')
const { assertNotNull } = require('./util/helpers')
const _map = require('../json/map.json')
const _astronaut = require('../json/astronaut.json')
const _district_nebula = require('../json/district_nebula.json')
const _stone = require('../json/stone.json')
const event_handler_import = require('./event_handler')

const gameobject_astronaut = require('./gameobjects/player_astronaut')
const gameobject_module_nebula_detector = require('./gameobjects/module_nebula_detector')
const gameobject_stone = require('./gameobjects/module_stone')
const gameobject_module_camera = require('./gameobjects/module_camera')
const gameobject_module_ui = require('./gameobjects/module_ui')

const spaceship_sprite = new Image()
spaceship_sprite.src = "images/spaceship.png"

/**
 * @type {SpriteSheetMap}
 */
const spritesheets = {
    player_ship: spaceship_sprite,
}

/** @type {JsonAssets} */
const json = {
    map: _map,
    astronaut: _astronaut,
    district_nebula: _district_nebula,
    stone: _stone,
}

/** @type {HTMLCanvasElement | null} */
var canvas
/** @type {CanvasRenderingContext2D | null} */
var context

/** @type {event_handler_import.EventHandler | null} */
var event_handler

/** @type {erlWorldWrapper | null} */
var world = null

// @ts-ignore
var debugDraw, contactListener

// @ts-ignore
const b2Vec2 = Box2D.Common.Math.b2Vec2

const FPS = 60
const delta = 1.0/FPS

const PHYSICS_SCALE = 45

// ---------------------------------------------------------------------------------------- GameState -----------------------------------------------------------
/**
 * @type {GameState}
 */
const gamestate = {
    camera: { x: 0, y: 0 },
    axis_left: null,
    axis_right: null,
    button_1: false,
    space_location: 'DEEP_SPACE',
    stones: [],
    hull_damage: 100,
    equipment: [],
    mission: 'FIND_WARP_DRIVE',
}
// --------------------------------------------------------------------------------------------------------------------------------------------------------------

/**
 * @type {GameObject[]}
 */
const gameobjects = [    
    gameobject_module_camera,
    gameobject_astronaut,
    gameobject_module_nebula_detector,
    gameobject_stone,
    gameobject_module_ui,
]

window.addEventListener('load', init)

function init() {
    
    init_gamepad(gamestate)

    event_handler = event_handler_import.init_event_handler()
    
    // @ts-ignore
    canvas = document.getElementById('canvas')
    context = assertNotNull(canvas).getContext('2d')

    // @ts-ignore
    debugDraw = new Box2D.Dynamics.b2DebugDraw()
    debugDraw.SetSprite(context)
    debugDraw.SetDrawScale(PHYSICS_SCALE)
    debugDraw.SetFillAlpha(0.3)
    debugDraw.SetLineThickness(1.0)
    // @ts-ignore
    debugDraw.SetFlags(Box2D.Dynamics.b2DebugDraw.e_shapeBit | Box2D.Dynamics.b2DebugDraw.e_jointBit)

    // @ts-ignore
    contactListener = new Box2D.Dynamics.b2ContactListener()

    // @ts-ignore
    world = new Box2D.Dynamics.b2World(new b2Vec2(0, 0), true)
    if (!world) throw new Error('Unable to create Box2D world')
        
    map_loader(world, json.map)
    
    gameobjects.forEach(
        ({init}) => init(gamestate, assertNotNull(world), json, assertNotNull(event_handler))
    )
    
    world.SetContactListener(contactListener)

    setInterval(gameTick, (1 / FPS) * 1000)
}


function gameTick() {
    if (!world) throw new Error('Unable to create Box2D world')
    
    world.Step(delta, 4, 4)

    gameobjects.forEach(
        ({update}) => update(gamestate, assertNotNull(world), assertNotNull(event_handler))
    )

    destroy_bodies(world)

    drawWorld()

    context?.save()
    context?.translate(-gamestate.camera.x, -gamestate.camera.y)
    gameobjects.forEach(
        ({draw}) => draw("RENDER_BOX2D", gamestate, assertNotNull(world), assertNotNull(context), spritesheets)
    )
    context?.restore()

    gameobjects.forEach(
        ({draw}) => draw("RENDER_UI", gamestate, assertNotNull(world), assertNotNull(context), spritesheets)
    )
}

function drawWorld() {
    if (!context) throw new Error('Unable to find context for render')
    if (!world) throw new Error('Unable to create Box2D world')
        
    context.fillStyle = "#0e1820"
    context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT)

    context.save()
    context.scale(1, -1)
    world.DrawDebugData()
    context.restore()
}

// @ts-ignore
function destroy_bodies(world) {
    for (let body = world.GetBodyList(); body; body = body.GetNext()) {
        if (body.remove) {
            world.DestroyBody(body)
        }
    }
}