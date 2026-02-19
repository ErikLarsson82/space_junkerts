const Box2D = require("../Box2D-module")
const { PHYSICS_SCALE } = require("../magic_numbers")
const { box2dToScreenPosition, distance, aim, inner_distance } = require("../util/helpers")
const map_loader = require("../util/map_loader")

/** @type {GameObject} */
const gameobject_dockable = {
    init: (gamestate, world, json, event_handler) => {
        const [dockable_a] = map_loader(world, json.dockable, { x: 5, y: -10 })
        const [dockable_b] = map_loader(world, json.dockable, { x: 10, y: -10 })
        
        gamestate.dockables = gamestate.dockables.concat({
            bodyRef: dockable_a,
        }).concat({
            bodyRef: dockable_b
        })

        dockable_b.SetAngle(Math.PI)

        //dockable_a.ApplyImpulse({ x: 0.4, y: 0 }, dockable_a.GetPosition())
    },
    update: (gamestate, world) => {
        const body = gamestate.dockables[0].bodyRef
        if (body) {
            if (gamestate.axis_left !== null) {
                body.ApplyImpulse(aim(gamestate.axis_left, 0.05), body.GetPosition())    
            }
            
            if (gamestate.axis_right !== null) {
                if (gamestate.axis_right[0] > 0.5) {
                    body.ApplyTorque(-50)
                } else if (gamestate.axis_right[0] < -0.5) {
                    body.ApplyTorque(50)
                } else {

                }
            //debugger
        
            } else {
                body.SetAngularDamping(59.5)
            }
            
            //body.
            //ApplyA(aim(gamestate.axis_right, 0.05), body.GetPosition())
            //body.Apply
        }
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        gamestate.dockables.forEach((dockable, idx) => {
            const body = dockable.bodyRef
            const pos = box2dToScreenPosition(body.GetPosition())
            render_body(context, body)
            context.save()
            context.translate(pos.x, pos.y)
            context.drawImage(spritesheets.astronaut, -(spritesheets.astronaut.width / 2), -(spritesheets.astronaut.height / 2))
            context.restore()
          
            if (idx === 0) {
                const a = gamestate.dockables[0]
                const b = gamestate.dockables[1]
                if (a && b) {
                    const dist = distance(a.bodyRef, b.bodyRef)
                    context.fillStyle = 'gray'
                    context.font = "18px sans-serif"
                    context.fillText(`Dockables [ ${dist.toFixed(2)} ] [ ${a.bodyRef.GetAngle().toFixed(2)} ] [ ${b.bodyRef.GetAngle().toFixed(2)} ]`, 100, 300)

                    const result = docking_detection(a.bodyRef, b.bodyRef)
                    context.fillText(`Nani?? ${ result.status } ${result.message.toFixed(2)} ${result.angle}`, 100, 330)
                    if (result.status) {
                        context.fillText(`READY TO DOCK`, 100, 350)
                    }
                } else {
                    context.fillStyle = 'gray'
                    context.font = "18px sans-serif"
                    context.fillText('No dockables', 100, 300)
                }
            }
        })
    }
}

/**
 * @param {{ GetTransform?: any; GetAngle?: any; m_body?: any; m_p?: any; GetFixtureList?: any; }} a
 * @param {{ GetTransform?: any; GetAngle?: any; m_body?: any; m_p?: any; GetFixtureList?: any; }} b
 */
function docking_detection(a, b) {
    // @ts-ignore
    const fix_a = get_docking_sensor(a).m_shape
    // @ts-ignore
    const fix_b = get_docking_sensor(b).m_shape
    
    // @ts-ignore
    const pos_a = Box2D.Common.Math.b2Math.MulX(a.GetTransform(), fix_a.m_p)
    // @ts-ignore
    const pos_b = Box2D.Common.Math.b2Math.MulX(b.GetTransform(), fix_b.m_p)

    const d = inner_distance(pos_a, pos_b)
    const angle = angle_inverted_detection(a.GetAngle(), b.GetAngle()) // a.GetAngle() % (Math.PI + b.GetAngle())
    if (d < 0.27) {
        return { status: true, message: d, angle }
    }
    return { status: false, message: d, angle }
}

/**
 * @param {{ m_body?: any; m_p?: any; GetFixtureList: any; }} body
 */
function get_docking_sensor(body) {
    for (let fixture = body.GetFixtureList(); fixture; fixture = fixture.GetNext()) {
        const shape = fixture.GetShape()
        // @ts-ignore
        if (shape.GetType() === Box2D.Collision.Shapes.b2Shape.e_circleShape && fixture.name === 'docking_sensor') {
            return fixture
        }
    }
}

/**
 * @param {CanvasRenderingContext2D} context
 * @param {{ GetTransform: () => any; GetFixtureList: () => any; }} body
 */
function render_body(context, body) {
    context.save()
    context.fillStyle = 'purple'
    context.strokeStyle = 'white'
    const scale = PHYSICS_SCALE

    const xf = body.GetTransform()

    for (let fixture = body.GetFixtureList(); fixture; fixture = fixture.GetNext()) {
        const shape = fixture.GetShape()
        
        
        // Only handle polygon fixtures
        // @ts-ignore
        if (shape.GetType() === Box2D.Collision.Shapes.b2Shape.e_circleShape) {
            // @ts-ignore
            const v = Box2D.Common.Math.b2Math.MulX(xf, shape.m_p)
            const x = (v.x * scale)
            const y = -1 * (v.y * scale)
            context.beginPath();
            context.arc(x, y, shape.m_radius * scale, 0, Math.PI * 2, true)
            context.stroke()            
        }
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
}

/**
 * @param {number} a
 * @param {number} b
 */
function angle_inverted_detection(a, b) {
    return is_winthin_window(Math.abs(a - b))
}
/**
 * @param {number} a
 */
function is_winthin_window(a) {
    const period = Math.PI * 2
    const windowStart = 3.10
    const windowEnd = 3.30

    const remainder = a % period;
    return remainder >= windowStart && remainder <= windowEnd
    
}

module.exports = gameobject_dockable