const Box2D = require("../Box2D-module")
const { PHYSICS_SCALE } = require("../magic_numbers")
const { iterate_bodies_by_name, assertNotNull, find_body_by_id, aim } = require("../util/helpers")
const event_handler_import = require('../event_handler')

/** @type {event_handler_import.EventHandler | null} */
let event_pointer = null

/** @type {GameObject} */
const gameobject_ship = {
    init: (gamestate, world, json, event_handler) => {
        event_pointer = event_handler
        let count = 0
        iterate_bodies_by_name(world, n=>n==='ship', body => {
            body.id = `ship_${count}`
            count++
        })
    },
    update: (gamestate, world) => {
        iterate_bodies_by_name(world, n=>n==='ship', body => {
            body.SetAngularDamping(0.1)
            body.SetLinearDamping(0.2)
        })
        if (gamestate.player_control?.type === "BOX_2D_CONTROL") {
            iterate_bodies_by_name(world, n=>n==='ship', body => {
                if (!body) return
                if (gamestate.player_control?.id !== body.id) return
                if (gamestate.axis_left === null) return
                body.ApplyImpulse(aim(gamestate.axis_left, 5), body.GetPosition())
                body.SetLinearDamping(4)
            })
            if (gamestate.button_1 && gamestate.button_1_token) {
                gamestate.button_1_token = false

                find_body_by_id(world, n=>n===gamestate.player_control?.id, body => {
                    if (!body) return
                    assertNotNull(event_pointer).dispatch("SPAWN_ASTRONAUT", { x: body.GetPosition().x, y: body.GetPosition().y - 0.3 })                    
                })
            }  
        }             
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_BOX2D") return
        iterate_bodies_by_name(world, n=>n==='ship', body => {
            context.save()
            context.fillStyle = 'blue'
            context.strokeStyle = 'white'
            const scale = PHYSICS_SCALE

            const xf = body.GetTransform()

            for (let fixture = body.GetFixtureList(); fixture; fixture = fixture.GetNext()) {
                const shape = fixture.GetShape()

                // Only handle polygon fixtures
                // @ts-ignore
                if (shape.GetType() === Box2D.Collision.Shapes.b2Shape.e_polygonShape) {
                    const vertices = shape.GetVertices()
                    const count = shape.GetVertexCount()

                    context.beginPath()
                    for (let i = 0; i < count; i++) {
                        // @ts-ignore
                        const v = Box2D.Common.Math.b2Math.MulX(xf, vertices[i])

                        const x = (v.x * scale)
                        const y = -1 * (v.y * scale)
                        
                        if (i === 0) context.moveTo(x, y)
                        else context.lineTo(x, y)
                        
                    }
                    context.closePath()
                    context.fill()
                    context.stroke()
                }
            }
                
            context.restore()
        })
    }
}

module.exports = gameobject_ship