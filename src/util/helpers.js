const { PHYSICS_SCALE } = require("../magic_numbers");

/**
 * 
 * @param {any} world
 * @param {(name: string) => boolean} matcher
 * @param {(arg0: erlBodyWrapper) => void} fn 
 */
function iterate_bodies_by_name(world, matcher, fn) {
    for (let body = world.GetBodyList(); body; body = body.GetNext()) {
        if (matcher(body.name)) {
            fn(body)
        }
    }
}

/**
 * 
 * @param {any} world
 * @param {(id: string) => boolean} matcher
 * @param {(arg0: erlBodyWrapper | null) => void} fn 
 */
function find_body_by_id(world, matcher, fn) {
    let result = null
    for (let body = world.GetBodyList(); body; body = body.GetNext()) {
        if (matcher(body.id)) {
            if (result === null) {
                result = () => fn(body)
            } else {
                throw new Error('duplicate ids found')
            }
        }
    }
    if (result !== null) {
        return result()
    }    
}

/**
 * @template T
 * @param {T | null} value
 * @returns {T}
 */
function assertNotNull(value) {
  if (value === null) {
    throw new Error("Unexpected null");
  }
  return value;
}

/**
 * 
 * @param {Vec2} pos 
 * @returns {Vec2}
 */
function box2dToScreenPosition(pos) {
    return {
        x: (pos.x * PHYSICS_SCALE),
        y: (pos.y * -PHYSICS_SCALE),
    }
}

/**
 * 
 * @param {[number, number]} arr 
 * @param {number} magnitude 
 * @returns {Vec2}
 */
function aim(arr, magnitude = 1) {
    if (!arr)
        return { x: 0, y: 0 }

    return {
        x: arr[0] * magnitude,
        y: arr[1] * -magnitude
    }
}



/**
 * 
 * @param {erlBodyWrapper} bodyA 
 * @param {erlBodyWrapper} bodyB 
 * @returns 
 */
function distance(bodyA, bodyB) {
    let posA = bodyA.GetPosition()
    let posB = bodyB.GetPosition()

    return inner_distance(posA, posB)
}

/**
 * @param {any} a
 * @param {any} b
 */
function inner_distance(a, b) {
    let dx = b.x - a.x
    let dy = b.y - a.y
    let distance = Math.sqrt(dx * dx + dy * dy)

    return distance
}



module.exports = {
    distance,
    inner_distance,
    iterate_bodies_by_name,
    find_body_by_id,
    assertNotNull,
    box2dToScreenPosition,
    aim,
}

