const map_loader = require('../util/map_loader')
const { iterate_bodies_by_name, box2dToScreenPosition, aim, distance, find_body_by_id } = require('../util/helpers')
const { ANIMATION_TIMING } = require('../magic_numbers')

let damage_animation_counter = 0

const astronaut_body_id = "player_0"

/** @type {GameObject} */
const gameobject_player_astronaut = {
    init: (gamestate, world, json, event_handler) => {
        event_handler.subscribe('PLAYER_DAMAGE', () => {
            damage_animation_counter = ANIMATION_TIMING.PLAYER_DAMAGE_ANIMATION_TIME
        })
        event_handler.subscribe('COLLECT_WARP_DRIVE', () => {
            gamestate.equipment.push('WARP_DRIVE')
        })
        event_handler.subscribe('SPAWN_ASTRONAUT', position => { 
            const [astronaut] = map_loader(world, json.astronaut, position)       
            astronaut.id = astronaut_body_id
            gamestate.player_control = {
                type: 'BOX_2D_CONTROL',
                id: astronaut_body_id,
            }
        })

        iterate_bodies_by_name(world, n=>n==='spawn_astronaut', spawn_body => {
            event_handler.dispatch("SPAWN_ASTRONAUT", spawn_body.GetPosition())
        })
    },
    update: (gamestate, world, event_handler) => {
        if (damage_animation_counter > 0) {
            damage_animation_counter -= 1
        }
        if (gamestate.hull_damage <= 0) {
            gamestate.game_running_state = 'GAME_OVER_DEAD'
        }
        
        if (gamestate.player_control?.type === 'BOX_2D_CONTROL' && gamestate.player_control?.id === astronaut_body_id) {
            find_body_by_id(world, n=>n===astronaut_body_id, body => {
                if (!body) return
                if (gamestate.axis_left === null) return
                body.ApplyImpulse(aim(gamestate.axis_left, 0.05), body.GetPosition())
                body.SetLinearDamping(4)
            })
            if (gamestate.button_1 && gamestate.button_1_token) {
                gamestate.button_1_token = false
                find_body_by_id(world, n=>n===astronaut_body_id, astronaut_body => {
                    if (!astronaut_body) return
                    iterate_bodies_by_name(world, n=>n==='ship', ship_body => {
                        if (distance(astronaut_body, ship_body) < 3) {
                            gamestate.player_control = {
                                type: "BOX_2D_CONTROL",
                                id: ship_body.id,
                            }
                            astronaut_body.remove = true
                        }
                    })
                })
                
            }
        }        
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_BOX2D") return
        find_body_by_id(world, n=>n===astronaut_body_id, body => {
            if (!body) return       
            context.save()
            const pos = box2dToScreenPosition(body.GetPosition())
            context.translate(pos.x, pos.y)
            if (damage_animation_counter > 0) context.filter = 'invert()'
            context.drawImage(spritesheets.astronaut, -(spritesheets.astronaut.width / 2), -(spritesheets.astronaut.height / 2))
            context.restore()
        })
    }
}

module.exports = gameobject_player_astronaut