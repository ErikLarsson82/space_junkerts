
const Box2D = require("../Box2D-module")
const { PHYSICS_SCALE } = require("../magic_numbers")
const { iterate_bodies } = require("../util/helpers")

/** @type {GameObject} */
const gameobject_stone = {
    init: (gamestate, world, json, event_handler) => {
        event_handler.subscribe('player', (event) => {
            if (event === 'EXIT_NEBULA') {
                iterate_bodies(world, 'stone', body => {
                    body.remove = true
                })
            }
        })
    },
    update: (gamestate, world) => {
        
    },
    draw: (gamestate, world, context, spritesheets) => {
        iterate_bodies(world, 'stone', body => {
            context.save()
            context.fillStyle = 'purple'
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

module.exports = gameobject_stone
